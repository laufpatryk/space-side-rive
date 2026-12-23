// Run with Node and Playwright installed. Optionally set CHROMIUM_PATH.
const {chromium}=require('playwright'),path=require('path');
const manifest=require('../manifest.json');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
const p=await browser.newPage({viewport:{width:800,height:600}});
p.on('pageerror',error=>{throw error});
await p.addInitScript(version=>{window.chrome={};window.chrome.storage={local:{get:async d=>({...d,designAnchor:localStorage.designAnchor||d.designAnchor,reuseView:localStorage.reuse==="true"}),set:v=>{if(v.designAnchor)localStorage.designAnchor=v.designAnchor;if("reuseView" in v)localStorage.reuse=v.reuseView}}};window.chrome.tabs={query:async()=>[{id:1,url:'https://editor.rive.app/'}],sendMessage:async()=>({status:'off',ready:true,count:2})};window.chrome.runtime={getManifest:()=>({version})}},manifest.version);
await p.goto(require('url').pathToFileURL(path.resolve(__dirname,'../popup.html')).href);
{
for(const id of ['fit','rive','center']){
  await p.click('#'+id);
  await p.reload();
  await p.waitForSelector('#'+id+'[aria-pressed=true]',{timeout:1500});
}
await p.click('#reuse');
await p.reload();
await p.waitForSelector('#reuse[aria-pressed=true]',{timeout:1500});
await p.click('#create');
await p.reload();
await p.waitForSelector('#create[aria-pressed=true]',{timeout:1500});
console.log('PASS preference round trip');
let cases=0,peak=0;
for(const lang of ['pl','en'])for(const size of ['Sm','Md','Lg'])for(const hc of [false,true]){
const result=await p.evaluate(({lang,size,hc})=>{
document.getElementById(lang).click();document.getElementById('size'+size).click();
if(document.documentElement.classList.contains('hc')!==hc)document.getElementById('contrast').click();
let max=0,errors=new Set,count=0;
const r=document.querySelector('.layout-title').getBoundingClientRect();
if(r.height>30)errors.add('wrap');
for(const reuse of [true,false])for(const swap of [true,false])
for(const data of [{status:'off',single:true,ready:false,count:1},{status:'off',ready:true},{status:'active',ready:true,enabled:true,count:4},{status:'timelineRight',single:true,enabled:true},{status:'split'},{status:'missing'},{status:'narrow'},{status:'unsupported',buildId:'gh1-2'},{status:'off',issue:'failed',ready:true},{status:'waiting'},{status:'loading'}]){
reuseView=reuse;middle.checked=swap;state=data;render();count++;
const footer=document.querySelector('footer').getBoundingClientRect();
const preview=document.querySelector('#classic').getBoundingClientRect();
if(footer.bottom>580 || document.documentElement.scrollHeight>600 ||
   preview.bottom>document.querySelector('#cardClassic').getBoundingClientRect().bottom+1 ||
   document.querySelector('#controls').scrollHeight>document.querySelector('#controls').clientHeight+1)
  errors.add(data.status+' overflow');
max=Math.max(max,document.body.scrollHeight);
for(const e of document.querySelectorAll('figure div,header,body,#extraWindow,.card'))if(e.scrollWidth>e.clientWidth+1)errors.add(e.id||e.className||e.tagName);
}
state={status:'off',ready:true,count:2};render();return [count,max,...errors]},{lang,size,hc});
if(result[1]>580||result.length>2)throw Error(JSON.stringify([lang,size,hc,result]));
cases+=result[0];peak=Math.max(peak,result[1]);
}
console.log('PASS',cases,'cases, max height',peak)
}
}finally{await browser.close()}
})()
