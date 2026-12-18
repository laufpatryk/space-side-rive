const get=id=>document.getElementById(id);
const {width,swap,middle,range,diagram,info}=Object.fromEntries(
  ['width','swap','middle','range','diagram','info'].map(id=>[id,get(id)]));
const strings={
  before:['Klasyczny układ Rive','Classic Rive layout'],
  after:['Podgląd ustawień','Layout preview'],
  floating:['Układ z osobnym oknem','Detached layout'],
  view:['Widok','View'],
  widthLabel:['Lewy widok (px)','Left view (px)'],
  swapLabel:['Widok po lewej','View on the left'],
  reloadPage:['Odśwież stronę','Reload page'],
  middleLabel:['Hierarchy między widokami','Hierarchy between views'],
  anchorLabel:['Po zmianie układu','After a layout change'],
  center:['Zachowaj środek','Keep centre'],fit:['Dopasuj artboard','Fit artboard'],rive:['Jak w Rive','Rive default'],
  apply:['Zastosuj','Apply'],off:['Przywróć','Restore'],
  dock:['Zablokuj widok #','Dock view #'],detach:['Odepnij widok # ↗','Detach view # ↗'],
  detached:['Widok # jest w osobnym oknie. Przywróć go do edytora, aby zmienić układ.','View # is in a separate window. Dock it to change the layout.'],
  blocked:['Kliknij w edytorze i naciśnij Ctrl + Shift + F9.','Click inside the editor and press Ctrl + Shift + F9.'],
  failed:['Nie udało się otworzyć drugiego okna. Spróbuj ponownie.','Could not open the second window. Try again.'],
  cleanup:['Odśwież stronę, aby przywrócić edytor.','Reload the page to restore the editor.'],
  loading:['Trwa uruchamianie edytora.','The editor is starting up.'],
  ready:['Możesz zastosować układ lub od razu odpiąć widok #.','Apply your layout or detach view # directly.'],
  split:['W trybie Animate kliknij ikonę podziału w prawym górnym rogu widoku Space.','In Animate mode, click the split icon at the top right of the Space view.'],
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
  titleSplit:['Space Side potrzebuje 2 widoków','Space Side needs 2 views'],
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
  const floating=!!state.detached,center=!floating&&middle.checked,second=floating?state.selected:swap.checked,reverse=floating?!second:second;
  const number=second?2:1;
  get('action').textContent=t(floating?'dock':'detach').replace('#',number);
  const left=get('left'),right=get('right');
  left.className=reverse?'two':'one';right.className=reverse?'one':'two';
  for(const [cls,n] of [['one',1],['two',2]])
    document.querySelectorAll('.'+cls).forEach(el=>el.textContent=t('view')+' '+n);
  diagram.classList.toggle('center',center);
  diagram.classList.toggle('floating',floating);
  const px=Math.min(2400,Math.max(200,width.valueAsNumber||600));
  const fraction=floating?50:25+50*Math.log(px/200)/Math.log(12);
  const l=fraction+'fr',r=(100-fraction)+'fr';
  diagram.style.gridTemplateColumns=(center?[l,'74px',r]:['74px',l,r]).join(' ');
  get('after').textContent=t(floating?'floating':'after');
  const valid=width.validity.valid;
  const reason=floating?'detached':!valid?'invalid':
    ['loading','missing','unsupported'].includes(state.status)?state.status:null;
  const msg=reason||state.issue||(state.status==='off'?(state.ready?'ready':'split'):state.status);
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
  for(const id of ['before','widthLabel','swapLabel','middleLabel','anchorLabel','hintLabel','apply','off'])get(id).textContent=t(id);
  for(const option of get('anchor').options)option.textContent=t(option.value);
  get('reloadPage').textContent=t('reloadPage');
  if(state.detached)get(state.selected?'swap':'first').checked=true;
  get('detach').disabled=!state.detached&&!state.ready;
  get('off').disabled=!state.enabled&&!state.detached;
  for(const el of [range,width,get('first'),swap,middle])el.disabled=!!state.detached;
  draw();
}
async function sync(op,enabled,init=false){
  clearTimeout(timer);
  const seq=++request;
  let reply;
  try{
    if(!tab)[tab]=await chrome.tabs.query({active:true,currentWindow:true});
    reply=await chrome.tabs.sendMessage(tab.id,{op,enabled,middle:middle.checked,swap:swap.checked,width:width.valueAsNumber});
  }catch{}
  if(seq!==request)return;
  state=reply||{status:'missing'};
  if(state.status==='missing'&&retries++<3){
    timer=setTimeout(()=>sync('get',false,init),700);
  }else if(state.detached||['waiting','loading'].includes(state.status)||(!state.ready&&state.status==='off')||
     (state.detached&&state.status!=='detached')||op==='set'&&enabled)
    timer=setTimeout(()=>sync('get'),650);
  if(((init&&(state.enabled||state.detached))||op==='set'&&!enabled)&&state.width){
    middle.checked=!!state.middle;width.value=range.value=state.width;
    save();
  }
  render();
}
for(const id of ['pl','en'])get(id).onclick=()=>{
  lang=id;render();chrome.storage.local.set({lang});
};
// Remember the panel's choices across sessions. The editor receives them through the bridge.
function save(){
  chrome.storage.local.set({layout:{width:width.validity.valid?width.valueAsNumber:Number(range.value),swap:swap.checked,middle:middle.checked}});
}
range.oninput=()=>{width.value=range.value;draw();save();};
width.oninput=()=>{if(width.validity.valid)range.value=width.value;draw();save();};
width.onkeydown=e=>{if(e.key==='Enter')get('apply').click();};
get('first').onchange=swap.onchange=middle.onchange=()=>{draw();save();};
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
get('detach').onclick=()=>sync('toggleWindow');
get('apply').onclick=()=>sync('set',true);
get('off').onclick=()=>sync('set',false);
get('anchor').onchange=e=>chrome.storage.local.set({anchor:e.target.value});
chrome.storage.local.get({lang:'pl',anchor:'center',layout:null}).then(data=>{
  lang=data.lang==='en'?'en':'pl';
  const saved=data.layout;
  if(saved&&Number.isInteger(saved.width)&&saved.width>=200&&saved.width<=2400){
    width.value=range.value=saved.width;get(saved.swap?'swap':'first').checked=true;middle.checked=!!saved.middle;
  }
  get('anchor').value=['center','fit','rive'].includes(data.anchor)?data.anchor:'center';
  sync('get',false,true);
});
