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
  retry:['Sprawdź ponownie','Check again'],
  middleLabel:['Hierarchy między widokami','Hierarchy between views'],
  anchorLabel:['Po zmianie układu','After a layout change'],
  center:['Zachowaj środek','Keep centre'],fit:['Dopasuj artboard','Fit artboard'],rive:['Jak w Rive','Rive default'],
  apply:['Zastosuj','Apply'],off:['Przywróć','Restore'],
  dock:['Zadokuj widok 2','Dock view 2'],detach:['Odepnij widok 2 ↗','Detach view 2 ↗'],
  detached:['Widok 2 jest w osobnym oknie. Zadokuj go, aby zmienić układ.','View 2 is in a separate window. Dock it to change the layout.'],
  blocked:['Kliknij w edytorze i naciśnij Ctrl + Shift + F9.','Click inside the editor and press Ctrl + Shift + F9.'],
  failed:['Nie udało się otworzyć drugiego okna. Spróbuj ponownie.','Could not open the second window. Try again.'],
  cleanup:['Zapisz pracę i odśwież kartę Rive.','Save your work and reload the Rive tab.'],
  loading:['Czekam na Rive. Jeśli edytor już działa, odśwież kartę.','Waiting for Rive. If the editor is already open, reload the tab.'],
  ready:['Możesz zastosować układ lub od razu odpiąć widok 2.','Apply your layout or detach view 2 directly.'],
  split:['W trybie Animate wybierz Split Editor Right, aby uzyskać dwa widoki obok siebie.','In Animate mode, choose Split Editor Right to create two side-by-side views.'],
  waiting:['Czekam na dwa widoki w trybie Animate.','Waiting for two views in Animate mode.'],
  narrow:['Poszerz obszar edytora do co najmniej # px.','Widen the editor area to at least # px.'],
  active:['Lewy widok ma # px. Przeciągnij krawędź w Rive, aby zmienić szerokość.','The left view is # px wide. Drag the divider in Rive to resize it.'],
  unsupported:['Obsługiwane kompilacje Rive to 571 i gh1-2.','Supported Rive builds are 571 and gh1-2.'],
  refresh:['Odśwież kartę Rive i spróbuj ponownie.','Reload the Rive tab and try again.'],
  missing:['Brak połączenia z Rive. Otwórz panel w głównej karcie editor.rive.app. W razie potrzeby odśwież kartę.','No connection to Rive. Open this panel in the main editor.rive.app tab. Reload that tab if needed.'],
  invalid:['Wpisz liczbę całkowitą od 200 do 2400 px.','Enter a whole number from 200 to 2400 px.']
};
let lang='pl',state={status:'loading'},tab,timer,request=0,retries=0;
get('build').textContent='v'+chrome.runtime.getManifest().version;
const t=k=>(strings[k]||strings.refresh)[lang==='en'?1:0];
function draw(){
  const floating=!!state.detached,center=!floating&&middle.checked,reverse=!floating&&swap.checked;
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
  info.textContent=build+t(msg).replace('#',msg==='active'?state.actual:state.middle?980:700);
  info.classList.toggle('warn',!!reason&&!floating||!!state.issue);
  get('apply').disabled=!!reason;
  get('apply').title=reason?info.textContent:'';
  get('retry').hidden=!['missing','loading','refresh'].includes(msg);
}
function render(){
  document.documentElement.lang=lang;
  for(const id of ['pl','en'])get(id).setAttribute('aria-pressed',String(lang===id));
  for(const id of ['before','widthLabel','swapLabel','middleLabel','anchorLabel','apply','off'])get(id).textContent=t(id);
  for(const option of get('anchor').options)option.textContent=t(option.value);
  get('retry').textContent=t('retry');
  get('action').textContent=t(state.detached?'dock':'detach');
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
  if((init||op==='set'&&!enabled)&&state.width){
    middle.checked=!!state.middle;width.value=range.value=state.width;get(state.swap?'swap':'first').checked=true;
  }
  render();
}
for(const id of ['pl','en'])get(id).onclick=()=>{
  lang=id;render();chrome.storage.local.set({lang});
};
range.oninput=()=>{width.value=range.value;draw();};
width.oninput=()=>{if(width.validity.valid)range.value=width.value;draw();};
width.onkeydown=e=>{if(e.key==='Enter')get('apply').click();};
get('first').onchange=swap.onchange=middle.onchange=draw;
get('retry').onclick=()=>{tab=null;retries=0;sync('get');};
get('detach').onclick=()=>sync('toggleWindow');
get('apply').onclick=()=>sync('set',true);
get('off').onclick=()=>sync('set',false);
get('anchor').onchange=e=>chrome.storage.local.set({anchor:e.target.value});
chrome.storage.local.get({lang:'pl',anchor:'center'}).then(data=>{
  lang=data.lang==='en'?'en':'pl';
  get('anchor').value=['center','fit','rive'].includes(data.anchor)?data.anchor:'center';
  sync('get',false,true);
});
