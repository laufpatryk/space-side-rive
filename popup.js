const get=id=>document.getElementById(id);
const {middle,showWidget,diagram,info,modeClassic,modeSide,cardClassic,cardSide,reset,extraWindow,extraLabel,contrast}=Object.fromEntries(
  ['middle','showWidget','diagram','info','modeClassic','modeSide','cardClassic','cardSide','reset','extraWindow','extraLabel','contrast'].map(id=>[id,get(id)]));
const sizeButtons=[get('sizeSm'),get('sizeMd'),get('sizeLg')];
const strings={
  before:['Klasyczny układ Rive','Classic Rive layout'],
  after:['Układ Space Side','Space Side layout'],
  view:['Widok','View'],
  reloadPage:['Odśwież stronę','Reload page'],
  timelineRight:['Oś czasu zajmuje całą prawą kolumnę.','The timeline fills the right column.'],
  singleReady:['Wybierz Space Side, aby przenieść oś czasu na prawo.','Select Space Side to move the timeline to the right.'],
  leftLabel:['Lewy widok (+)','Left view button (+)'],
  designLabel:['Animate ↔ Design','Animate ↔ Design'],
  center:['Zachowaj środek','Keep center'],
  fit:['Dopasuj','Fit'],
  rive:['Rive','Rive'],
  centerTip:['Zachowaj środek kadru i powiększenie','Keep the same center point and zoom'],
  fitTip:['Dopasuj scenę do całego widoku','Fit the scene to the full view'],
  riveTip:['Pozostaw scenę w tym samym miejscu na ekranie','Keep the scene in the same position on screen'],
  reuse:['Użyj obecnego','Use existing'],
  create:['Utwórz nowy','Create new'],
  middleSingle:['Hierarchy między widokiem a osią czasu','Hierarchy between view and timeline'],
  middleLabel:['Hierarchy między widokami','Hierarchy between views'],
  widgetLabel:['Widget na pasku Rive','Rive toolbar controls'],
  reset:['Reset','Reset'],
  resetTitle:['Przywróć klasyczny układ i ustawienia widoków','Restore classic layout and view settings'],
  openExtra:['Otwórz dodatkowe okno ↗','Open extra window ↗'],
  closeExtra:['Zamknij dodatkowe okno','Close extra window'],
  contrastLabel:['◐ Wysoki kontrast','◐ High contrast'],
  sizeSm:['Tekst 14 px','Text 14 px'],
  sizeMd:['Tekst 16 px','Text 16 px'],
  sizeLg:['Tekst 18 px','Text 18 px'],
  sizeGroup:['Rozmiar tekstu','Text size'],
  blocked:['Kliknij w edytorze i naciśnij Ctrl + Shift + F9.','Click inside the editor and press Ctrl + Shift + F9.'],
  failed:['Nie udało się otworzyć dodatkowego okna. Spróbuj ponownie.','Could not open the extra window. Try again.'],
  cleanup:['Odśwież stronę, aby przywrócić edytor.','Reload the page to restore the editor.'],
  loading:['Trwa uruchamianie edytora.','The editor is starting up.'],
  ready:['Wybierz układ powyżej lub otwórz dodatkowe okno.','Choose a layout above or open an extra window.'],
  split:['Otwórz projekt w trybie Animate. Jeżeli pomimo otwartego widoku nie ma opcji wyboru, odśwież stronę.','Open a project in Animate mode. If the layout option is still unavailable, reload the page.'],
  hintLabel:['Kliknij tę ikonę','Click this icon'],
  waiting:['Czekam na widoki w trybie Animate.','Waiting for views in Animate mode.'],
  narrow:['Poszerz obszar edytora do co najmniej # px.','Widen the editor area to at least # px.'],
  active:['Przeciągnij krawędź w Rive, aby zmienić szerokość lewej kolumny.','Drag the divider in Rive to resize the left column.'],
  unsupported:['Obsługiwane kompilacje Rive to 571, gh1-2 i gh2-1.','Supported Rive builds are 571, gh1-2 and gh2-1.'],
  refresh:['Odśwież stronę, aby połączyć się z Rive.','Reload the page to connect to Rive.'],
  missing:['Odśwież stronę, aby ponownie połączyć się z edytorem.','Reload the page to reconnect to the editor.'],
  otherTab:['Otwórz ten panel na karcie editor.rive.app.','Open this panel on an editor.rive.app tab.'],
  manual:['Odśwież kartę Rive klawiszem F5.','Press F5 to reload the Rive tab.'],
  titleLoading:['Łączenie z Rive','Connecting to Rive'],
  titleSplit:['Otwórz widok Space','Open a Space view'],
  titleConnection:['Brak połączenia z Rive','No connection to Rive'],
  titleUnsupported:['Nieobsługiwana wersja Rive','Unsupported Rive version']
};
let reuseView=false,designAnchor='center';
const anchors=['center','fit','rive'];
for(const id of anchors)get(id).onclick=()=>{
  designAnchor=id;
  chrome.storage.local.set({designAnchor});
  draw();
};
let lang='pl',highContrast=false,fontSize='md',savedWidth=600,state={status:'loading'},tab,timer,request=0,retries=0;
get('build').textContent='v'+chrome.runtime.getManifest().version;
const t=k=>(strings[k]||strings.refresh)[lang==='en'?1:0];
const isRive=target=>target?.url?.startsWith('https://editor.rive.app/')&&!target.pendingUrl;
let reloadFailed=false;
function draw(){
  const center=middle.checked;
  get('middleLabel').textContent=t(state.single?'middleSingle':'middleLabel');
  get('leftLabel').closest('section').hidden=!showWidget.checked;
  for(const id of anchors)get(id).setAttribute('aria-pressed',String(id===designAnchor));
  get('reuse').setAttribute('aria-pressed',String(reuseView));
  get('create').setAttribute('aria-pressed',String(!reuseView));
  const left=get('left'),right=get('right');
  left.className='one';right.className='two';
  for(const [cls,n] of [['one',1],['two',2]])
    document.querySelectorAll('.'+cls).forEach(el=>el.textContent=t('view')+' '+n);
  if(state.count>2)right.textContent=t('view')+' 2+';
  get('classic').classList.toggle('solo',!!state.single);
  diagram.classList.toggle('timeline-right',!!state.single);
  diagram.classList.toggle('center',center);
  diagram.style.gridTemplateColumns=(center?['1fr','var(--hier-w)','1fr']:['var(--hier-w)','1fr','1fr']).join(' ');
  get('after').textContent=t('after');
  const reason=['loading','missing','unsupported'].includes(state.status)?state.status:null;
  const msg=reason||state.issue||(state.status==='off'?(state.ready?'ready':state.single?'singleReady':'split'):state.status);
  const build=msg==='unsupported'&&state.buildId?'Rive '+state.buildId+' · ':'';
  const text=build+t(msg).replace('#',state.middle?980:700);
  const single=msg==='split',connection=['missing','loading','refresh','cleanup'].includes(msg);
  const blocked=single||connection||msg==='unsupported';
  get('veil').hidden=!blocked;
  get('controls').inert=blocked;
  info.style.visibility=blocked?'hidden':'';
  get('hint').hidden=!single;
  get('reloadPage').hidden=!connection||!isRive(tab)||reloadFailed;
  get('notice').textContent=connection&&reloadFailed?t('manual'):
    connection&&tab&&!isRive(tab)?t('otherTab'):text;
  get('notice').style.textDecoration=connection&&reloadFailed?'underline':'';
  get('noticeTitle').textContent=t(single?'titleSplit':msg==='loading'?'titleLoading':connection?'titleConnection':'titleUnsupported');
  document.querySelector('.card').classList.toggle('warn',!single);
  info.hidden=blocked||msg==='ready';
  info.textContent=text;
  info.classList.toggle('warn',!!reason||!!state.issue);

  const sideActive=!!state.enabled;
  modeSide.checked=sideActive;
  modeClassic.checked=!sideActive;
  const sideDisabled=!!reason||single;
  modeSide.disabled=sideDisabled;
  modeClassic.disabled=blocked;
  cardSide.classList.toggle('selected',sideActive);
  cardClassic.classList.toggle('selected',!sideActive);
  cardSide.classList.toggle('disabled',sideDisabled);
  cardClassic.classList.toggle('disabled',blocked);
  cardSide.title=sideDisabled?text:'';

  const hasView=!!state.ready||!!state.single;
  extraLabel.textContent=t(state.detached?'closeExtra':'openExtra');
  extraWindow.classList.toggle('open',!!state.detached);
  extraWindow.disabled=blocked||(!state.detached&&!hasView);

  const isDefault=!state.enabled&&!state.detached&&!middle.checked&&showWidget.checked&&!reuseView&&designAnchor==='center';
  reset.disabled=blocked||isDefault;
}
function applyA11y(){
  document.documentElement.classList.toggle('hc',highContrast);
  document.documentElement.dataset.size=fontSize;
  contrast.setAttribute('aria-pressed',String(highContrast));
  for(const btn of sizeButtons)btn.setAttribute('aria-pressed',String(btn.dataset.size===fontSize));
}
function render(){
  document.documentElement.lang=lang;
  document.querySelector('.layouts').setAttribute('aria-label',lang==='pl'?'Układ':'Layout');
  for(const id of ['pl','en'])get(id).setAttribute('aria-pressed',String(lang===id));
  for(const id of ['before','leftLabel','reuse','create','widgetLabel','hintLabel','reset'])get(id).textContent=t(id);
  get('designLabel').textContent=t('designLabel');
  for(const id of anchors){
    get(id).textContent=t(id);
    get(id).title=t(id+'Tip');
  }
  reset.title=t('resetTitle');
  contrast.textContent=t('contrastLabel');
  get('sizeGroup').setAttribute('aria-label',t('sizeGroup'));
  for(const [btn,key] of [[sizeButtons[0],'sizeSm'],[sizeButtons[1],'sizeMd'],[sizeButtons[2],'sizeLg']]){
    btn.title=t(key);btn.setAttribute('aria-label',t(key));
  }
  applyA11y();
  get('reloadPage').textContent=t('reloadPage');
  middle.disabled=false;
  draw();
}
async function sync(op,enabled){
  clearTimeout(timer);
  const seq=++request;
  let reply;
  try{
    if(!tab)[tab]=await chrome.tabs.query({active:true,currentWindow:true});
    reply=await chrome.tabs.sendMessage(tab.id,{op,enabled,middle:middle.checked,width:savedWidth});
  }catch{}
  if(seq!==request)return;
  if(Number.isInteger(reply?.width)&&reply.width>=200&&reply.width<=2400)savedWidth=reply.width;
  state=reply||{status:'missing'};
  if(state.enabled&&typeof state.middle==='boolean')middle.checked=state.middle;
  if(state.status==='missing'&&retries++<3){
    timer=setTimeout(()=>sync('get'),700);
  }else if(state.detached||['waiting','loading'].includes(state.status)||(!state.ready&&!state.single&&state.status==='off')||
     op==='set'&&enabled)
    timer=setTimeout(()=>sync('get'),650);
  render();
}
for(const id of ['pl','en'])get(id).onclick=()=>{
  lang=id;render();chrome.storage.local.set({lang});
};
function save(){
  chrome.storage.local.set({layout:{width:savedWidth,middle:middle.checked}});
}
modeClassic.onchange=()=>{if(modeClassic.checked)sync('set',false);};
modeSide.onchange=()=>{if(modeSide.checked)sync('set',true);};
middle.onchange=()=>{draw();save();if(state.enabled)sync('set',true);};
for(const id of ['reuse','create'])get(id).onclick=()=>{
  reuseView=id==='reuse';
  chrome.storage.local.set({reuseView});
  draw();
};
showWidget.onchange=()=>{chrome.storage.local.set({showWidget:showWidget.checked});draw();};
extraWindow.onclick=()=>sync('independent');
reset.onclick=()=>{
  savedWidth=600;
  middle.checked=false;
  showWidget.checked=true;
  reuseView=false;
  designAnchor='center';
  chrome.storage.local.set({designAnchor,showWidget:true,reuseView:false,layout:{width:600,middle:false}});
  draw();
  if(state.detached)sync('independent');
  if(state.enabled)sync('set',false);
};
get('reloadPage').onclick=async()=>{
  if(!isRive(tab))return;
  clearTimeout(timer);
  ++request;
  get('reloadPage').disabled=true;
  try{
    const current=await chrome.tabs.get(tab.id);
    if(!isRive(current)||current.url!==tab.url){window.close();return;}
    await chrome.tabs.reload(current.id);
    window.close();
  }catch{reloadFailed=true;render();}
};
contrast.onclick=()=>{
  highContrast=!highContrast;applyA11y();chrome.storage.local.set({highContrast});
};
for(const btn of sizeButtons)btn.onclick=()=>{
  fontSize=btn.dataset.size;applyA11y();chrome.storage.local.set({popupSize:fontSize});
};
chrome.storage.local.get({lang:'pl',layout:null,highContrast:false,popupSize:null,fontSize:null,showWidget:true,reuseView:false,designAnchor:'center'}).then(data=>{
  lang=data.lang==='en'?'en':'pl';
  highContrast=!!data.highContrast;
  fontSize=['sm','md','lg'].includes(data.popupSize)?data.popupSize:
    ['md','lg'].includes(data.fontSize)?'lg':'md';
  designAnchor=anchors.includes(data.designAnchor)?data.designAnchor:'center';
  reuseView=data.reuseView===true;
  showWidget.checked=data.showWidget!==false;
  if(data.layout){
    if(Number.isInteger(data.layout.width)&&data.layout.width>=200&&data.layout.width<=2400)savedWidth=data.layout.width;
    middle.checked=!!data.layout.middle;
  }
  applyA11y();
  sync('get');
});
