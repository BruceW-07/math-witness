'use strict';
const $ = id => document.getElementById(id);
const tasks = atlas.tasks;
const families = group => new Set(group.map(t => t.f)).size;
const challenge = tasks.filter(t => t.group === 'Challenge');
const lookup = id => tasks.find(t => t.id === id);
const notes = {
  Challenge:'A or B evidence, a bound gap over 5%, and no pending review. These instances determine the overall score.',
  Frontier:'Near-optimal instances for comparison, outside the main ranking.',
  Research:'Feasible constructions with grade C evidence. The academic reference remains open.',
  Review:'Evidence, numeric bounds or program replay need another check. Results here are provisional.',
  All:'The filters count instances. The index below counts problem families.'
};
let selected, active, timer;
const node=(tag,text,parent)=>{
  const el=document.createElement(tag);
  el.textContent=text;
  parent.append(el);
  return el;
};
const short = raw => {
  if(!raw) return '—';
  const [n,d='1']=raw.split('/');
  if(d==='1' && n.length<=10)return n;
  const num=s=>Number(s.slice(0,15));
  const a=n.replace('-','');
  const power=Math.max(0,a.length-15)-Math.max(0,d.length-15);
  const v=(n.startsWith('-')?-1:1)*num(a)/num(d)*10**power;
  return Number.isFinite(v)?String(Number(v.toPrecision(7))):'See exact';
};

const promptFor=(t,n=$('time').value)=>t.prompt.replace('10 minutes for research',n+(Number(n)===1?' minute':' minutes')+' for research');
const options=(field,id)=>{
  const set=tasks.filter(t=>!field||t.field===field).sort((a,b)=>a.title.localeCompare(b.title)||a.id.localeCompare(b.id,'en',{numeric:true}));
  $('pick').replaceChildren(...set.map(t=>new Option(t.title+' · '+t.id,t.id)));
  selected=set.find(t=>t.id===id)||set.find(t=>t.group==='Challenge')||set[0];
  $('pick').value=selected.id;
};
$('field').append(new Option('All fields',''),...[...new Set(tasks.map(t=>t.field))].sort().map(f=>new Option(f,f)));
$('field').onchange=()=>options($('field').value);
$('pick').onchange=()=>{selected=lookup($('pick').value)};
options('','PK22-55');
function openTask(t,key=null){
  active=t;
  $('tourline').hidden=!touring;
  if($('people').open)$('people').close();
  $('meta').textContent=[t.id,t.field,t.n].join(' · ');
  $('name').textContent=t.title;
  $('brief').textContent=shortGoals[t.f];
  renderDefinition($('statement'),t.prompt.split('\n\n').slice(1).join('\n\n').split('Indices start at zero.')[0].split('Research budget:')[0].trim());
  $('definition').open=false;
  if(!$('detail').open)$('cardMinutes').value=$('time').value;
  if($('cardMinutes').oninput)$('cardMinutes').dispatchEvent(new Event('input'));
  else $('prompt').textContent=promptFor(t,$('cardMinutes').value);
  $('source').href=t.source;
  $('source').textContent=t.grade==='C'?'Related research ↗':'Construction source ↗';

  $('proof').replaceChildren();
  $('measure').textContent=t.id;
  if(t.id==='AN06-18'){
    const link=node('a',' · Read the derivation ↗',$('proof'));link.href='an06-bound.html';link.target='_blank';link.rel='noopener';
  }
  if(t.boundSource){
    const a=node('a',' · Bound evidence ↗',$('proof'));a.href=t.boundSource;a.target='_blank';a.rel='noopener noreferrer';
  }
  $('prompt').parentNode.open=false;
  $('detail').showModal();$('detail').scrollTop=0;
  history.replaceState(null,'','#task='+t.id+(key?'&entry='+key:''));
  viewer.open(t,key);
}
$('inspect').onclick=()=>openTask(selected);

