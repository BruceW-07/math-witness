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
 return scene('Unit squares · marks show matching orientations',g=>{
  g.border(-1,-1,2,2,ice);
  for(const [points,col] of faces)g.squareFace(points,col);
  const focus=poses[Math.floor(g.phase*poses.length)].angle;
  faces.forEach(([p],i)=>{
    const d=poses[i].angle-focus;
    if(abs(sin(2*d))<.005){
      const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
      g.line(mid(p[0],p[1]),mid(p[2],p[3]),'#24395c',.81,1.65);
    }
  });
  g.path(faces[floor(g.phase*faces.length)][0],ice,1,2.5);
 });
}
function localProjection(t,o){
 const f=t.f,n=+t.id.split('-')[1],ins=t.instance||{};
 const dots=(title,p,links=[])=>scene(title,g=>{
  links.forEach(([i,j],h)=>g.line(p[i],p[j],h===floor(g.phase*links.length)?gold:blue,.65,1.3));
  dotPlot(g,p,[],p.length<150?2.5:1.6);
 });
 const board=(title,p)=>
   dots(title,fit(p.map(([a,b])=>[Number(a),-Number(b)])));
 switch(f){
 case 'DG25':return cloud('Grid vertices · oblique lines excluded',o.points);
 case 'DG28':{
  const h=new Set(),v=new Set(),p=o.origins.map(([x,y],i)=>{
    const a=x+i+1,b=y+i+1;
    for(let j=0;j<=i;j++){
     h.add([x+j,y].join());h.add([x+j,b].join());
     v.add([x,y+j].join());v.add([a,y+j].join());
    }
    return [[x,y],[a,y],[a,b],[x,b],[x,y]];
  });
  const points=p.flat(),ox=min(...points.map(z=>z[0])),oy=min(...points.map(z=>z[1]));
  const w=max(...points.map(z=>z[0]))-ox,b=max(...points.map(z=>z[1]))-oy,l=2/max(w,b);
  const pos=([x,y])=>[(x-ox-w/2)*l,(y-oy-b/2)*l];
  const cells=Array.from(h,z=>z.split(',').map(Number)).filter(([x,y])=>h.has([x,y+1].join())&&v.has([x,y].join())&&v.has([x+1,y].join()));
  return scene('Square outlines · enclosed unit cells',g=>{
   for(const cell of cells)g.box(...pos(cell),l,l,aqua,.38);
   p.forEach((r,i)=>g.path(r.map(pos),i===floor(g.phase*n)?gold:ice,.87,i===floor(g.phase*n)?2:.75));
  });
 }
 case 'DG27':{
  const occupied=new Set(o.points.map(p=>p.join()));
  const pos=([x,y])=>[2*x/(n-1)-1,1-2*y/(n-1)],p=o.points.map(pos),almost=[];
  for(let d=4;d<n;d++)for(let x=0;x+d<n;x++)for(let y=0;y+d<n;y++){
   const corners=[[x,y],[x+d,y],[x+d,y+d],[x,y+d]];
   const used=corners.filter(c=>occupied.has(c.join()));
   if(used.length===3)almost.push([used.map(pos),pos(corners.find(c=>!occupied.has(c.join())))]);
  }
  return scene('Three occupied corners · open ring marks the missing fourth',g=>{
   dotPlot(g,p,[],1.35);
   if(!almost.length)return;
   const [active,[x,y]]=almost[(floor(1.2*g.t)*53)%almost.length];
   dotPlot(g,active,[gold,gold,gold],2.5);
   g.ring(x,y,.037,aqua,1,1.5);
  });
 }
 case 'DG26':return board('Torus · fundamental cell',o.points);
 case 'GX15':return matrix('Cycle vertices in order · eleven bits',o.cycle.map(z=>bits(z,11)));
 case 'EL01':{
   const u=new Set(o.literals);
   return matrix('Variable states · two signs or unset',seq(40,i=>seq(50,j=>u.has(100*i+2*j)?2:u.has(100*i+2*j+1)?1:0)),true);
 }
 case 'SP19':{
  const c=o.centers.map(row=>row.map(x=>2*x/o.den-1));
  const rr=min(...c.flatMap(([x,y,z],i)=>c.slice(i+1).map(([u,v,w])=>hypot(x-u,y-v,z-w)/2)));
  return scene('Equal balls · orthographic projection',g=>{
   const co=cos(.24*g.t),si=sin(.24*g.t),proj=([x,y,z])=>[(co*x+si*z)*.57, (.89*y+.456*(co*z-si*x))*.57,(.89*(co*z-si*x)-.456*y)];
   const vertices=seq(8,i=>proj([0,1,2].map(j=>i>>j&1?1:-1)));
   vertices.forEach((p,i)=>{for(const h of [1,2,4])if(i&h)g.line(p,vertices[i^h],ice,.48,.9)});
   c.map(row=>proj(row.map(x=>x/(1+rr)))).sort((a,b)=>a[2]-b[2]).forEach(([x,y,z],i)=>g.ring(x,y,.57*rr/(1+rr),i===floor(g.phase*n)?gold:aqua,.56+.23*z));
  });
 }
 case 'GO08':{
  const seed=['...####...','...#..#...','...#..#...','####..####','#........#','#........#','####..####','...#..#...','...#..#...','...####...'].flatMap((s,y)=>Array.from(s,(c,x)=>c==='#'?[[x,y]]:[]).flat());
  const pts=fit(seed.concat(o.moves.flatMap(([x,y,i])=>{const [u,v]=[[1,0],[0,1],[1,1],[1,-1]][i];return [[x,y],[x+4*u,y+4*v]]})));
  return scene('Morpion · segment order',g=>{
   pts.slice(0,seed.length).forEach(([x,y])=>g.dot(x,y,ice,1.7));
   for(let j=0;j<o.moves.length;j++){
    const i=seed.length+2*j,l=floor(g.phase*o.moves.length);
    g.line(pts[i],pts[i+1],j===l?gold:tint(o.moves[j][2]),j<=l?.94:.25,j===l?2.1:1.2);
   }
  });
 }
 case 'GO05':{
  const a=fit(o.ones.concat(o.moves).map(([x,y])=>[x,-y]));
  return scene('Stones · initial seeds and placement order',g=>{
   const n=o.ones.length,h=n+floor(g.phase*o.moves.length);
   a.forEach(([x,y],i)=>g.dot(x,y,i<n?gold:i<=h?aqua:blue,i===h?3.7:2.25,i/a.length,i>h?.39:1));
  });
 }
 case 'CT22':return scene('Rulers · time from first pulse',g=>{
  const peak=max(...o.marks.map(row=>row.at(-1)));
  o.marks.forEach((row,i)=>{
   const y=1.6*((i+.5)/n-.5);
   g.line([-1,y],[2*row.at(-1)/peak-1,y],blue,.36,.7);
   row.forEach(u=>g.dot(2*u/peak-1,y,i===floor(g.phase*n)?gold:aqua,1.8,u/peak));
  });
 });
 case 'CG01':{
  const c=o.points.map(([x,y])=>[x/o.den,y/o.den]);
  let radius=0;
  const inspect=(x,y)=>{if(x>=0&&x<=1&&y>=0&&y<=1)radius=max(radius,min(...c.map(([a,b])=>hypot(x-a,y-b))))};
  for(const i of [0,1])for(const j of [0,1])inspect(i,j);
  for(const [x,y]of c)for(const [u,v]of c){
    const a=u-x,b=v-y,d=(u*u+v*v-x*x-y*y)/2;
    for(const i of [0,1]){if(a)inspect((d-b*i)/a,i);if(b)inspect(i,(d-a*i)/b)}
    for(const [r,s]of c){
     const e=r-x,h=s-y,k=(r*r+s*s-x*x-y*y)/2,det=a*h-b*e;
     if(det)inspect((h*d-b*k)/det,(a*k-e*d)/det);
    }
  }
  const q=2/(1+2*radius);
  return scene('Covering disks · square boundary',g=>{
   g.border(-q/2,-q/2,q,q,ice);
   c.forEach(([x,y],i)=>g.ring((x-.5)*q,(y-.5)*q,radius*q,i===floor(g.phase*n)?gold:aqua,.86));
  });
 }
 case 'FA05':return matrix('Bilinear form · signed coefficients',o.matrix);
 case 'DG19':{
   const point=(a,b)=>(a+b*sqrt(3))/o.den;
   const corners=[[0,0],[0,-1],[1,-1],[1,0],[0,0]];
   const p=fit(corners.concat(o.segments.flatMap(([a,b,c,d,e,h,i,j])=>[[point(a,b),-point(c,d)],[point(e,h),-point(i,j)]])));
   return scene('Line barrier · unit square',g=>{
    g.path(p.slice(0,5),ice,.58,1);
    for(let i=0;i<o.segments.length;i++){
      const a=p[5+2*i],b=p[6+2*i],c=i===floor(g.phase*o.segments.length)?gold:aqua;
      g.line(a,b,c,.93,2);g.dot(...a,c,1.6,0);g.dot(...b,c,1.6,0);
    }
   });
 }
 case 'GO04':case 'GO06':return grid(f,n,o,ins);
 case 'AC19':return word('Colour classes in integer order',o.colors,true);
 case 'CT23':case 'CT24':return matrix('Rows of codewords',o.words,true);
 case 'AN11':return matrix('Signed weights',o.rows);
 case 'ME03':return matrix('Weighings by coin group',o.rows);
 case 'EE06':return cloud('Signal vectors · first three coordinates',o.points.map(row=>row.slice(0,3)));
 case 'EE04':return ruler('Sensor locations',o.marks);
 case 'EE08':return matrix('Lookup table fan-in · rows by gate',o.luts.map(([ids])=>seq(n+1+o.luts.length,j=>+ids.some(x=>abs(x)===j))));
 case 'OR16':{
  const m=Array.from({length:6},()=>Array(6).fill(0));
  for(const i of o.slots){
   const a=ins.labels[i].match(/D(\d+),P(\d+)/);
   if(a){const j=+a[2];m[a[1]][j]=(m[a[1]][j]||0)+1}
  }
  return matrix('Scheduled lectures by day and period',m);
 }
 case 'CD06':return matrix('Latin square · symbol by cell',o.square,true);
 case 'NA08':return cloud('Spherical interpolation · 100 nodes',o.nodes.map(([u,v,d,s])=>[2*u*d,2*v*d,s*(d*d-u*u-v*v)]),[],[],true);
 case 'NA05':return matrix('Stage weights · earlier Euler steps',o.mix);
 case 'NA09':return cloud('Pyramid nodes · projected positions',o.nodes.map(row=>row.slice(0,3).map(Number)));
 case 'AN10':return board('Mass positions · one period',o.atoms);
 case 'AN05':return board('Points in the complex plane',o.points);
 case 'SP17':return cloud('Antipodal pairs · rotating projection',o.pairs.flatMap(v=>[v,v.map(x=>-x)]),[],[],true);
 case 'SP18':return matrix('Orthogonal projector diagonals · one row per plane',o.bases.map(([x,y])=>{
    const a=norm(x),dot=a.reduce((v,p,i)=>v+p*y[i],0),b=norm(y.map((v,i)=>v-dot*a[i]));
    return a.map((p,i)=>p*p+b[i]*b[i]);
 }));
 case 'SP15':return cloud('Unit vectors · first three coordinates',o.directions.map(x=>norm(x).slice(0,3)));
 case 'PK22':case 'PK06':{
   const c=f==='PK06'?o.centers.map(([u,v])=>[u/o.radius,v/o.radius]):o.centers.map(([u,v])=>[(u+v/2)/o.den,sqrt(3)*v/(2*o.den)]);
   const rad=f==='PK06'?0:min(...c.flatMap(([x,y],i)=>c.slice(i+1).map(([u,v])=>hypot(x-u,y-v)/2)));
   return scene('Circular packing · relative radii',g=>{
    g.ring(0,0,1,ice,.8);
    c.forEach(([x,y],i)=>{
     const color=i===floor(g.phase*c.length)?gold:blue;
     g.ring(x/(1+rad),y/(1+rad),rad?rad/(1+rad):(i+1)*1e14/o.radius,color,.94);
     g.dot(x/(1+rad),y/(1+rad),color,1.6,i/c.length);
    });
   });
 }
 case 'PK28':return scene('Unit circles · equilateral boundary',g=>{
  const h=sqrt(3)/2;g.path([[-1,h],[0,-h],[1,h],[-1,h]],ice,.8,1.1);
  o.points.forEach(([x,y],i)=>g.ring(2*x/o.side-1,h-2*y/o.side,2e42/o.side,i===floor(g.phase*o.points.length)?gold:blue,.96));
 });
 case 'PH06':return cloud('Catenoid · projected charges',o.points.map(([a,b,h])=>{
   const z=max(-.4*Math.acosh(2.5),min(.4*Math.acosh(2.5),h/1e10)),r=.4*Math.cosh(z/.4)/hypot(a,b);
   return [r*a,z,r*b];
 }));
 case 'SC03':return word('Forbidden ranks by triple',o.rules,true);
 case 'SC04':return matrix('Preference lists · left and right sides',o.left.concat(o.right),true);
 case 'AC05':case 'NX01':return ruler('Integer positions',o.elements);
 case 'EC02':return dots('Anchored discrepancy · point set',o.points.map(([x,y])=>[2*x/o.divisor-1,1-2*y/o.divisor]));
 case 'DG22':{
  const p=fit(o.points.map(([x,y])=>[x,-y])),idx=new Map(o.points.map((u,i)=>[u.join(),i])),triples=[];
  for(const [i,[x,y]] of o.points.entries())for(const [j,[a,b]] of o.points.entries()){
   if(i===j)continue;
   const k=idx.get([x+y-b,y+a-x].join());
   if(k!==undefined)triples.push([i,j,k]);
  }
  return scene('Isosceles right triangles · one at a time',g=>{
   if(triples.length){
    const [i,j,k]=triples[(floor(g.t*1.4)*131)%triples.length];
    g.path([p[i],p[j],p[k],p[i]],gold,1,1.7);
    const mark=h=>p[i].map((x,c)=>x+.16*(p[h][c]-x)),a=mark(j),b=mark(k);
    g.path([a,a.map((x,c)=>x+b[c]-p[i][c]),b],aqua,1,1.1);
    dotPlot(g,p,seq(p.length,h=>h===i?gold:(h===j||h===k)?aqua:ice),2.15);
   }else dotPlot(g,p);
  });
 }
 case 'DG11':{
  const p=fit(o.points.map(([x,y])=>[x,-y]));
  return scene('Distinct radii around a selected point',g=>{
   if(!p.length)return;
   const i=floor(.7*g.t)%p.length,[x,y]=p[i];
   const radii=p.filter((_,j)=>j!==i).map(([u,v])=>hypot(u-x,v-y)).sort((a,b)=>a-b);
   for(const r of radii.slice(0,3))g.ring(x,y,r,aqua,.65,.9);
   dotPlot(g,p,seq(p.length,j=>i===j?gold:ice),2.3);
  });
 }
 case 'DG23':return matrix('Binary cube coordinates',o.points.map(x=>bits(x,n)));
 case 'DS16':return matrix('Block membership',o.blocks.map(row=>seq(n,i=>+row.includes(i))));
 case 'DT14':return word('Permutation supersequence',o.word,true);
 case 'DS09':return matrix('Group of each player by round',o.rounds.map(round=>seq(n,i=>round.findIndex(row=>row.includes(i)))),true);
 case 'ET01':return dots('Metro layout · station links',fit(o.stations.map(([x,y])=>[x,-y])),ins.edges);
 case 'ET02':return bars('Toll per arc',o.tolls);
 case 'ET03':return word('Regions by vertex index',o.groups,true);
 case 'GX08':return graph('Broadcast tree · source zero',n,o.schedules[0].flat(),[],true);
 case 'DG24':return matrix('Grid colors',o.grid,true);
 case 'PR10':return matrix('Relative orders · one order per row',o.orders,true);
 case 'ET04':return matrix('Waiting time by ship and section',o.waits);
 case 'ET08':return matrix('Selected slots by group',o.slots.map(row=>seq(25,j=>+row.includes(j))));
 case 'ET06':return matrix('Freight volume · depots by destination',o.flow);
 case 'ET05':return word('Production line by job',o.assignment.map(v=>v[0]),true);
 case 'PK29':{
   const squares=o.squares.map(([x,y,d,u,v,h])=>[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>[x/d+(a*u-b*v)/(2*h),y/d+(a*v+b*u)/(2*h)]));
   const radius=max(...squares.flat().map(([x,y])=>hypot(x,y)));
   return scene('Unit squares · enclosing circle',g=>{
    g.ring(0,0,1,ice,.9);
    squares.forEach((z,i)=>g.path(z.map(([x,y])=>[x/radius,y/radius]),i===floor(g.phase*squares.length)?gold:blue,.95,1.45));
   });
 }
 default:throw Error('Missing local view '+t.id);
 }
}

