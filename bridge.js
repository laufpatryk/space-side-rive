(() => {
  const name='rive-side-layout-571';
  const language=lang=>document.dispatchEvent(new CustomEvent(name,{
    detail:JSON.stringify({op:'language',lang:lang==='en'?'en':'pl'})
  }));
  const anchor=mode=>document.dispatchEvent(new CustomEvent(name,{
    detail:JSON.stringify({op:'anchor',mode:['center','fit','rive'].includes(mode)?mode:'center'})
  }));
  const prefs=layout=>layout&&typeof layout==='object'&&document.dispatchEvent(new CustomEvent(name,{
    detail:JSON.stringify({op:'prefs',width:layout.width,swap:layout.swap,middle:layout.middle})
  }));
  chrome.storage.local.get({lang:'pl',anchor:'center',layout:null}).then(data=>{
    language(data.lang);anchor(data.anchor);prefs(data.layout);
  });
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area==='local'&&changes.lang)language(changes.lang.newValue);
    if(area==='local'&&changes.anchor)anchor(changes.anchor.newValue);
    if(area==='local'&&changes.layout)prefs(changes.layout.newValue);
  });
  // Only a physical shortcut in the focused editor can reload the unpacked add-on.
  window.addEventListener('keydown',e=>{
    if(!e.isTrusted || e.repeat || !e.ctrlKey || !e.altKey || !e.shiftKey ||
       e.code!=='F10' || !document.hasFocus() || !chrome.runtime?.id)return;
    e.preventDefault();e.stopPropagation();
    chrome.runtime.sendMessage({op:'reloadSelf'}).catch(()=>{});
  },true);
  chrome.runtime.onMessage.addListener((message,sender,answer)=>{
    if(sender.id!==chrome.runtime.id||!['get','set','toggleWindow'].includes(message.op))return;
    let data;
    const receive=e=>{try{data=JSON.parse(e.detail);}catch{}};
    document.addEventListener(name+'-reply',receive,{once:true});
    document.dispatchEvent(new CustomEvent(name,{detail:JSON.stringify(message)}));
    document.removeEventListener(name+'-reply',receive);
    answer(data||{status:'unsupported'});
  });
})();
