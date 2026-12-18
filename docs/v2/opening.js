'use strict';
(()=>{
const box=document.querySelector('.showcase'), gold='#ffd47b', ice='#e9f7ff', tau=Math.PI*2;
const slides={
 'PK22-55':{name:'Circles in a circle',goal:'Fit 55 equal circles inside a unit circle. How large can each one grow?',metric:'Circle radius ↑',source:'V2 · Search',digits:5,animate:true,paint:circles,note:'Disk radius derived from the verified separation of centers.'},
 'PK24-106':{name:'Squares in a square',goal:'Shrink the outer square from a perturbed layout of 106 unit squares.',metric:'Outer side ↓',source:'V2 · Seeded search',digits:4,paint:squares,note:'Local search from a perturbed Couzo–Daniel layout. Every step passed both exact checks.'},
 'OR04-335':{name:'Depot routing',goal:'Reorder 335 deliveries to shorten the total distance. Gold marks new links.',metric:'Route length ↓',source:'Sol search',paint:(c,f,t,prev,s)=>route(c,f,prev,s.pts)},
 'GO03-29':{name:'Peaceable queens',goal:'Place equal armies on a 29 × 29 board. Opposing queens must never attack.',metric:'Queens per side ↑',source:'Sol search',paint:(c,f,t,prev)=>queens(c,f,prev)},
 'EN02-16':{name:'Wind farm',goal:'Move 16 turbines to reduce wake losses and increase annual output.',metric:'Energy in MWh ↑',source:'Sol search',digits:1,animate:true,paint:(c,f,t,prev)=>farm(c,f,prev,t),provisional:true,note:'Provisional research reference. Academic record unconfirmed.'}
};
if(location.protocol==='file:')document.querySelectorAll('a[href^="../"]').forEach(a=>{a.classList.add('legacy');a.href='https://zjuvai.cn/math-witness/'+a.getAttribute('href').slice(3)});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const formats=searches.map(s=>{
 const digits=slides[s.id].digits||0;
 return new Intl.NumberFormat('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits});
});
const fmt=(v,i)=>formats[i].format(v);
const stamp=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};
const series=searches.map(({frames:f})=>f.map(({x},k)=>.77*k/(f.length-1)+.23*(x-f[0].x)/(f.at(-1).x-f[0].x)));
function canvas(el,size){
 const r=el.getBoundingClientRect(),dpi=Math.min(devicePixelRatio,2.5);
 if(!r.width||!r.height)return;
 const w=Math.round(dpi*r.width),h=Math.round(dpi*r.height);
 if(w!==el.width||h!==el.height){el.width=w;el.height=h}
 const c=el.getContext('2d');c.resetTransform();c.clearRect(0,0,w,h);
 if(size){c.translate(w/2,h/2);c.scale(w/size,h/size)}
 else c.scale(dpi,dpi);
 c.lineCap='round';c.lineJoin='round';return c
}
function dot(c,x,y,r,fill,stroke,width=1){
 c.beginPath();c.arc(x,y,r,0,tau);
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function line(c,p,color,w=1){
 c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
 c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
const tones=['#f8ebc6', '#bce5e1', '#75c9c6', '#4a9cad', '#426aa1'],outline='#b6d0ecba',ground='#0c2045';
const mix=(a,b,p)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-p)+parseInt(b.slice(i,i+2),16)*p)).join(',')+')';
const sunset=['#ffe5b2','#f6bb9f','#db9ba7','#9a98cb','#698fd1'];
function ink(x,y,palette=tones){
 const a=Math.min(.999,Math.max(0,.5+.34*x+.37*y+.08*Math.sin(x*4-y*3)))*(palette.length-1),k=Math.floor(a);
 return mix(palette[k],palette[k+1],a-k)
}
function circles(c,f,t){
 const R=220,rad=R*f.x;
 dot(c,0,0,R+1.5,ground,outline,1.25);
 const theta=.18*Math.sin(.21*t)-.06,cos=Math.cos(theta),sin=Math.sin(theta);
 for(const [u,v]of f.p){
   const x=u*cos-v*sin,y=-u*sin-v*cos;
   dot(c,R*x,R*y,rad-.55,ink(x,y),'#ffffff35',.65);
 }
}
function squares(c,f,t,prev,s){
 const unit=440/s.frames[0].x,L=f.x*unit,r=L/2;
 c.fillStyle=ground;c.fillRect(-r,-r,L,L);
 c.lineWidth=1.15;c.strokeStyle=outline;c.strokeRect(-r-2,-r-2,L+4,L+4);
 for(const [u,v,theta]of f.p){
   const x=(u-.5)*L,y=(.5-v)*L,w=unit/2;
   c.save();c.translate(x,y);c.rotate(-theta);
   c.fillStyle=ink(2*u-1,1-2*v,sunset);c.fillRect(-w+.85,-w+.85,unit-1.7,unit-1.7);
   c.restore()
 }
}
function route(c,f,prev,pts){
 const xy=pts.map(([x,y])=>[(x-500)*.444,(500-y)*.444]);
 for(let i=-222;i<=222;i+=44.4){line(c,[[i,-222],[i,222]],'#b7dfff20');line(c,[[-222,i],[222,i]],'#b7dfff20')}
 const key=(a,b)=>Math.min(a,b)*pts.length+Math.max(a,b);
 const links=state=>{const set=new Map();state.routes.forEach((r,j)=>{
   const path=[0,...r,0];path.slice(1).forEach((b,i)=>set.set(key(path[i],b),[xy[path[i]],xy[b],r[0]]))
 });return set};
 const old=links(prev),now=links(f),changed=[];
 for(const [id,[a,b,s]]of now){
   if(!old.has(id))changed.push([a,b]);
   else line(c,[a,b],['#8fc4ff','#75ddd2','#81a2ed','#b6b5ff','#a4cfea'][s%5],1.55)
 }
 for(const v of changed)line(c,v,gold,3.2);
 for(const [x,y]of xy)dot(c,x,y,2.45,ice,'#1b3765',.65);
 for(const v of changed)for(const [x,y]of v)dot(c,x,y,3.2,gold);
 dot(c,...xy[0],6,gold,'#fff3cf',1.7)
}
function queens(c,f,prev){
 const w=15.2,r=29*w/2;
 for(let j=0;j<29;j++)for(let i=0;i<29;i++){
   c.fillStyle=(i+j)%2?'#7aade83c':'#85b4f217';c.fillRect(i*w-r,j*w-r,w,w)
 }
 for(const color of ['black','white']){
   const before=new Set(prev[color].map(String));
   for(const pos of f[color]){
     const [j,i]=pos,x=(i-14)*w,y=(j-14)*w;
     if(!before.has(String(pos)))dot(c,x,y,7,null,gold,1.8);
     dot(c,x,y,5.1,color==='white'?ice:'#081b3a',color==='white'?'#fff':'#83c4ff',1.1)
   }
 }
}
function farm(c,f,prev,t){
 const r=210,pos=([x,y])=>[x*r/13e12,-y*r/13e12];
 dot(c,0,0,r,'#3372bc24','#afd9ffa6',1.4);
 for(let i=1;i<5;i++)dot(c,0,0,r*i/5,null,'#a9ceff36');
 const freq=[25,24,29,36,63,65,100,122,63,38,39,83,213,46,32,22];
 freq.forEach((v,i)=>{
   const a=i*Math.PI/8,at=d=>[Math.sin(a)*d,-Math.cos(a)*d];
   line(c,[at(216),at(216+.14*v)],'#a8ceff99',3);
 });
 // Site arrays are unordered. Show the last layout as a faint outline.
 if(f!==prev)for(const prior of prev.sites)dot(c,...pos(prior),6,null,'#a3ccff65',1.2);
 for(const [i,s]of f.sites.entries()){
   const [x,y]=pos(s),moved=prev.sites.every(q=>{const [a,b]=pos(q);return Math.hypot(a-x,b-y)>4});

   dot(c,x,y,21,'#72bafa13','#a2d6fc4b');
   for(let j=0;j<3;j++){
     const a=j*tau/3+t*1.4+i,dx=Math.cos(a),dy=Math.sin(a);
     c.beginPath();c.moveTo(x,y);c.lineTo(x+6*dx-2*dy,y+6*dy+2*dx);c.lineTo(x+16*dx,y+16*dy);c.fillStyle=moved?gold:ice;c.fill()
   }
   dot(c,x,y,2.6,moved?gold:ice)
 }
}
function plot(f,k){
 const el=$('trajectory'),c=canvas(el);if(!c)return;
 const w=el.clientWidth,h=el.clientHeight,lo=Math.min(f[0].x,f.at(-1).x),range=Math.abs(f[0].x-f.at(-1).x);
 const points=f.slice(0,k+1).map(({x},i)=>[5+(w-10)*i/(f.length-1),h-6-(h-12)*(x-lo)/range]);
 c.setLineDash([2,4]);for(const y of [6,h/2,h-6])line(c,[[5,y],[w-5,y]],'#b3ceff46');c.setLineDash([]);
 const end=points.at(-1);
 if(k){
   const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f6ca6840');g.addColorStop(1,'#f6ca6804');
   line(c,points,gold,1.8);c.lineTo(end[0],h);c.lineTo(5,h);c.fillStyle=g;c.fill()
 }
 dot(c,...end,5,'#ffd77e4d');dot(c,...end,3,gold)
}
let before='',previous=-1;
function render(i,k,t){
 const s=searches[i],f=s.frames[k],prev=s.frames[Math.max(0,k-1)];
 const slide=slides[s.id];
 if(i!==previous){
   const {name,goal,metric,source}=slide;
   stamp('sourceName',source+'  ·  '+s.id);stamp('example',name);
   $('example').onclick=()=>openTask(lookup(s.id),source==='Sol search'?'sol':null);
   $('example').title='Open the V2 task';
   stamp('exampleGoal',goal);stamp('metric',metric);
   stamp('anchor',fmt(s.base,i));stamp('refName',slide.provisional?'Provisional ref.':'Reference');
   $('refName').title=slide.note||'';
   stamp('target',fmt(s.ref,i));previous=i;
 }
 const id=i+'/'+k+'/'+innerWidth;
 if(before!==id){
   before=id;stamp('best',fmt(f.x,i));$('best').title=String(f.x);
   stamp('step',k?'Step '+k+' / '+(s.frames.length-1):'Initial construction');
   const d=f.x-s.frames[0].x;
   stamp('change',k?(d>0?'+':'−')+fmt(Math.abs(d),i)+' vs start':'');
   for(const [key,mark] of [['anchor',s.base],['target',s.ref]]){
     const met=s.frames.at(-1).x<s.frames[0].x?f.x<=mark:f.x>=mark;
     $(key).parentNode.classList.toggle('met',met);
     $(key).title=(met?'Reached':'Not yet reached')+' · '+mark;
   }
   plot(s.frames,k);
 }else if(!slide.animate)return;
 const c=canvas($('construction'),520);if(!c)return;
 slide.paint(c,f,t,prev,s);
}
// Only the elapsed display time is compressed. Each visual and its metric share one checkpoint.
const lead=.25, searchTime=4.825, hold=1.425, fade=.25;
const duration=lead+searchTime+hold;
let elapsed=0,last=null,visible=true,current=0,raf=0;
const featured=new URLSearchParams(location.hash.slice(1)).get('show');
if(featured)current=Math.max(0,searches.findIndex(s=>s.id===featured));
function tick(now){
 raf=0;
 if(document.hidden||!visible||document.querySelector('dialog[open]')){last=null;return}
 if(last!==null)elapsed+=(now-last)/1000;
 last=now;
 const t=reduced.matches?lead+searchTime+.1:elapsed%duration;
 const i=reduced.matches?(previous>=0?previous:current):(Math.floor(elapsed/duration)+current)%searches.length;
 const pct=Math.min(1,Math.max(0,(t-lead)/searchTime));
 const k=series[i].findLastIndex(x=>x<=pct);
 box.style.opacity=String(Math.min(1,elapsed<fade?1:t/fade,(duration-t)/fade));
 render(i,Math.max(k,0),t);
 if(!reduced.matches)raf=requestAnimationFrame(tick)
}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
$('pick').addEventListener('change',()=>{
 const i=searches.findIndex(s=>s.id===$('pick').value);
 if(i<0)return;
 current=i;elapsed=0;last=null;wake();
});
new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(box);
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',wake));
document.addEventListener('visibilitychange',wake);
reduced.addEventListener('change',()=>{if(reduced.matches&&previous>=0){current=previous;elapsed=lead+searchTime+.1}last=null;wake()});
window.addEventListener('resize',()=>{before='';wake()});wake()
})();