document.querySelector('.close').onclick=()=>$('detail').close();
$('detail').onclick=e=>{if(e.target===$('detail'))$('detail').close()};
$('detail').onclose=()=>{touring=false;viewer.hide();clearTimeout(timer);$('message').textContent='';if(location.hash.startsWith('#task='))history.replaceState(null,'',location.pathname+location.search)};
function route(){
  const q=new URLSearchParams(location.hash.slice(1));
  if(q.has('profiles'))return profile(q.get('profiles'));
  const t=lookup(q.get('task'));
  if(t){options('',t.id);$('field').value='';openTask(t,q.get('entry'))}
}
window.addEventListener('hashchange',route);
async function copyTask(t,n=$('time').value){
  try{
    await navigator.clipboard.writeText(promptFor(t,n));
    clearTimeout(timer);
    const el=$('message');
    ($('detail').open?$('detail'):document.body).append(el);
    el.textContent='Copied '+t.id+' · '+n+' min';
    timer=setTimeout(()=>el.textContent='',2800);
  }catch{
    if(!$('detail').open)openTask(t);
    $('prompt').parentNode.open=true;
    $('prompt').scrollIntoView({block:'start'});
    const range=document.createRange();range.selectNodeContents($('prompt'));
    getSelection().removeAllRanges();getSelection().addRange(range);
  }
}
$('copy').onclick=()=>copyTask(selected);
$('dCopy').onclick=()=>copyTask(active,Number($('cardMinutes').value));
mountCatalogue();
const count=rel=>challenge.filter(t=>t.result===rel).length;
$('results').textContent=challenge.length+' instances in '+families(challenge)+' families. '+count('Above')+' above reference, '+count('Tie')+' tied, '+count('Below')+' below.';
$('mean').textContent=atlas.mean.toFixed(2);

