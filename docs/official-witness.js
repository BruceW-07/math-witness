// Offline family-specific projections. Scoring always uses the full witness.
function newWitnessView(id,n,w,{dot,seg,cell,pos,fitPoints}) {
  const view=(note,aspect=1.6)=>({note,aspect,kind:'math_'+id});
  const ring=(i,m)=>[.5+.423*Math.sin(2*Math.PI*i/m),.5-.423*Math.cos(2*Math.PI*i/m)];
  const tint=i=>['off','on','hot','a','b'][Math.abs(i)%5];
  const coords=(a,label)=>{
    const p=fitPoints(a);
    p.forEach(([x,y],i)=>dot(x,y,i===0?'hot':'on',.012));
    return view(label,1);
  };
  const strips=(a,b,note)=>{
    const v=[...a,...b], lo=Math.min(0,...v), hi=Math.max(1,...v);
    [a,b].forEach((row,h)=>{
      const pts=row.map((y,i)=>[pos(i,row.length),.91-.82*(y-lo)/(hi-lo)]);
      for(let j=1;j<row.length;j++)seg(pts[j-1],pts[j],h?'hot':'line');
      pts.forEach(([x,y])=>dot(x,y,h?'hot':'on',Math.min(.014,.48/row.length)));
    });
    return view(note,2.15);
  };
  const palette=(a,note)=>{
    const h=a.length,wid=a[0].length;
    a.forEach((r,i)=>r.forEach((x,j)=>cell(.05+.9*j/wid,.05+.9*i/h,.87/wid,.87/h,x)));
    return view(note,Math.min(2.3,Math.max(1,wid/h)));
  };
  const seq=(a,note)=>{
    const cols=Math.min(a.length,Math.ceil(Math.sqrt(a.length*2.65))),rows=Math.ceil(a.length/cols);
    a.forEach((v,i)=>cell(.05+.9*(i%cols)/cols,.05+.9*Math.floor(i/cols)/rows,.82/cols,.8/rows,tint(v)));
    return view(note,2.25);
  };
  if(id==='AL01'){
    const p=w.parameters.map(t=>ring(t,n+1));
    p.forEach((u,i)=>p.slice(i+1).forEach(v=>seg(u,v)));
    p.forEach(u=>dot(...u,'on',.015));
    return view('Parameter order on the conic, including infinity. Chords mark secants. The drawing does not encode intersections over the finite field.',1);
  }
  if(id==='AL03')return seq(w.polynomial,'Coefficients of the defining binary polynomial from constant term to leading term. Light cells are ones.');
  if(id==='AL05'){
    const y=new Int16Array(n);
    for(let j=0;j<n;j++)y[j*j%n]++;
    const p=Array.from({length:Math.min(240,n)},(_,i)=>Math.floor(i*n/Math.min(240,n)));
    p.forEach((x,i)=>dot(pos(i,p.length),pos(2-y[(x*x%n*x+w.a%n*x+w.b)%n],3),'on',.008));
    return view('Number of solutions in y at up to 240 equally spaced abscissae for the first prime. The rows from bottom to top indicate zero, one or two solutions.',2.1);
  }
  if(id==='AL06'){
    const count=Math.min(480,n);
    return seq(Array.from({length:count},(_,i)=>{
      let x=w.d+i, v=x*x+x+w.c;
      for(let j=2;j*j<=v;j++)if(v%j===0)return 0;
      return 1;
    }),'The first '+count+' values in the selected window. Each light cell marks a prime.');
  }
  if(id==='AL07'){
    const a=Array.from({length:Math.min(320,(n-1)/2)},(_,i)=>i+1);
    for(const i of a)dot(pos(i*w.a%n,n),pos(i*w.b%n,n),i===1?'hot':'on',.009);
    return view('Residue pairs for the first '+a.length+' multiples, before folding distances at the midpoint.',1);
  }
  if(id==='AL08'){
    const cols=Math.min(n,36);
    return palette([...w.left,...w.right].map(row=>row.slice(0,cols).map(tint)),
      'First '+cols+' coordinates. Left vectors occupy the upper half and right vectors the lower half. Colors distinguish the three residues.');
  }
  if(id==='AL11'){
    const size=Math.min(80,w.gates.length);
    const point=i=>i<n?[.06,pos(i,n)]:[.13+.8*(i-n)/size,.1+.8*((i-n)*13%17)/16];
    w.gates.slice(0,size).forEach(([a,b],i)=>{seg(point(a),point(i+n));seg(point(b),point(i+n));});
    for(let i=0;i<size+n;i++)dot(...point(i),i<n?'a':'hot',.009);
    return view('Inputs at left feed the first '+size+' XOR gates. Every displayed gate has two incoming edges.',2);
  }
  if(id==='AL12'){
    const h=Array(n).fill(Infinity);h[0]=0;
    const live=new Set([0]);
    for(const u of live){live.delete(u);for(const x of w.generators){
      const v=(u+x)%n;if(h[v]>h[u]+x){h[v]=h[u]+x;live.add(v);}
    }}
    const count=Math.min(300,n),m=Math.max(...h);
    for(let i=0;i<count;i++)dot(pos(i,count),.93-.86*h[i]/m,'on',.008);
    return view('Smallest representable member of each of the first '+count+' residue classes modulo n. Heights use the full Apéry set.',2);
  }
  if(id==='DT01'||id==='DT02'){
    let m=n;
    if(id==='DT01'){
      for(const tri of w.triangles.slice(0,36))for(let i=0;i<3;i++)seg(ring(tri[i],m),ring(tri[(i+1)%3],m));
    }else{
      m=w.order.length;
      const p=Array(m),v=[];
      w.order.forEach((a,i)=>p[a]=i);
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)v.push([i,j,k]);
      let e=0;
      for(let i=0;i<m&&e<160;i++)for(let j=i+1;j<m&&e<160;j++)if(v[i].filter(a=>v[j].includes(a)).length===2){seg(ring(p[i],m),ring(p[j],m));e++;}
    }
    for(let i=0;i<m;i++)dot(...ring(i,m),'on',Math.min(.015,.65/m));
    return view(id==='DT01'?'Boundary edges of the first 36 selected faces on a circular vertex layout.':'Vertices in the submitted order, with the first 160 edges by lexicographic endpoint IDs.',1);
  }
  if(id==='DT03'||id==='FA12')return strips(w.permutation||w.order,[],'Each height is the submitted index at that position.');
  if(id==='DT04')return seq([...w.word].map(Number),'Read across rows from left to right. Light cells are ones and dark cells are zeros.');
  if(id==='DT06'){
    for(const [x,y]of w.cells)cell(.06+.88*y/n,.06+.88*x/n,.8/n,.8/n,'on');
    return view('Each light square is a selected site. Opposite edges are identified.',1);
  }
  if(id==='DT07'){
    const [a,b]=w.orders,t=Array(b.length),m=Math.min(a.length,480);
    b.forEach((j,i)=>t[j]=i);
    for(let i=0;i<m;i++){const x=Math.floor(i*a.length/m);dot(pos(x,a.length),1-pos(t[a[x]],a.length),'on',.008);}
    return view('Position in the two submitted linear extensions, sampled at '+m+' ranks of the first extension.',1);
  }
  if(id==='DT09'||id==='VQ01'){
    const a=w.cubes||w.centers;
    const points=fitPoints(a.map(([x,y,z])=>[.866*(x-y),z-.5*(x+y)]));
    points.forEach(([x,y],i)=>dot(x,y,a[i][2]%2?'hot':'on',id==='DT09'?.008:.017));
    return view('Isometric projection of all '+a.length+(id==='DT09'?' occupied cubes.':' grid centers.')+' Coral marks odd heights. Projections can overlap.',1);
  }
  if(id==='DT10'){
    w.branches.forEach((r,i)=>r.forEach(([x,y])=>cell(.05+.9*y/n,.05+.9*x/n,.84/n,.84/n,tint(i))));
    return view('Each branch has one color. The palette repeats every five branches. Empty cells are unused.',1);
  }
  if(id==='DT11')return palette(w.heights.map(row=>row.map(x=>['off','a','on','hot'][x])),'Initial heights. Coral cells contain three grains and topple when a grain is added.');
  if(id==='DT12'){
    const p=[[0,0]],delta={a:[1,0],A:[-1,0],b:[0,1],B:[0,-1]};
    for(const c of w.word)p.push(p.at(-1).map((x,i)=>x+delta[c][i]));
    const a=fitPoints(p);
    for(let i=1;i<a.length;i++)seg(a[i-1],a[i],w.word[i-1].toLowerCase()==='a'?'on':'hot');
    dot(...a[0],'a',.023);
    return view('Projection to the integer lattice. Horizontal and vertical steps represent the two generators. Order and cancellation are checked on the full word.',1);
  }
  if(id==='FA01'||id==='FA05')return coords(w.points||w.offsets,id==='FA01'?'Interpolation nodes in the triangular lattice.':'One representative of each selected symmetry orbit.');
  if(id==='FA04'||id==='FA06'||id==='FA10'||id==='FA11')return strips(w.coefficients||w.signal||w.masses||w.values,[],'Submitted values in index order on a common vertical scale.');
  if(id==='FA07'){
    const width=2**Math.ceil(n/2),h=2**n/width;
    for(const j of w.support)cell(.05+.9*(j%width)/width,.05+.9*Math.floor(j/width)/h,.87/width,.87/h,'on');
    return view('Binary support mask. Low bits index columns and high bits index rows.',width/h);
  }
  if(id==='FA09')return seq(w.half,'Submitted first half of the product, with three colors for the three operators. The remaining half is its reversal.');
  if(id==='FA13'){
    const p=w.path.map(([x,y])=>[pos(x,n),pos(y,n)]);
    for(let j=1;j<p.length;j++)seg(p[j-1],p[j],j<p.length/2?'on':'hot');
    dot(...p[0],'a',.019);
    return view('Continuous grid scan from the highlighted endpoint. Coral shows the second half of the path.',1);
  }
  if(id==='KT01'||id==='SC01'){
    const knots=id==='KT01',steps=knots?w.word.map(x=>x-1):w.swaps;
    const m=knots?7:n,track=Array.from({length:m},(_,i)=>i),last=Array(m).fill(0);
    const draw=(j,to,next)=>{const v=track[j];seg([pos(last[v],steps.length+1),pos(j,m)],[pos(to,steps.length+1),pos(next,m)],v===0?'hot':v%4===0?'on':'line');last[v]=to;};
    steps.forEach((x,i)=>{
      for(let j=x;j<=x+1;j++)draw(j,i,j);
      draw(x,i+1,x+1);draw(x+1,i+1,x);[track[x],track[x+1]]=[track[x+1],track[x]];
    });
    for(let j=0;j<m;j++)draw(j,steps.length,j);
    return view((knots?'Braid projection. Crossing signs follow index parity. ':'Wiring diagram of the complete reversal. ')+'Coral follows the first strand.',2.25);
  }
  if(id==='MK01'||id==='CN01'){
    for(let i=0;i<n;i++)seg([.04,pos(i,n)],[.96,pos(i,n)]);
    w.pairs.forEach(([i,j],t)=>{const x=pos(t,w.pairs.length),a=[x,pos(i,n)],b=[x,pos(j,n)];seg(a,b,'on');dot(...a,'a',.011);dot(...b,'hot',.011);});
    return view('Read left to right. Each vertical connector marks one '+(id==='MK01'?'fair lazy transposition.':'compare-exchange gate.'),2);
  }
  if(id==='OR01'){
    const rows=w.rounds, a=Array.from({length:n},()=>Array(n).fill(0));
    rows.forEach((r,i)=>r.forEach((x,j)=>a[x][rows[(i+1)%rows.length][j]]++));
    return palette(a.map(r=>r.map(v=>v>1?'hot':v?'on':'off')),'One-round carryover counts. Coral marks repeated opponent transitions. The score also includes two-round transitions.');
  }
  if(id==='OT01'||id==='QG01')return strips(w.p||w.a,w.q||w.b,id==='OT01'?'The two destination permutations by source index.':'The independent strategies of the two players by input.');
  if(id==='PR01'){
    const a=Array.from({length:7},()=>Array(7).fill(0)),hist=Array(7).fill(0);
    w.labels.forEach(i=>{hist.forEach((v,j)=>a[i][j]+=v);hist[i]++});
    const v=a.map((r,i)=>[1,2,4].map(d=>r[(i+d)%7]));
    const low=Math.min(...v.flat());
    v.forEach((r,i)=>r.forEach((x,j)=>{const u=.06+.3*j,y=.07+.125*i;cell(u,y,.28,.092,'off');cell(u,y,.28*x/n/n,.092,x===low?'hot':'on');}));
    return view('One row per die. Bar length is the win probability against offsets 1, 2 and 4. Coral marks the weakest matchups.',1.25);
  }
  if(id==='ST02')return palette(w.columns.map(r=>r.map(x=>x===1?'on':'off')),'Each row displays one factor. Light and dark encode positive and negative entries.');
  if(id==='YT01'){
    const width=w.outer[0];
    w.outer.forEach((u,i)=>{for(let j=0;j<u;j++)cell(.05+.9*j/width,.05+.9*i/w.outer.length,.86/width,.86/w.outer.length,j<w.inner[i]?'off':'on')});
    return view('Light cells form the skew shape. The dark inner diagram is excluded from the fillings.',width/w.outer.length);
  }
  const ranges={AL02:[w.exponents,1,3*n],AL04:[w.offsets,0,8*n],AL09:[w.denominators,3,n],AL10:[w.elements,1,32*n],DT08:[w.moves,1,n],FA02:[w.nodes,1,6*n],FA03:[w.shifts,n,16*n],FA08:[w.samples,1,6*n]};
  if(Object.hasOwn(ranges,id)){
    const [a,lo,hi]=ranges[id],row=Array.from(a).sort((x,y)=>x-y);
    row.forEach((v,i)=>{const x=pos(v-lo,hi-lo+1);seg([x,.86],[x,pos(a.length-i,a.length+2)]);dot(x,pos(a.length-i,a.length+2),'on',.008);});
    return view('Horizontal position shows the chosen integer in its allowed interval. Vertical position shows its sorted rank.',2.2);
  }
}

