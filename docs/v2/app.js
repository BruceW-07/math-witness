'use strict';
const $ = id => document.getElementById(id);
const tasks = atlas.tasks;
const families = group => new Set(group.map(t => t.f)).size;
const challenge = tasks.filter(t => t.group === 'Challenge');
const lookup = id => tasks.find(t => t.id === id);
const notes = {
  Challenge:'A or B evidence, a bound gap over 5%, and no pending review. These instances determine the overall score.',
  Frontier:'Five comparison cases are shown first. Other near-optimal instances remain available for study, outside the main ranking.',
  Research:'Feasible constructions with grade C evidence. The academic reference remains open.',
  Review:'Evidence, numeric bounds or program replay need another check. Results here are provisional.',
  All:'All fixed instances across all groups. Select a problem to see its status, exact values and agent prompt.'
};
let group='Challenge', page=0, selected, active, timer;
const size=12;let cards=true;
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
const download=(el,t)=>{el.href='kits/'+t.id+'.zip';el.download=t.id+'.zip'};
const promptFor=t=>t.prompt.replace('10 minutes for research',$('time').value+' minutes for research');
const options=(field,id)=>{
  const set=tasks.filter(t=>!field||t.field===field).sort((a,b)=>a.title.localeCompare(b.title)||a.id.localeCompare(b.id,'en',{numeric:true}));
  $('pick').replaceChildren(...set.map(t=>new Option(t.title+' · '+t.id,t.id)));
  selected=set.find(t=>t.id===id)||set.find(t=>t.group==='Challenge')||set[0];
  $('pick').value=selected.id;
  download($('kit'),selected);
};
$('totals').textContent=families(tasks)+' families · '+tasks.length+' fixed instances · '+new Set(tasks.map(t=>t.field)).size+' fields';
$('field').append(new Option('All fields',''),...[...new Set(tasks.map(t=>t.field))].sort().map(f=>new Option(f,f)));
$('field').onchange=()=>options($('field').value);
$('pick').onchange=()=>{selected=lookup($('pick').value);download($('kit'),selected)};
options('','SP15-19');
function openTask(t,key=null){
  active=t;
  $('tourline').hidden=!touring;
  if($('people').open)$('people').close();
  $('meta').textContent=[t.id,t.field,t.group,'Grade '+t.grade].join(' · ');
  $('name').textContent=t.title;
  $('statement').textContent=t.prompt.split('\n\n').slice(1).join('\n\n').split('Indices start at zero.')[0].split('Research budget:')[0].trim();
  $('budget').textContent=$('time').value+' minutes · Local verification only · Save your program and receipt.';
  $('prompt').textContent=promptFor(t);
  $('source').href=t.source;
  $('source').textContent=t.grade==='C'?'Related research ↗':'Construction source ↗';
  download($('dKit'),t);
  $('calc').hidden=!t.t;
  $('proof').textContent=t.tier+' · '+(t.boundInfo||({T1:'Narrow bound',T2:'Mathematical bound',T3:'Elementary fallback',T4:'No numeric endpoint'}[t.tier]));
  if(t.id==='AN06-18'){
    const link=node('a',' · Read the derivation ↗',$('proof'));link.href='an06-bound.html';link.target='_blank';link.rel='noopener';
  }
  if(t.boundSource){
    const a=node('a',' · Bound evidence ↗',$('proof'));a.href=t.boundSource;a.target='_blank';a.rel='noopener noreferrer';
  }
  $('objective').value='';$('estimate').textContent='';
  $('facts').replaceChildren();
  for(const [key,v] of [['Status',t.why],['Direction',t.dir==='min'?'Minimize':'Maximize'],['Example',t.l],[t.grade==='C'?'Candidate':'Reference',t.s],['Best verified',t.w],[t.dir==='min'?'Lower bound':'Upper bound',t.t||t.boundNote],['Bound gap',t.room],['Sol · 10 min',t.x||'Replay mismatch'],['Vs. reference',t.result],['Sol points',t.points]]){
    const row=node('div','',$('facts'));node('span',key,row);
    if(v.length>40){
      const more=node('details','',row);
      node('summary',short(v)+' · exact value',more);node('code',v,more);
    }else node('strong',v,row);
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
async function copyTask(t){
  try{
    await navigator.clipboard.writeText(promptFor(t));
    clearTimeout(timer);
    const el=$('message');
    ($('detail').open?$('detail'):document.body).append(el);
    el.textContent='Copied '+t.id+' · '+$('time').value+' min';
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
$('dCopy').onclick=()=>copyTask(active);
for(const g of Object.keys(notes)){
  const b=node('button',g,$('tabs'));b.dataset.group=g;
  node('span',g==='All'?tasks.length:tasks.filter(t=>t.group===g).length,b);
  b.onclick=()=>{group=g;page=0;$('search').value='';render()};
}
function render(){
  const term=$('search').value.trim().toLowerCase();
  const set=tasks.filter(t=>(!$('atlas-field').value||t.field===$('atlas-field').value)&&(group==='All'||t.group===group)&&[t.id,t.title,t.field,t.group].join(' ').toLowerCase().includes(term));
  for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.group===group);
  $('note').textContent=notes[group];
  $('list').replaceChildren();viewer.clear($('gallery'));
  $('gallery').hidden=!cards;$('atlasTable').hidden=cards;
  $('cards-mode').setAttribute('aria-pressed',cards);$('table-mode').setAttribute('aria-pressed',!cards);
  if(group==='Frontier')set.sort((a,b)=>Number(b.control)-Number(a.control));
  for(const t of set.slice(page*size,page*size+size)){
    if(cards)viewer.card($('gallery'),t);
    const row=node('tr','',$('list')),cell=node('td','',row);
    node('button',t.title,cell);
    node('small',t.id+' · '+t.field+' · '+t.dir,cell);
    row.onclick=()=>openTask(t);
    for(const v of [t.n.split('=').pop().trim(),t.grade,t.grade==='C'?'—':short(t.s),short(t.w),t.t?short(t.t):(t.id.startsWith('AC18')?'Symbolic':'Finite only'),t.room,short(t.x),t.points])node('td',v,row);
    if(t.result==='Above'||t.result==='Below')node('small',t.result+' ref.',row.cells[7]);
  }
  $('range').textContent=set.length?(page*size+1)+'–'+Math.min(set.length,(page+1)*size)+' of '+set.length:'No matches. Try another name or ID.';
  $('prev').disabled=page===0;$('next').disabled=(page+1)*size>=set.length;
}
$('search').oninput=()=>{page=0;group=$('search').value?'All':'Challenge';render()};
function flip(by){page+=by;render();$('tabs').scrollIntoView({block:'start'})}
$('prev').onclick=()=>flip(-1);$('next').onclick=()=>flip(1);render();
const count=rel=>challenge.filter(t=>t.result===rel).length;
$('results').textContent=challenge.length+' instances in '+families(challenge)+' families. '+count('Above')+' above reference, '+count('Tie')+' tied, '+count('Below')+' below.';
$('mean').textContent=atlas.mean.toFixed(2);

// Keep comparisons exact even for nearly equal, long rational objectives.
function trialPoints(t,raw){
  function read(s){
    const text=s.trim().replace(/^−/,'-');
    if(!/^-?\d+(?:[./]\d+)?$/.test(text))throw Error();
    const [n,d='1']=text.split('/');
    const den=n.includes('.')?10n**BigInt(n.split('.')[1].length):BigInt(d);
    if(!den)throw Error();
    return [BigInt(n.replace('.',''))*(t.dir==='min'?-1n:1n),den];
  }
  const [l,s,b,x]=[t.l,t.s,t.t,raw].map(read);
  const diff=([a,p],[v,q])=>a*q-v*p;
  if(diff(x,b)>0n)return 'Beyond the bound. Please check the objective and verifier.';
  if(diff(x,l)<=0n)return '0 points';
  if(!diff(x,s))return '60 points';
  if(!diff(x,b))return '100 points';
  const below=diff(x,s)<0n;
  // Factors of the input denominators cancel in the first cross ratio.
  const den=below?diff(s,l)*diff(b,x):diff(b,s)*x[1];
  const num=below?60n*diff(x,l)*diff(b,s):60n*den+40n*diff(x,s)*b[1];
  const value=Number((num*200n+den)/(2n*den))/100;
  return (value===60?(below?'<60':'>60'):value===100?'<100':value===0?'<0.01':value.toFixed(2))+' points';
}
$('calc').onsubmit=e=>{
  e.preventDefault();
  try{$('estimate').textContent=trialPoints(active,$('objective').value)}
  catch{$('estimate').textContent='Use an integer, a decimal or a fraction with a positive denominator.'}
};

$('atlas-field').replaceChildren(...[...$('field').options].map(o=>o.cloneNode(true)));
$('atlas-field').onchange=()=>{page=0;render()};
$('cards-mode').onclick=()=>{cards=true;render()};
$('table-mode').onclick=()=>{cards=false;render()};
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
   ['#1   Sol 6.2 high','Program · preview','10 min',challenge.filter(t=>t.x).length+' / '+challenge.length,count('Above'),count('Tie'),count('Below'),atlas.mean.toFixed(2)],
   [action('Astra 6.3 high ↗',()=>models('paired')),'V1 · JSON','30 min',challenge.filter(t=>resultsFor(t,'astra')).length+' / '+challenge.length,'—','—','—','—']
  ]);
 }else if(view==='family'){
  $('boardNote').textContent='Select a family to inspect each size and jump to a result.';
  rows.replaceChildren();const select=node('select','',rows);select.setAttribute('aria-label','Model results by family');
  for(const f of [...new Set(tasks.map(t=>t.f))].sort())select.add(new Option(f+' · '+tasks.find(t=>t.f===f).title,f));
  const div=node('div','',rows);select.value='EG26';
  select.onchange=()=>lineTable(div,['Instance','Track','Reference','Sol · 10 min','Points','Astra · V1'],tasks.filter(t=>t.f===select.value).map(t=>{
   const a=resultsFor(t,'astra');
   return [jump(t,null,t.id),t.group,jump(t,'ref',short(t.s)),t.x?jump(t,'sol',short(t.x)):'Review',t.points,a?jump(t,'astra',short(a.value)):'—'];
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
  const name=document.createElement('a');name.textContent=u.name+' ↗';name.href=legacy?'../profile.html#'+u.id:'#profiles='+u.id;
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
 history.replaceState(null,'','#profiles'+(user?'='+user.id:''));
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
