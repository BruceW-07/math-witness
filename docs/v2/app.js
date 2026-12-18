'use strict';
const $ = id => document.getElementById(id);
const tasks = atlas.tasks;
const families = group => new Set(group.map(t => t.f)).size;
const challenge = tasks.filter(t => t.group === 'Challenge');
const lookup = id => tasks.find(t => t.id === id);
const notes = {
  Challenge:'A or B evidence, more than 5% room, and no pending review. Only these instances count in the score preview.',
  Frontier:'At most 5% room or just one integer step left. A small interval can still contain a difficult open problem.',
  Research:'Feasible constructions with grade C evidence. The academic reference remains open.',
  Review:'Evidence, numeric bounds or program replay need another check. Results here are provisional.',
  Solved:'The best verified construction meets the theoretical bound. These instances serve as controls.',
  All:'All fixed instances across the five groups. Select a problem to see its status, exact values and agent prompt.'
};
let group='Challenge', page=0, selected, active, timer;
const size=10;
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
function openTask(t){
  active=t;
  $('meta').textContent=[t.id,t.field,t.group,'Grade '+t.grade].join(' · ');
  $('name').textContent=t.title;
  $('statement').textContent=t.prompt.split('\n\n').slice(1).join('\n\n').split('Indices start at zero.')[0].split('Research budget:')[0].trim();
  $('budget').textContent=$('time').value+' minutes · Local verification only · Save your program and receipt.';
  $('prompt').textContent=promptFor(t);
  $('source').href=t.source;
  $('source').textContent=t.grade==='C'?'Related research ↗':'Construction source ↗';
  download($('dKit'),t);
  $('calc').hidden=t.group!=='Challenge';
  $('objective').value='';$('estimate').textContent='';
  $('facts').replaceChildren();
  for(const [key,v] of [['Status',t.why],['Direction',t.dir==='min'?'Minimize':'Maximize'],['Example',t.l],[t.grade==='C'?'Candidate':'Reference',t.s],['Best verified',t.w],['Bound',t.t||'No numeric bound'],['Room',t.room],['Sol · 10 min',t.x||'Replay mismatch'],['Vs. reference',t.result],['Trial points',t.points]]){
    const row=node('div','',$('facts'));node('span',key,row);
    if(v.length>40){
      const more=node('details','',row);
      node('summary',short(v)+' · exact value',more);node('code',v,more);
    }else node('strong',v,row);
  }
  $('prompt').parentNode.open=false;
  $('detail').showModal();$('detail').scrollTop=0;
  if(location.hash!=='#task='+t.id) history.replaceState(null,'','#task='+t.id);
}
$('inspect').onclick=()=>openTask(selected);
$('demo').onclick=()=>openTask(lookup('SP15-19'));
document.querySelector('.close').onclick=()=>$('detail').close();
$('detail').onclick=e=>{if(e.target===$('detail'))$('detail').close()};
$('detail').onclose=()=>{if(location.hash.startsWith('#task='))history.replaceState(null,'',location.pathname+location.search)};
function route(){
  const t=lookup(location.hash.split('#task=')[1]);
  if(t){options('',t.id);$('field').value='';openTask(t)}
}
window.addEventListener('hashchange',route);
route();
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
  const set=tasks.filter(t=>(group==='All'||t.group===group)&&[t.id,t.title,t.field,t.group].join(' ').toLowerCase().includes(term));
  for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.group===group);
  $('note').textContent=notes[group];
  $('list').replaceChildren();
  for(const t of set.slice(page*size,page*size+size)){
    const row=node('tr','',$('list')),cell=node('td','',row);
    node('button',t.title,cell);
    node('small',t.id+' · '+t.field+' · '+t.dir,cell);
    row.onclick=()=>openTask(t);
    for(const v of [t.n.split('=').pop().trim(),t.grade,t.grade==='C'?'—':short(t.s),short(t.w),short(t.t),t.room,short(t.x),t.points])node('td',v,row);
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

// Project each verified construction on its own spherical convex hull.
function showSphere(){
  const canvas=$('sphere'), c=canvas.getContext('2d');
  const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0);
  const unit=a=>a.map(v=>v/Math.hypot(...a));
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
  const tau=Math.PI*2;
  let points,edges,pair,angle=0,raf=0,prev=0,elapsed=0;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=media.matches,visible=true;
  function set(which){
    pair=atlas.closest[which];
    const source=atlas.points[which].map(unit);
    const [a,b]=pair.map(i=>source[i]);
    const x=unit(sub(a,b)),z=unit(a.map((v,i)=>v+b[i])),y=cross(z,x);
    points=source.map(p=>[dot(p,x),dot(p,y),dot(p,z)]);
    edges=[];
    for(let i=0;i<points.length;i++)for(let j=0;j<i;j++){
      const p=points[i],q=points[j];
      if(points.some((r,k)=>{
        if(k===i||k===j)return false;
        const n=cross(sub(q,p),sub(r,p));
        const signs=points.map(t=>dot(n,sub(t,p)));
        return Math.max(...signs)<1e-8||Math.min(...signs)>-1e-8;
      }))edges.push([i,j]);
    }
    angle=-.28;
    $('angle').textContent='Closest pair · '+(Math.acos(dot(a,b))*360/tau).toFixed(8)+'°';
    $('ref').setAttribute('aria-pressed',which===0);
    $('sol').setAttribute('aria-pressed',which===1);
    draw();
  }
  const circle=(x,y,r,color)=>{
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
  };
  function draw(){
    c.clearRect(0,0,1050,860);
    const progress=paused?1:Math.min(elapsed/1350,1);
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const projected=points.map(([x,y,z],i)=>{
      const a=x*cos+z*sin,b=z*cos-x*sin;
      const p=1-(1-Math.max(0,Math.min(1,progress*1.24-i*.013)))**3;
      return [525+367*(a*.91-y*.414)*(.36+.64*p),915+(422+367*(a*.414+y*.91)-915)*p,b,p];
    });
    const glow=c.createRadialGradient(475,355,50,525,422,421);
    glow.addColorStop(0,'#80b7fe22');glow.addColorStop(.86,'#679cf914');glow.addColorStop(1,'#679cf900');
    c.globalAlpha=progress;circle(525,422,421,glow);
    for(let i=0;i<126;i++){
      const x=(i*283.19)%1050,y=(i*i*31.43)%860;
      if(Math.hypot(x-525,y-422)>387)circle(x,y,i%4?.9:1.8,'#c8ddffaa');
    }
    c.beginPath();c.arc(525,422,367,0,tau);c.lineWidth=1.6;c.strokeStyle='#cbe2ff66';c.stroke();
    for(const [i,j] of edges){
      const [ax,ay,az]=projected[i],[bx,by,bz]=projected[j];
      const gold=pair.includes(i)&&pair.includes(j);
      c.globalAlpha=progress**3*(gold?1:.55+.21*(az+bz));
      c.strokeStyle=gold?'#ffda7a':'#d1e6ff';c.lineWidth=gold?4.2:1.65;
      c.beginPath();c.moveTo(ax,ay);
      const m=unit([ax+bx-1050,ay+by-844,(az+bz)*367]);
      c.quadraticCurveTo(1050+734*m[0]-(ax+bx)/2,844+734*m[1]-(ay+by)/2,bx,by);
      c.stroke();
    }
    projected.forEach(([x,y,z,p],i)=>{
      const gold=pair.includes(i),r=gold?10:6+z*2;
      c.globalAlpha=p*(gold?1:.78+.22*z);
      c.shadowBlur=gold?31:19;c.shadowColor=gold?'#ffba48':'#aaccff';
      circle(x,y,r*1.9,gold?'#ffd15e44':'#dcedff23');
      circle(x,y,r,gold?'#ffd476':'#f4f9ff');c.shadowBlur=0;
      circle(x,y,r*.47,'white');
    });
    c.globalAlpha=1;
  }
  function loop(now){
    const dt=prev?Math.min(now-prev,60):0;prev=now;
    elapsed+=dt;angle+=.000135*dt;draw();
    raf=requestAnimationFrame(loop);
  }
  function sync(){
    cancelAnimationFrame(raf);prev=0;
    $('pause').textContent=paused?'▶':'Ⅱ';
    $('pause').setAttribute('aria-label',paused?'Play rotation':'Pause rotation');
    if(paused){elapsed=1400;draw()}else if(visible)raf=requestAnimationFrame(loop);
  }
  $('ref').onclick=()=>set(0);$('sol').onclick=()=>set(1);
  $('pause').onclick=()=>{paused=!paused;sync()};
  media.onchange=()=>{paused=media.matches;sync()};
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  set(0);sync();
}
showSphere();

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