/* Mathematical projections of the verified extension witnesses. Each displayed subset has a caption. */
function extensionScene(id,n,w,{dot,seg,cell,pos,fitPoints},view,source) {
  const projected=newWitnessView(id,n,w,{dot,seg,cell,pos,fitPoints});
  if(projected)return projected;
  const result=(kind,note,aspect=1)=>({kind,note,aspect});
  const frame=(x,y,width,height,color,key)=>cell(.06+.88*x,.06+.88*y,.88*width,.88*height,color,key);
  const tone=v=>['off','on','hot','a'][v%4];
  const bitRows=(rows,width,alphabet=2)=>{
    const h=Math.min(rows.length,32), cols=Math.min(width,48);
    for(let i=0;i<h;i++) for(let j=0;j<cols;j++){
      const r=rows[i],v=typeof r==='number' ? Math.floor(r/2**(width-1-j))%2 : Number(r[j]);
      frame(j/cols,i/h,.93/cols,.93/h,tone(v),'b'+i+'_'+j);
    }
    return result('codeword_matrix','First '+h+' of '+rows.length+' submitted words, showing '+cols+' coordinates. '+(alphabet===2?'Dark cells are 0 and blue cells are 1.':'The three cell colors represent 0, 1 and 2.'),1.6);
  };
  if (id==='NA01' && w.generator?.length===16) {
    const [u,v]=w.generator;
    const count=Math.min(240,n);
    for (let i=0;i<count;i++) {
      const k=Math.floor(i*n/count);
      dot(pos((k*u)%n,n),1-pos((k*v)%n,n),i%7?'on':'hot',.007,'lattice-'+k);
    }
    return result('lattice','First two coordinates of '+count+' evenly sampled lattice points out of '+n+'. The objective uses all 16 coordinates.');
  }
  if (id==='QI01' && Array.isArray(w.edges)) {
    const vertices=Array.from({length:n},(_,i)=>[.5+.42*Math.sin(i*2*Math.PI/n),.5-.42*Math.cos(i*2*Math.PI/n)]);
    for(const [u,v] of w.edges) seg(vertices[u],vertices[v],'line','edge-'+u+'-'+v);
    vertices.forEach(([x,y],i)=>dot(x,y,i===0?'hot':'on',.016,'qubit-'+i));
    return result('graph','All '+n+' qubits and '+w.edges.length+' edges. Vertex 0 fixes the orientation of each balanced cut.');
  }
  if (id==='ST01' && w.columns?.length===4) {
    for(let j=0;j<4;j++) seg([pos(j,4),.07],[pos(j,4),.93],'line','axis-'+j);
    for(let i=0;i<n;i++) {
      const row=w.columns.map((column,j)=>[pos(j,4),1-pos(column[i],n)]);
      for(let j=1;j<4;j++) seg(row[j-1],row[j],i%9?'line':'hot','run-'+i+'-'+j);
      row.forEach(([x,y],j)=>dot(x,y,'on',.005,'point-'+i+'-'+j));
    }
    return result('latin','Each polyline joins the four factor levels for one run. Each level appears exactly once on each axis.',1.5);
  }
  if(id==='AX11'){
    const signs=w.signs||[...w.hex.slice(0,64)].flatMap(v=>[8,4,2,1].map(mask=>(parseInt(v,16)&mask)?1:-1));
    const size=Math.min(n,signs.length,256);
    for(let i=0;i<size;i++)frame(i%32/32,Math.floor(i/32)/8,.93/32,.9/8,signs[i]===1?'on':'off','s'+i);
    return result('littlewood_coefficients','First '+size+' polynomial coefficients in increasing exponent order. Blue marks +1 and dark marks −1.',2);
  }
  if(id==='CD08'){
    const words=w.codewords||view?.samples?.[n]?.[source];
    if(!words?.length)return;
    const scene=bitRows(words,n);
    scene.note='First '+Math.min(words.length,32)+' of '+(w.count||words.length)+' submitted balanced binary words. Blue marks 1.';
    return scene;
  }
  if(['CD01','CD02','CD04','CT14'].includes(id)&&w.codewords) return bitRows(w.codewords,n,id==='CT14'?3:2);
  if(id==='CD07'&&w.left&&w.right){
    const a=w.left.slice(0,16),b=w.right.slice(0,16);
    const scene=bitRows([...a,...b],n);
    scene.note='Rows 1–'+a.length+' show left-family masks. The next '+b.length+' rows show right-family masks. Blue cells mark membership.';
    return scene;
  }
  if(['CD03','CD05','CD06'].includes(id)){
    const rows=w.permutations||w.square;
    if(!rows?.length)return;
    const h=Math.min(24,rows.length),cols=Math.min(48,rows[0].length);
    for(let i=0;i<h;i++)for(let j=0;j<cols;j++){
      const y=(i+.9-.78*rows[i][j]/(n-1))/h;
      dot(.06+.88*(j+.5)/cols,.06+.88*y,'on',Math.min(.008,.21/h),'r'+i+'_'+j);
    }
    return result('symbol_rows','Each band is one submitted row. Dot height within a band gives its symbol. Showing '+h+' of '+rows.length+' rows and '+cols+' columns.',1.7);
  }
  if(id==='GO02'){
    const vertices=w.vertices.slice(0,40);
    const scene=bitRows(vertices,n);
    scene.note='First '+vertices.length+' vertices of the submitted path, in order. One bit changes between consecutive rows.';
    return scene;
  }
  if(id==='EG21'||id==='GX13'){
    const cols=64,h=n;
    for(let v=0;v<cols;v++)for(let i=0;i<h;i++){
      let on;
      if(id==='EG21'){
        const base=v & ~(1<<i), word=w.edge_masks[i],offset=word.length-1-(base>>2);
        on=offset>=0 && Boolean(parseInt(word[offset],16)&(1<<(base%4)));
      }else on=Boolean(w.incident_masks[v]&(1<<i));
      frame(v/cols,i/h,.9/cols,.9/h,on?'on':'off','edge'+v+'_'+i);
    }
    return result('cube_incidence','Columns show cube vertices 0–63. A blue cell in row i marks a selected edge in coordinate i incident to that vertex.',2);
  }
  if(id==='R61'&&w.queen_cells){
    const cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
    for(let i=0;i<=cols;i++)seg([.06+.88*i/cols,.06],[.06+.88*i/cols,.94],'line','col'+i);
    for(let i=0;i<=rows;i++)seg([.06,.06+.88*i/rows],[.94,.06+.88*i/rows],'line','row'+i);
    for(let k of w.queen_cells)dot(.06+.88*(k%cols+.5)/cols,.06+.88*(Math.floor(k/cols)+.5)/rows,'hot',.32/cols,'q'+k);
    return result('board','Highlighted cells contain submitted queens.');
  }
  if(id==='NT03'){
    const values=[1n];for(const [a,b] of w.parents)values.push(values[a]+values[b]);
    for(let i=1;i<values.length;i++){
      const pt=j=>[pos(j,values.length),.93-.86*(values[j].toString(2).length-1)/n];
      seg(pt(i-1),pt(i),'line','chain'+i);
    }
    return result('addition_chain','Horizontal position is the addition index. Height gives the base-two exponent of the largest power of two at or below each chain value.',2.2);
  }
  if(id==='NX08'){
    const side=Math.max(...w.origins.map(([x,y],i)=>Math.max(x,y)+i+1));
    w.origins.forEach(([x,y],i)=>frame(x/side,1-(y+i+1)/side,(i+1)/side,(i+1)/side,tone(i+1),'square'+i));
    return result('square_packing','Submitted integer squares are drawn at their actual sizes and lower-left coordinates within the enclosing square.');
  }
  if(id==='GX08'&&w.schedules){
    const schedule=w.schedules[0], points=Array.from({length:n},(_,i)=>[.5+.42*Math.cos(2*Math.PI*i/n),.5+.42*Math.sin(2*Math.PI*i/n)]);
    schedule.forEach((calls,t)=>calls.forEach(([a,b],j)=>seg(points[a],points[b],tone(t+1),'call'+t+'_'+j)));
    points.forEach((v,i)=>dot(...v,i===0?'hot':'on',.008,'v'+i));
    return result('broadcast_tree','Calls in the submitted schedule from vertex 0. Edge colors cycle by round.');
  }
  if(id==='GX07'&&w.backward_edges){
    const set=new Set(w.backward_edges.map(e=>e[0]+','+e[1]));
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){
      const back=set.has(Math.min(a,b)+','+Math.max(a,b));
      frame(b/n,a/n,.91/n,.91/n,((a<b)!==back)?'on':'off','arc'+a+'_'+b);
    }
    return result('tournament','Blue in row i and column j means that i defeats j.');
  }
  if(id==='GX12'&&w.colors){
    let k=0;const h=Math.min(n,42);
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(i<h&&j<h)for(const [a,b] of [[i,j],[j,i]])frame(b/h,a/h,.9/h,.9/h,tone(w.colors[k]),'c'+a+'_'+b);
    return result('edge_colors','Submitted edge colors on the first '+h+' vertices. The palette repeats every four labels.');
  }
  if(id==='NX11'&&w.residues){
    const ps=[];for(let p=2;ps.length<n;p++)if(ps.every(d=>p%d))ps.push(p);
    const cols=Math.min(96,w.length),h=Math.min(24,n);
    for(let j=0;j<cols;j++)for(let i=0;i<h;i++)if((j+1)%ps[i]===w.residues[i])frame(j/cols,i/h,.95/cols,.95/h,'on','hit'+i+'_'+j);
    return result('sieve','Coverage of positions 1–'+cols+' by the first '+h+' selected prime residue classes. A dot marks a position covered by its row.',2);
  }
  if(id==='SQ06'){
    let bits=typeof w.word==='string'?w.word.slice(0,256):'';
    if(!bits&&typeof w.word_b64==='string'){
      const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
      bits=[...w.word_b64.slice(0,44)].filter(c=>c!=='=').map(c=>alphabet.indexOf(c).toString(2).padStart(6,'0')).join('').slice(0,Math.min(w.length,256));
    }
    if(!bits&&w.hex)bits=[...w.hex.slice(0,64)].map(v=>parseInt(v,16).toString(2).padStart(4,'0')).join('').slice(0,Math.min(w.length||256,256));
    if(!bits)return;
    for(let j=0;j<bits.length;j++)frame((j%32)/32,Math.floor(j/32)/8,.93/32,.9/8,tone(Number(bits[j])),'s'+j);
    return result('cyclic_word','First '+bits.length+' bits in cyclic sequence order, read left to right and top to bottom.',2);
  }
  if(id==='FG04'){
    const bins=32,occupied=new Set();
    const edits=new Map((w.overrides||[]).map(([index,u,v])=>[index,[u,v]]));
    for(let a=0;a<n;a++)for(let b=0;b<n;b++){
      const k=a*n+b;
      const [u,v]=w.bases?w.bases[k]:edits.get(k)||[w.u_by_a[a],w.v_by_b[b]];
      occupied.add(Math.floor(u*bins/n)+bins*Math.floor(v*bins/n));
    }
    for(const k of occupied)frame((k%bins)/bins,Math.floor(k/bins)/bins,1/bins,1/bins,'on','bin'+k);
    return result('kakeya_slice','Cross-section at x = 0 of the lines with direction (1,a,b). Each blue bin contains at least one submitted basepoint; the full score counts the complete three-dimensional union.');
  }
  if(id==='PK21'&&Array.isArray(w.points)){
    const a=fitPoints(w.points.map(p=>p.map(Number)));
    if(!a.every(p=>p.every(Number.isFinite)))return;
    a.forEach((p,i)=>seg(p,a[(i+1)%a.length],'on','side'+i));
    return result('polygon','Consecutive vertices of the submitted polygon, drawn with equal axis scales.');
  }
}

