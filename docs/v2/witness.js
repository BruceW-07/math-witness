/* Math Witness • scene projections of verified objects.
 * All coordinates are for illustration. No ranking or verification happens here.
 * The caller owns the clock. No timers, DOM dependencies or input modification. */
(function () {
'use strict';
const cache=new WeakMap();
const {sin,cos,hypot,PI,abs,min,max,sqrt,floor,ceil}=Math, tau=2*PI;
const ice='#eff9ff',blue='#91c8ff',aqua='#73edd9',gold='#ffce77',peach='#ff9b76',violet='#c6a6ff';
const colors=[blue,peach,aqua,gold,violet,'#8ceafa','#f5adcc','#adc786','#ed7a87','#8b99fc'];
const seq=(n,fn=i=>i)=>Array.from({length:n},(_,i)=>fn(i));
const tint=i=>colors[abs(i)%colors.length];
const norm=p=>{const d=hypot(...p)||1;return p.map(v=>v/d)};
const rat=x=>{if(typeof x==='number')return x;const [a,b=1]=String(x).split('/');return +a/+b};
const poly=(a,x)=>Array.isArray(a)?a.reduceRight((s,k)=>s*x+rat(k),0):rat(a);
const bits=(s,n,b=2)=>Number(s).toString(b).padStart(n,'0');
const hex=x=>Array.from(x,c=>bits(parseInt(c,16),4)).join('');
const extent=v=>v.reduce(([a,b],x)=>[min(a,x),max(b,x)],[Infinity,-Infinity]);
function fit(pts,frame=pts){
 const bounds=seq(frame[0].length,i=>extent(frame.map(p=>p[i])));
 const scale=max(...bounds.map(([a,b])=>b-a))||1;
 return pts.map(p=>p.map((v,i)=>(2*v-bounds[i][0]-bounds[i][1])/scale));
}
function unitroot(o){
 if(!o.isolating_interval)return 0;
 let [a,b]=o.isolating_interval.map(rat);
 const P=x=>poly(o.minimal_polynomial,x);
 const sign=Math.sign(P(a));
 for(let i=0;i<80&&a<b;i++){
  const mid=(a+b)/2;
  if(P(mid)===0)return mid;
  if(Math.sign(P(mid))===sign)a=mid;else b=mid;
 }
 return (a+b)/2;
}
function dotPlot(g,pts,tags=[],radius=2.35){
 pts.forEach(([x,y],i)=>g.dot(x,y,tags[i]||ice,radius,i/pts.length));
}
function scene(title,paint,ratio=1){return {title,paint,ratio}}
function cloud(title,points,edges=[],tags=[],sphere=false){
 const p=sphere?points.map(norm):fit(points);
 const d=max(1,...p.map(v=>hypot(...v)));
 return scene(title,g=>{
  const a=.24*g.t+.68,si=sin(a),co=cos(a);
  const v=p.map(([x,y,z])=>[(co*x+si*z)/d,(.86*y+.51*(co*z-si*x))/d,(.86*(co*z-si*x)-.51*y)/d]);
  if(sphere)g.ring(0,0,1,blue,.46);
  for(const [i,j,col=blue] of edges)g.line(v[i],v[j],col,.43+.14*(v[i][2]+v[j][2]),.95);
  for(let i=0;i<v.length;i++){
   const [x,y,z]=v[i];
   g.dot(x,y,tags[i]||ice,(v.length>55?2.8:3.6)+z,i/v.length,.73+.26*z);
  }
 });
}
// Contact edges require exact equality. Arithmetic here only chooses which
// links to draw. Inputs rounded by JSON.parse cannot certify contacts.
function rational(x){
 if(typeof x==='number'&&!Number.isSafeInteger(x))return null;
 const raw=String(x),decimal=raw.split('.');
 if(decimal.length===2)return [BigInt(decimal.join('')),10n**BigInt(decimal[1].length)];
 const [u,v=1]=raw.split('/');return [BigInt(u),BigInt(v)];
}
function touches(a,b){
 let u=0n,v=1n;
 for(let i=0;i<3;i++){
  const [x,d]=a[i],[y,e]=b[i],delta=x*e-y*d,den=d*e;
  u=u*den*den+v*delta*delta;v*=den*den;
 }
 return u===2n*v;
}
function lattice(f,o){
 const p=f==='CH03'?o.atoms.map(a=>a.slice(1)):o.signals||o.points.map(p=>p.map(rat));
 let d=Infinity;const pairs=[];
 for(let i=0;i<p.length;i++)for(let j=0;j<i;j++){
  const dist=hypot(...p[i].map((x,k)=>x-p[j][k]));
  d=min(d,dist);pairs.push([dist,i,j]);
 }
 const contacts=f==='CH04';
 const exact=contacts?o.points.map(row=>row.map(rational)):null;
 const available=!contacts||exact.every(row=>row.every(Boolean));
 const edges=pairs.filter(([x,i,j])=>contacts?available&&touches(exact[i],exact[j]):x<=1.16*d).map(([,i,j])=>[i,j]);
 const tags=f==='CH03'?o.atoms.map(a=>a[0]?gold:aqua):p.map(()=>contacts?gold:aqua);
 return cloud(contacts?(available?'Sphere contacts':'Sphere centres'):f==='EE06'?'Signals · near neighbours':'Atomic sites · near neighbours',p,edges,tags);
}
function shells(f,o){
 let p=o.points||o.directions;
 if(f==='NA08')p=o.nodes.map(([x,y,h])=>[2e15*x,2e15*y,h*(1e30-x*x-y*y)]);
 if(f==='PH05')p=o.rays.map(v=>seq(3,i=>v[2*i]+v[2*i+1]*sqrt(o.d)));
 p=p.map(norm);
 const edges=[];
 if(p.length<=100){
  for(let i=0;i<p.length;i++){
   const near=p.map(([x,y,z],j)=>[j,hypot(x-p[i][0],y-p[i][1],z-p[i][2])]).sort((a,b)=>a[1]-b[1]);
   for(const [j]of near.slice(1,4))if(i!==j)edges.push([i,j]);
  }
 }
 return cloud(f==='PH05'?'Ray directions':f==='PH01'?'Charge directions':'Spherical directions · nearby points',p,edges,[],true);
}
function solids(o){
 const p=[],e=[];
 const join=(i,j,k)=>e.push([i,j,tint(k)]);
 if(o.tiles){
  o.tiles.forEach((t,k)=>{for(const v of t){const j=p.push(v)-1;for(let i=k*4;i<j;i++)join(i,j,k)}});
 }else{
  o.cubes.forEach(([x,y,z,a,b,c,d],k)=>{
   const q=a*a+b*b+c*c+d*d;
   const R=[[q-2*c*c-2*d*d,2*(b*c-a*d),2*(b*d+a*c)],[2*(b*c+a*d),q-2*b*b-2*d*d,2*(c*d-a*b)],[2*(b*d-a*c),2*(c*d+a*b),q-2*b*b-2*c*c]];
   for(let j=0;j<8;j++){
    const center=[x,y,z];p.push(R.map((r,i)=>center[i]+5e18*r.reduce((s,v,l)=>s+v*((j>>l&1)?1:-1),0)/q));
    for(const mask of [1,2,4])if(j&mask)join(k*8+j,k*8+j-mask,k);
   }
  });
 }
 return cloud(o.tiles?'Tetrahedra in the cell':'Cube centres and orientations',p,e);
}
// Histograms compress long words, matrices and functions into bins. A bin
// never stands for an invented intermediate solution.
function bins(v,count,fn=x=>x){
 const n=min(v.length,count),a=Array(n).fill(0),w=Array(n).fill(0);
 for(let i=0;i<v.length;i++){const j=floor(n*i/v.length);a[j]+=fn(v[i],i);w[j]++}
 return a.map((x,i)=>x/w[i]);
}
function bars(title,v){
 const a=bins(v,130),peak=max(1e-100,...a.map(abs)),lo=a.some(x=>x<0);
 return scene(title+(a.length<v.length?' · bin means':''),g=>{
  const z=lo?0:.81;
  g.line([-1.48,z],[1.48,z],blue,.52);
  a.forEach((x,i)=>{
   const u=(i+.5)/a.length,y=z-x/peak*(lo?.84:1.62),px=(u-.5)*2.9;
   const high=abs(u-g.phase)<.025;
   g.line([px,z],[px,y],high?ice:x<0?peach:blue,.93,min(19,2.4*g.r/a.length));
   if(a.length<60||high)g.dot(px,y,high?gold:ice,1.35,u);
  });
 },1.54);
}
function matrix(title,rows,categorical=false){
 const h=rows.length,w=rows.reduce((v,row)=>max(v,row.length),1),m=min(70,w),n=min(70,h);
 const binned=w>m||h>n;
 const a=new Float64Array(m*n),cnt=new Uint32Array(a.length);
 let peak=0;
 rows.forEach((row,i)=>{
  for(let j=0;j<row.length;j++){
   const q=floor(i*n/h)*m+floor(j*m/w),v=row[j]==='-'?-1:+row[j];
   if(Number.isFinite(v)){a[q]+=v;cnt[q]++}
  }
 });
 for(let i=0;i<a.length;i++)if(cnt[i]){a[i]/=cnt[i];peak=max(peak,abs(a[i]))}
 const aspect=max(.64,min(1.6,m/n)),hh=min(1,1.45/aspect),ww=aspect*hh;
 const paint=Array.from(a,v=>categorical&&!binned?tint(v):v<0?peach:blue);
 return scene(title+(binned?' · bin means':''),g=>{
  const dx=2*ww/m,dy=2*hh/n,scan=floor(g.phase*n);
  const active=-hh+2*hh*g.phase;
  g.line([-ww-.04,active],[-ww,active],gold,.92,1.6);
  g.line([ww,active],[ww+.04,active],gold,.92,1.6);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const q=i*m+j;if(!cnt[q])continue;
   const value=peak?abs(a[q])/peak:0;
   g.box(-ww+j*dx,-hh+i*dy,dx*.9,dy*.9,i===scan&&value>.1?ice:paint[q],categorical&&!binned ? .85:.14+.78*value);
  }
 },max(1,ww));
}
function word(title,v,cat=false){
 const n=ceil(sqrt(v.length));const rows=seq(ceil(v.length/n),i=>v.slice(i*n,(i+1)*n));
 return matrix(title,rows,cat);
}
function ruler(title,values){
 const v=values.slice().map(Number).sort((a,b)=>a-b);
 const [l,h]=extent(v),p=v.map(x=>(x-l)/(h-l||1)*2.84-1.42);
 return scene(title,g=>{
  g.line([-1.46,.63],[1.46,.63],blue,.67);
  const k=floor(g.phase*p.length);
  p.forEach((x,i)=>{
   if((i%max(1,ceil(p.length/65)))===0&&k!==i)g.arc([p[k],.6],[x,.6],.4-abs(p[k]-x)*.85,blue,.42);
   g.line([x,.53],[x,.72],ice,.84);if(k===i)g.dot(x,.6,gold,4,i/p.length);
  });
 },1.5);
}
function graph(title,m,edges,tags=[],directed=false){
 const p=seq(m,i=>[cos(tau*i/m-PI/2),sin(tau*i/m-PI/2)]);
 const stride=max(1,ceil(edges.length/1600));
 return scene(title+(stride>1?' · edge sample':''),g=>{
  const selected=floor(g.phase*m);
  for(let i=0;i<edges.length;i+=stride){
   const [a,b,col]=edges[i],lit=a===selected||(!directed&&b===selected);
   if(p[a]&&p[b])g.line(p[a],p[b],lit?(col||gold):col||blue,lit ? .89:max(.1,min(.56,50/sqrt(edges.length*20))),lit?1.5:.8);
  }
  p.forEach(([x,y],i)=>g.dot(x,y,i===selected?gold:tags[i]||ice,max(.7,min(3.8,112/m)),i/m));
 });
}
function network(f,n,a){
 const stage=Array(n).fill(0);
 const ops=a.map(([i,j])=>{const s=max(stage[i],stage[j])+1;stage[i]=stage[j]=s;return [s,i,j]});
 const count=max(...stage)+1;
 return scene(f==='EE01'?'Median network · minimum output in blue':'Sorting comparators',g=>{
  const y=k=>1.85*(k/(n-1)-.5);
  for(let i=0;i<n;i++)g.line([-1.49,y(i)],[1.49,y(i)],blue,.43);
  for(const [s,i,j]of ops){
   const x=2.96*(s/count-.5),col=abs(s/count-g.phase)<.054?gold:ice;
   g.line([x,y(i)],[x,y(j)],col,.94);
   for(const k of [i,j])g.dot(x,y(k),f==='EE01'&&k===i?blue:col,1.65,s/count);
  }
 },1.54);
}
function plane(f,o,n){
 const t=unitroot(o);
 let p=o.points.map(v=>[poly(v.x??v[0],t),poly(v.y??v[1],t)]);
 const isSquare=['DC03','DG01','DG11','DG12'].includes(f);
 if(f==='DG01')p=p.map(row=>row.map(x=>x/o.denominator));
 if(isSquare)p=fit(p,[[0,0],["DG11","DG12"].includes(f)?[n-1,n-1]:[1,1]]);
 else p=fit(p);
 return scene(({DG01:'Point set · selected triangle',DG07:'Planar coordinates',DC03:'Discrepancy point set',NX05:'Planar points · selected line'})[f]||'Planar point set',g=>{
  if(isSquare)g.border(-1,-1,2,2);
  const k=floor(g.phase*p.length);
  if(['DG01','DG10','DG17','NX05'].includes(f)){
   const a=p[k],b=p[(k+ceil(p.length/3))%p.length],c=p[(k+ceil(p.length*2/3))%p.length];
   g.line(a,b,gold,.85);
   if(f!=='NX05'){g.line(b,c,gold,.85);g.line(c,a,gold,.85)}
  }
  dotPlot(g,p,[],p.length>80?1.65:2.35);
 });
}
function grid(f,n,o,ins){
 if(f==='R42')n=16;
 const loc=i=>[((i%n+.5)/n)*2-1,(floor(i/n)+.5)/n*2-1];
 const ids=f==='R42'?o.construction.map(v=>v-1):o.squares||o.path||o.construction;
 const groups=f==='GO03'?[o.white.map(([i,j])=>i*n+j),o.black.map(([i,j])=>i*n+j)]:[ids];
 return scene(({GO03:'White and black queens',GO06:'Knight positions',GO04:'Knight path',GO07:'Route and required cells',R42:'Square-free grid'})[f],g=>{
  for(let i=0;i<=n;i++){
   const v=i/n*2-1;
   g.line([-1,v],[1,v],blue,.2,.6);g.line([v,-1],[v,1],blue,.2,.6);
  }
  if(f==='GO07'){
    for(const id of ins.blocked||[]){const [x,y]=loc(id);g.box(x-1/n,y-1/n,2/n,2/n,blue,.22)}
    for(const id of ins.must||[])g.dot(...loc(id),gold,3.2);
  }
  if(f==='GO04'||f==='GO07'){
    for(let i=1;i<ids.length;i++)g.line(loc(ids[i-1]),loc(ids[i]),aqua,.85,1.35);
    g.dot(...loc(ids[floor(g.phase*ids.length)]),gold,3.7);
  }
  groups.forEach((cells,k)=>cells.forEach((v,i)=>g.dot(...loc(v),k?peach:ice,min(3,63/n),i/cells.length)));
 });
}
function route(o,ins){
 if(!ins.points)return bars('Customers per route',o.routes.map(v=>v.length));
 const pts=fit(ins.points);
 const paths=o.routes.map(a=>[0,...a,0]);
 return scene('Delivery routes · depot in gold',g=>{
  paths.forEach((a,k)=>{
   for(let i=1;i<a.length;i++)g.line(pts[a[i-1]],pts[a[i]],tint(k),.8,1.1);
   if(k%ceil(paths.length/26)===0){
    const v=g.phase*(a.length-1),p=pts[floor(v)],q=pts[floor(v)+1];
    g.dot(...p.map((x,i)=>x+(q[i]-x)*(v%1)),ice,1.8);
   }
  });
  dotPlot(g,pts,[],.9);g.dot(...pts[0],gold,3.5);
 });
}
function permutations(o,n){
 const rows=o.construction;
 return scene(rows.length>1?'Two permutations · shared positions in gold':'One permutation',g=>{
  const i=floor(g.phase*rows.length),a=rows[i],b=rows[(i+1)%rows.length];
  for(let j=0;j<n;j++){
   const pos=(k,y)=>[(k/(n-1)-.5)*2.72,y];
   const hot=rows.length>1&&a[j]===b[j];
   if(rows.length>1)g.line(pos(j,-.88),pos(b[j],.88),hot?gold:peach,hot?1:.72,hot?2.5:1);
   g.line(pos(j,-.88),pos(a[j],.88),hot?gold:blue,.91,hot?2.5:1);
   for(const y of [-.88,.88])g.dot(...pos(j,y),ice,1.8,j/n);
  }
 },1.44);
}
function disk(o,packing){
 const pts=(packing?o.centers:o.points).map(([x,y])=>packing?[(x+y/2)/o.den,sqrt(3)*y/2/o.den]:[x/o.den,y/o.den]);
 let r=1;
 if(packing)pts.forEach(([x,y],i)=>{for(let j=0;j<i;j++)r=min(r,.5*hypot(x-pts[j][0],y-pts[j][1]))});
 const k=packing?1/(1+r):1;
 return scene(packing?'Centres · half-distance circles':'Complex points in the unit disk',g=>{
  g.ring(0,0,k,gold,.84);
  pts.forEach(([x,y],i)=>{
   if(packing)g.ring(x*k,y*k,r*k,blue,.9);
   g.dot(x*k,y*k,ice,packing?1:2,i/pts.length);
  });
 });
}
function distribution(o){
 const one=o.atoms[0].length===2;
 const [lo,hi]=extent(o.atoms.map(row=>row[0]));
 const p=one?o.atoms.map(([v,w])=>[2*(v-lo)/(hi-lo||1)-1,w]):fit(o.atoms.map(a=>a.slice(0,2)));
 const maxWeight=max(...o.atoms.map(a=>a[a.length-1]));
 return scene(one?'Outcome and relative weight':'Support · relative mass by marker size',g=>{
  if(one)g.line([-1.08,.83],[1.08,.83],blue,.64);
  for(const [i,[x,y]]of p.entries()){
   const z=one ? .83-1.66*y/maxWeight:-y;
   if(one)g.line([x,.83],[x,z],blue,.75,1.5);
   g.dot(x,z,gold,1+8*sqrt(o.atoms[i].slice(-1)[0]/maxWeight),i/p.length);
  }
 });
}
function incidence(title,blocks){
 if(!blocks.length)return scene('Empty block family',g=>g.border(-1,-1,2,2));
 const vertices=[...new Set(blocks.flat())].sort((a,b)=>a-b);
 if(vertices.length<=180&&vertices.length*blocks.length<250000)return matrix(title+' · incidence',blocks.map(b=>{const s=new Set(b);return vertices.map(v=>s.has(v)?1:0)}));
 return matrix(title+' · entries',blocks);
}
function cluster(title,ids,size){
 const mask=new Uint8Array(size);for(const i of ids)mask[i]=1;
 return word(title,mask);
}
function cut(o,edges){
 const groups=[[],[]],points=[];
 o.side.forEach((side,i)=>groups[side].push(i));
 groups.forEach((list,side)=>list.forEach((v,i)=>{
  const t=((i+.5)/list.length-.5)*PI*.88;
  points[v]=[(side?1:-1)*(.36+.89*cos(t)),sin(t)];
 }));
 const step=max(1,ceil(edges.length/410));
 return scene('Vertex partition · sampled cut edges in gold',g=>{
  const focus=floor(g.phase*o.side.length);
  edges.forEach(([a,b],i)=>{
   const hot=a===focus||b===focus;
   if(hot||i%step===0){
    const crosses=o.side[a]!==o.side[b];
    g.line(points[a],points[b],crosses?gold:blue,hot ? .95 : crosses ? .13 : .4,hot?1.4:.77);
   }
  });
  points.forEach(([x,y],i)=>g.dot(x,y,i===focus?gold:o.side[i]?aqua:ice,i===focus?3:.8,i/o.side.length));
 },1.35);
}
function wiring(o,n){
 const lines=seq(n,i=>[i]),w=seq(n);
 for(const i of o.swaps){
  [w[i],w[i+1]]=[w[i+1],w[i]];
  w.forEach((v,j)=>lines[v].push(j));
 }
 return scene('Adjacent swaps · preference wiring',g=>{
  for(const [k,p]of lines.entries()){
   const lit=k===floor(g.phase*n);
   g.path(p.map((y,i)=>[(i/(p.length-1)-.5)*2.98,(y/(n-1)-.5)*1.88]),lit?gold:blue,lit?1:.8,lit?2:1);
  }
 },1.56);
}
function squarePacking(o){
 const poses=o.squares.map(row=>{
   const [x,y,t]=row.map(rat),angle=2*Math.atan(t);
   return {x,y,angle,r:(abs(cos(angle))+abs(sin(angle)))/2};
 });
 const side=max(...poses.map(p=>max(p.x,p.y)+p.r));
 const faces=poses.map(({x,y,angle})=>{
   const u=2*x/side-1,v=1-2*y/side;
   const a=cos(angle)*.948/side,b=sin(angle)*.948/side;
   const corners=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([i,j])=>[u+i*a-j*b,v-i*b-j*a]);
   const band=min(4,max(0,floor(5*(.5+.34*u+.37*v+.08*sin(4*u-3*v)))));
   return [corners,['#ffe5b2','#f6bb9f','#db9ba7','#9a98cb','#80adf5'][band]];
 });
 return scene('106 unit squares · independent rotations',g=>{
  g.border(-1,-1,2,2,ice);
  for(const [points,col] of faces)g.squareFace(points,col);
 });
}
function make(task,o){
 const f=task.f,n=+String(task.id).split('-')[1]||+String(task.n).replace(/\D/g,''),ins=task.instance||{};
 switch(f){
  case 'AC05':case 'AC06':case 'AC12':return ruler('Elements · distance from selected mark',o.elements);
  case 'AC15':return ruler('Golomb marks',o.marks);
  case 'AC16':case 'AC18':return word('Colour classes in order',o.colors,true);
  case 'AC17':return ruler('Set elements',o.values);
  case 'AN01':return bars('Step function heights',o.construction);
  case 'AN03':return bars('Step function heights',o.heights);
  case 'AN04':return bars('Weight profile',o.weights);
  case 'AN05':return disk(o,false);
  case 'AN06':return word('Boolean truth table',o.table);
  case 'AN07':return bars('Atom masses by position index',o.atoms.map(v=>v[1]));
  case 'AN08':return bars('Polynomial coefficients u',o.u);
  case 'AX11':return word('Littlewood signs',o.signs||Array.from(hex(o.hex).slice(0,n),x=>+x*2-1));
  case 'BC01':return word('Truth table by input mask',o.truth);
  case 'CD06':return matrix('Latin square',o.square,true);
  case 'CD07':return matrix('Subset pairs · membership by mask',o.left.concat(o.right).map(x=>bits(x,n)));
  case 'CH01':case 'CH02':case 'CH03':case 'CH04':case 'EE06':return lattice(f,o);
  case 'CN02':case 'EE01':return network(f,n,o.comparators||o.gates);
  case 'CN03':{
   const mask=new Int8Array(n);o.ids.forEach(x=>mask[x>>1]=x%2?1:-1);
   return word('Variable assignments · false and true',mask);
  }
  case 'CS01':return cluster('Selected binary variables',o.ids,n);
  case 'CS02':return matrix('Letters × state transitions',o.letters,true);
  case 'CT09':return permutations(o,n);
  case 'CT14':case 'CT15':case 'CT16':case 'DG18':return matrix('Codeword symbols',o.codewords||o.words,true);
  case 'CT17':return bars('Partition sizes by prefix length',o.left);
  case 'CT18':return Array.isArray(ins)?matrix('Subspaces · contained plane IDs',o.ids.map(i=>ins[i])):ruler('Selected subspaces',o.ids);
  case 'CT19':return matrix('Ternary predictions',o.ids.map(i=>bits(i,7,3)),true);
  case 'CT20':case 'CT21':return matrix('Codeword bits',(o.ids||o.words).map(i=>bits(i,n)));
  case 'CT22':{
   const peak=max(...o.marks.flat());
   return scene('Pulse times by train',g=>o.marks.forEach((a,i)=>{
    const y=i*.38-.76;g.line([-1.4,y],[1.4,y],blue,.51);
    for(const x of a)g.dot(2.8*x/peak-1.4,y,tint(i),3,x/peak);
   }),1.47);
  }
  case 'DC03':case 'DG01':case 'DG07':case 'DG10':case 'DG11':case 'DG12':case 'DG17':case 'NX05':return plane(f,o,n);
  case 'DC05':return word('Discrepancy signs',Array.from(o.signs,x=>x==='+'?1:-1));
  case 'DG03':case 'DG16':return cloud('Spatial lattice points',o.points);
  case 'DG15':{
   const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j,tint(o.pages[edges.length])]);
   return graph('Page assignments by edge',n,edges);
  }
  case 'DG19':{
   const pts=fit(o.segments.flatMap(([x,y,u,v])=>[[x,y],[u,v]]));
   return scene('Barrier segments',g=>{for(let i=0;i<pts.length;i+=2)g.line(pts[i],pts[i+1],tint(i>>1),1,2);dotPlot(g,pts)});
  }
  case 'DS02':case 'DS13':case 'EG10':case 'EG24':return incidence('Block system',o.blocks||o.edges||o.triples||o.construction);
  case 'DS03':return matrix('Binary covering array',o.array);
  case 'DS09':return matrix('Groups by round and player',o.construction.map(r=>{const a=[];r.forEach((v,i)=>v.forEach(x=>a[x]=i));return a}),true);
  case 'DS11':return matrix('Signed determinant matrix',o.matrix);
  case 'DT13':case 'DT14':return word('Symbols in reading order',o.word,true);
  case 'EC01':return cluster('Chosen harvest options',o.plan,ins.options?.length||o.plan.reduce((z,x)=>max(z,x),0)+1);
  case 'EE02':return cluster('Selected product terms',o.ids,25200);
  case 'EE03':return cluster('Station channel choices',o.ids,17937);
  case 'EE04':return ruler('Sensor positions',o.sites);
  case 'EE05':return bars('Capacity and flow decisions',o.plan);
  case 'EE07':return bars('Fractional line loads',o.loads.map(x=>x/o.scale));
  case 'EG06':case 'GX10':return graph('Graph edges',o.n||n,o.edges);
  case 'EG07':case 'GX16':case 'GX17':{
   const v=o.adjacency||o.neighbors||o.out;
   return graph(o.out?'Arcs · outgoing focus':'Graph edges',v.length,v.flatMap((a,i)=>a.filter(j=>o.out||j>i).map(j=>[i,j])),[],!!o.out);
  }
  case 'EG08':return matrix('Zarankiewicz incidence matrix',o.matrix);
  case 'EG21':return matrix('Hypercube edge masks · bits',o.edge_masks.map(x=>hex(x).padStart(2**n,'0')));
  case 'EG22':case 'EG25':case 'EG26':{
   const edges=[],rows=o.rows||o.matrix;
   if(f==='EG25')return matrix('Tournament adjacency',rows);
   rows.forEach((row,i)=>{for(let j=0;j<i;j++)if(+row[j])edges.push([i,j])});
   return graph(f==='EG26'?'Red-edge subgraph · selected neighbours':'Graph · selected neighbours',rows.length,edges);
  }
  case 'EG23':{
   const m=(1+sqrt(1+8*o.colors.length))/2;
   const a=seq(m,()=>Array(m).fill(NaN));
   let k=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)a[i][j]=a[j][i]=o.colors[k++]+1;
   return matrix('Edge colours by vertex pair',a,true);
  }
  case 'EN01':return bars('Timetable option levels',o.levels);
  case 'EN02':{
   const p=o.sites.map(a=>a.map(x=>x/1.3e13));
   return scene('Wind turbine sites',g=>{g.ring(0,0,1,blue,.6);dotPlot(g,p,[],3.5)});
  }
  case 'FA05':return matrix('Signed interaction coefficients',o.matrix);
  case 'FG05':return matrix('Ternary affine point vectors',o.points,true);
  case 'FG08':return matrix('Projective coordinate triples',o.points);
  case 'GD01':{
   const v=o.positions.map(([i,j],k)=>[j,i,...(ins.sizes?.[k]||[1,1]).slice().reverse()].map(x=>x/31));
   const p=v.map(([x,y,w,h])=>[x+w/2-1,y+h/2-1]);
   return scene('Symbols and centre links',g=>{
    for(const [i,j]of ins.edges||[])g.line(p[i],p[j],ice,.34);
    v.forEach(([x,y,w,h],i)=>g.border(x-1,y-1,w,h,tint(i)));
    dotPlot(g,p,[],1.4);
   });
  }
  case 'GO03':case 'GO04':case 'GO06':case 'GO07':case 'R42':return grid(f,n,o,ins);
  case 'GX08':return graph('Broadcast from vertex 0',n,o.schedules[0].flatMap((v,i)=>v.map(([a,b])=>[a,b,tint(i)])),[],true);
  case 'GX13':return matrix('Incident dimensions at each vertex',o.incident_masks.map(x=>bits(x,n)));
  case 'GX15':return matrix('Cycle in traversal order · vertex bits',o.cycle.map(x=>bits(x,11)));
  case 'GX19':return word('Vertex colour assignments',o.colors,true);
  case 'ME01':{
   const v=o.blocks.map(([x,h])=>[x/1e15,h]);
   const [a,b]=extent(v.map(p=>p[0])),m=max(...v.map(p=>p[1]))+1,s=min(2.8/(b-a+1),2/m);
   return scene('Block positions by level',g=>v.forEach(([x,h],i)=>g.box((x-(a+b+1)/2)*s,(m/2-h-1)*s,.97*s,.96*s,tint(i),.8+.14*sin(g.t+i))),1.48);
  }
  case 'ME02':return word('Member cross sections',o.areas);
  case 'ML01':return word('Classifier weights',o.w);
  case 'NA02':return matrix('Bilinear terms · input and output factors',o.terms.map(a=>a.flat()));
  case 'NA03':return matrix('Dual lattice basis',o.basis);
  case 'NA04':{
   const peak=max(...o.nodes.map(v=>v[2]));
   return scene('Cubature nodes · weight by marker size',g=>{g.border(-1,-1,2,2);o.nodes.forEach(([x,y,w],i)=>g.dot(x/1e18,y/1e18,aqua,6*sqrt(w/peak),i/o.nodes.length))});
  }
  case 'NA06':{
   const p=o.y.map((v,i)=>[2*i/(n-1)-1,2*v/(n-1)-1]);
   return scene('Latin hypercube points',g=>dotPlot(g,p,[],1.1));
  }
  case 'NA08':case 'SP15':case 'SP16':case 'PH01':case 'PH05':return shells(f,o);
  case 'NT05':return ruler('Tuple offsets',o.offsets);
  case 'OR02':return bars('Facility assignment by position',o.permutation);
  case 'OR04':return route(o,ins);
  case 'OR05':return ins.edges?cut(o,ins.edges):word('Cut partition',o.side);
  case 'OR06':return matrix('Demand pairs',o.pairs);
  case 'OR08':return matrix('Fractional edge assignments',o.x);
  case 'OR11':return word('Agent assignments',o.agent,true);
  case 'OR12':return cluster('Block-period flags',o.ids,12292);
  case 'OR13':return Array.isArray(ins)?matrix('Processing times in job order',o.order.map(i=>ins[i])):bars('Job order',o.order);
  case 'OR14':{
   const hours=new Float64Array(87621);
   for(const [i,h]of o.hours)hours[i]=h;
   return bars('Staffing hours by option',hours);
  }
  case 'OR15':return matrix('Fixtures · home (+) and away (−)',o.rounds.map(round=>{
   const row=Array(n);for(const [a,b]of round){row[a]=b+1;row[b]=-a-1}return row;
  }));
  case 'PH02':return word('Coupled spins',o.spin);
  case 'PH03':return matrix('Real and imaginary seed entries',o.seeds.flat().map(a=>a.flat()));
  case 'PH04':return matrix('Generator masks · X and Z',o.basis.map(([x,z])=>bits(x,n)+bits(z,n)));
  case 'PK24':return squarePacking(o);
  case 'PK22':return disk(o,true);
  case 'PK25':case 'PK27':return solids(o);
  case 'PR02':return matrix('Guessing policies · pass encoded as −1',o.strategy);
  case 'PR03':return matrix('Player responses in bits',[...o.alice,...o.bob].map(x=>bits(x,5)));
  case 'PR06':case 'PR09':return distribution(o);
  case 'PR07':return word('Named positions · A then B',[...o.A,...o.B],true);
  case 'PR08':{
   const rows=o.rows.map((row,i)=>Array.from({length:i+1},()=>NaN).concat(Array.from(row,Number)));
   return matrix('Pair colours · upper triangle',rows);
  }
  case 'SC01':return wiring(o,n);
  case 'SP02':return matrix('Kissing configuration · coordinates',o.directions);
  case 'SP14':return matrix('Periodic centre coordinates',o.centers);
  case 'SQ01':case 'SQ02':{
   const a=o.sequence;
   return bars('Aperiodic autocorrelation · positive lags',seq(a.length-1,i=>{let s=0;for(let j=i+1;j<a.length;j++)s+=a[j]*a[j-i-1];return s}));
  }
  default:return null;
 }
}
function drawWitness(ctx,rect,task,object,seconds=0){
 if(!task||!object||typeof object!=='object'||!(rect.w>0&&rect.h>0))return 'Awaiting construction';
 let entry=cache.get(object);
 if(!entry||task.id!==entry.id||entry.ins!==task.instance){
  entry={id:task.id,ins:task.instance,scene:make(task,object)};
  cache.set(object,entry);
 }
 if(!entry.scene)return 'No reviewed view';
 const {paint,title,ratio}=entry.scene,t=Number.isFinite(seconds)?max(0,seconds):0;
 const r=.443*min(rect.h,rect.w/ratio),s=max(.32,min(2,r/82)),phase=(t*.26)%1;
 ctx.save();
 try{
  ctx.beginPath();ctx.rect(rect.x,rect.y,rect.w,rect.h);ctx.clip();
  ctx.translate(rect.x+rect.w/2,rect.y+rect.h/2);
  const opacity=ctx.globalAlpha;
  ctx.lineJoin='round';ctx.lineCap='round';
  const stroke=(color,a,w)=>{ctx.globalAlpha=opacity*a;ctx.lineWidth=max(.45,w*s);ctx.strokeStyle=color;ctx.stroke()};
  const g={r,t,phase,
   dot(x,y,color=ice,size=2,u=0,a=1){
    const rad=max(.55,size*s),hot=max(0,1-abs(phase-u)*12);
    if(size>=2.1||hot>.7&&size>=1.5){
     ctx.fillStyle=color;ctx.globalAlpha=opacity*(.13+.2*hot)*a;
     ctx.beginPath();ctx.arc(x*r,y*r,rad*(2.05+hot),0,tau);ctx.fill();
    }
    ctx.fillStyle=color;ctx.globalAlpha=opacity*a;
    ctx.beginPath();ctx.arc(x*r,y*r,rad*(1+.27*hot),0,tau);ctx.fill();
   },
   line(p,q,col=blue,a=.85,w=1){ctx.beginPath();ctx.moveTo(p[0]*r,p[1]*r);ctx.lineTo(q[0]*r,q[1]*r);stroke(col,a,w)},
   arc(p,q,y,col,a){ctx.beginPath();ctx.moveTo(p[0]*r,p[1]*r);ctx.quadraticCurveTo((p[0]+q[0])/2*r,y*r,q[0]*r,q[1]*r);stroke(col,a,1)},
   squareFace(points,col){
    ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x*r,y*r);
    ctx.closePath();ctx.fillStyle=col;ctx.globalAlpha=.98*opacity;ctx.fill()
   },
   path(p,col,a,w){ctx.beginPath();for(const [x,y]of p)ctx.lineTo(r*x,r*y);stroke(col,a,w)},
   ring(x,y,radius,col,a){ctx.beginPath();ctx.arc(x*r,y*r,radius*r,0,tau);stroke(col,a,1)},
   border(x,y,w,h,col=blue){ctx.beginPath();ctx.rect(x*r,y*r,w*r,h*r);stroke(col,.72,1)},
   box(x,y,w,h,col,a){ctx.globalAlpha=a*opacity;ctx.fillStyle=col;ctx.fillRect(x*r,y*r,w*r,h*r)}
  };
  paint(g);
 }finally{ctx.restore()}
 return title;
}
window.drawWitness=drawWitness;
})();
