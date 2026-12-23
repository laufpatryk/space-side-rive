(() => {
  const name='rive-side-layout-571';
  let currentLang='pl',showWidget=false,reuseView=false;
  const language=lang=>{
    currentLang=lang==='en'?'en':'pl';
    document.dispatchEvent(new CustomEvent(name,{
      detail:JSON.stringify({op:'language',lang:currentLang})
    }));
    updateToolbarLabels();
  };
  const anchor=mode=>document.dispatchEvent(new CustomEvent(name,{
    detail:JSON.stringify({op:'designAnchor',mode})
  }));
  const prefs=layout=>layout&&typeof layout==='object'&&document.dispatchEvent(new CustomEvent(name,{
    detail:JSON.stringify({op:'prefs',width:layout.width,middle:layout.middle})
  }));
  function sendToPage(message){
    let data;
    const receive=e=>{try{data=JSON.parse(e.detail);}catch{}};
    document.addEventListener(name+'-reply',receive,{once:true});
    document.dispatchEvent(new CustomEvent(name,{detail:JSON.stringify(message)}));
    document.removeEventListener(name+'-reply',receive);
    return data||{status:'unsupported'};
  }
  chrome.storage.local.get({lang:'pl',layout:null,showWidget:true,reuseView:false,designAnchor:'center'}).then(data=>{
    reuseView=data.reuseView===true;
    showWidget=data.showWidget!==false;
    language(data.lang);anchor(data.designAnchor);prefs(data.layout);
    mountNavWidget();
  });
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area!=='local')return;
    if(changes.lang)language(changes.lang.newValue);
    if(changes.layout)prefs(changes.layout.newValue);
    if(changes.designAnchor)anchor(changes.designAnchor.newValue);
    if(changes.reuseView){reuseView=changes.reuseView.newValue===true;refreshToolbar();}
    if(changes.showWidget){showWidget=changes.showWidget.newValue!==false;mountNavWidget();}
  });
  // Only a physical shortcut in the focused editor can reload the unpacked add-on.
  window.addEventListener('keydown',e=>{
    if(!e.isTrusted || e.repeat || !e.ctrlKey || !e.altKey || !e.shiftKey ||
       e.code!=='F10' || !document.hasFocus() || !chrome.runtime?.id)return;
    e.preventDefault();e.stopPropagation();
    chrome.runtime.sendMessage({op:'reloadSelf'}).catch(()=>{});
  },true);
  chrome.runtime.onMessage.addListener((message,sender,answer)=>{
    if(sender.id!==chrome.runtime.id||!['get','set','toggleWindow','independent'].includes(message.op))return;
    const data=sendToPage(message);
    syncToolbarState(data);
    answer(data);
  });

  // Borderless, native-blending 3-icon toolbar centered vertically & horizontally in Rive's navbar:
  // [Add left view] [Hierarchy left/middle toggle] [Extra independent window open/close]
  const SVG_LEFT=sign=>'<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><rect x="1.75" y="3.25" width="16.5" height="13.5" rx="2"/><path d="M11 3.25v13.5M11 12h7M4.25 10h4.25'+sign+'"/></svg>';
  const ADD=SVG_LEFT('M6.375 7.875v4.25'),RESTORE=SVG_LEFT('');
  const SVG_HIER_LEFT='<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><rect x="2.25" y="3.25" width="15.5" height="13.5" rx="2"/><rect x="2.25" y="3.25" width="4.5" height="13.5" rx="1.2" fill="currentColor" fill-opacity=".28"/><path d="M12.25 3.25v13.5"/></svg>';
  const SVG_HIER_MID='<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><rect x="2.25" y="3.25" width="15.5" height="13.5" rx="2"/><rect x="7.75" y="3.25" width="4.5" height="13.5" fill="currentColor" fill-opacity=".35"/></svg>';
  const SVG_EXTRA_OPEN='<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.25h4.75V8M16.75 3.25L10 10M15.25 11.75v3.5a1.5 1.5 0 0 1-1.5 1.5h-9a1.5 1.5 0 0 1-1.5-1.5v-9a1.5 1.5 0 0 1 1.5-1.5h3.5"/></svg>';
  const SVG_EXTRA_CLOSE='<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M12.25 3.75l4.5 4.5M16.75 3.75l-4.5 4.5M15.25 11.75v3.5a1.5 1.5 0 0 1-1.5 1.5h-9a1.5 1.5 0 0 1-1.5-1.5v-9a1.5 1.5 0 0 1 1.5-1.5h3.5"/></svg>';

  let bar=null,btnLeft=null,btnHier=null,btnExtra=null;
  function iconBtn(svg,onClick){
    const b=document.createElement('button');
    b.type='button';
    b.innerHTML=svg;
    b.style.cssText='width:32px;height:30px;padding:0;margin:0;display:inline-flex;align-items:center;justify-content:center;background:transparent;color:#7e8086;border:0;border-radius:6px;cursor:pointer;transition:background .12s,color .12s';
    b.addEventListener('mouseenter',()=>{if(b.disabled)return;b.style.background='rgba(255,255,255,.08)';b.style.color='#b0b3ba';});
    b.addEventListener('mouseleave',()=>{b.style.background='transparent';b.style.color='#7e8086';});
    b.addEventListener('click',e=>{e.stopPropagation();b.blur();onClick(b);});
    return b;
  }
  function setActive(b,on,svgOn,svgOff){
    if(!b)return;
    b.dataset.active=on?'1':'0';
    b.setAttribute('aria-pressed',String(!!on));
    const nextSvg=on?svgOn:svgOff;
    if(b.dataset.svg!==nextSvg){b.dataset.svg=nextSvg;b.innerHTML=nextSvg;}
    if(!b.matches(':hover')){b.style.background='transparent';b.style.color='#7e8086';}
  }
  function updateToolbarLabels(){
    const en=currentLang==='en';
    if(btnLeft){
      btnLeft.title=btnLeft.dataset.active==='1'
        ?btnLeft.dataset.remove==='1'?(en?'Remove left view':'Usuń widok po lewej'):(en?'Restore classic layout':'Przywróć klasyczny układ')
        :reuseView?(en?'Move existing view to the left':'Przenieś obecny widok na lewo'):(en?'Add view on the left':'Dodaj widok po lewej');
      btnLeft.setAttribute('aria-label',btnLeft.title);
    }
    if(btnHier){btnHier.title=btnHier.disabled?(en?'Enable the side layout first':'Najpierw włącz układ boczny'):en?'Move Hierarchy after the left view':'Hierarchy za lewym widokiem';btnHier.setAttribute('aria-label',btnHier.title);}
    if(btnExtra){
      const open=btnExtra.dataset.active==='1';
      btnExtra.title=open?(en?'Close extra window':'Zamknij dodatkowe okno'):(en?'Open extra window':'Otwórz dodatkowe okno');
      btnExtra.setAttribute('aria-label',btnExtra.title);
    }
  }
  const hasSideLayout=s=>s.enabled&&['active','timelineRight'].includes(s.status);
  function syncToolbarState(state){
    if(!bar)return;
    const visible=showWidget&&location.pathname.startsWith('/file/')&&state?.editorReady;
    bar.style.display=visible?'inline-flex':'none';
    if(!visible)return;
    const hasSide=hasSideLayout(state);
    btnLeft.dataset.remove=state.canRemove?'1':'0';
    for(const [button,available] of [[btnLeft,state.enabled||reuseView||state.canAdd],[btnHier,hasSide]]){
      button.disabled=!available;
      button.style.opacity=available?'1':'.35';
      button.style.cursor=available?'pointer':'default';
      if(!available)button.style.background='transparent';
    }
    setActive(btnLeft,!!state.enabled,RESTORE,ADD);
    setActive(btnHier,hasSide&&!!state.middle,SVG_HIER_MID,SVG_HIER_LEFT);
    setActive(btnExtra,!!state.detached,SVG_EXTRA_CLOSE,SVG_EXTRA_OPEN);
    updateToolbarLabels();
  }
  function refreshToolbar(){
    if(bar)requestAnimationFrame(()=>requestAnimationFrame(()=>syncToolbarState(sendToPage({op:'get'}))));
  }
  document.addEventListener(name+'-changed',refreshToolbar);
  function mountNavWidget(){
    if(!document.body||!chrome.runtime?.id)return;
    const inEditor=location.pathname.startsWith('/file/');
    if(!showWidget||!inEditor){
      if(bar){bar.remove();bar=btnLeft=btnHier=btnExtra=null;}
      return;
    }
    if(bar&&document.body.contains(bar))return;
    bar=document.createElement('div');
    bar.setAttribute('role','toolbar');
    bar.setAttribute('aria-label','Space Side');
    bar.style.cssText='position:fixed;top:45px;left:50%;transform:translateX(-50%);z-index:2147483644;display:none;align-items:center;gap:4px;padding:0;background:transparent;border:0';

    btnLeft=iconBtn(ADD,()=>{
      const cur=sendToPage({op:'get'});
      const action=cur.enabled
        ?{op:cur.canRemove?'removeLeft':'set',enabled:false}
        :reuseView?{op:'set',enabled:true,middle:cur.middle,width:cur.width}:{op:'addLeft'};
      syncToolbarState(sendToPage(action));
      refreshToolbar();
    });
    btnHier=iconBtn(SVG_HIER_LEFT,()=>{
      const cur=sendToPage({op:'get'});
      if(!hasSideLayout(cur))return syncToolbarState(cur);
      const nextMiddle=!cur.middle;
      const w=Number.isInteger(cur.width)?cur.width:600;
      const reply=sendToPage({op:'set',enabled:true,middle:nextMiddle,width:w});
      chrome.storage.local.set({layout:{width:w,middle:nextMiddle}});
      syncToolbarState(reply);
      refreshToolbar();
    });

    btnExtra=iconBtn(SVG_EXTRA_OPEN,()=>{
      const reply=sendToPage({op:'independent'});
      syncToolbarState(reply);
    });

    bar.append(btnLeft,btnHier,btnExtra);
    document.body.appendChild(bar);
    updateToolbarLabels();
    syncToolbarState(sendToPage({op:'get'}));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountNavWidget,{once:true});
  else mountNavWidget();
  let lastPath=location.pathname;
  setInterval(()=>{
    if(location.pathname!==lastPath){lastPath=location.pathname;mountNavWidget();}
    else if(showWidget&&location.pathname.startsWith('/file/')&&(!bar||!document.body?.contains(bar)))mountNavWidget();
    else if(bar&&document.body?.contains(bar))syncToolbarState(sendToPage({op:'get'}));
  },1500);
})();