// Constraint views. Never synthesize search history from unrelated results.
function constraintView(task,o){
 const f=task.f, at=(a,g)=>a[floor(g.phase*a.length)],step=(g,m)=>floor(g.t*1.4)%m;
 const polar=(i,n,r=1,x=0,y=0)=>[x+r*sin(tau*i/n),y-r*cos(tau*i/n)];
 const row=(i,n,w=2.62)=>w*((i+.5)/n-.5);
 const pair=(a,g)=>{const i=step(g,a.length);return [a[i],a[(i+ceil(a.length*.37))%a.length]]};
 const hot=(g,p,c=gold,r=3.3)=>g.dot(...p,c,r,g.phase);
 const band=(g,a,y,n,i,c)=>{const dx=2.7/n;for(let j=0;j<n;j++)g.box(row(j,n,2.7)-.39*dx,y-.09,.78*dx,.18,i===j?gold:c||[blue,peach,aqua][+a[j]],i===j?1:.82)};
 const words=o.words||o.codewords;
 switch(f){
 case 'DG03':case 'DG16':{
  const points=fit(o.points),scale=max(1,...points.map(p=>hypot(...p))),m=points.length;
  if(m<4)break;
  const tetra=f==='DG03';
  return scene(tetra?'Spatial lattice · four points span a tetrahedron':'Sphere test · five points lifted by squared radius',g=>{
   const angle=.45*g.t+.56,c=cos(angle),s=sin(angle);
   const p=points.map(([x,y,z])=>[(x*c+s*z)/scale,(.81*y+.58*(z*c-s*x))/scale]);
   const k=step(g,m),v=seq(min(tetra?4:5,m),i=>(k+floor(i*m/min(m,tetra?4:5)))%m);
   if(tetra){
    v.forEach((u,i)=>v.slice(i+1).forEach(b=>g.line(p[u],p[b],i?blue:gold,.94,2.1)));
    p.forEach((q,i)=>g.dot(...q,v.includes(i)?gold:ice,v.includes(i)?3:1.6,i/m));
   }else{
    const radii=o.points.map(p=>p.reduce((a,b)=>a+b*b,0)),peak=max(1,...radii);
    p.forEach(([x,y],i)=>{
     const u=[x,y*.57+.36],q=[x,u[1]-radii[i]/peak*.84];
     g.dot(...u,blue,1.8,i/m,.84);
     if(v.includes(i)){g.line(u,q,aqua,.94,2);g.dot(...q,gold,3.2,i/m)}
    });
   }
  });
 }
 case 'DG15':{
  const m=+task.id.split('-')[1],pages=[[],[],[]];let j=0;
  for(let u=0;u<m;u++)for(let v=u+1;v<m;v++)pages[o.pages[j++]].push([u,v]);
  return scene('Three book pages · gold edges share a spine vertex',g=>{
   const k=step(g,m);
   pages.forEach((edges,i)=>{
    const y=.63*(i-1)+.23;
    g.line([-1.4,y],[1.4,y],ice,.54);
    for(const [a,b] of edges){
     const lit=a===k||b===k;
     g.arc([row(a,m),y],[row(b,m),y],y-1.02*(b-a)/m,lit?gold:[blue,aqua,violet][i],lit?.98:.26);
    }
    hot(g,[row(k,m),y],gold,2.2);
   });
  },1.46);
 }
 case 'GX08':{
  const calls=o.schedules[0],nodes=new Map([[0,[0,0]]]);
  calls.forEach((r,i)=>r.forEach(([a,b],j)=>nodes.set(b,polar(j+.19*i,r.length,(i+1)/calls.length))));
  return scene('Broadcast from vertex zero · one ring per round',g=>{
   const k=floor(g.phase*calls.length);
   calls.forEach((r,i)=>r.forEach(([u,v],j)=>{
    const p=nodes.get(u),q=nodes.get(v);
    g.line(p,q,i===k?gold:blue,i>k?.13:.79,i===k?2:1.1);
    g.dot(...q,i===k?gold:i<k?aqua:blue,2,j/r.length,i>k?.4:1);
   }));hot(g,[0,0],ice);
  });
 }
 case 'DS09':{
  const rounds=o.rounds||o.construction;
  return scene('Social golfers · follow one player through successive groupings',g=>{
   const groups=rounds[step(g,rounds.length)],b=min(...rounds[0].flat());
   groups.forEach((group,i)=>{
    const x=row(i%5,5,2.83),y=floor(i/5)*.86-.42;
    g.ring(x,y,.25,group.includes(b)?gold:blue,.6);
    group.forEach((j,k)=>g.dot(...polar(k,group.length,.21,x,y),j===b?gold:tint(j),j===b?4.8:2.9,i/groups.length));
   });
  },1.49);
 }
 case 'GX15':{
  const a=o.cycle;
  if(!a.length)break;
  const dims=task.id.endsWith("-311")?11:+task.id.split("-")[1];
  const flips=a.map((x,i)=>Math.log2(x^a[(i+1)%a.length]));
  return scene('Successive bit flips · height identifies the changed bit',g=>{
   const k=floor(8*g.t)%a.length,v=seq(21,i=>[row(i,21),.89-flips[(i+k)%a.length]*1.78/(dims-1)]);
   for(let j=0;j<dims;j++)g.line([-1.35,.89-.178*j],[1.35,.89-.178*j],blue,.19);
   g.path(v,blue,.8,1.5);v.forEach((p,i)=>g.dot(...p,i===10?gold:aqua,i===10?4:2.3,i/21));
  },1.42);
 }

 case 'AC05':{
  let s=[0];for(const v of o.elements)s=s.concat(s.map(x=>x+Number(v)));
  const bins=Array(64).fill(0),maximum=s.at(-1);
  s.forEach(x=>bins[min(63,floor(x*64/maximum))]++);
  const peak=max(...bins);
  return scene('All subset sums · counts in equal-width intervals',g=>{
   bins.forEach((v,i)=>{let h=v/peak*1.66;g.box(row(i,64)-.017,.84-h,.034,h,abs(i/64-g.phase)<.05?gold:i<32?blue:aqua,.9)});
   g.line([-1.36,.87],[1.36,.87]);
  },1.44);
 }
 case 'AC12':{
  const a=o.elements.map(Number);
  const sets=[(x,y)=>x+y,(x,y)=>x*y].map(op=>{
   const counts=new Map();a.forEach((x,i)=>a.slice(i).forEach(y=>{let z=op(x,y);counts.set(z,1+(counts.get(z)||0))}));
   const keys=[...counts.keys()].sort((x,y)=>x-y);
   return {p:keys.map(k=>counts.get(k)),keys,op};
  });
  const peak=max(...sets.flatMap(q=>q.p));
  return scene('Distinct sums above · products below · height counts pairs',g=>{
   const k=step(g,a.length);
   sets.forEach(({p,keys,op},i)=>{
    const pick=new Set(a.map(x=>op(a[k],x)));
    p.forEach((v,j)=>{const x=row(j,p.length),d=i?1:-1;g.line([x,d*.11],[x,d*(.11+.88*v/peak)],pick.has(keys[j])?gold:i?aqua:blue,.95,1.4)});
   });
   a.forEach((v,i)=>g.dot(row(i,a.length),0,i===k?gold:ice,i===k?3:1.3,i/a.length));
  },1.4);
 }
 case 'NT05':{
  const rings=[5,7,11,13,17,19,23].map(p=>{const a=Array(p).fill(0);for(const v of o.offsets)a[(v%p+p)%p]++;return a});
  return scene('One ring per prime · empty residue classes in gold',g=>{
   rings.forEach((a,i)=>a.forEach((v,j)=>{
    const p=polar(j,a.length,.18+.135*i);
    if(!v)g.ring(...p,.047,gold,1);
    else g.dot(...p,i===floor(g.phase*7)?ice:blue,1.8+v*a.length/o.offsets.length,j/a.length,.95);
   }));
  });
 }
 case 'EE04':{
  const a=o.marks.slice().sort((x,y)=>x-y),m=a.at(-1);
  const pairs=Array(m+1).fill(null),cnt=Array(m+1).fill(0);
  a.forEach((x,i)=>a.slice(i+1).forEach(y=>{pairs[y-x]=[x,y];cnt[y-x]++}));
  const pos=x=>2.6*x/m-1.3,peak=max(...cnt);
  return scene('Sensor positions above · multiplicity of each spacing below',g=>{
   const d=1+floor(g.phase*m),[x,y]=pairs[d];
   g.line([-1.3,-.29],[1.3,-.29]);a.forEach(v=>g.line([pos(v),-.41],[pos(v),-.2],ice,.74,1.4));
   g.path([[pos(x),-.43],[pos(x),-.72],[pos(y),-.72],[pos(y),-.43]],gold,1,2);
   for(let i=1;i<=m;i+=ceil(m/180))g.line([pos(i),.78],[pos(i),.66-.58*sqrt(cnt[i]/peak)],aqua,.72,1.3);
   g.line([pos(d),.07],[pos(d),.85],gold,1,2.5);
  },1.42);
 }
 case 'EG06':{
  const adj=seq(o.n,()=>[]);o.edges.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});
  return scene('Distance from a vertex · one hop in teal, two in blue',g=>{
   const root=floor(g.t*.65)%o.n,near=adj[root],seen=new Set([root,...near]),mid=[];
   near.forEach((v,i)=>{
    const p=polar(i,near.length,.43);mid.push(p);g.line([0,0],p,aqua,.75,1.3);
    const children=adj[v].filter(w=>{if(seen.has(w))return false;seen.add(w);return true});
    children.forEach((w,j)=>{
     const q=polar(i+(j+.5)/children.length-.5,near.length,.95);
     g.line(p,q,blue,.58);g.dot(...q,ice,1.7,w/o.n);
    });
   });
   mid.forEach((p,i)=>g.dot(...p,aqua,3.5,i/near.length));hot(g,[0,0],gold,5);
  });
 }
 case 'EG08':{
  const a=o.matrix,n=a.length;
  return scene('Three selected rows · shared columns in gold',g=>{
   const k=step(g,n),ix=[k,(k+1)%n,(k+floor(n*.56))%n];
   for(let j=0;j<n;j++){
    const y=row(j,n,1.94),common=ix.every(i=>+a[i][j]);
    g.dot(-1,y,ix.includes(j)?gold:blue,2,j/n);g.dot(1,y,common?gold:ice,2,j/n);
    ix.forEach((i,r)=>{if(+a[i][j])g.line([-1,row(i,n,1.94)],[1,y],common?gold:[blue,aqua,peach][r],.9,1.6)});
   }
  },1.14);
 }
 case 'EG23':{
  const m=(1+sqrt(1+8*o.colors.length))/2,a=seq(m,()=>[]);let z=0;
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)a[i][j]=a[j][i]=o.colors[z++];
  if(m<3)return graph('Edge colors',m,m===2?[[0,1,tint(a[0][1])]]:[]);
  return scene('Edge colors incident to a vertex · one triangle highlighted',g=>{
   const k=step(g,m),p=seq(m,i=>polar(i,m,.96));
   p.forEach((q,i)=>{if(i!==k)g.line(p[k],q,tint(a[i][k]),.44,1);g.dot(...q,i===k?gold:ice,1.5,i/m)});
   const v=[k,(k+floor(m/3))%m,(k+floor(2*m/3))%m];
   v.forEach((i,r)=>{const j=v[(r+1)%3];g.line(p[i],p[j],tint(a[i][j]),1,4.5);hot(g,p[i],ice)});
  });
 }
 case 'EG24':{
  const a=o.triples,u=[...new Set(a.flat())],p=new Map(u.map((v,i)=>[v,polar(i,u.length,.91)]));
  if(!a.length)break;
  return scene('Each triangle is one triple · shared labels light up',g=>{
   const v=a[step(g,a.length)];
   a.forEach(r=>{if(r.includes(v[0]))g.path([...r,r[0]].map(i=>p.get(i)),blue,.48,1.3)});
   g.path([...v,v[0]].map(i=>p.get(i)),gold,1,2.6);
   u.forEach((x,i)=>g.dot(...p.get(x),v.includes(x)?gold:ice,3,i/u.length));
  });
 }
 case 'EG25':{
  const a=o.rows;
  return scene('Tournament · wins to the right, losses to the left',g=>{
   const k=step(g,a.length);
   [0,1].forEach(d=>{
    const v=seq(a.length).filter(j=>j!==k&&+a[k][j]===d);
    v.forEach((j,i)=>{
     const p=[(d?1:-1)*(.96+.23*cos(PI*row(i,v.length,1))),row(i,v.length,1.9)],c=d?aqua:peach;
     g.line([0,0],p,c,.55,1.5);g.dot(...p,c,2.7,i/v.length);
     g.dot(...p.map(x=>x*(d?g.phase:1-g.phase)),ice,1.6);
    });
   });hot(g,[0,0],gold,5);
  },1.32);
 }
 case 'CT14':{
  if(words.length<3)break;
  return scene('Three words · all three symbols occur in the marked columns',g=>{
   const k=step(g,words.length),a=[0,1,2].map(i=>words[(k+i)%words.length]),n=a[0].length;
   a.forEach((s,i)=>band(g,s,(i-1)*.46,n,-1));
   for(let i=0;i<n;i++)if(new Set(a.map(s=>s[i])).size===3){
    const x=row(i,n,2.7);g.border(x-1.35/n,-.68,2.7/n,1.36,gold);hot(g,[x,-.81],gold,2);
   }
  },1.45);
 }
 case 'CT15':{
  if(!words.length)break;
  const n=words[0].length;
  const views=seq(min(10,words.length),i=>{
   const s=words[floor(i*words.length/min(10,words.length))],counts=Array(n+1).fill(0);
   words.forEach(t=>{let d=0;for(let j=0;j<n;j++)d+=+(t[j]!==s[j]);counts[d]++});return [s,counts];
  });
  return scene('Hamming distances from one word · first positive distance in gold',g=>{
   const [s,a]=views[step(g,views.length)],m=max(...a),first=a.findIndex((v,j)=>j&&v);
   a.forEach((v,j)=>{const x=row(j,n+1),h=1.23*sqrt(v/m);if(v)g.box(x-.95/(n+1),.43-h,1.9/(n+1),h,j===first?gold:blue,.95);g.dot(x,.46,j===first?gold:ice,1.3,j/n)});
   band(g,s,.83,n,-1);
  },1.43);
 }
 case 'CT16':{
  if(!words.length)break;
  return scene('Five 7-cycles · gold chords separate the selected pair',g=>{
   const [a,b]=pair(words,g);
   seq(5).forEach(i=>{
    const x=(i<3?i-1:i-3.5)*.94,y=i<3?-.46:.46,p=seq(7,j=>polar(j,7,.35,x,y));
    g.path([...p,p[0]],blue,.85,1.5);dotPlot(g,p,[],1.8);
    const d=abs(+a[i]-b[i]);g.line(p[a[i]],p[b[i]],d>=2&&d<=5?gold:blue,1,3.2);
    hot(g,p[a[i]],aqua);hot(g,p[b[i]],peach);
   });
  },1.45);
 }
 case 'CT18':{
  if(!o.ids.length||!task.instance)break;
  const groups=o.ids.map(i=>task.instance[i]);
  return scene('Selected subspaces · seven contained planes per group, ordered by ID',g=>{
   const k=step(g,groups.length),v=groups[k],len=max(...groups.flat())+1;
   for(let i=0;i<groups.length;i++)for(const id of groups[i]){
    const p=polar(id,len,.98);g.line(p,polar(id,len,.84),blue,.52,.8);
   }
   v.forEach((id,i)=>{const p=polar(id,len,.92);g.line([0,0],p,aqua,.8,1.4);hot(g,p,gold)});
   hot(g,[0,0],ice,4);
  });
 }
 case 'CT19':{
  if(!o.ids.length||!task.params)break;
  const {matches:n,outcomes:r,misses:d}=task.params;
  const v=o.ids.map(x=>bits(x,n,r));
  let last=-1,b;
  return scene('Predictions by match · tickets within the allowed misses of one ticket',g=>{
   const k=step(g,v.length),a=v[k];
   if(k!==last){last=k;b=v.map(s=>{let h=0;for(let j=0;j<n;j++)h+=+(s[j]!==a[j]);return [s,h]}).sort((x,y)=>x[1]-y[1]).slice(0,7)}
   b.forEach(([s,h],i)=>{const y=row(i,7,1.9);band(g,s,y,n,-1);if(h<=d)g.line([-1.46,y-.08],[-1.46,y+.08],gold,1,3.2)});
  },1.56);
 }
 case 'CT20':{
  if(!o.ids.length)break;
  const a=o.ids.map(i=>bits(i,11));
  return scene('Single dropout · change one lit bit to zero',g=>{
   const s=a[step(g,a.length)];
   const v=seq(s.length).filter(i=>s[i]==='1'),d=v[floor(g.phase*v.length)];
   seq(s.length).forEach(i=>{
    const x=row(i,s.length),on=s[i]==='1';
    g.line([x,-.48],[x,.48],i===d?gold:blue,i===d?1:.45,i===d?2:1);
    for(const y of [-.52,.52])if(on&&(y<0||i!==d))g.dot(x,y,i===d?gold:aqua,4.4,i/s.length);else g.ring(x,y,.067,blue,.9);
    if(i===d)hot(g,[x,g.phase-.5]);
   });
  },1.42);
 }
 case 'CT23':{
  if(!words.length)return scene('Empty code · no pulses',g=>g.line([-1,0],[1,0]));
  return scene('Two equal-weight pulse trains · differing positions in gold',g=>{
   const [a,b]=pair(words,g);
   [a,b].forEach((s,i)=>{
    const y=i?.19:-.19,d=i?1:-1;g.line([-1.38,y],[1.38,y]);
    Array.from(s,(v,j)=>{const x=row(j,a.length);
     if(v==='1'){g.line([x,y],[x,y+.58*d],i?aqua:blue,1,2.6);g.dot(x,y+.58*d,ice,2,j/a.length)}
     if(i===0&&a[j]!==b[j])g.dot(x,0,gold,2.25,j/a.length);
    });
   });
  },1.5);
 }
 case 'CT24':{
  if(!words.length)break;
  const paths=words.map((a,i)=>{
   const b=words[(i+1)%words.length],n=a.length,d=seq(n+1,i=>seq(n+1,j=>i+j));
   for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)d[i][j]=min(1+d[i-1][j],1+d[i][j-1],d[i-1][j-1]+(a[i-1]!==b[j-1]));
   let x=n,y=n,p=[[n,n]];
   while(x||y){if(x&&y&&d[x][y]===d[x-1][y-1]+(a[x-1]!==b[y-1])){x--;y--}else if(x&&d[x][y]===d[x-1][y]+1)x--;else y--;p.push([x,y])}
   return [a,b,p.reverse()];
  });
  return scene('Shortest edit path between two words · matches in teal',g=>{
   const [a,b,p]=paths[step(g,paths.length)],xy=([i,j])=>[i*.19-.76,j*.19-.76];
   for(let i=0;i<=9;i++){g.line(xy([0,i]),xy([9,i]),blue,.3);g.line(xy([i,0]),xy([i,9]),blue,.3)}
   for(let j=0;j<9;j++){g.dot(j*.19-.67,-.96,tint(+a[j]),3.6);g.dot(-.96,j*.19-.67,tint(+b[j]),3.6)}
   p.slice(1).forEach(([x,y],i)=>{const [u,v]=p[i];g.line(xy([u,v]),xy([x,y]),x!==u&&y!==v&&a[u]===b[v]?aqua:gold,1,3.5)});
   hot(g,xy(at(p,g)),ice);
  });
 }
 }
}

