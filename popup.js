
const $=id=>document.getElementById(id);
let tabFile=null;
async function currentInvertState(){
  if(tabFile){
    const key='pdf:'+tabFile;
    const local=await chrome.storage.local.get(key);
    if(local[key])return !!local[key].invertOn;
  }
  const s=await chrome.storage.sync.get({invertOn:true});
  return !!s.invertOn;
}
async function paintButton(){
  const on=await currentInvertState();
  $('toggleTab').textContent=on?'☀️ Turn invert OFF':'🌙 Turn invert ON';
  return on;
}
chrome.storage.sync.get({enabled:true,autoIntercept:true,invertOn:true,colorSafe:true,sepia:false}).then(s=>{
  $('master').checked=s.enabled;$('auto').checked=s.autoIntercept;
  $('invert').checked=s.invertOn;$('color').checked=s.colorSafe;$('sepia').checked=!!s.sepia;
  $('toggleTab').disabled=!s.enabled;
});
$('master').onchange=async e=>{
  await chrome.storage.sync.set({enabled:e.target.checked});
  $('toggleTab').disabled=!e.target.checked;
  if(!e.target.checked){
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
    if(tab&&tab.url&&tab.url.startsWith(chrome.runtime.getURL('viewer.html'))){
      const f=new URL(tab.url).searchParams.get('file');
      if(f){
        const b=await chrome.storage.session.get({bypass:{}});
        b.bypass[f]=Date.now();await chrome.storage.session.set(b);
        chrome.tabs.update(tab.id,{url:f});
      }
    }
  }
  window.close();
};
$('auto').onchange=e=>chrome.storage.sync.set({autoIntercept:e.target.checked});
$('invert').onchange=async e=>{await chrome.storage.sync.set({invertOn:e.target.checked});paintButton();};
$('color').onchange=e=>chrome.storage.sync.set({colorSafe:e.target.checked});
$('sepia').onchange=e=>chrome.storage.sync.set({sepia:e.target.checked});
$('openViewer').onclick=()=>chrome.tabs.create({url:chrome.runtime.getURL('viewer.html')});
(async()=>{
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  const btn=$('toggleTab'),hint=$('toggleHint');
  if(!tab||!tab.url){btn.disabled=true;return;}
  const viewer=chrome.runtime.getURL('viewer.html');
  if(tab.url.startsWith(viewer)){
    tabFile=new URL(tab.url).searchParams.get('file');
    hint.textContent='This tab is already in the dark viewer. Tap to switch invert on or off.';
    await paintButton();
    btn.onclick=async()=>{
      const cur=await currentInvertState();
      await chrome.storage.sync.set({invertOn:!cur});
      if(tabFile){
        const key='pdf:'+tabFile;
        const local=await chrome.storage.local.get(key);
        const p=local[key]||{};p.invertOn=!cur;
        await chrome.storage.local.set({[key]:p});
      }
      $('invert').checked=!cur;window.close();
    };
  }else{
    let isPdf=false;
    try{isPdf=/\.pdf$/i.test(new URL(tab.url).pathname);}catch(e){}
    btn.textContent='🌙 Invert this PDF';
    if(isPdf){btn.onclick=()=>{chrome.tabs.update(tab.id,{url:viewer+'?file='+encodeURIComponent(tab.url)});window.close();};}
    else{hint.textContent='Open a PDF in this tab first, then tap this button.';btn.onclick=()=>chrome.tabs.create({url:viewer});}
  }
})();
