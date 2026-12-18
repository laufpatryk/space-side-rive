chrome.runtime.onMessage.addListener((message,sender)=>{
  if(message?.op==='reloadSelf' && sender.id===chrome.runtime.id &&
     sender.frameId===0 && sender.url?.startsWith('https://editor.rive.app/')){
    chrome.runtime.reload();
  }
});
