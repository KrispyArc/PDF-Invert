
const $=id=>document.getElementById(id);
chrome.storage.sync.get({enabled:true,autoIntercept:true,invertOn:true,colorSafe:true}).then(s=>{
  $('master').checked=s.enabled;$('auto').checked=s.autoIntercept;
  $('invert').checked=s.invertOn;$('color').checked=s.colorSafe;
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
$('invert').onchange=e=>chrome.storage.sync.set({invertOn:e.target.checked});
$('color').onchange=e=>chrome.storage.sync.set({colorSafe:e.target.checked});
$('openViewer').onclick=()=>chrome.tabs.create({url:chrome.runtime.getURL('viewer.html')});
(async()=>{
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  const btn=$('toggleTab'),hint=$('toggleHint');
  if(!tab||!tab.url){btn.disabled=true;return;}
  const viewer=chrome.runtime.getURL('viewer.html');
  if(tab.url.startsWith(viewer)){
    btn.textContent='☀️ Turn invert OFF';
    hint.textContent='This tab is already in the dark viewer. Tap to switch invert on or off.';
    btn.onclick=async()=>{
      const s=await chrome.storage.sync.get({invertOn:true});
      await chrome.storage.sync.set({invertOn:!s.invertOn});
      window.close();
    };
  }else{
    let isPdf=false;
    try{isPdf=/\.pdf$/i.test(new URL(tab.url).pathname);}catch(e){}
    if(isPdf){
      btn.textContent='🌙 Invert this PDF';
      btn.onclick=()=>{chrome.tabs.update(tab.id,{url:viewer+'?file='+encodeURIComponent(tab.url)});window.close();};
    }else{
      hint.textContent='Open a PDF in this tab first, then tap this button.';
      btn.onclick=()=>chrome.tabs.create({url:viewer});
    }
  }
})();
