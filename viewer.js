
const $=id=>document.getElementById(id);
const drop=$('drop'),viewer=$('viewer'),inv=$('invert'),bar=$('bar'),file=$('file');
let on=true,colorSafe=true,sepia=false,themeIdx=0,currentUrl=null,loaded=false,barHidden=false;
const THEMES=[['Purple','#7c5cff'],['Blue','#2196f3'],['Green','#00b578'],['Orange','#ff7a1a'],['Pink','#e91e63']];
function applyTheme(){document.documentElement.style.setProperty('--accent',THEMES[themeIdx][1]);$('themeBtn').textContent='Theme: '+THEMES[themeIdx][0];}
function pdfKey(){return currentUrl&&!currentUrl.startsWith('blob:')?'pdf:'+currentUrl:null;}
function apply(persist=true){
  const b=$('bright').value/100,ct=$('contrast').value/100;
  inv.style.display=(on&&loaded)?'block':'none';
  let f=(colorSafe?'invert(1) hue-rotate(180deg)':'invert(1)')+' brightness('+b+') contrast('+ct+')';
  if(sepia)f+=' sepia(0.85) saturate(1.6) hue-rotate(-12deg)';
  inv.style.backdropFilter=f;inv.style.webkitBackdropFilter=f;
  $('toggle').textContent=on?'🌙 Invert: ON':'☀️ Invert: OFF';
  $('mode').textContent=colorSafe?'Mode: Color-safe':'Mode: Pure invert';
  $('sepia').textContent=sepia?'Sepia: ON':'Sepia: OFF';
  if(persist){
    chrome.storage.sync.set({invertOn:on,colorSafe:colorSafe,sepia:sepia,brightness:+$('bright').value,contrast:+$('contrast').value});
    const key=pdfKey();
    if(key)chrome.storage.local.set({[key]:{invertOn:on,colorSafe:colorSafe,sepia:sepia,brightness:+$('bright').value,contrast:+$('contrast').value}});
  }
}
async function loadPerPdf(){
  const key=pdfKey();if(!key)return;
  const s=await chrome.storage.local.get(key);const p=s[key];if(!p)return;
  on=p.invertOn;colorSafe=p.colorSafe;sepia=!!p.sepia;
  $('bright').value=p.brightness||100;$('contrast').value=p.contrast||100;apply(false);
}
function loadUrl(url,name,original){
  currentUrl=original||url;loaded=true;viewer.innerHTML='';
  const e=document.createElement('embed');e.type='application/pdf';viewer.appendChild(e);
  viewer.style.display='block';drop.style.display='none';
  if(!barHidden)bar.style.display='flex';
  if(name)document.title=name+' - Dark';
  requestAnimationFrame(()=>{e.src=url;});
  apply(false);loadPerPdf();wakePanel();
}
function showMessage(title,html){
  loaded=false;apply(false);viewer.style.display='none';drop.style.display='flex';
  if(!barHidden)bar.style.display='flex';
  drop.innerHTML='<div class="moon">🔒</div><h1>'+title+'</h1><p>'+html+'</p>';
}
async function openTarget(f){
  const name=decodeURIComponent(f.split('/').pop().split('?')[0]);
  if(!f.startsWith('file://')){loadUrl(f,name);return;}
  const allowed=await new Promise(r=>{if(chrome.extension&&chrome.extension.isAllowedFileSchemeAccess)chrome.extension.isAllowedFileSchemeAccess(r);else r(false);});
  if(!allowed){showMessage('One permission needed','This PDF is on your computer, and the browser blocks extensions from opening local files by default.<br><br>Open the extensions page, find <b>PDF Invert</b>, open <b>Details</b> and turn ON <b>Allow access to file URLs</b>, then reopen this PDF.<br><br>Or click here to choose the file manually.');return;}
  try{
    const r=await fetch(f);if(!r.ok)throw new Error('HTTP '+r.status);
    const blob=await r.blob();
    loadUrl(URL.createObjectURL(new Blob([blob],{type:'application/pdf'})),name,f);
  }catch(e){showMessage('Could not read this file',e.message+'<br><br>Or click here to choose the file manually.');}
}
$('barToggle').onclick=()=>{
  barHidden=!barHidden;bar.style.display=barHidden?'none':'flex';
  bar.style.opacity='1';bar.style.pointerEvents='auto';
  $('barToggle').textContent=barHidden?'🌙':'⌃';
};
drop.onclick=()=>file.click();
$('open').onclick=()=>file.click();
file.onchange=()=>{if(file.files[0])loadUrl(URL.createObjectURL(file.files[0]),file.files[0].name);};
addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('over');});
addEventListener('dragleave',()=>drop.classList.remove('over'));
addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('over');const f=e.dataTransfer.files[0];if(f)loadUrl(URL.createObjectURL(f),f.name);});
$('toggle').onclick=()=>{on=!on;apply();};
$('mode').onclick=()=>{colorSafe=!colorSafe;apply();};
$('sepia').onclick=()=>{sepia=!sepia;apply();};
$('bright').oninput=()=>apply();
$('contrast').oninput=()=>apply();
$('themeBtn').onclick=()=>{themeIdx=(themeIdx+1)%THEMES.length;applyTheme();chrome.storage.sync.set({themeIdx:themeIdx});};
$('original').onclick=async()=>{
  if(!currentUrl||currentUrl.startsWith('blob:'))return;
  const b=await chrome.storage.session.get({bypass:{}});
  b.bypass[currentUrl]=Date.now();await chrome.storage.session.set(b);location.href=currentUrl;
};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.key.toLowerCase();
  if(k==='i'){on=!on;apply();}
  else if(k==='h')$('barToggle').click();
  else if(k==='s')$('sepia').click();
  else if(k==='+'||k==='='){$('bright').value=Math.min(115,+$('bright').value+5);apply();}
  else if(k==='-'){$('bright').value=Math.max(60,+$('bright').value-5);apply();}
});
chrome.storage.onChanged.addListener((c,area)=>{
  if(area!=='sync')return;
  if(c.invertOn){on=c.invertOn.newValue;apply(false);}
  if(c.colorSafe){colorSafe=c.colorSafe.newValue;apply(false);}
  if(c.sepia){sepia=c.sepia.newValue;apply(false);}
  if(c.enabled&&c.enabled.newValue===false&&currentUrl&&!currentUrl.startsWith('blob:')){
    chrome.storage.session.get({bypass:{}}).then(async b=>{b.bypass[currentUrl]=Date.now();await chrome.storage.session.set(b);location.href=currentUrl;});
  }
});
let autoHideTimer=null;
function scheduleAutoHide(){clearTimeout(autoHideTimer);autoHideTimer=setTimeout(()=>{if(!barHidden&&loaded){bar.style.opacity='0';bar.style.pointerEvents='none';}},3000);}
function wakePanel(){bar.style.opacity='1';bar.style.pointerEvents='auto';scheduleAutoHide();}
addEventListener('mousemove',e=>{if(!barHidden&&(e.clientX>innerWidth-240||bar.matches(':hover')))wakePanel();});
bar.addEventListener('mouseenter',wakePanel);
let dragging=false,dragDX=0,dragDY=0;
bar.addEventListener('mousedown',e=>{
  if(e.target.closest('button,input,label'))return;
  dragging=true;const r=bar.getBoundingClientRect();dragDX=e.clientX-r.left;dragDY=e.clientY-r.top;e.preventDefault();
});
addEventListener('mousemove',e=>{
  if(!dragging)return;
  bar.style.left=Math.max(0,Math.min(innerWidth-bar.offsetWidth,e.clientX-dragDX))+'px';
  bar.style.top=Math.max(0,Math.min(innerHeight-bar.offsetHeight,e.clientY-dragDY))+'px';
  bar.style.right='auto';
});
addEventListener('mouseup',()=>{if(!dragging)return;dragging=false;chrome.storage.sync.set({panelPos:{left:bar.style.left,top:bar.style.top}});});
(async()=>{
  const s=await chrome.storage.sync.get({invertOn:true,colorSafe:true,sepia:false,brightness:100,contrast:100,themeIdx:0,panelPos:null});
  on=s.invertOn;colorSafe=s.colorSafe;sepia=!!s.sepia;themeIdx=s.themeIdx||0;
  $('bright').value=s.brightness;$('contrast').value=s.contrast;
  if(s.panelPos){bar.style.left=s.panelPos.left;bar.style.top=s.panelPos.top;bar.style.right='auto';}
  applyTheme();apply(false);
  const f=new URLSearchParams(location.search).get('file');
  if(f)openTarget(f);
})();
