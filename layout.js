(() => {
  'use strict';
  const channel = 'rive-side-layout-571';
  let language='pl';
  const classes = Object.create(null);
  const required = ['bPR','bPQ','i9','ah','ll','aMT','fjI','hkV','amp','jJ','Kq','wY','buM','cuX','cuY','aG2','bPf','ajp','ew2','al6','aKu','d1','uq','bh6','d8T','aTX','aSJ','ag5','aU','hkU','hkP'];
  // Generated names in the published Dart builds. Keep the widget logic shared.
  const nextClasses={"bPR": "bRh", "bPQ": "bRg", "i9": "i3", "ah": "dK", "ll": "lp", "aMT": "aNN", "fjI": "fnd", "hkV": "hpq", "amp": "an2", "jJ": "jP", "Kq": "KH", "wY": "x7", "buM": "bw6", "cuX": "cwA", "cuY": "cwB", "aG2": "aGN", "bPf": "bQG", "ajp": "ak1", "ew2": "ezD", "al6": "alJ", "aKu": "aLi", "d1": "d1", "uq": "uB", "bh6": "big", "d8T": "db4", "aTX": "aUW", "aSJ": "aTH", "ag5": "agE", "aU": "aU", "hkU": "hpp", "hkP": "hpk"};
  const nextKeys={"gAB": "gAU", "bV": "aH", "lE": "lN", "sz3": "szl", "apK": "aqt", "b_g": "b0y", "fQ": "fJ", "Pa": "PI", "d_i": "d27", "adJ": "aej", "gah": "gae", "Py": "Q7", "SO": "Tk", "aF": "aP", "d_6": "d1W", "dWt": "dZS", "cY1": "d_N", "b9": "bd", "a5J": "a6d", "cLC": "cOb", "cWy": "cZi", "sMW": "sNk", "sMX": "sNl", "sT9": "sTF", "sTa": "sTG"};
  const gh2Classes={"bPR":"bSe","bPQ":"bSd","i9":"i6","ah":"dL","ll":"lr","aMT":"aOp","fjI":"fp_","hkV":"hrm","amp":"anh","jJ":"jS","Kq":"KQ","wY":"xa","buM":"bwY","cuX":"cxK","cuY":"cxL","aG2":"aHb","bPf":"bRD","ajp":"akg","ew2":"eBh","al6":"alY","aKu":"aLU","d1":"d_","uq":"uC","bh6":"bj0","d8T":"dcj","aTX":"aVz","aSJ":"aUk","ag5":"agU","aU":"aU","hkU":"hrl","hkP":"hrg"};
  const gh2Keys={"gAB":"gB1","bV":"aI","lE":"lS","sz3":"szv","apK":"aqK","b_g":"b11","fQ":"fH","Pa":"PH","d_i":"d3l","adJ":"aet","gah":"gae","Py":"Q7","SO":"Tm","aF":"aP","d_6":"d39","dWt":"e19","cY1":"d11","b9":"bd","a5J":"a6k","cLC":"cPo","cWy":"d_w","sMW":"sNm","sMX":"sNn","sT9":"sTG","sTa":"sTH"};
  const same=names=>Object.fromEntries(names.map(k=>[k,k]));
  const builds={
    '571':{
      modern:false,classes:same(required),keys:same(Object.keys(nextKeys)),
      grip:'c7E',highlight:'hbh',unhighlight:'hbi',splitLeft:'hlU',
      setX:'sMW',setY:'sMX',zoomBounds:'ga0D',setZoom:'aIn',
      createLeaf:'aIO',moveTab:'f65',focusLeaf:'srp',closePane:'dHM',clearKeys:'fw',
      track:'a8',togglePlay:'ber',play:'Y2',playingFlag:'N',
      removeNode:'ewu',hover:'awG',cancelTimer:'bS',
      viewportCheck:'A.iD6(',renderNode:'bfr',layoutNode:'a6l'
    },
    'gh1-2':{
      modern:true,classes:nextClasses,keys:nextKeys,
      grip:'c98',highlight:'hfp',unhighlight:'hfq',splitLeft:'hqp',
      tipManager:'Ut',tooltip:'bii',surface:'a4M',
      setX:'sNk',setY:'sNl',zoomBounds:'ga18',setZoom:'aJy',
      createLeaf:'aK_',moveTab:'fac',focusLeaf:'sqG',closePane:'dKV',clearKeys:'fs',
      track:'bu',togglePlay:'bfR',play:'YD',playingFlag:'M',
      removeNode:'eAi',hover:'axv',cancelTimer:'c0',
      bindSurface:'Gy',initSurface:'ac3',showTip:'ez2',tipSchedule:'B5',tipDisplay:'cCa',tipHide:'xY',
      viewportCheck:'A.iIz(',renderNode:'bgR',layoutNode:'a6Q'
    },
    'gh2-1':{
      modern:true,classes:gh2Classes,keys:gh2Keys,
      grip:'cag',highlight:'hhl',unhighlight:'hhm',splitLeft:'hsl',
      tipManager:'UI',tooltip:'bj2',surface:'a50',
      setX:'sNm',setY:'sNn',zoomBounds:'ga1d',setZoom:'aJP',
      createLeaf:'aKg',moveTab:'fcZ',focusLeaf:'sqP',closePane:'dN5',clearKeys:'ft',
      track:'bt',togglePlay:'bgu',play:'YD',playingFlag:'M',
      removeNode:'eD2',hover:'axL',cancelTimer:'c_',
      bindSurface:'GF',initSurface:'acc',showTip:'eDA',tipSchedule:'Bd',tipDisplay:'cDk',tipHide:'y5',
      viewportCheck:'A.iKQ(',renderNode:'bhu',layoutNode:'a6X'
    }
  };
  let buildId='',entry='',modern=false,cfg=builds['571'],ids=cfg.classes,keys=cfg.keys,lookup;
  const configs = new WeakMap(), stages = new WeakMap(), shellRows = new WeakMap();
  let context, enabled = false, width = 600, status = 'loading', actual = 0, lastBoxWidth = 0, editorLeftX = 0;
  let leftOnly = false, timelineFullHeight = false, timelineTargetHeight = 0;
  let lastAmpState = null, cachedRow = null, resizeTemplate = null, splitListTemplate = null, suppressAutoLeft = false;
  let middle=false,outer,model,keyboard;
  const panels=new WeakMap();
  function editorRoot(){
    try{return model?.[keys.gAB](0);}catch{return null;}
  }
  function rootNow(){
    const root=editorRoot();
    return supportedSplit(root)?root:null;
  }
  let installed = false;
  let detached=null, issue='';
  // Rive keeps a moved viewport's artboard fixed in screen space (camera cWy).
  // For layout changes made here, keep the scene point at the view centre instead.
  let anchor='center',designAnchor='center',pendingTimer;
  const cameras=new Set(),tracked=new WeakSet(),patched=new WeakSet(),pending=new Map();
  function watchCamera(camera){
    if(!camera||typeof camera!=='object')return;
    if(!tracked.has(camera)){tracked.add(camera);cameras.add(new WeakRef(camera));}
    const proto=Object.getPrototypeOf(camera),origin=proto?.[keys.cWy];
    if(!proto||patched.has(proto)||typeof origin!=='function')return;
    patched.add(proto);
    proto[keys.cWy]=function(...args){
      const result=origin.apply(this,args);
      if(pending.size)try{settle(this);}catch(error){pending.delete(this);console.warn('Space Side: view anchor',error);}
      return result;
    };
  }
  function snapshot(mode=anchor){
    pending.clear();
    clearTimeout(pendingTimer);
    if(mode==='rive')return;
    for(const ref of cameras){
      const camera=ref.deref();
      if(!camera){cameras.delete(ref);continue;}
      const size=camera.w,f=camera.f?.a,e=camera.e?.a;
      if(!(size?.a>0&&size.b>0)||!f||!e)continue;
      if(camera===detached?.camera)continue;
      pending.set(camera,{mode,w:size.a,h:size.b,f:[f[4],f[5]],e:[e[4],e[5]]});
    }
    // A view that is not painted again keeps Rive's behaviour.
    if(pending.size)pendingTimer=setTimeout(()=>pending.clear(),1500);
  }
  function invert(target,m){
    const det=m[0]*m[3]-m[1]*m[2];
    if(!target||!det)return;
    const k=1/det;
    target[0]=m[3]*k;target[1]=-m[1]*k;target[2]=-m[2]*k;target[3]=m[0]*k;
    target[4]=(m[2]*m[5]-m[3]*m[4])*k;target[5]=(m[1]*m[4]-m[0]*m[5])*k;
  }
  function settle(camera){
    const before=pending.get(camera),size=camera.w;
    if(!before||!(size?.a>0&&size.b>0))return;
    pending.delete(camera);
    if(before.mode==='fit'&&typeof camera[keys.b_g]==='function'){camera[keys.b_g]();return;}
    if(size.a===before.w&&size.b===before.h&&camera.f.a[4]===before.f[0]&&camera.f.a[5]===before.f[1])return;
    const dx=(size.a-before.w)/2,dy=(size.b-before.h)/2;
    // Same matrices as Rive's fit: displayed (f), target (e) and its inverse (r).
    camera[keys.sMW](before.f[0]+dx);camera[keys.sMX](before.f[1]+dy);
    camera[keys.sT9](before.e[0]+dx);camera[keys.sTa](before.e[1]+dy);
    invert(camera.r?.a,camera.e.a);
  }
  function rebuild(mode){
    snapshot(mode);
    try {(outer||context)?.[keys.lE]();} catch {status='refresh';}
  }
  function dock(render=true){
    const d=detached;
    if(!d)return;
    detached=null;
    status=enabled?'waiting':'off';
    clearInterval(d.timer);
    d.reset?.();
    // Reclaim the canvas while its owner document is still alive.
    const canvas=d.texture?.f;
    if(canvas && canvas.ownerDocument!==document){
      try{document.adoptNode(canvas);}catch(error){console.warn('Space Side: canvas return',error);}
    }
    if(!d.win.closed)d.win.close();
    issue='';
    if(render)rebuild();
    // Let Flutter unmount the ViewAnchor before disposing its engine view.
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      try{new classes.cuY(null).$1(d.id);}catch{issue='cleanup';}
      release(d.texture);
    }));
  }
  function scheduleDock(){
    const d=detached;
    if(d)queueMicrotask(()=>{if(detached===d)dock();});
  }
  function fallback(){
    enabled=false;
    status='unsupported';
    queueMicrotask(()=>{
      if(status!=='unsupported')return;
      dock(false);
      enabled=false;
      issue='unsupported';
      rebuild();
    });
  }
  function release(texture){
    if(!texture)return;
    try{
      texture.f.remove();
      // The engine pools renderer canvases. Return ours to the live document.
      if(texture.f.ownerDocument!==document)document.adoptNode(texture.f);
      texture.v();
    }catch(error){issue='cleanup';console.warn('Space Side: renderer cleanup',error);}
  }
  const popupWidgets=new WeakSet();
  function popupStage(d,stack,stage){
    const C=classes;
    // Same composition as Rive 571's d8T. Both children need tight bounds.
    // aKu attaches the native canvas and establishes the coordinator's
    // reference box for stage-to-renderer coordinate conversions.
    const fill=child=>new C.uq(0,0,0,0,null,null,child,null);
    const kids=list(stack.c,fill(new C.aKu(d.texture,null)),fill(stage));
    const layers=new C.d1(stack.e,stack.f,stack.r,stack.w,kids,null);
    const widget=new C.al6(d.texture,d.win.devicePixelRatio,layers,null);
    popupWidgets.add(widget);
    return widget;
  }
  // Leave the entire Space gesture to Rive in the main window. Its key-up
  // handler needs to see the pointer sequence to distinguish pan from play.
  // A native middle drag starts an editor-wide tool and changes its cursor
  // overlay. The popup has its own FlutterView without the editor's overlay.
  // Apply the same translation to its camera, in local CSS pixels, instead.
  function installPan(d,host){
    const win=d.win;
    const setX=cfg.setX,setY=cfg.setY;
    let pan=null;
    const consume=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();};
    function finish(){
      if(!pan)return;
      const {id,cursor}=pan;
      pan=null;
      host.style.cursor=cursor;
      if(host.hasPointerCapture(id))host.releasePointerCapture(id);
    }
    function move(e){
      const {stage,camera}=d;
      if(detached!==d||!camera||camera!==pan.camera||stage!==pan.stage)return;
      const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
      pan.x=e.clientX;pan.y=e.clientY;
      if(!dx&&!dy)return;
      const m=camera.f?.a;
      if(!m||!Number.isFinite(m[4]+dx)||!Number.isFinite(m[5]+dy)||
         typeof camera[setX]!=='function'||typeof camera[setY]!=='function')return;
      camera[setX](m[4]+dx);
      camera[setY](m[5]+dy);
      stage[keys.fQ]();stage[keys.Pa]();
    }
    win.addEventListener('pointerdown',e=>{
      const hand=e.button===0&&d.space;
      if((!hand&&e.button!==1)||!host.contains(e.target)||e.clientY<30)return;
      if(hand)d.space.used=true;
      consume(e);
      finish();
      pan={id:e.pointerId,mask:hand?1:4,x:e.clientX,y:e.clientY,camera:d.camera,stage:d.stage,cursor:host.style.cursor};
      host.style.cursor='grabbing';
      try{host.setPointerCapture(e.pointerId);}catch{/* Window listeners still handle local moves. */}
      if(d.stage&&d.camera)d.stage[keys.sz3](d.camera);
    },true);
    for(const type of ['pointermove','pointerup','pointercancel','lostpointercapture']){
      win.addEventListener(type,e=>{
        if(!pan||e.pointerId!==pan.id)return;
        consume(e);
        if(type==='pointerup'||(type==='pointermove'&&(e.buttons&pan.mask)))move(e);
        if(type!=='pointermove'||!(e.buttons&pan.mask))finish();
      },true);
    }
    win.addEventListener('auxclick',e=>{if(e.button===1&&host.contains(e.target))consume(e);},true);
    win.addEventListener('blur',finish);
    d.endPan=finish;
  }
  function cameraTools(d){
    const win=d.win,doc=win.document;
    const bar=doc.createElement('div');
    bar.style.cssText='position:fixed;top:0;right:0;height:30px;background:#202020;display:flex;align-items:center;gap:3px;padding:0 6px;z-index:10;font:12px system-ui;color:#eee';
    const zoom=(factor,x,y)=>{
      const c=d.camera,s=d.stage;
      if(!c||!s||!Number.isFinite(factor)||factor<=0)return;
      s[keys.sz3](c);
      const m=c.e?.a,scale=c.cx;
      if(!m||!(scale>0))return;
      const bounds=s[cfg.zoomBounds]();
      const next=Math.min(bounds.b,Math.max(bounds.a,factor));
      x??=win.innerWidth/2;y??=(win.innerHeight-30)/2;
      // Commit the displayed and target matrices together, including during a burst.
      const k=next/scale;
      s[cfg.setZoom](next,x+(m[4]-x)*k,y+(m[5]-y)*k,c);
      s[keys.Pa]();
      d.update();
    };
    d.fit=()=>{
      if(!d.camera)return;
      d.stage[keys.sz3](d.camera);
      // Rive may retain the main editor's bounds when focus changes.
      const camera=d.camera,old=camera.w;
      camera.w=new classes.aU(win.innerWidth,Math.max(1,win.innerHeight-30));
      try{camera[keys.b_g]();}finally{camera.w=old;}
      d.stage[keys.fQ]();d.stage[keys.Pa]();
      d.update();
    };
    function button(label,fn){
      const b=doc.createElement('button');
      b.textContent=label;b.style.cssText='font:inherit;color:inherit;background:#333;border:0;border-radius:3px;height:23px;cursor:pointer;padding:0 8px';
      b.onclick=()=>{b.blur();fn();};bar.append(b);return b;
    }
    const minus=button('−',()=>zoom(d.camera?.cx/1.2));
    const input=doc.createElement('input');
    input.type='number';input.min='1';input.max='6400';input.setAttribute('aria-label','Zoom (%)');
    input.style.cssText='background:#141414;color:white;width:54px;border:0;padding:4px;text-align:right';
    let cancel=false;
    input.onkeydown=e=>{
      if(e.key==='Enter'||e.key==='Escape'){
        e.preventDefault();cancel=e.key==='Escape';input.blur();
      }
    };
    input.onblur=()=>{
      if(!cancel&&input.value!==''&&input.checkValidity()&&input.valueAsNumber!==lastZoom)
        zoom(input.valueAsNumber/100);
      cancel=false;lastZoom=null;d.update();
    };
    bar.append(input,'%');
    const plus=button('+',()=>zoom(d.camera?.cx*1.2));
    const fit=button('',d.fit),dockButton=button('',dock);
    d.translate=()=>{
      const en=language==='en';
      doc.documentElement.lang=language;
      doc.title='Space Side · '+(en?'Extra window':'Dodatkowe okno');
      fit.textContent=en?'Fit':'Dopasuj';
      dockButton.textContent=en?'Close window':'Zamknij okno';
      minus.title=en?'Zoom out':'Pomniejsz';
      plus.title=en?'Zoom in':'Powiększ';
      fit.title=fit.textContent+' (F)';
      dockButton.title=dockButton.textContent+' (Ctrl + Shift + F9)';
    };
    d.translate();
    doc.body.append(bar);
    // Paint may run every frame. Only touch the DOM for a changed percentage.
    let lastZoom=null;
    d.update=()=>{
      if(!d.camera||detached!==d)return;
      const percent=Math.round(d.camera.cx*100);
      if(!Number.isFinite(percent)||percent===lastZoom||doc.activeElement===input)return;
      lastZoom=percent;input.value=String(percent);
    };
    win.addEventListener('wheel',e=>{
      if(!e.ctrlKey)return;
      e.preventDefault();e.stopImmediatePropagation();
      if(bar.contains(e.target)||!d.camera)return;
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?win.innerHeight:1);
      zoom(d.camera.cx*Math.exp(-Math.max(-500,Math.min(500,delta))*.0018),e.clientX,e.clientY-30);
    },{capture:true,passive:false});
  }
  function firstLeaf(node){
    let cur=node;
    while(cur&&!(cur instanceof classes.wY)&&Array.isArray(cur.e)&&cur.e.length)cur=cur.e[0];
    return cur instanceof classes.wY?cur:null;
  }
  function detach(){
    if(detached){dock();return;}
    const source=firstLeaf(editorRoot());
    if(!installed||!source){issue='split';return;}
    const C=classes;
    const win=window.open('','_blank','popup=yes,width=920,height=720,resizable=yes');
    if(!win){issue='blocked';return;}
    let id,view,texture;
    try{
      const doc=win.document;
      doc.title='Space Side · Dodatkowe okno';
      doc.body.style.cssText='margin:0;overflow:hidden;background:#191a1f';
      const host=document.createElement('div');
      host.style.cssText='position:fixed;inset:0;overflow:hidden';
      doc.body.appendChild(host);
      const d={win,keepLayout:true,leaf:source[cfg.createLeaf](null)};
      installPan(d,host);
      // Dart's addView returns an id. Retain the matching FlutterView object
      // only during synchronous registration of this specific host.
      const manager=C.buM.prototype;
      const register=manager[keys.d_i];
      manager[keys.d_i]=function(candidate,options){
        if(options?.hostElement===host)view=candidate;
        return register.call(this,candidate,options);
      };
      try{id=new C.cuX(null).$1({hostElement:host});}
      finally{manager[keys.d_i]=register;}
      if(!view||view.a!==id||!id||!host.querySelector('flutter-view'))throw Error('Missing view');
      texture=new C.ew2().$0();
      if(!texture?.f || texture.ax)throw Error('Rive renderer unavailable');
      // A context created in the temporary document can be lost when it
      // closes, even after the engine has pooled its canvas in the editor.
      if(modern&&!texture.at&&!texture.c&&typeof texture[cfg.initSurface]==='function'&&!texture[cfg.initSurface]())
        throw Error('Rive WebGL unavailable');
      Object.assign(d,{view,id,texture});
      detached=d;
      cameraTools(d);
      win.addEventListener('keydown',shortcut,true);
      // Rive tracks its own modifier state on the original Window.
      const down=new Map();
      const typing=e=>e.isComposing||e.target?.isContentEditable||
        /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName);
      function forward(type,e){
        const {key,code,location,ctrlKey,metaKey,shiftKey,altKey,repeat,keyCode}=e;
        if(type==='keydown')down.set(code,e);else down.delete(code);
        const target=document.querySelector('flutter-view')||document.body;
        if(type==='keydown'&&!e.repeat){
          target.dispatchEvent(new FocusEvent('focusin',{bubbles:true,composed:true,view:window}));
        }
        return target.dispatchEvent(new KeyboardEvent(type,{view:window,bubbles:true,
          cancelable:true,composed:true,key,code,location,ctrlKey,metaKey,shiftKey,
          altKey,repeat,keyCode,which:keyCode}));
      }
      const focus=()=>{
        if(detached!==d||!d.stage||!d.camera)return;
        window.dispatchEvent(new FocusEvent('focus',{view:window}));
        keyboard?.p1?.[cfg.clearKeys]?.();
        d.stage[keys.sz3](d.camera);
      };
      win.addEventListener('pointerdown',focus,true);
      // The application shortcut focus tree belongs to the primary Flutter view.
      host.addEventListener('focusin',e=>e.stopPropagation(),true);
      host.addEventListener('focusout',e=>e.stopPropagation(),true);
      win.addEventListener('pointerup',()=>queueMicrotask(()=>{
        if(detached===d)document.querySelector('flutter-view')?.dispatchEvent(
          new FocusEvent('focusin',{bubbles:true,composed:true,view:window}));
      }),true);
      function reset(){
        d.space=null;
        d.endPan();
        for(const {key,code,location,keyCode} of [...down.values()].reverse())
          forward('keyup',{key,code,location,keyCode});
      }
      d.reset=reset;
      win.addEventListener('focus',focus);
      win.addEventListener('blur',reset);
      for(const type of ['keydown','keyup'])win.addEventListener(type,e=>{
        if(detached!==d)return;
        if(type==='keyup'){
          if(e.code==='Space'&&d.space){
            const tap=d.space;
            d.space=null;
            e.preventDefault();e.stopImmediatePropagation();
            if(!tap.used&&!typing(e)&&d.stage===tap.scene)tap.play();
            return;
          }
          if(down.has(e.code)){e.stopImmediatePropagation();forward(type,e);}
          return;
        }
        if(typing(e)||e.target?.closest?.('button')||e.defaultPrevented)return;
        if(e.code==='Space'&&d.space){e.preventDefault();e.stopImmediatePropagation();return;}
        if(e.code==='KeyF'&&!typing(e)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
          e.preventDefault();if(type==='keydown')d.fit();return;
        }
        // Invoke the same editor commands as the stage and history shortcuts.
        // Flutter routes shortcuts by active view even for synthetic key events.
        const scene=d.stage,editor=scene?.b;
        if(e.code==='Space'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
          const track=editor?.[cfg.track]?.a;
          const toggle=cfg.togglePlay,play=cfg.play;
          if(scene){
            e.preventDefault();e.stopImmediatePropagation();
            if(!e.repeat)d.space={scene,used:false,play(){
              if(editor?.[cfg.track]?.a!==track||editor?.at?.a?.[cfg.playingFlag])return;
              if(typeof track?.[toggle]!=='function'&&typeof track?.[play]!=='function'){
                forward('keydown',e);forward('keyup',e);return;
              }
              if(typeof track[toggle]==='function')track[toggle](!track.ay.gn(0));
              else {track.ry=false;track[play](!track.Q.gn(0));}
            }};
            return;
          }
        }
        const directions=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
        const dir=directions.indexOf(e.code);
        if(!typing(e)&&!e.altKey&&scene&&dir>=0&&!e.ctrlKey&&!e.metaKey&&typeof scene[keys.adJ]==='function'){
          e.preventDefault();e.stopImmediatePropagation();
          if(type==='keydown'&&scene.c?.a && !(scene.c.a[keys.gah]?.(0) ?? scene.c.a.length===0)){
            scene[keys.sz3](d.camera);
            scene[keys.adJ](new C.ag5(dir,e.code.slice(5).toLowerCase()),e.shiftKey?10:1);
          }
          return;
        }
        if(!typing(e)&&!e.altKey&&(e.ctrlKey||e.metaKey)&&['KeyZ','KeyY'].includes(e.code)&&
           typeof editor?.Q?.[keys.Py]==='function'&&typeof editor.Q[keys.SO]==='function'){
          e.preventDefault();e.stopImmediatePropagation();
          if(type==='keydown'&&!e.repeat){
            const changed=e.shiftKey||e.code==='KeyY'?editor.Q[keys.SO]():editor.Q[keys.Py]();
            if(changed)editor[keys.aF]?.[keys.d_6]();
          }
          return;
        }
        e.stopImmediatePropagation();
        const accepted=forward(type,e);
        if(!accepted||e.code==='Tab'||e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();
      },true);
      console.info('Space Side 0.8.10: viewport attached');
      let scale=win.devicePixelRatio;
      win.addEventListener('resize',()=>{
        if(detached!==d)return;
        view[keys.dWt](null);
        if(scale!==win.devicePixelRatio){scale=win.devicePixelRatio;rebuild();}
      });
      issue='';
      const close=()=>{if(detached===d)dock();};
      win.addEventListener('pagehide',close,{once:true});
      // pagehide is primary. Poll only as a fallback for a lost window.
      d.timer=setInterval(()=>{if(win.closed)close();},2000);
      rebuild();
      if(status==='refresh')throw Error('Missing editor context');
    }catch(error){
      if(detached?.win===win){
        const d=detached;
        detached=null;clearInterval(d.timer);d.reset?.();
        status=enabled?'waiting':'off';
        rebuild();
      }
      if(id)try{new C.cuY(null).$1(id);}catch{}
      release(texture);
      win.close();issue='failed';console.warn('Space Side: could not create Flutter view',error);
    }
  }
  function shortcut(e){
    if(e.ctrlKey&&e.shiftKey&&e.code==='F8'&&!e.repeat&&installed){
      e.preventDefault();e.stopPropagation();
      enabled=!enabled||middle!==e.altKey;middle=e.altKey;if(!enabled){leftOnly=false;addedSide=null;}issue='';status=enabled?'waiting':'off';rebuild();return;
    }
    if(e.ctrlKey&&e.shiftKey&&e.code==='F9'&&!e.repeat&&installed){
      e.preventDefault();e.stopPropagation();detach();
    }
  }
  window.addEventListener('keydown',shortcut,true);
  // Native Rive tab-drag integration:
  // `model?.b?.r?.a` is non-null ONLY while the user is actively dragging a Space tab,
  // holding `{ a: sourceLeaf (C.wY), b: draggedTab }`.
  let edgeGuide=null;
  function clearEdgeDrag(){
    if(edgeGuide){edgeGuide.remove();edgeGuide=null;}
  }
  function activeTabDrag(){
    const payload=model?.b?.r?.a;
    return payload&&classes.wY&&payload.a instanceof classes.wY&&payload.b?payload:null;
  }
  function edgeX(){
    if(editorLeftX>0&&editorLeftX<window.innerWidth-200)return Math.round(editorLeftX);
    if(lastBoxWidth>0&&window.innerWidth>lastBoxWidth)
      return Math.max(180,Math.min(440,Math.round((window.innerWidth-lastBoxWidth)/2)));
    return 272;
  }
  function inLeftEdgeZone(x,y){
    if(!installed||enabled||!editorRoot())return false;
    const ex=edgeX();
    return Math.abs(x-ex)<=40&&y>=76&&y<=window.innerHeight-32;
  }
  function canMoveAboveTimeline(payload){
    if(!installed||!enabled||!payload)return false;
    const root=editorRoot();
    if(!root||!(leftOnly||root instanceof classes.wY))return false;
    const multiViews=!(root instanceof classes.wY);
    const multiTabs=(payload.a?.ay?.a?.a?.a||0)>1;
    return multiViews||multiTabs;
  }
  function inAboveTimelineZone(x,y,payload){
    if(!canMoveAboveTimeline(payload))return false;
    const splitX=edgeX()+(actual||width);
    const rightEnd=Math.max(splitX+80,window.innerWidth-edgeX());
    return x>=splitX+16&&x<=rightEnd&&y>=76&&y<=window.innerHeight*0.65;
  }
  let addedSide=null;
  const editorStates=new WeakMap();
  function stateFor(root){
    if(!installed||!root)return null;
    // Other split widgets also run the builder and can overwrite lastAmpState.
    return [firstLeaf(root)?.f?.a,editorStates.get(root),lastAmpState]
      .find(st=>st?.c&&st.d===root);
  }
  function removeLeft(){
    const root=rootNow(),leaf=root?.e[0],st=stateFor(root);
    if(!enabled||!st||!leaf||leaf!==addedSide||leftOnly||leaf.ay?.a?.a?.a>1)return;
    const next=firstLeaf(root.e[1]);
    if(!next)return;
    model?.[cfg.focusLeaf]?.(next);
    st[cfg.closePane](leaf);
    addedSide=null;
  }
  function addLeft(){
    const root=editorRoot(),st=stateFor(root);
    if(!installed||enabled||!root||!st?.c||st.d!==root||!classes.splitLeft)return;
    const source=firstLeaf(root);
    if(!source)return;
    suppressAutoLeft=true;
    try{
      if(root===source){
        // Use the editor's Split Left command so Rive creates its typed root.
        const action=new classes.splitLeft({a:{e:{a:st,b:source}}});
        if(!action.$0())return;
      }else{
        // Keep all existing divisions in the right column.
        const leaf=source[cfg.createLeaf](null);
        const group=new classes.Kq(list(root.e,leaf,root),1,null);
        leaf.d=root.d=group;
        leaf.a=root.a=.5;
        st.d=group;
        st.a.x.$1(group);
        st.a.w.$0();
      }
      addedSide=firstLeaf(st.d);
      enabled=true;leftOnly=false;issue='';status='waiting';
      rebuild();
    }finally{ suppressAutoLeft=false; }
  }
  function moveTabToRootSide(payload,toLeft){
    const src=payload?.a,tab=payload?.b,st=src?.f?.a||lastAmpState,oldRoot=editorRoot();
    if(!st||st.c==null||!oldRoot||!(src instanceof classes.wY)||!tab)return false;
    const onlySingleTab=oldRoot===src&&(src.ay?.a?.a?.a||0)<=1;
    if(onlySingleTab){
      if(!toLeft)return false;
      enabled=true;leftOnly=false;issue='';status='waiting';rebuild();
      return true;
    }
    const createLeaf=cfg.createLeaf;
    const moveTab=cfg.moveTab;
    const focusLeaf=cfg.focusLeaf;
    if(typeof src[createLeaf]!=='function'||typeof src[moveTab]!=='function')return false;
    suppressAutoLeft=true;
    try{
      const newLeaf=src[createLeaf](null);
      if(oldRoot instanceof classes.Kq&&Array.isArray(oldRoot.e)){
        if(toLeft)oldRoot.e.unshift(newLeaf);
        else oldRoot.e.push(newLeaf);
        newLeaf.d=oldRoot;
        const share=1/oldRoot.e.length;
        for(const child of oldRoot.e)child.a=share;
      }else{
        const pair=toLeft?[newLeaf,oldRoot]:[oldRoot,newLeaf];
        const kids=splitListTemplate?list(splitListTemplate,...pair):pair;
        const group=new classes.Kq(kids,1,null);
        oldRoot.d=group;oldRoot.a=0.5;
        newLeaf.d=group;newLeaf.a=0.5;
        st.d=group;
        st.a?.x?.$1(group);
      }
      newLeaf[moveTab](tab,src);
      model?.[focusLeaf]?.(newLeaf);
      enabled=true;
      leftOnly=false;
      timelineFullHeight=false;
      issue='';
      status='waiting';
      st.a?.w?.$0();
      rebuild();
      return true;
    }catch(err){
      console.warn('Space Side: tab dock failed',err);
      return false;
    }finally{
      suppressAutoLeft=false;
    }
  }
  window.addEventListener('pointermove',e=>{
    const payload=activeTabDrag();
    if(!payload||!(e.buttons&1)){clearEdgeDrag();return;}
    const overRight=inAboveTimelineZone(e.clientX,e.clientY,payload);
    const overLeft=!overRight&&inLeftEdgeZone(e.clientX,e.clientY);
    if(overRight){
      if(!edgeGuide){edgeGuide=document.createElement('div');document.body.appendChild(edgeGuide);}
      const splitX=edgeX()+(actual||width);
      const rightW=Math.max(120,(lastBoxWidth||window.innerWidth-edgeX()*2)-(actual||width));
      edgeGuide.style.cssText=`position:fixed;top:76px;left:${splitX+4}px;width:${rightW-8}px;height:42%;border-radius:6px;background:rgba(134,239,209,.12);border:2px dashed #86efd1;pointer-events:none;z-index:2147483647`;
    }else if(overLeft){
      if(!edgeGuide){edgeGuide=document.createElement('div');document.body.appendChild(edgeGuide);}
      edgeGuide.style.cssText=`position:fixed;top:76px;bottom:32px;left:${edgeX()-2}px;width:4px;border-radius:2px;background:#86efd1;box-shadow:0 0 12px rgba(134,239,209,.85);pointer-events:none;z-index:2147483647`;
    }else{
      clearEdgeDrag();
    }
  },true);
  window.addEventListener('pointerup',e=>{
    const payload=activeTabDrag();
    const hasGuide=!!edgeGuide;
    clearEdgeDrag();
    if(!payload||!hasGuide||!installed)return;
    const overRight=inAboveTimelineZone(e.clientX,e.clientY,payload);
    const overLeft=!overRight&&inLeftEdgeZone(e.clientX,e.clientY);
    if(!overRight&&!overLeft)return;
    // Prevent Rive's underlying DragTarget (if overlapping the edge) from firing a duplicate split.
    if(model?.b)model.b.z=null;
    queueMicrotask(()=>moveTabToRootSide(payload,overLeft));
  },true);
  window.addEventListener('pointercancel',clearEdgeDrag,true);
  window.addEventListener('blur',clearEdgeDrag);
  window.addEventListener('pagehide',()=>{if(detached)detached.win.close();});
  function notify(){
    const cur=editorRoot();
    const mounted=stateFor(cur);
    const hasView=!!cur;
    const isSingle=hasView&&!rootNow();
    document.dispatchEvent(new CustomEvent(channel+'-reply', {
      detail: JSON.stringify({buildId,middle,canRemove:!!(enabled&&addedSide&&cur?.e?.[0]===addedSide&&!leftOnly&&!(addedSide.ay?.a?.a?.a>1)),editorReady:!!mounted,canAdd:!!(classes.splitLeft&&mounted),ready:!!rootNow(),single:isSingle||(enabled&&leftOnly),independent:!!detached?.keepLayout,grouped:!!rootNow()?.e[0]?.e?.length,enabled,width,status,actual,detached:!!detached,count:rootNow()?.e.length||(hasView?1:0),issue})
    }));
  }
  document.addEventListener(channel, event => {
    let v;
    try { v = JSON.parse(event.detail); } catch { return; }
    if(v?.op==='language'){
      language=v.lang==='en'?'en':'pl';
      if(detached&&!detached.win.closed)detached.translate?.();
      return;
    }
    // Saved panel choices. They wait for the next layout and never relayout an active one.
    if(v?.op==='prefs'){
      if(!enabled&&!detached){
        if(Number.isInteger(v.width)&&v.width>=200&&v.width<=2400)width=v.width;
        if(typeof v.middle==='boolean')middle=v.middle;
      }
      return;
    }
    if(v?.op==='anchor'||v?.op==='designAnchor'){
      const mode=['center','fit','rive'].includes(v.mode)?v.mode:'center';
      if(v.op==='designAnchor')designAnchor=mode;
      else {
        anchor=mode;
        if(anchor==='rive')pending.clear();
      }
      return;
    }
    if(v?.op==='addLeft')addLeft();
    if(v?.op==='removeLeft'){removeLeft();v={op:'set',enabled:false};}
    if(v?.op==='toggleWindow'||v?.op==='independent'){
      detach();
    }
    if(v?.op==='set'&&installed&&v.enabled===false){
      addedSide=null;
      enabled=false;leftOnly=false;timelineFullHeight=false;timelineTargetHeight=0;actual=0;status='off';issue='';rebuild();
    }else if(v?.op==='set'&&installed&&v.enabled===true&&Number.isInteger(v.width)&&v.width>=200&&v.width<=2400){
      issue='';
      middle=!!v.middle; width=v.width; enabled=v.enabled; actual=0;
      status=enabled?'waiting':'off';
      rebuild();
    }
    notify();
  });
  // Dart lists carry runtime type information under a symbol. Keep it when
  // creating a fresh list so widgets retained by Flutter never change in place.
  function list(template, ...items){
    for(const key of Object.getOwnPropertySymbols(template))
      Object.defineProperty(items,key,Object.getOwnPropertyDescriptor(template,key));
    return items;
  }
  function column(c,kids){
    return new classes.ll(c.e,c.f,c.r,c.w,c.x,c.y,c.z,c.as,kids,null);
  }
  function expanded(model,child){return new classes.i9(1,model.r,child,null);}
  function supportedSplit(root){
    return !!classes.Kq && !!classes.wY && root instanceof classes.Kq && root.e?.length>=2 && (root.e[0] instanceof classes.wY || root.e[0]?.e?.length>=2);
  }
  function install(){
    const C=classes;
    // Keep Rive's own hit regions and paint, skip the delayed hover timer.
    const hover=cfg.hover,grip=C.grip?.prototype;
    if(typeof grip?.L==='function'){
      const origGripL=grip.L;
      grip.L=function(a){
        const w=this.a;
        if(w&&!w.__spaceSide&&w.as==null&&w.r?.b==='end'&&w.f?.b==='horizontal'&&typeof w.CW?.$2==='function'){
          resizeTemplate=w;
        }
        return origGripL.call(this,a);
      };
    }
    if(typeof grip?.[hover]==='function'&&C.highlight&&C.unhighlight){
      const original=grip[hover];
      grip[hover]=function(ctx){
        if(!this.c||!editorRoot())return original.call(this,ctx);
        if(this.Q){this.Q[cfg.cancelTimer](0);this.Q=null;}
        const active=!!(this.r||this.w);
        if(active!==this.x)this.a5(new (active?C.highlight:C.unhighlight)(this));
      };
    }
    const nativeClose=C.hkP.prototype.$0;
    C.hkP.prototype.$0=function(){
      const r=this.a?.d;
      const activeSide=!suppressAutoLeft&&enabled&&!leftOnly&&(!detached||detached.keepLayout)&&r instanceof C.Kq;
      const closingOnlyRight=activeSide&&r.e?.length===2&&this.b===r.e[1];
      const closingOnlyLeft=activeSide&&r.e?.length>=2&&this.b===r.e[0];
      const result=nativeClose.call(this);
      requestAnimationFrame(()=>document.dispatchEvent(new Event(channel+'-changed')));
      if(closingOnlyLeft){
        enabled=false;leftOnly=false;timelineFullHeight=false;timelineTargetHeight=0;status='off';
        queueMicrotask(rebuild);
      }else if(closingOnlyRight&&!(this.a?.d instanceof C.wY)){
        leftOnly=true;
      }
      return result;
    };
    const nativeSplit=C.hkU.prototype.$0;
    C.hkU.prototype.$0=function(){
      const root=rootNow(),target=this.c;
      const keepLeftOnly=!suppressAutoLeft&&enabled&&(!detached||detached.keepLayout)&&
        (leftOnly||editorRoot() instanceof C.wY);
      const sideLayout=enabled&&!leftOnly&&(!detached||detached.keepLayout)&&root;
      let firstView=root?.e[0];
      while(firstView?.e?.length)firstView=firstView.e[0];
      const local=sideLayout&&root.e[0]===target;
      const share=local?target.a:0;
      const movingTab=this.e!=null;
      const result=nativeSplit.call(this);
      if(keepLeftOnly){
        leftOnly=true;
        return result;
      }
      if(!sideLayout)return result;
      const added=this.a.a;
      if(!added)return result;
      const parent=added.d;
      // The leading edge of the first view stands for the entire left column,
      // including when that column already contains nested views.
      if(movingTab&&target===firstView&&parent instanceof C.Kq&&
         parent.e[0]===added&&parent.e[1]===target){
        if(parent!==root){
          const remove=cfg.removeNode;
          if(typeof added[remove]!=='function')return result;
          added[remove]();
          const fraction=root.e[0].a;
          for(const node of root.e)node.a/=1+fraction;
          added.a=fraction/(1+fraction);
          added.d=root;
          root.e.unshift(added);
        }
        return result;
      }
      if(!local||parent!==root||target.d!==root)return result;
      const first=root.e.indexOf(target),second=root.e.indexOf(added);
      if(Math.abs(first-second)!==1)return result;
      const index=Math.min(first,second);
      const group=new C.Kq(list(root.e,root.e[index],root.e[index+1]),share,root);
      for(const child of group.e){child.a=.5;child.d=group;}
      root.e.splice(index,2,group);
      const available=1-share;
      const total=root.e.reduce((sum,node)=>node===group?sum:sum+node.a,0);
      if(total>0)for(const child of root.e)if(child!==group)child.a*=available/total;
      return result;
    };
    if(modern&&C.tooltip){
      // Keep screen textures on the same thread. A transferred canvas
      // cannot follow the second Flutter view across documents.
      const surface=C.surface.prototype,bind=surface[cfg.bindSurface];
      surface[cfg.bindSurface]=function(session){
        if(session&&!this.c)this[cfg.initSurface]();
        return bind.call(this,session);
      };
      // tipManager display runs on a timer, possibly after pagehide cleared detached.
      const popupContexts=new WeakSet();
      function inPopup(ctx){
        if(popupContexts.has(ctx))return true;
        for(let el=ctx;el;el=el.a){
          if(popupWidgets.has(el.e)){
            popupContexts.add(ctx);
            return true;
          }
          if(el.a===el)break;
        }
        return false;
      }
      const proto=C.tooltip.prototype,show=proto[cfg.showTip];
      proto[cfg.showTip]=function(...args){
        if(!inPopup(this.c))return show.apply(this,args);
      };
      const manager=C.tipManager.prototype;
      const schedule=manager[cfg.tipSchedule],display=manager[cfg.tipDisplay];
      manager[cfg.tipSchedule]=function(event,ctx,data){
        if(!inPopup(ctx))return schedule.call(this,event,ctx,data);
      };
      manager[cfg.tipDisplay]=function(){
        if(this.b!=null&&inPopup(this.a)){
          this.a=this.b=null;
          this[cfg.tipHide]();
          return;
        }
        return display.call(this);
      };
    }
    const build=C.bPR.prototype.L, viewport=C.fjI.prototype.$3, split=C.hkV.prototype.$2;
    if(!String(build).includes('new A.'+ids.aMT+'(')||!String(viewport).includes(cfg.viewportCheck)||
       !String(split).includes('q.'+cfg.renderNode+'(q.d)')){status='unsupported';return;}
    const shell=C.d8T.prototype.$3;
    const paint=C.bh6.prototype[keys.cY1],prepare=C.ajp.prototype[keys.a5J];
    if(![shell,paint,prepare,C.hkP.prototype.$0,C.buM.prototype[keys.d_i],C.cuX.prototype.$1,
         C.cuY.prototype.$1,C.ew2.prototype.$0].every(fn=>typeof fn==='function')){
      status='unsupported';return;
    }
    C.d8T.prototype.$3=function(a,...rest){
      const widget=shell.call(this,a,...rest);
      const row=widget?.b?.c?.e?.c?.[1]?.b?.c?.[1]?.b;
      const panel=row?.c?.[0],editor=row?.c?.[1]?.b;
      if(editor instanceof C.bPR && (panel instanceof C.aTX||panel instanceof C.aSJ)){
        const q=editor.c[keys.bV];
        outer=a;model=q;keyboard=this.a?.a?.c;panels.delete(q);
        if(row instanceof C.jJ){shellRows.set(q,row);cachedRow=row;}
        if(middle&&enabled&&(!detached||detached.keepLayout)&&q[keys.gAB](0)&&row instanceof C.jJ){
          panels.set(q,{panel,row});
          row.c=list(row.c,...row.c.slice(1));
        }
      }
      return widget;
    };
    C.bh6.prototype[keys.cY1]=function(texture){
      watchCamera(this[keys.b9]);
      const d=detached;
      if(d&&texture===d.texture&&this.a0&&this[keys.b9]){
        d.stage=this.a0;d.camera=this[keys.b9];
        d.update();
        if(!d.fitted&&d.camera.w?.a>0&&d.camera.w.b>0){
          d.fitted=true;
          requestAnimationFrame(()=>{
            if(detached!==d||d.win.closed||(!d.keepLayout&&d.leaf!==rootNow()?.e[0]))return;
            keyboard?.p1?.[cfg.clearKeys]?.();
            d.fit();
          });
        }
      }
      return paint.call(this,texture);
    };
    const timelineBuild=C.aMT.prototype.L;
    let wasFullHeight=false, timelineHidden=false;
    C.aMT.prototype.L=function(a){
      const w=timelineBuild.call(this,a);
      if(w&&typeof w.d?.$3==='function'&&!w.d.__spaceSide){
        const orig=w.d.$3;
        const wrapped=Object.create(w.d);
        wrapped.__spaceSide=true;
        wrapped.$3=function(ctx,mode,child){
          const res=orig.call(this,ctx,mode,child);
          // Rive can rebuild only the Timeline on a mode change.
          // Invalidate the parent after Flutter finishes this build.
          if ((res?.e===0 || res?.e===1) && timelineHidden!==(res.e===0)) {
            timelineHidden=res.e===0;
            if (timelineFullHeight) queueMicrotask(()=>{
              if(enabled && timelineFullHeight) rebuild(editorRoot() instanceof C.wY ? designAnchor : 'center');
            });
          }
          const hr=res?.c;
          if(res&&res.e!==0&&hr&&typeof hr==='object'){
            if(timelineFullHeight&&timelineTargetHeight>0){
              wasFullHeight=true;
              hr.d=hr.c=hr.e=hr.at=timelineTargetHeight;
              hr.CW=null;
              hr.y=0;
            }else{
              if(wasFullHeight){
                wasFullHeight=false;
                hr.at=hr.e;
              }
              hr.y=enabled?2:0;
            }
          }
          return res;
        };
        w.d=wrapped;
      }
      return w;
    };
    C.bPR.prototype.L=function(a){
      const stack=build.call(this,a);
      context=a;
      const q=this.c?.[keys.bV];
      if(!q||typeof q[keys.gAB]!=='function')return stack;
      model=q;configs.delete(q);
      if(!enabled&&!detached){timelineFullHeight=false;timelineTargetHeight=0;status='off';return stack;}

      try{
        const col=stack.c[1], kids=col.c, flex=kids[0], timeline=kids[1];
        if(!(col instanceof C.ll)||kids.length!==3||!(flex instanceof C.i9)||
           !(flex.b instanceof C.bPQ)||!(timeline instanceof C.aMT))throw Error();
        const root=q[keys.gAB](0);
        if(detached&&!root)scheduleDock();
        const hasRow=shellRows.has(q)||!!cachedRow;
        const single=!!root&&!supportedSplit(root)&&hasRow;
        const canLeftOnly=leftOnly&&!!root&&hasRow;
        if(enabled&&!supportedSplit(root)&&!single&&!canLeftOnly){
          if(panels.has(q)){panels.delete(q);queueMicrotask(rebuild);}
          timelineFullHeight=false;timelineTargetHeight=0;
          status='split';if(!detached)return stack;
        }
        // Recreate the viewport host instead of editing the application's shared const.
        const host=expanded(flex,new C.bPQ(null));
        // When only the independent window is open (classic main layout), keep
        // the original timeline in its own slot.
        const direct=!enabled&&!!detached;
        const replacement=column(col,direct?list(kids,host,timeline,kids[2]):list(kids,host,kids[2]));
        configs.set(q,{...panels.get(q),timeline,flex,col,stack,direct,single,shellRow:shellRows.get(q)||cachedRow});
        stack.c[1]=replacement;
        status=enabled?'waiting':'off';
      }catch{fallback();configs.delete(q);}
      return stack;
    };
    C.fjI.prototype.$3=function(...args){
      const panel=viewport.apply(this,args), data=configs.get(this.a);
      const widget=panel?.d?.c?.[0]?.b;
      if(data){
        if(widget instanceof C.amp)stages.set(widget,data);
        else fallback();
      }else if(widget instanceof C.amp){
        stages.delete(widget);
      }
      return panel;
    };
    C.hkV.prototype.$2=function(ctx,box){
      lastAmpState=this.a;
      if(this.a?.d instanceof C.wY||this.a?.d instanceof C.Kq)editorStates.set(this.a.d,this.a);
      if(Array.isArray(this.a?.d?.e))splitListTemplate=this.a.d.e;
      if(Number.isFinite(box.b)&&box.b>0)lastBoxWidth=box.b;
      try{
        let x=0,r=ctx?.gci?.();
        while(r){
          const dx=r.b?.a?.a;
          if(typeof dx==='number'&&Number.isFinite(dx))x+=dx;
          r=r.gaa?.(r);
        }
        if(x>=100&&x<window.innerWidth-200)editorLeftX=x;
      }catch{}
      const info=stages.get(this.a.a);
      if(!info){
        const row=split.call(this,ctx,box);
        if(row instanceof C.jJ)cachedRow=row;
        return row;
      }
      const {col,flex,timeline}=info;
      const state=this.a;
      const extra=detached&&!detached.win.closed?detached:null;
      const attachExtra=stage=>{
        if(!extra)return stage;
        const widget=state[cfg.renderNode](extra.leaf);
        const scene=popupStage(extra,info.stack,widget);
        return new C.bPf(new C.aG2(extra.view,scene,null,null,null),stage,null);
      };
      const singleNow=!!this.a.d&&!supportedSplit(this.a.d);
      if(this.a.d instanceof C.wY)leftOnly=false;
      if(enabled&&(singleNow||leftOnly)&&!info.direct){
        const template=info.row||info.shellRow||cachedRow;
        if(template&&Number.isFinite(box.b)&&box.b>=(info.panel?680:400)&&Number.isFinite(box.d)&&box.d>0){
          status='timelineRight';
          timelineFullHeight=true;
          timelineTargetHeight=box.d;
          const panelWidth=info.panel?280:0,gutter=2;
          const limit=Math.min(2400,Math.floor(box.b)-200-panelWidth-gutter);
          const fullWidth=timelineHidden && state.d instanceof C.wY;
          actual=fullWidth ? box.b-panelWidth : Math.max(200,Math.min(width,limit));
          const leftBox=typeof box.constructor==='function'&&box.constructor!==Object
            ?new box.constructor(0,actual,box.c,box.d)
            :{...box,a:0,b:actual};
          const leftChild=split.call(this,ctx,leftBox);
          if(leftChild instanceof C.jJ)cachedRow=leftChild;
          const content=new C.ah(null,box.d,leftChild,null);
          const left=!fullWidth && resizeTemplate
            ?Object.assign(Object.create(Object.getPrototypeOf(resizeTemplate)),resizeTemplate,{
              a:null,c:limit+gutter,d:200+gutter,e:actual+gutter,at:actual+gutter,
              as:null,ax:0,x:10,y:gutter,z:-gutter,Q:null,cy:2,w:content,__spaceSide:true,
              CW:{$2(size){
                if(enabled&&Number.isFinite(size)){
                  width=actual=Math.min(limit,Math.max(200,Math.round(size)-gutter));
                  if(leftOnly)rebuild();
                }
              }}
            })
            :new C.ah(actual,box.d,leftChild,null);
          const freshTimeline=typeof timeline?.a!=='undefined'?new C.aMT(timeline.a):timeline;
          // Keep the mode listener mounted so Animate can restore the saved width.
          const right=fullWidth ? new C.ah(0,box.d,freshTimeline,null)
            : expanded(flex,new C.ah(null,box.d,freshTimeline,null));
          const withRow=(...kids)=>new C.jJ(template.e,template.f,template.r,template.w,template.x,template.y,template.z,template.as,list(template.c,...kids),null);
          return attachExtra(info.panel?withRow(left,info.panel,right):withRow(left,right));
        }
      }
      const prevFull=timelineFullHeight;
      timelineFullHeight=false;
      timelineTargetHeight=0;
      const row=split.call(this,ctx,box);
      if(row instanceof C.jJ)cachedRow=row;
      const template=row instanceof C.jJ?row:info.row||info.shellRow||cachedRow;
      const tlWidget=prevFull&&typeof timeline?.a!=='undefined'?new C.aMT(timeline.a):timeline;
      const below=stage=>info.direct?stage:column(col,list(col.c,expanded(flex,stage),tlWidget));
      const withPanel=(...kids)=>template?new C.jJ(template.e,template.f,template.r,template.w,template.x,template.y,template.z,template.as,list(template.c,...kids),null):below(row);
      const original=()=>info.panel&&template?withPanel(info.panel,expanded(flex,below(row))):below(row);
      if(info.direct){status='off';return attachExtra(row);}
      if(!enabled||!supportedSplit(this.a.d)||!(row instanceof C.jJ)||row.c.length!==this.a.d.e.length){
        status=enabled?'split':'off';return attachExtra(original());
      }
      // Rive initially measures every vertical split against the full
      // editor height. Build nested groups at their final Flutter bounds
      // so the right column excludes the Timeline, including on resize.
      for(let i=0;i<row.c.length;i++){
        const node=state.d.e[i];
        if(node instanceof C.wY||!node.e?.length)continue;
        const builder=state.L(ctx);
        builder.d.$2=(_,bounds)=>{
          if(!Number.isFinite(bounds.b)||!Number.isFinite(bounds.d))return originalGroup;
          node[cfg.layoutNode](bounds.b,bounds.d);
          return state[cfg.renderNode](node);
        };
        const last=i===row.c.length-1, holder=last?row.c[i]:row.c[i].w;
        const field=last?'b':'c',originalGroup=holder[field];
        holder[field]=builder;
      }
      const first=row.c[0]?.w?.c;
      // Preserve every native subtree and divider on the right. Translate
      // divider coordinates back to the full-width model used by Rive.
      const remaining=available=>{
        if(row.c.length===2)return row.c[1].b;
        const kids=row.c.slice(1),nodes=this.a.d.e;
        const total=nodes.slice(1).reduce((sum,node)=>sum+node.b,0);
        const scale=total>0&&Number.isFinite(available)?available/total:1;
        for(let i=0;i<kids.length-1;i++){
          const grip=kids[i],resize=grip.CW;
          const size=nodes[i+1].b*scale,next=nodes[i+2].b*scale;
          grip.e=grip.at=size;
          grip.d=Math.min(grip.d,size);
          grip.c=Math.max(size,size+next-grip.d);
          grip.CW={$2:px=>resize.$2(px/scale)};
        }
        return withPanel(...kids);
      };
      if(!first||!Number.isFinite(box.b)||box.b<(info.panel?980:700)){
        status='narrow';return attachExtra(original());
      }

      // Rive creates a fresh horizontal resize widget for this split. Preserve
      // its hover cursor, grip, gesture recognizer and 2 px end padding.
      const side=row.c[0], gutter=2;
      if(side.as!=null||side.r?.b!=='end'||side.f?.b!=='horizontal'||
         typeof side.CW?.$2!=='function'){
        status='unsupported';return attachExtra(original());
      }
      if(!resizeTemplate)resizeTemplate=side;
      const limit=Math.min(2400,Math.floor(box.b)-460-(info.panel?280:0));
      actual=Math.min(width,limit);
      side.w.c=first;
      side.d=200+gutter;       // minimum outer width
      side.c=limit+gutter;     // maximum outer width
      side.e=side.at=actual+gutter; // initial and externally updated size
      // The widget relayouts itself during drag. Avoid a second rebuild or
      // writing the temporary width back to Rive's original split ratios.
      side.CW={$2(size){
        if(enabled && Number.isFinite(size))
          width=actual=Math.min(limit,Math.max(200,Math.round(size)-gutter));
      }};
      side.Q=null; // native double-click reset applies to the original split
      const main=expanded(flex,below(remaining(box.b-actual-gutter-(info.panel?280:0))));
      status='active';
      return attachExtra(info.panel?withPanel(side,info.panel,main):withPanel(side,main));
    };
    // CanvasKit's bitmap backend shares one raster surface by default.
    // Allocate a second backing surface only for our extra FlutterView, so
    // concurrent frames of different sizes cannot resize each other.
    const pool=new WeakMap();
    C.ajp.prototype[keys.a5J]=function(){
      const renderer=this,view=this.a,manager=this.w;
      if(detached && view===detached.view && !Object.hasOwn(manager,'spaceSide')){
        let second=pool.get(manager);
        if(!second){
          second=Object.create(manager);second.spaceSide=true;
          second.b=manager[keys.cLC]();
          pool.set(manager,second);
        }
        renderer.w=second;
      }
      return prepare.call(this);
    };
    installed=true;status='off';console.info('Space Side 0.8.10 ready',buildId);
  }
  // Only watch the current page's versioned Flutter entry script while dart2js
  // initializes its prototypes. No network interception or dynamic code execution.
  const nativeSet=Object.setPrototypeOf;
  let done=false;
  function restore(){
    if(Object.setPrototypeOf===collect)Object.setPrototypeOf=nativeSet;
  }
  function collect(proto,parent){
    const value=nativeSet(proto,parent);
    const name=Object.getOwnPropertyDescriptor(proto,'constructor')?.value?.name;

    if(!done && lookup.has(name) && document.currentScript?.src===entry){
      classes[lookup.get(name)]=proto.constructor;
      if(required.every(n=>classes[n])&&(!modern||(classes.surface&&classes.tooltip&&classes.tipManager))){
        done=true;restore();
        try{install();}catch{status='unsupported';}
      }
    }
    return value;
  }
  const watch = new MutationObserver(records=>{
    for(const rec of records)for(const el of rec.addedNodes){
      if(el.tagName!=='SCRIPT'||!el.src)continue;
      const url=new URL(el.src,location.href);
      if(url.origin!==location.origin||url.pathname!=='/main.dart.js')continue;
      watch.disconnect();
      buildId=url.searchParams.get('v')||'unknown';
      entry=url.href;
      if(!Object.hasOwn(builds,buildId)||Object.setPrototypeOf!==nativeSet){status='unsupported';return;}
      cfg=builds[buildId];
      modern=cfg.modern;ids=cfg.classes;keys=cfg.keys;
      lookup=new Map(required.map(k=>[ids[k],k]));
      lookup.set(cfg.grip,'grip');
      lookup.set(cfg.highlight,'highlight');
      lookup.set(cfg.unhighlight,'unhighlight');
      lookup.set(cfg.splitLeft,'splitLeft');
      if(modern){lookup.set(cfg.tipManager,'tipManager');lookup.set(cfg.tooltip,'tooltip');lookup.set(cfg.surface,'surface');}
      Object.setPrototypeOf=collect;
      const end=()=>{
        restore();if(!done)status='unsupported';
        el.removeEventListener('load',end);
        el.removeEventListener('error',end);
        clearTimeout(timeout);
      };
      el.addEventListener('load',end,{once:true});
      el.addEventListener('error',end,{once:true});
      const timeout=setTimeout(end,30000);
      return;
    }
  });
  watch.observe(document,{subtree:true,childList:true});
})();