/* Turn a verified public return value into Round 19 canvas primitives.
   The drawing describes one terminal object. Scores and objective values come from the feed. */
function officialConstruction(id, practice, direction, view, sharedRadius = 0) {
  if (!Number.isInteger(practice?.public_n) || practice.public_n <= 0 ||
      practice.objective == null || practice.witness == null) return null;
  const n = practice.public_n;
  const payload = practice.witness;
  // A per-size JSON submission wraps a sequence or expression in an object.
  const witness = (Array.isArray(payload.construction) || typeof payload.construction === 'string') &&
    Object.keys(payload).length === 1
    ? payload.construction : payload;
  const els = [];
  let aspect = 1;
  let note = '';
  let keyed = false;
  let showWitness = false;
  let drawingKind = "family";
  const pad = .07, usable = 1 - 2*pad;
  const pos = (i,count) => count <= 1 ? .5 : pad + usable*i/(count-1);
  const dot = (x,y,c='on',r=.014,k='p'+els.length) => els.push({t:'dot',k,x,y,r,c});
  const seg = (p,q,c='line',k='s'+els.length) => els.push({t:'seg',k,x1:p[0],y1:p[1],x2:q[0],y2:q[1],c});
  const cell = (x,y,w,h,c,k='m'+els.length) => els.push({t:'cell',k,x,y,w,h,c});
  const ring = i => {
    const angle = 2*Math.PI*i/n - Math.PI/2;
    return [.5+.42*Math.cos(angle), .5+.42*Math.sin(angle)];
  };
  const outline = (points,stroke) => els.push({t:'poly',k:'path'+els.length,pts:points,stroke});
  function disk(x,y,r,c) {
    outline(Array.from({length:41}, (_,i) => {
      const angle = i*Math.PI/20;
      return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
    }),c);
  }
  const list = key => Array.isArray(witness) ? witness : witness[key];
  function scalar(v) {
    if (typeof v === 'number') return v;
    if (typeof v !== 'string' || !v.trim()) return NaN;
    const [a,b='1'] = v.split('/');
    return Number(a)/Number(b);
  }
  function polynomial(coeff, x) {
    return coeff.reduceRight((acc,c) => acc*x + scalar(c), 0);
  }
  function algebraicRoot() {
    if (!witness.minimal_polynomial) return null;
    let [lo,hi] = witness.isolating_interval.map(scalar);
    const p = x => polynomial(witness.minimal_polynomial,x);
    const sign = Math.sign(p(lo));
    if (!sign) return lo;
    if (!p(hi)) return hi;
    for (let i=0;i<64;i++) {
      const mid=(lo+hi)/2, val=p(mid);
      if (val===0) return mid;
      if (Math.sign(val)===sign) lo=mid;
      else hi=mid;
    }
    return (lo+hi)/2;
  }
  function fitPoints(points) {
    const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
    const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    const span=Math.max(x1-x0,y1-y0,1e-15);
    return points.map(([x,y])=>[.5+usable*(x-(x0+x1)/2)/span,.5-usable*(y-(y0+y1)/2)/span]);
  }
  function subsets(values,lo,hi) {
    aspect=2.8;
    keyed=true;
    seg([pad,.55],[1-pad,.55]);
    // Match the k-th smallest element across the two completed constructions.
    const ordered = values.slice().sort((a,b)=>a-b);
    for (const [rank,x] of ordered.entries()) dot(pos(x-lo,hi-lo+1),.55,'on',.014,'rank'+rank);
  }
  function circularSet(indices) {
    keyed=true;
    const chosen=new Set(indices);
    if (id==='R52' || id==='DS13') {
      const counts=Array(n).fill(0);
      for (const a of chosen) for (const b of chosen) if (a!==b) counts[(b-a+n)%n]++;
      const most=Math.max(...counts);
      for (const a of chosen) for (const b of chosen) if (a<b) {
        seg(ring(a),ring(b),counts[b-a]===most?'hot':'line','chord'+a+'_'+b);
      }
    }
    for (let i=0;i<n;i++) {
      const on=chosen.has(i);
      dot(...ring(i),on?'on':'off',on?.019:.007,'residue'+i);
    }
  }
  function incidence(rows,columns) {
    aspect=Math.max(.65,Math.min(2.7,columns/Math.max(1,rows.length)));
    const h=usable/Math.max(1,rows.length), w=usable/columns;
    rows.forEach((row,r)=>{
      seg([pad,pad+(r+.5)*h],[1-pad,pad+(r+.5)*h],'off');
      for (const i of row) cell(pad+(i+.06)*w,pad+(r+.1)*h,.88*w,.8*h,'a');
    });
  }
  function signMatrix(matrix) {
    const rows=matrix.length, cols=matrix[0].length;
    keyed=true;
    aspect=Math.min(3,Math.max(.65,cols/rows));
    matrix.forEach((row,r)=>row.forEach((v,c)=>{
      cell(pad+usable*c/cols,pad+usable*r/rows,.92*usable/cols,.92*usable/rows,v>0?'a':'off','cell'+r+'_'+c);
    }));
  }
  function reviewedView() {
    const kind = typeof view === 'string' ? view : view?.kind;
    const fields = {points_2d:'points', path_2d:'points', binary_matrix:'matrix',
      sign_matrix:'matrix', integer_set:'elements', undirected_graph:'edges',
      numeric_sequence:'sequence', block_incidence:'blocks'};
    if (!Object.hasOwn(fields,kind)) return false;
    const field = view?.field ?? fields[kind];
    const rows = view?.field === undefined && Array.isArray(witness) ? witness
      : Object.hasOwn(payload,field) ? payload[field] : null;
    if (!Array.isArray(rows)) return false;

    // A bounded window keeps an unusually large valid witness usable in the atlas.
    // A cropped view always describes the window; the objective covers the full witness.
    const number = value => {
      if (typeof value==='number') return value;
      if (typeof value!=='string' || !/^-?\d+(?:\.\d+|\/[1-9]\d*)?$/.test(value)) return NaN;
      return scalar(value);
    };
    const shown = rows.slice(0,512);
    function windowNote(count) {
      return count < rows.length ? ' Showing the first '+count+' of '+rows.length+' entries.' : '';
    }
    if (kind === 'undirected_graph') {
      const vertices = witness.n ?? n;
      if (!Number.isSafeInteger(vertices) || vertices < 1) return false;
      const count = Math.min(vertices,128);
      const edges = rows.slice(0,1024);
      if (!edges.every(pair=>Array.isArray(pair) && pair.length===2 &&
            pair.every(i=>Number.isSafeInteger(i) && i>=0 && i<vertices) && pair[0]!==pair[1])) return false;
      const point=i=>[.5+.42*Math.sin(2*Math.PI*i/count),.5-.42*Math.cos(2*Math.PI*i/count)];
      for (const [a,b] of edges) if (a<count && b<count) seg(point(a),point(b));
      for (let i=0;i<count;i++) dot(...point(i),'on',.009);
      note='Vertices follow their labels around the circle. Segments are submitted undirected edges.';
      if (count<vertices || edges.length<rows.length)
        note+=' Showing vertices 0–'+(count-1)+' and their edges among the first '+edges.length+' of '+rows.length+' submitted edges.';
      return true;
    }
    if (!shown.length) return false;
    if (kind === 'points_2d' || kind === 'path_2d') {
      if (!shown.every(p=>Array.isArray(p) && p.length===2 && p.every(v=>Number.isFinite(number(v))))) return false;
      const points=fitPoints(shown.map(p=>p.map(number)));
      if (kind==='path_2d') for (let i=1;i<points.length;i++) seg(points[i-1],points[i]);
      for (const point of points) dot(...point);
      note='Both axes use the same scale.'+(kind==='path_2d' ? ' Segments connect consecutive submitted points.' : ' Each dot is a submitted point.')+windowNote(points.length);
      return true;
    }
    if (kind === 'binary_matrix' || kind === 'sign_matrix') {
      const matrix=rows.slice(0,64), width=matrix[0]?.length;
      const low=kind==='binary_matrix' ? 0 : -1;
      if (!width || !matrix.every(row=>Array.isArray(row) && row.length===width &&
          row.slice(0,64).every(v=>v===low || v===1))) return false;
      signMatrix(matrix.map(row=>row.slice(0,64)));
      note='Rows and columns follow the submitted order. Blue cells are 1 and dark cells are '+low+'.';
      if (width>64 || rows.length>64) note+=' Showing the top-left '+matrix.length+' × '+Math.min(width,64)+' of '+rows.length+' × '+width+' cells.';
      return true;
    }
    if (kind==='block_incidence') {
      const blocks=rows.slice(0,64), cols=Math.min(n,64);
      if (!blocks.every(block=>Array.isArray(block) && block.every(i=>Number.isSafeInteger(i) && i>=0 && i<n))) return false;
      incidence(blocks.map(block=>[...new Set(block.filter(i=>i<cols))]),cols);
      note='Rows are submitted blocks. A blue cell marks membership of the zero-indexed column.';
      if (n>64 || rows.length>64) note+=' Showing the top-left '+blocks.length+' × '+cols+' of '+rows.length+' × '+n+' positions.';
      return true;
    }
    if (kind==='integer_set') {
      if (!shown.every(Number.isSafeInteger)) return false;
      subsets(shown,Math.min(...shown),Math.max(...shown));
      note='Positions on the number line are proportional to the submitted values.'+windowNote(shown.length);
      return true;
    }
    const values=shown.map(number);
    if (!values.every(Number.isFinite)) return false;
    const lo=Math.min(...values), hi=Math.max(...values);
    const points=values.map((v,i)=>[pos(i,values.length),hi===lo ? .5 : 1-pad-usable*(v-lo)/(hi-lo)]);
    aspect=2.4;
    for (let i=1;i<points.length;i++) seg(points[i-1],points[i]);
    for (const point of points) dot(...point);
    note='The horizontal axis is the submitted index. Height is the value; adjacent samples are connected.'+windowNote(values.length);
    return true;
  }
  function dataView() {
    const nodes = [];
    const stack = [{value:witness, parent:-1, depth:0}];
    while (stack.length && nodes.length < 48) {
      const node = stack.pop();
      const index = nodes.push(node)-1;
      if (node.value && typeof node.value === 'object') {
        const children = [];
        for (const key in node.value) {
          if (Object.hasOwn(node.value,key)) children.push(node.value[key]);
          if (children.length===48) break;
        }
        for (const value of children.reverse()) stack.push({value, parent:index, depth:node.depth+1});
      }
    }
    const maxDepth = Math.max(...nodes.map(node=>node.depth));
    const magnitude = value => typeof value === 'number' && Number.isFinite(value) ? Math.log1p(Math.abs(value)) : 0;
    const maxMagnitude = Math.max(1,...nodes.map(node=>magnitude(node.value)));
    const point = (node,index) => [pos(index,nodes.length),pos(node.depth,maxDepth+1)];
    nodes.forEach((node,index) => {
      if (node.parent >= 0) seg(point(nodes[node.parent],node.parent),point(node,index));
    });
    nodes.forEach((node,index) => {
      const {value} = node;
      const color = value && typeof value === 'object' ? 'a' : typeof value === 'number' && value < 0 ? 'hot' : 'on';
      dot(...point(node,index),color,.008+.012*magnitude(value)/maxMagnitude);
    });
    aspect=2.2;
    note='Blue nodes represent containers. Edges show containment. Larger dots indicate larger absolute values; coral marks negative values. The view shows up to 48 entries. The objective uses the entire construction.';
  }
  function boardPoint(label, side) {
    return [pos(label%side,side),pos(Math.floor(label/side),side)];
  }
  function retainedLattice(order) {
    const side=Math.ceil(Math.sqrt(n)), kept=new Set();
    if (id==='R62') {
      function gcd(a,b) { return b ? gcd(b,a%b) : Math.abs(a); }
      const slopes=new Set();
      for (const x of order) {
        const directions=new Set();
        for (const y of kept) {
          const dx=x%side-y%side, dy=Math.floor(x/side)-Math.floor(y/side);
          const factor=gcd(dx,dy)*(dx<0 || (!dx && dy<0) ? -1 : 1);
          directions.add((dx/factor)+','+(dy/factor));
        }
        if (directions.size!==kept.size || [...directions].some(k=>slopes.has(k))) continue;
        for (const key of directions) slopes.add(key);
        for (const y of kept) seg(boardPoint(x,side), boardPoint(y,side));
        kept.add(x);
      }
    } else {
      const forbidden=Array.from({length:n},()=>[]);
      for (let c=0;c<n;c++) {
        for (let d=1;c%side+d<side && c+d*side<n;d++) {
          const pattern=[c,c+d,c+d*side];
          if (id==='R54') {
            if (c%side<d || c<d*side) continue;
            pattern.push(c-d,c-d*side);
          }
          for (const site of pattern) forbidden[site].push(pattern.filter(i=>i!==site));
        }
      }
      for (const site of order) {
        if (!forbidden[site].some(pattern=>pattern.every(i=>kept.has(i)))) kept.add(site);
      }
    }
    if (kept.size!==scalar(practice.objective)) return false;
    for (let i=0;i<n;i++) dot(...boardPoint(i,side),kept.has(i)?'on':'off',kept.has(i)?.018:.007);
    note='The checker applies the acceptance rule in the submitted order. Bright points were retained and dim points were skipped.';
    if (id==='R62') note+='Line links to keep points in two distinct directions.';
    return true;
  }
  function planar() {
    const root=algebraicRoot();
    const coord=v=>Array.isArray(v) ? polynomial(v,root) : scalar(v);
    const pts=list('points').map(p=>(Array.isArray(p) ? p : [p.x,p.y]).map(coord));
    const projected=id==='DG03' ? pts.map(([x,y,z])=>[(x-y)*Math.sqrt(3)/2,z-(x+y)/2]) : pts;
    const screen=id==='DC03' ? pts.map(([x,y])=>[pad+usable*x,1-pad-usable*y]) : fitPoints(projected);
    if (id==='DG07' && practice.unit_edges) {
      const edges=practice.unit_edges;
      if (edges.length!==Number(practice.objective) || edges.some(([i,j])=>
          !Number.isInteger(i) || !Number.isInteger(j) || i<0 || i>=j || j>=n)) {
        throw Error('The list of units does not match the verified target');
      }
      for (const [i,j] of edges) seg(screen[i],screen[j],'line','unit-'+i+'-'+j);
    }
    if (id==='DG13') {
      for (const [a,b,c] of witness.lines) {
        const incident = pts.map(([x,y],i)=>a*x+b*y===c?i:-1).filter(i=>i>=0);
        incident.sort((i,j)=>pts[i][0]-pts[j][0] || pts[i][1]-pts[j][1]);
        if (incident.length>=2) seg(screen[incident[0]],screen[incident[incident.length-1]]);
      }
    }
    screen.forEach(p=>dot(...p,'on',.006));
    note=id==='DG07' && practice.unit_edges ? n+' points and '+practice.unit_edges.length+' exactly verified unit-distance pairs.' : id==='DG03' ? 'Each bright dot shows a selected lattice point in isometric projection. Distinct points can have the same projection.'
      : id==='DG13' ? 'Bright dots are selected lattice points. Each submitted line segment connects its two outermost incident points.'
      : 'The submitted points use the same scale on both axes.';
  }
  function expressionTree() {
    const stack=[], nodes=[];
    for (const token of witness) {
      const node={token,children:[]};
      if (token!=='1') {
        if (!['+','*'].includes(token) || stack.length<2) return false;
        node.children=stack.splice(-2);
      }
      nodes.push(node); stack.push(node);
    }
    if (stack.length!==1) return false;
    let leaves=0, depth=0;
    for (const node of nodes) {
      node.x=node.children.length ? (node.children[0].x+node.children[1].x)/2 : leaves++;
    }
    const pending=[[stack[0],0]];
    while (pending.length) {
      const [node,level]=pending.pop();
      node.level=level; depth=Math.max(depth,level);
      node.children.forEach(child=>pending.push([child,level+1]));
    }
    const point=node=>[pos(node.x,leaves),pos(node.level,depth+1)];
    for (const node of nodes) node.children.forEach(child=>seg(point(node),point(child)));
    for (const node of nodes) dot(...point(node),node.token==='1'?'on':node.token==='+'?'a':'hot');
    aspect=1.6;
    note='Read the expression tree from top to bottom. White represents the constant 1, blue addition and coral multiplication.';
    return true;
  }
  // These IDs name published mathematical encodings, never example constructions.
  try {
    // An explicit family contract selects the shared view. Historical families keep their specialized drawings.
    const custom=extensionScene(id,n,witness,{dot,seg,cell,pos,fitPoints},view,practice.source);
    if(custom){drawingKind=custom.kind;note=custom.note;aspect=custom.aspect;showWitness=true;}
    else switch (view == null ? id : null) {
      case 'AC04': case 'AC06': case 'AC11': case 'AC12': case 'AC13': case 'AC14':
      case 'R01': case 'R06': case 'R45': case 'R46': case 'AN02': {
        const xs=list('elements');
        const low=['AC04','AC11','AN02'].includes(id) ? 0 : 1;
        const high=id==='AN02' ? 2*n-1 : ['AC04','AC11','AC12'].includes(id) ? Math.max(...xs) : n;
        subsets(xs,low,high);
        showWitness=id==='R45';
        note='The selected integers appear at their actual positions on the number line.';
        break;
      }
      case 'AC03':
        subsets(witness.marks,0,n);
        showWitness=true;
        note='Each point marks a position on the sparse ruler from 0 to n.';
        break;
      case 'PK11': case 'PK15': {
        const side=id==='PK11' ? scalar(witness.side) : 1;
        if (!Number.isFinite(side) || side <= 0 || !Array.isArray(witness.squares)) return null;
        const project=(x,y)=>[pad+usable*x/side,1-pad-usable*y/side];
        outline([[0,0],[side,0],[side,side],[0,side],[0,0]].map(([x,y])=>project(x,y)),'hot');
        for (const square of witness.squares) {
          const x=scalar(square.x), y=scalar(square.y), h=id==='PK11' ? 1 : scalar(square.side);
          const angle=2*Math.atan(scalar(square.t));
          const c=square.t == null ? scalar(square.cos) : Math.cos(angle);
          const s=square.t == null ? scalar(square.sin) : Math.sin(angle);
          if (![x,y,h,c,s].every(Number.isFinite) || h <= 0) return null;
          const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5],[-.5,-.5]];
          outline(corners.map(([u,v])=>project(x+h*(u*c-v*s),y+h*(u*s+v*c))),'a');
        }
        showWitness=true;
        note='The coral outline is the container. Each blue square uses the submitted center, side length and rotation.';
        break;
      }
      case 'PK06': case 'PK16': {
        const radius=scalar(id==='PK06' ? witness.R : witness.radius);
        if (!(radius > 0)) return null;
        const disks=witness.centers.map(([x,y],i)=>[scalar(x),scalar(y),id==='PK06' ? i+1 : 1]);
        if (disks.some(row=>!row.every(Number.isFinite))) return null;
        const extent=Math.max(sharedRadius,radius,...disks.map(([x,y,r])=>Math.max(Math.abs(x),Math.abs(y))+r));
        const factor=.42/extent;
        if (id==='PK06') {
          els.push({t:'circle',k:'container',x:.5,y:.5,r:radius*factor,c:'hot'});
          for (const [x,y,r] of disks) {
            els.push({t:'circle',k:'radius-'+r,x:.5+x*factor,y:.5-y*factor,r:r*factor,c:'a'});
          }
        } else {
          disk(.5,.5,radius*factor,'hot');
          for (const [x,y,r] of disks) disk(.5+x*factor,.5-y*factor,r*factor,'a');
        }
        showWitness=true;
        note=id==='PK06' ? 'The coral circle is the container. Blue disks use the submitted centers and radii 1 through n.'
          : 'Coral is the disk to cover, blue is the submitted unit disc.';
        break;
      }
      case 'EG06': case 'GO05': {
        const vertices=id==='EG06' ? witness.n : n;
        const edges=list('edges');
        if (!Number.isSafeInteger(vertices) || vertices < 1) return null;
        const point=i=>[.5+.42*Math.sin(2*Math.PI*i/vertices),.5-.42*Math.cos(2*Math.PI*i/vertices)];
        for (const [a,b] of edges) seg(point(a),point(b));
        for (let i=0;i<vertices;i++) dot(...point(i),'on',.009);
        showWitness=true;
        note='Vertices are numbered around the circle. Lines are the undirected edges in the construction.';
        break;
      }
      case 'SP05': case 'SP06': case 'SP08': {
        const scale=id==='SP05' ? 1 : 1e8;
        disk(.5,.5,.42,'line');
        for (const pair of witness.points) {
          const [u,v]=pair.map(value=>scalar(value)/scale);
          if (![u,v].every(Number.isFinite)) return null;
          const norm=u*u+v*v, factor=2/(1+norm);
          dot(.5+.42*u*factor,.5-.42*v*factor,norm<=1?'a':'b');
        }
        showWitness=true;
        note='The view reconstructs the unit sphere from stereographic coordinates and projects along the z-axis. Blue points lie in the northern hemisphere and gold points in the southern hemisphere.';
        break;
      }
      case 'SP02': case 'SP11': {
        const vectors=list(id==='SP02' ? 'directions' : 'lines').slice(0,24).map(row=>{
          const values=row.map(scalar), norm=Math.hypot(...values);
          return values.map(value=>value/norm);
        });
        if (!vectors.length || vectors.some(row=>!row.length || !row.every(Number.isFinite))) return null;
        vectors.forEach((u,i)=>vectors.forEach((v,j)=>{
          const inner=u.reduce((sum,value,k)=>sum+value*v[k],0);
          if (inner === 0) return;
          dot(pos(j,vectors.length),pos(i,vectors.length),i===j?'off':inner<0&&id==='SP02'?'hot':'a',
            .3*Math.abs(inner)/vectors.length);
        }));
        showWitness=true;
        note=id==='SP02' ? 'The view shows the first 24 unit directions at most. Dot size gives the absolute inner product. Coral indicates a negative value. The objective uses all directions.'
          : 'The view shows up to 24 lines. Dot size gives the absolute inner product of their unit representative vectors. The objective uses all lines.';
        break;
      }
      case 'R03': case 'DS13': case 'R52': {
        const xs=id==='R52'?list('signs').flatMap((v,i)=>v===1?[i]:[]):list('elements');
        circularSet(id==='R03'?xs.map(x=>x%n):xs);
        note='Residues modulo n run clockwise from the top. Bright points mark selected residues.';
        if (id==='R52' || id==='DS13') note+='Sine link selected point pairs, most frequent non-zero differences in coral colour markers.';
        break;
      }
      case 'DC03': case 'DG03': case 'DG04': case 'DG06': case 'DG07':
      case 'DG08': case 'DG11': case 'DG13':
        planar(); break;
      case 'AN01': {
        const heights=list('coefficients').map(scalar), max=Math.max(...heights);
        keyed=true;
        aspect=2.5;
        heights.forEach((v,i)=>cell(pad+i*usable/n,1-pad-usable*v/max,usable/n,usable*v/max,'a','bin'+i));
        note='Each equal-width bin shows its submitted nonnegative height on a common scale.';
        break;
      }
      case 'DS11': case 'EG08': case 'SQ08':
        signMatrix(list('matrix'));
        note=id==='EG08'?'The matrix retains its row and column order. Blue is 1 and dark is 0.':'Symbols follow the submitted order. Blue is +1 and dark is −1.';
        break;
      case 'SQ02': case 'R16': case 'R17': case 'R51': case 'R53':
        signMatrix([list('sequence')]);
        note='Symbols run from left to right in index order. Blue is +1 and dark is −1.';
        break;
      case 'R54': case 'R58': case 'R62':
        if (!retainedLattice(list('permutation'))) return null;
        break;
      case 'SQ04': case 'R32': case 'R22': {
        const values=list('permutation'), levels=id==='SQ04'?4:n;
        keyed=true;
        for (const [i,v] of values.entries()) dot(pos(i,values.length),1-pos(v,levels),'on',.011,'index'+i);
        aspect=2;
        note=id==='SQ04'?'The horizontal axis is the sequence index. From bottom to top, the phases are 1, i, −1 and −i.':
          'Positions run from left to right. Height gives the value at each position.';
        break;
      }
      case 'R42': case 'R43': case 'GO03': case 'GO04': {
        const side=id.startsWith('R')?Math.ceil(Math.sqrt(n)):n;
        if (id==='GO03') {
          for (const [r,c] of witness.white) dot(pos(c,n),pos(r,n),'a');
          for (const [r,c] of witness.black) dot(pos(c,n),pos(r,n),'b');
          note='Columns run rightward and rows downward. Blue dots are white queens and gold dots are black queens.';
        } else {
          const pts=list('elements').map(v=>boardPoint(id==='GO04'?v:v-1,side));
          if (id==='GO04') pts.slice(1).forEach((p,i)=>seg(pts[i],p));
          pts.forEach(p=>dot(...p));
          note=id==='GO04'?'Point denotes the visited grid, and adjacent sections are connected to steps in the order of submission.':'Bright spot means the selected grid, with a horizontal position reverting from the top of the theme.';
        }
        break;
      }
      case 'DS02': case 'EG10':
        incidence(list('edges'),n);
        note='Rows are blocks or hyperedges and columns are vertices. A blue cell marks membership.';
        break;
      case 'DS09': {
        const rounds=list('rounds');
        incidence(rounds.flat(),5*n);
        note='Each row is a group of five players and each column a player. Every n consecutive rows make one round.';
        break;
      }
      case 'EG07': {
        const adj=list('adjacency');
        for (let u=0;u<n;u++) for (const v of adj[u]) if (u<v) seg(ring(u),ring(v));
        for (let i=0;i<n;i++) dot(...ring(i));
        note='Vertices run clockwise in label order. Lines show the undirected edges in the adjacency list.';
        break;
      }
      case 'EG22': {
        const matchings=list('matchings');
        const w=usable/Math.max(n-1,1), h=usable/Math.max(matchings.length,1);
        matchings.forEach((matching,row)=>{
          const y=pad+(row+.75)*h;
          for (const [a,b] of matching) {
            els.push({t:'arc',k:'a'+els.length,x1:pad+a*w,x2:pad+b*w,y,h:.55*h*Math.abs(a-b)/Math.max(n-1,1),c:'a'});
            dot(pad+a*w,y,'on',.008); dot(pad+b*w,y,'on',.008);
          }
        });
        note='Each row is a matching. Arcs join matched vertices, arranged by vertex number.';
        break;
      }
      case 'NT04':
        if (!expressionTree()) return null;
        break;
      case 'SP12': {
        const pts=list('points').map(row=>row.map(scalar));
        const vectors=pts.map(row=>{
          const norm=Math.hypot(...row);
          return row.map(x=>x/norm);
        });
        const w=usable/n;
        vectors.forEach((u,i)=>vectors.forEach((v,j)=>{
          let re=0, im=0;
          for (let k=0;k<3;k++) {re+=u[k]*v[k]+u[k+3]*v[k+3]; im+=u[k]*v[k+3]-u[k+3]*v[k];}
          const modulus=Math.hypot(re,im);
          if (modulus>0) dot(pos(j,n),pos(i,n),i===j?'off':'a',.32*w*modulus);
        }));
        note='Dot size in row i and column j gives the magnitude of the normalized complex inner product. A diagonal entry compares a line with itself.';
        break;
      }
      case 'CT09': {
        const rows=list('permutations');
        rows.forEach((row,i)=>row.forEach((v,j)=>dot(pos(j,n),pad+usable*(i+(n-v)/(n+1))/rows.length,'a',.008)));
        note='Each horizontal band shows one permutation. Read it from left to right. Height gives the element value.';
        break;
      }
      default:
        showWitness = true;
        if (reviewedView()) {
          drawingKind=typeof view==='string' ? view : view.kind;
        } else {
          drawingKind="json_structure";
          dataView();
          note=(view ? 'The declared view does not fit this witness. ' : '')+'JSON structure view. '+note;
        }
    }
  } catch (error) {
    if (error instanceof TypeError || error instanceof RangeError) return null;
    throw error;
  }
  if (!els.length || els.some(el=>Object.values(el).some(v=>typeof v==='number'&&!Number.isFinite(v)))) return null;
  const stage=practice.source==='sol_high' ? 'Official Sol' : practice.source;
  return {id,n,aspect,direction,drawingKind,objective:{zh:'Open Target Values'},note:{zh:note},
    frames:[{stage,value:practice.objective,els,keyed,...(showWitness ? {witness} : {})}]};
}
