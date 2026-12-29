
const VIEWER=chrome.runtime.getURL("viewer.html");
function isPdf(url){try{const u=new URL(url);return !u.href.startsWith(VIEWER)&&/\.pdf$/i.test(u.pathname);}catch(e){return false;}}
async function maybeRedirect(tabId,url){
  if(!isPdf(url))return;
  const s=await chrome.storage.sync.get({enabled:true,autoIntercept:true});
  if(!s.enabled||!s.autoIntercept)return;
  const b=await chrome.storage.session.get({bypass:{}});
  if(b.bypass[url]&&Date.now()-b.bypass[url]<10000)return;
  chrome.tabs.update(tabId,{url:VIEWER+"?file="+encodeURIComponent(url)});
}
chrome.webNavigation.onBeforeNavigate.addListener(d=>{if(d.frameId===0)maybeRedirect(d.tabId,d.url);});
chrome.runtime.onInstalled.addListener(()=>{
  chrome.contextMenus.create({id:"open-dark",title:"Open PDF in Dark (Invert)",contexts:["link"],targetUrlPatterns:["*://*/*.pdf","*://*/*.pdf?*","file:///*.pdf"]});
});
chrome.contextMenus.onClicked.addListener(info=>{
  if(info.menuItemId==="open-dark"&&info.linkUrl)chrome.tabs.create({url:VIEWER+"?file="+encodeURIComponent(info.linkUrl)});
});
async function paintBadge(){
  const s=await chrome.storage.sync.get({enabled:true,invertOn:true});
  chrome.action.setBadgeText({text:!s.enabled?'OFF':(s.invertOn?'ON':'')});
  chrome.action.setBadgeBackgroundColor({color:s.invertOn?'#7c5cff':'#555555'});
}
chrome.storage.onChanged.addListener((c,a)=>{if(a==='sync'&&(c.invertOn||c.enabled))paintBadge();});
paintBadge();