function make(task,o){
 const view=constraintView(task,o);
 if(view)return view;

 if(task.newLocal)return localProjection(task,o);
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
  case 'CT19':return matrix('Prediction patterns',o.ids.map(i=>bits(i,task.params?.matches||7,task.params?.outcomes||3)),true);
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
  case 'DG20':{
    const pts=fit(o.points.map(row=>row.map(([a,b,c,d])=>(a+b*sqrt(3)+c*sqrt(11)+d*sqrt(33))/o.denominator)));
    return scene('Unit distances · exact contacts',g=>{
      const k=floor(g.phase*pts.length);
      for(const [i,j] of o.links)g.line(pts[i],pts[j],i===k||j===k?gold:blue,.7,1.1);
      dotPlot(g,pts);
    });
  }
  case 'DG21':{
    const pts=o.points.map(row=>row.map(x=>2*x/o.denominator-1)),m=pts.length;
    return scene('Triangle domain · selected triple',g=>{
      const corner=[[-1,-1],[1,-1],[-1,1]],k=floor(g.phase*m),u=[k,(k+floor(m/3))%m,(k+floor(2*m/3))%m];
      for(let i=0;i<3;i++){g.line(corner[i],corner[(i+1)%3],ice,.7);g.line(pts[u[i]],pts[u[(i+1)%3]],gold,.85)}
      dotPlot(g,pts);
    });
  }
  case 'DG19':{
   const pts=fit(o.segments.flatMap(([x,y,u,v])=>[[x,y],[u,v]]));
   return scene('Barrier segments',g=>{for(let i=0;i<pts.length;i+=2)g.line(pts[i],pts[i+1],tint(i>>1),1,2);dotPlot(g,pts)});
  }
  case 'DS02':case 'DS13':case 'EG10':case 'EG24':return incidence('Block system',o.blocks||o.edges||o.triples||o.construction);
    case 'DS14':case 'DS03': {
    if(!o.array.some(row=>row.includes(2)))return matrix('Binary covering array',o.array);
    const rows=o.array, k=rows[0].length;
    const ids=[];
    for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)for(let c=b+1;c<k;c++)if(f==='DS14')ids.push([a,b,c]);else for(let d=c+1;d<k;d++)ids.push([a,b,c,d]);
    const blocks=ceil(rows.length/34),step=3.06/blocks,h=1.9/34,w=(step-.09)/k;
    return scene(f==='DS14'?'Three levels · highlighted triple covers all 27 patterns':'Three levels · highlighted quartet covers all 81 patterns',g=>{
      const columns=ids[floor(g.t*.85)%ids.length];
      rows.forEach((row,i)=>{
        const x=-1.48+floor(i/34)*step, y=-.94+(i%34)*h;
        row.forEach((v,j)=>g.box(x+j*w,y,w*.89,h*.89,[blue,peach,aqua][v],columns.includes(j)?.97:.23));
      });
    },1.56);
  }
  case 'GX20': {
    const p=o.path,m=p.length,cols=24,dx=2.92/(cols-1),dy=1.6/(n-1);
    return scene('One step per column · gold marks the bit that changes',g=>{
      const step=min(m-1,floor(g.t*6)%m),start=max(0,min(m-cols,step-7));
      for(let j=0;j<n;j++){
        const y=-.85+dy*j,bit=1<<(n-1-j);
        g.line([-1.48,y],[1.48,y],blue,.11,.7);
        let prev=null;
        for(let i=0;i<min(m,cols);i++){
          const k=start+i,x=-1.46+i*dx;
          const on=p[k]&bit, flip=k>0&&((p[k]^p[k-1])&bit);
          if(i&&on&&prev)g.line([x-dx,y],[x,y],aqua,.47,2);
          if(k===step)g.box(x-.05,y-.5*dy,.1,dy,blue,.12);
          g.dot(x,y,flip?gold:on?aqua:blue,flip?2.65:on?1.62:1,2,flip?1:on?.86:.4);
          if(k===step&&flip)g.ring(x,y,.052,gold,1);
          prev=on;
        }
      }
      g.line([-1.46,.925],[1.46,.925],blue,.28,1);
      g.line([-1.46,.925],[-1.46+2.92*step/max(1,m-1),.925],gold,.94,1.4);
      g.dot(-1.46+2.92*step/max(1,m-1),.925,gold,2.2,2);
    },1.55);
  }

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
  case 'EG07':case 'GX21':case 'GX16':case 'GX17':{
   const v=o.adj||o.adjacency||o.neighbors||o.out;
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
  case 'PR03':return matrix('Player responses in bits',[...o.alice,...o.bob].map(x=>bits(x,n)));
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