const {action,lineTable}=viewer;
const resultsFor=(t,k)=>t.frames.find(f=>f.key===k);
const jump=(t,k,label)=>action(label,()=>openTask(t,k));
for(const [n,text]of [[families(tasks),'Problem families'],[tasks.length,'Instances'],[challenge.length,'Scored challenges'],[new Set(tasks.map(t=>t.field)).size,'Fields']]){
 const div=node('div','',$('stats'));node('dt',n,div);node('dd',text,div);
}
function models(view){
 for(const b of $('board-tabs').children)b.setAttribute('aria-pressed',b.dataset.view===view);
 const rows=$('modelRows');rows.scrollTop=0;
 if(view==='overall'){
  $('boardNote').textContent='The program track averages sizes within each family, then weights families equally. Historical JSON results are shown separately.';
  lineTable(rows,['Model','Track','Budget','Coverage','Above','Tied','Below','Score'],[
   ['#1   Sol 6.2 high','Program · beta','10 min',challenge.filter(t=>t.x).length+' / '+challenge.length,count('Above'),count('Tie'),count('Below'),atlas.mean.toFixed(2)],
   [action('Astra 6.3 high ↗',()=>models('paired')),'V1 · JSON','30 min',challenge.filter(t=>resultsFor(t,'astra')).length+' / '+challenge.length,'—','—','—','—']
  ]);
 }else if(view==='family'){
  $('boardNote').textContent='Select a family to inspect each size and jump to a result.';
  rows.replaceChildren();const select=node('select','',rows);select.setAttribute('aria-label','Model results by family');
  for(const f of [...new Set(tasks.map(t=>t.f))].sort())select.add(new Option(f+' · '+tasks.find(t=>t.f===f).title,f));
  const div=node('div','',rows);if(tasks.some(t=>t.f==='EG26'))select.value='EG26';
  select.onchange=()=>lineTable(div,['Instance','Track','Search Base','Reference','Sol · 10 min','Points','Astra · V1'],tasks.filter(t=>t.f===select.value).map(t=>{
   const a=resultsFor(t,'astra');
   return [jump(t,null,t.id),t.group,jump(t,'base',short(t.l)),jump(t,'ref',short(t.s)),t.x?jump(t,'sol',short(t.x)):'Review',t.points,a?jump(t,'astra',short(a.value)):'—'];
  }));
  select.onchange();
 }else{
  const stats=[1,0,-1].map(v=>atlas.paired.filter(p=>p[1]===v).length);
  $('boardNote').textContent='Historical comparison only. Across '+atlas.paired.length+' shared instances, Astra leads on '+stats[0]+', ties on '+stats[1]+' and trails on '+stats[2]+'. The budgets and submission protocols differ.';
  lineTable(rows,['Instance','Track','Sol · 10 min','Astra · 30 min','Exact comparison'],atlas.paired.map(([id,d])=>{
   const t=lookup(id);
   return [jump(t,null,id),t.group,jump(t,'sol',short(t.x)),jump(t,'astra',short(resultsFor(t,'astra').value)),d>0?'Astra ahead':d<0?'Sol ahead':'Tie'];
  }));
 }
}
for(const b of $('board-tabs').children)b.onclick=()=>models(b.dataset.view);
models('overall');
function userTable(holder,users,legacy){
 lineTable(holder,['Contributor','Rank','Verified','Instances','Breakthroughs','Points'],users.map(u=>{
  const name=document.createElement('a');name.textContent=u.name+' ↗';name.href=legacy?(location.protocol==='file:'?'https://zjuvai.cn/math-witness/profile.html#':'../profile.html#')+u.id:'#profiles='+u.id;
  if(!legacy)name.onclick=e=>{e.preventDefault();profile(u.id)};
  return [name,u.rank?'#'+u.rank:'—',u.verified,u.sizes,u.breakthroughs,legacy?Number(u.points).toFixed(2):u.points];
 }));
}
function community(){
 $('communityNote').textContent=atlas.users.length?'Verified V2 program results.':'No verified V2 community submissions yet. The following ranks belong to the V1 archive.';
 if(atlas.users.length)userTable($('users'),atlas.users,false);
 else userTable($('users'),atlas.archive,true);
}
community();
if(location.protocol!=='file:')fetch('../atlas-data/profiles/index.json',{cache:'no-cache'}).then(res=>res.json()).then(data=>{
 if(Array.isArray(data.users)){atlas.archive=data.users;community()}
}).catch(()=>{});
function profile(id){
 const root=$('profilesContent'),user=atlas.users.find(u=>u.id===id);
 if($('detail').open)$('detail').close();
 viewer.clear(root);$('personTitle').textContent=user?user.name:'Profiles';
 $('profileNote').textContent=user?'#'+user.rank+' overall · '+user.points+' points · '+user.verified+' verified programs':'Select a contributor to view their verified constructions.';
 if(user){
  root.append(action('← All profiles',()=>profile('')));
  const wall=node('div','',root);wall.className='profile-wall';
  for(const item of user.history)viewer.card(wall,lookup(item.task),item.key,item.rank);
 }else{
  if(atlas.users.length)userTable(node('div','',root),atlas.users,false);
  node('h3','V1 archive',root);userTable(node('div','',root),atlas.archive,true);
 }
 history.replaceState(null,'','#profiles'+(user?'='+user.id:id&&/^[a-z0-9-]{1,39}$/.test(id)?'='+id:''));
 $('people').showModal();$('people').scrollTop=0;
}
$('people').querySelector('.close').onclick=()=>$('people').close();
$('people').onclose=()=>{if(location.hash.startsWith('#profiles'))history.replaceState(null,'',location.pathname+location.search)};
let tourIndex=0,touring=false;
function tour(step){
 touring=true;
 tourIndex=(tourIndex+step+atlas.gallery.length)%atlas.gallery.length;
 $('tourcount').textContent=(tourIndex+1)+' / '+atlas.gallery.length;
 openTask(lookup(atlas.gallery[tourIndex].scenes[0].id));
}
$('tour').onclick=()=>{tourIndex=0;tour(0)};
$('previous-task').onclick=()=>tour(-1);$('next-task').onclick=()=>tour(1);
route();
