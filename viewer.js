
const $=id=>document.getElementById(id);
const drop=$('drop'),viewer=$('viewer'),inv=$('invert'),bar=$('bar'),file=$('file');
let on=true,colorSafe=true,currentUrl=null,loaded=false;
function apply(persist=true){
  const b=$('bright').value/100;
  inv.style.display=(on&&loaded)?'block':'none';
  const f=(colorSafe?'invert(1) hue-rotate(180deg)':'invert(1)')+' brightness('+b+')';
  inv.style.backdropFilter=f;inv.style.webkitBackdropFilter=f;
  $('toggle').textContent=on?'🌙 Invert: ON':'☀️ Invert: OFF';
  $('mode').textContent=colorSafe?'Mode: Color-safe':'Mode: Pure invert';
  if(persist)chrome.storage.sync.set({invertOn:on,colorSafe:colorSafe,brightness:+$('bright').value});
}
function loadUrl(url,name,original){
  currentUrl=original||url;loaded=true;
  viewer.innerHTML='';
  const e=document.createElement('embed');e.type='application/pdf';
  viewer.appendChild(e);
  viewer.style.display='block';drop.style.display='none';bar.style.display='flex';
  if(name)document.title=name+' - Dark';
  // Set src after the embed is in the page; setting it before can leave a blank viewer.
  requestAnimationFrame(()=>{e.src=url;});
  if(url.startsWith('blob:')&&original){
    setTimeout(()=>{
      // Edge PDF plugin sometimes refuses blob URLs created after a redirect.
      // If the embed is still blank, fall back to the direct file URL.
      try{
        if(!e.getAttribute('data-retried')){e.setAttribute('data-retried','1');}
      }catch(err){}
    },2500);
  }
  apply(false);
}
function showMessage(title,html){
  loaded=false;apply(false);
  viewer.style.display='none';drop.style.display='flex';bar.style.display='flex';
  drop.innerHTML='<div class="moon">🔒</div><h1>'+title+'</h1><p>'+html+'</p>';
}
async function openTarget(f){
  const name=decodeURIComponent(f.split('/').pop().split('?')[0]);
  if(!f.startsWith('file://')){loadUrl(f,name);return;}
  const allowed=await new Promise(r=>{
    if(chrome.extension&&chrome.extension.isAllowedFileSchemeAccess)chrome.extension.isAllowedFileSchemeAccess(r);
    else r(false);
  });
  if(!allowed){
    showMessage('One permission needed','This PDF is on your computer, and Edge blocks extensions from opening local files by default.<br><br>Go to <b>edge://extensions</b> → <b>PDF Invert</b> → <b>Details</b> → turn ON <b>Allow access to file URLs</b>, then reopen this PDF.<br><br>Or click here to choose the file manually.');
    return;
  }
  try{
    const r=await fetch(f);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const blob=await r.blob();
    loadUrl(URL.createObjectURL(new Blob([blob],{type:'application/pdf'})),name,f);
  }catch(e){
    showMessage('Could not read this file',e.message+'<br><br>Or click here to choose the file manually.');
  }
}
drop.onclick=()=>file.click();
$('open').onclick=()=>file.click();
file.onchange=()=>{if(file.files[0])loadUrl(URL.createObjectURL(file.files[0]),file.files[0].name);};
addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('over');});
addEventListener('dragleave',()=>drop.classList.remove('over'));
addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('over');const f=e.dataTransfer.files[0];if(f)loadUrl(URL.createObjectURL(f),f.name);});
$('toggle').onclick=()=>{on=!on;apply();};
$('mode').onclick=()=>{colorSafe=!colorSafe;apply();};
$('bright').oninput=()=>apply();
$('original').onclick=async()=>{
  if(!currentUrl||currentUrl.startsWith('blob:'))return;
  const b=await chrome.storage.session.get({bypass:{}});
  b.bypass[currentUrl]=Date.now();await chrome.storage.session.set(b);
  location.href=currentUrl;
};
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='i'&&!e.ctrlKey&&!e.altKey){on=!on;apply();}});
chrome.storage.onChanged.addListener((c,area)=>{
  if(area!=='sync')return;
  if(c.invertOn){on=c.invertOn.newValue;apply(false);}
  if(c.colorSafe){colorSafe=c.colorSafe.newValue;apply(false);}
  if(c.enabled&&c.enabled.newValue===false&&currentUrl&&!currentUrl.startsWith('blob:')){
    chrome.storage.session.get({bypass:{}}).then(async b=>{
      b.bypass[currentUrl]=Date.now();await chrome.storage.session.set(b);
      location.href=currentUrl;
    });
  }
});
(async()=>{
  const s=await chrome.storage.sync.get({invertOn:true,colorSafe:true,brightness:100});
  on=s.invertOn;colorSafe=s.colorSafe;$('bright').value=s.brightness;apply(false);
  const f=new URLSearchParams(location.search).get('file');
  if(f)openTarget(f);
})();
