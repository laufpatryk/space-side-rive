const get=id=>document.getElementById(id);
const {width,middle,range,diagram,info}=Object.fromEntries(
  ['width','middle','range','diagram','info'].map(id=>[id,get(id)]));
const strings={
  before:['Klasyczny układ Rive','Classic Rive layout'],
  after:['Podgląd ustawień','Layout preview'],
  floating:['Układ z osobnym oknem','Detached layout'],
  view:['Widok','View'],
  widthLabel:['Lewa kolumna (px)','Left column (px)'],
  reloadPage:['Odśwież stronę','Reload page'],
  timelineRight:['Widok zajmuje lewą kolumnę, a Timeline prawą na całą wysokość. Podziel widok, aby przenieść Timeline pod prawy widok.','The view fills the left column and the timeline fills the right column at full height. Split the view to move the timeline below the right view.'],
  singleReady:['Zastosuj układ, aby ustawić widok po lewej, a Timeline po prawej na całą wysokość.','Apply the layout to place the view on the left and the timeline on the right at full height.'],
  middleLabel:['Hierarchy między widokami','Hierarchy between views'],
  anchorLabel:['Po zmianie układu','After a layout change'],
  center:['Zachowaj środek','Keep centre'],fit:['Dopasuj artboard','Fit artboard'],rive:['Jak w Rive','Rive default'],
  apply:['Zastosuj','Apply'],off:['Przywróć','Restore'],
  independent:['Dodaj okno niezależne','Add independent window'],
  closeIndependent:['Zamknij okno niezależne','Close independent window'],
  independentOpen:['Okno niezależne jest otwarte.','The independent window is open.'],
  dock:['Zablokuj widok #','Dock view #'],detach:['Odepnij widok # ↗','Detach view # ↗'],
  detached:['Widok # jest w osobnym oknie. Przywróć go do edytora, aby zmienić układ.','View # is in a separate window. Dock it to change the layout.'],
  independentBlocked:['Kliknij w edytorze i naciśnij Ctrl + Alt + Shift + F9.','Click inside the editor and press Ctrl + Alt + Shift + F9.'],
  blocked:['Kliknij w edytorze i naciśnij Ctrl + Shift + F9.','Click inside the editor and press Ctrl + Shift + F9.'],
  failed:['Nie udało się otworzyć drugiego okna. Spróbuj ponownie.','Could not open the second window. Try again.'],
  cleanup:['Odśwież stronę, aby przywrócić edytor.','Reload the page to restore the editor.'],
  loading:['Trwa uruchamianie edytora.','The editor is starting up.'],
  grouped:['Możesz zastosować układ. Aby odpiąć lewy widok, połącz jego podziały.','Apply the layout. To detach the left view, merge its splits first.'],
  ready:['Możesz zastosować układ lub od razu odpiąć widok #.','Apply your layout or detach view # directly.'],
  split:['W trybie Animate kliknij ikonę podziału w prawym górnym rogu widoku Space. Jeżeli pomimo podziału nie ma opcji zatwierdzania, odśwież stronę.','In Animate mode, click the split icon at the top right of the Space view. If the apply option is still unavailable after splitting, reload the page.'],
  hintLabel:['Kliknij tę ikonę','Click this icon'],
  waiting:['Czekam na dwa widoki w trybie Animate.','Waiting for two views in Animate mode.'],
  narrow:['Poszerz obszar edytora do co najmniej # px.','Widen the editor area to at least # px.'],
  active:['Lewy widok ma # px. Przeciągnij krawędź w Rive, aby zmienić szerokość.','The left view is # px wide. Drag the divider in Rive to resize it.'],
  unsupported:['Obsługiwane kompilacje Rive to 571 i gh1-2.','Supported Rive builds are 571 and gh1-2.'],
  refresh:['Odśwież stronę, aby połączyć się z Rive.','Reload the page to connect to Rive.'],
  missing:['Odśwież stronę, aby ponownie połączyć się z edytorem.','Reload the page to reconnect to the editor.'],
  otherTab:['Otwórz ten panel na karcie editor.rive.app.','Open this panel on an editor.rive.app tab.'],
  manual:['Odśwież kartę Rive klawiszem F5.','Press F5 to reload the Rive tab.'],
  titleLoading:['Łączenie z Rive','Connecting to Rive'],
  titleSplit:['Podziel widok w poziomie','Split the view side by side'],
  titleConnection:['Brak połączenia z Rive','No connection to Rive'],
  titleUnsupported:['Nieobsługiwana wersja Rive','Unsupported Rive version'],
  invalid:['Wpisz liczbę całkowitą od 200 do 2400 px.','Enter a whole number from 200 to 2400 px.']
};
let lang='pl',state={status:'loading'},tab,timer,request=0,retries=0;
get('build').textContent='v'+chrome.runtime.getManifest().version;
const t=k=>(strings[k]||strings.refresh)[lang==='en'?1:0];
const isRive=target=>target?.url?.startsWith('https://editor.rive.app/')&&!target.pendingUrl;
let reloadFailed=false;
function draw(){
  const floating=!!state.detached&&!state.independent,center=!state.single&&!floating&&middle.checked,reverse=floating;
  const number=1;
  get('action').textContent=t(floating?'dock':'detach').replace('#',number);
  const left=get('left'),right=get('right');
  left.className=reverse?'two':'one';right.className=reverse?'one':'two';
  for(const [cls,n] of [['one',1],['two',2]])
    document.querySelectorAll('.'+cls).forEach(el=>el.textContent=t('view')+' '+n);
  if(state.count>2)(floating?left:right).textContent=lang==='pl'?'Pozostałe widoki':'Other views';
  diagram.classList.toggle('timeline-right',!!state.single&&!floating);
  diagram.classList.toggle('center',center);
  diagram.classList.toggle('floating',floating);
  const px=Math.min(2400,Math.max(200,width.valueAsNumber||600));
  const fraction=floating?50:25+50*Math.log(px/200)/Math.log(12);
  const l=fraction+'fr',r=(100-fraction)+'fr';
  diagram.style.gridTemplateColumns=(center?[l,'74px',r]:['74px',l,r]).join(' ');
  get('after').textContent=t(floating?'floating':'after');
  const valid=width.validity.valid;
  const reason=state.independent?'independentOpen':floating?'detached':!valid?'invalid':
    ['loading','missing','unsupported'].includes(state.status)?state.status:null;
  const msg=reason||state.issue||(state.status==='off'?(state.ready?(state.grouped?'grouped':'ready'):state.single?'singleReady':'split'):state.status);
  const build=msg==='unsupported'&&state.buildId?'Rive '+state.buildId+' · ':'';
  const text=build+t(msg).replace('#',['ready','detached'].includes(msg)?number:msg==='active'?state.actual:state.middle?980:700);
  // Blocking states cover the options with a dialog. The options stay visible but inert.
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
  info.textContent=text;
  info.classList.toggle('warn',!!reason&&!floating||!!state.issue);
  get('apply').disabled=!!reason||single;
  get('apply').title=reason||single?text:'';
}
function render(){
  document.documentElement.lang=lang;
  for(const id of ['pl','en'])get(id).setAttribute('aria-pressed',String(lang===id));
  for(const id of ['before','widthLabel','middleLabel','anchorLabel','hintLabel','apply','off'])get(id).textContent=t(id);
  for(const option of get('anchor').options)option.textContent=t(option.value);
  get('reloadPage').textContent=t('reloadPage');
  get('independent').textContent=t(state.independent?'closeIndependent':'independent');
  get('independent').disabled=state.detached?!state.independent:!state.ready;
  get('detach').disabled=state.independent||!state.detached&&(!state.ready||state.grouped);
  get('detach').title=state.grouped?t('grouped'):'';
  get('off').disabled=!state.enabled&&!state.detached;
  for(const el of [range,width,middle])el.disabled=!!state.detached;
  middle.disabled=middle.disabled||!!state.single;
  draw();
}
async function sync(op,enabled){
  clearTimeout(timer);
  const seq=++request;
  let reply;
  try{
    if(!tab)[tab]=await chrome.tabs.query({active:true,currentWindow:true});
    reply=await chrome.tabs.sendMessage(tab.id,{op,enabled,middle:middle.checked,width:width.valueAsNumber});
  }catch{}
  if(seq!==request)return;
  if(op==='set'&&!enabled&&Number.isInteger(reply?.width)){
    width.value=range.value=reply.width;
    save();
  }
  state=reply||{status:'missing'};
  if(state.status==='missing'&&retries++<3){
    timer=setTimeout(()=>sync('get'),700);
  }else if(state.detached||['waiting','loading'].includes(state.status)||(!state.ready&&state.status==='off')||
     (state.detached&&state.status!=='detached')||op==='set'&&enabled)
    timer=setTimeout(()=>sync('get'),650);
  render();
}
for(const id of ['pl','en'])get(id).onclick=()=>{
  lang=id;render();chrome.storage.local.set({lang});
};
// Remember the panel's choices across sessions. The editor receives them through the bridge.
function save(){
  chrome.storage.local.set({layout:{width:width.validity.valid?width.valueAsNumber:Number(range.value),middle:middle.checked}});
}
range.oninput=()=>{width.value=range.value;draw();save();};
width.oninput=()=>{if(width.validity.valid)range.value=width.value;draw();save();};
width.onkeydown=e=>{if(e.key==='Enter')get('apply').click();};
middle.onchange=()=>{draw();save();};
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
get('independent').onclick=()=>sync('independent');
get('detach').onclick=()=>sync('toggleWindow');
get('apply').onclick=()=>sync('set',true);
get('off').onclick=()=>sync('set',false);
get('anchor').onchange=e=>chrome.storage.local.set({anchor:e.target.value});
chrome.storage.local.get({lang:'pl',anchor:'center',layout:null}).then(data=>{
  lang=data.lang==='en'?'en':'pl';
  const saved=data.layout;
  if(saved&&Number.isInteger(saved.width)&&saved.width>=200&&saved.width<=2400){
    width.value=range.value=saved.width;middle.checked=!!saved.middle;
  }
  get('anchor').value=['center','fit','rive'].includes(data.anchor)?data.anchor:'center';
  sync('get');
});
