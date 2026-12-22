'use strict';
// A tie receives the same medal everywhere, regardless of row order.
function rankBadge(place, prefix=''){
 const badge=document.createElement('span');
 badge.className='rank-badge';
 const medal=['🥇','🥈','🥉'][place-1];
 if(medal){
  const icon=document.createElement('span');
  icon.setAttribute('aria-hidden','true');
  icon.dataset.medal=medal;
  badge.append(icon);
 }
 badge.append(prefix+place);
 return badge;
}
// The verifier supplies exact rational objectives, including sub-display improvements.
function aboveReference(t,f){
 if(t.group!=='Challenge'||!(f.key==='sol'||f.author||f.kind==='verified-program'))return false;
 const [x,y=1n]=f.value.split('/').map(BigInt);
 const [s,d=1n]=t.s.split('/').map(BigInt);
 return t.dir==='max'?x*d>s*y:x*d<s*y;
}
function referenceMark(parent){
 const mark=node('small','Above Reference',parent);
 mark.className='above-reference';
 mark.title='Verified against the current scoring reference using exact objectives.';
 return mark;
}
// The 2.2 s clock belongs to the page, not to a particular card or dialog.
const viewer=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), resources=new Map(), visible=new Map();
 let mount,seq=0,manual=null,stopped=0,cycleStart=performance.now()+1500,blob,last=0;
 function beat(){return Math.floor(Math.max(0,performance.now()-cycleStart)/2200)}
 function localTime(){return reduced.matches?0:Math.max(0,performance.now()-cycleStart)/1000}
 // Bundles are optional. Each entry names the exact immutable base revision.
 const packs=new Map(), downloaded=new Map();
 const manifest=document.getElementById('scene-packs');
 if(manifest&&location.protocol!=='file:'){
  for(const [name,[hash,entries]] of Object.entries(JSON.parse(manifest.textContent))){
   for(const [id,revision] of Object.entries(entries))packs.set(id,{name,hash,revision});
  }
 }
 function bundle(t,priority){
  const pack=packs.get(t.id);
  if(!pack||pack.revision!==t.revision)return null;
  const {name,hash}=pack;
  if(!downloaded.has(name)){
   const request=fetch('packs/'+name+'.json',{integrity:'sha256-'+hash,priority})
    .then(r=>{if(!r.ok)throw Error('Bundle unavailable');return r.json()})
    .catch(()=>null);
   downloaded.set(name,request);
  }
  return downloaded.get(name);
 }
 function prefetch(t){
  if(!t||navigator.connection?.saveData||window.renderUpdates?.[t.id])return;
  if(!bundle(t,'low')&&location.protocol!=='file:'){
   // Large, standalone frames also benefit from the same look-ahead.
   load(t,'low').catch(()=>{});
  }
 }
 // Fetch nearby data without creating or painting any offscreen scenes.
 const ahead=new IntersectionObserver(es=>{
  for(const {target,isIntersecting} of es){
   if(!isIntersecting||!target.isConnected)continue;
   ahead.unobserve(target);
   prefetch(target.task);
  }
 },{rootMargin:'1100px 0px 1450px'});
 async function readScene(t,priority){
  if(location.protocol==='file:')return new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.onload=()=>{resolve(window.offlineScenes[t.id]); tag.remove()};
    tag.onerror=reject; tag.src='offline/'+t.id+'.js';document.head.appendChild(tag);
  });
  const url='scenes/'+t.id+'.json?v='+t.revision;
  for(let attempt=0;attempt<2;attempt++){
   let res;
   try{res=await fetch(url,{priority})}
   catch(error){if(attempt)throw error}
   if(res?.ok)return res.json();
   if(attempt||(res&&![502,503,504].includes(res.status)))throw Error(t.id);
   await new Promise(resolve=>setTimeout(resolve,450));
  }
 }
 function load(t,priority='high'){
  if(resources.has(t.id))return resources.get(t.id);
  const task={...t};
  const pending=(async()=>{
    let data=window.renderUpdates?.[task.id]||window.offlineScenes?.[task.id];
    if(!data){
     const batch=await bundle(task,priority);
     data=batch?.[task.id]||await readScene(task,priority);
    }
    if(data.id!==task.id||data.frames.length!==task.frames.length||data.frames.some((v,i)=>v.key!==task.frames[i].key||v.value!==task.frames[i].value))throw Error('Revision mismatch');
    task.instance=data.instance;
    const frames=data.frames.map((f,i)=>({...f,...task.frames[i]}));
    return {task,frames};
  })();
  resources.set(t.id,pending);
  pending.catch(()=>{if(resources.get(t.id)===pending)resources.delete(t.id)});
  if(resources.size>64)resources.delete(resources.keys().next().value);
  return pending;
 }
 function pick(scene){return reduced.matches?0:beat()%scene.frames.length}
 function draw(ctx,rect,scene,index,seconds){
   const row=scene.frames[index];
   if(!row.object){
    row.object=JSON.parse(row.raw);
    if(row.links)row.object={...row.object,links:row.links};
   }
   return drawWitness(ctx,rect,scene.task,row.object,seconds);
 }
 function paint(canvas,scene,i,seconds,w=canvas.clientWidth,h=canvas.clientHeight){
   if(!w||!h)return '';
   const key=scene.task.revision+'-'+i+'-'+w+'-'+h+'-'+seconds;
   if(canvas._lastPaint===key)return canvas._text;
   const d=Math.min(2,devicePixelRatio||1),ctx=canvas.getContext('2d');
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
   }
   ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
   canvas._lastPaint=key;
   return canvas._text=draw(ctx,{x:0,y:0,w,h},scene,i,seconds);
 }
 function requestCard(el){
  const revision=el.task.revision;
  visible.set(el,null);
  load(el.task).then(scene=>{
   if(visible.has(el)&&scene.task.revision===el.task.revision)visible.set(el,scene);
  }).catch(()=>{
   if(visible.has(el)&&revision===el.task.revision&&!visible.get(el))el.lastChild.textContent='Unable to load · open to retry';
  });
 }
 const watch=new IntersectionObserver(es=>{
  for(const {target,isIntersecting} of es){
   if(!isIntersecting||!target.isConnected){visible.delete(target);continue}
   requestCard(target);
  }
 },{rootMargin:'45px 0px'});
 function clear(container){
  for(const el of container.querySelectorAll('.constellation')){watch.unobserve(el);ahead.unobserve(el);visible.delete(el)}
  container.replaceChildren();
 }
 function card(box,t,entry=null,rank=null,familyTitle=null){
  const b=node('button','',box);b.className='constellation';b.task=t;
  const canv=node('canvas','',b);canv.setAttribute('aria-hidden','true');
  if(entry){
   b.setAttribute('aria-label','View construction for '+t.title+' ('+t.id+')');
  }else if(familyTitle){
   b.dataset.family=t.f;
   const label=node('span','',b);label.className='s-label';
   node('b',t.f,label);label.append(familyTitle);
   node('span',[coreIds.has(t.id)?'Core':t.group,t.n,...t.id.split('-').slice(2)].join(' · '),b).className='s-status';
  }else{
   node('small',t.id+'  ·  '+(t.control?'Control · ':'')+t.field,b);node('strong',t.title,b);
  }
  node('span','Loading construction…',b).className='s-meta';
  b.entry=entry;b.rank=rank;
  b.onclick=()=>openTask(t,entry||(familyTitle?t.frames[atlasLeader(t.frames)]?.key:null));
  if(familyTitle)ahead.observe(b);
  watch.observe(b);
 }
 function lineTable(holder,headers,rows){
   holder.replaceChildren();const table=node('table','',holder);
   const hr=node('tr','',node('thead','',table));
   for(const title of headers)node('th',title,hr);
   const body=node('tbody','',table);
   for(const cells of rows){
    const row=node('tr','',body);
    for(const item of cells){
     const td=node('td','',row);
     if(item instanceof Node)td.append(item);else td.textContent=item??'—';
    }
   }
   return body;
 }
 function action(text,fn){
   const a=document.createElement('button');a.textContent=text;a.onclick=fn;return a;
 }
 function display(i){
   if(!mount)return;
   const {scene}=mount,frame=scene.frames[i];
   mount.index=i;
   $('stage').dataset.record=frame.key;
   $('readout').textContent=frame.who+' · '+short(frame.value);
   $('readout').title=frame.value;
   $('origin').textContent=frame.who==='CPU demo'?frame.points+' points · Verified demo · Unranked':'';
   if(aboveReference(scene.task,frame))referenceMark($('origin'));
   if(blob)URL.revokeObjectURL(blob);
   blob=URL.createObjectURL(new Blob([frame.raw],{type:'application/json'}));
   $('json').href=blob;$('json').download=scene.task.id+'-'+frame.key+'.json';
   for(const [j,b]of [...$('choices').children].entries())b.setAttribute('aria-pressed',i===j);
   for(const row of $('entries').querySelectorAll('tbody tr'))row.classList.toggle('current',row.dataset.key===frame.key);
   $('play').textContent=manual===null?'Ⅱ':'▷';
   $('play').setAttribute('aria-label',manual===null?'Pause playback':'Resume playback');
 }
 function choose(i){
   if(!mount)return;
   const n=mount.scene.frames.length;
   manual=(i+n)%n;stopped=localTime();display(manual);
   history.replaceState(null,'','#task='+mount.scene.task.id+'&entry='+mount.scene.frames[manual].key);
 }
 function hide(){
   mount=null;seq++;$('share').onclick=null;if(blob){URL.revokeObjectURL(blob);blob=null}
 }
 async function open(t,key){
  hide();const token=seq;
  delete $('stage').dataset.record;$('stage')._lastPaint='';$('stage').width=1;$('readout').textContent='Loading…';
  $('atlasActions').replaceChildren();
  for(const id of ['entries','legend','choices','origin'])$(id).replaceChildren();
  $('json').removeAttribute('href');$('playback').hidden=true;
  $('sizes').replaceChildren();
  for(const sibling of tasks.filter(u=>u.f===t.f)){
   const b=action(sibling.id+(coreIds.has(sibling.id)?' · Core':sibling.group==='Challenge'?' · Challenge':''),()=>openTask(sibling));b.setAttribute('aria-pressed',sibling.id===t.id);$('sizes').append(b);
  }
  $('sizes').hidden=$('sizes').childElementCount<2;
  let scene;
  try{scene=await load(t)}catch(e){
   if(seq===token){$('readout').textContent='Construction unavailable';$('choices').append(action('Retry',()=>open(t,key)))}
   return;
  }
  if(token!==seq)return;
  mount={scene,index:-1};
  window.searchTools?.attach(scene);
  const frames=scene.frames;
  const idx=frames.findIndex(r=>r.key===key);
  manual=idx>=0?idx:reduced.matches?0:null;stopped=localTime();
  $('playback').hidden=frames.length<2;
  frames.forEach((r,i)=>$('choices').append(action(r.who,()=>choose(i))));
  const top=t.frames.filter(f=>f.place && f.place<=5).sort((a,b)=>a.place-b.place).slice(0,5);
  if(!top.length)node('p',t.id==='OR04-684'?'CPU replay exceeded the time budget. No score awarded.':t.trial||'Awaiting the first verified program.',$('entries'));
  else{
   const rows=lineTable($('entries'),['#','Constructor',t.dir==='min'?'Objective ↓':'Objective ↑','Score'],top.map(f=>{
     const who=document.createElement('div');
     who.append(action(f.who,()=>choose(frames.findIndex(r=>r.key===f.key))));
     if(f.author){
       const link=action('Community #'+f.rank+' ↗',()=>profile(f.author));
       link.addEventListener('click',e=>e.stopPropagation());
       node('small','',who).append(link);
     }else node('small',f.key==='sol'?'10 min · High':'Model',who);
     if(aboveReference(t,f))referenceMark(who);
     return [rankBadge(f.place),who,short(f.value),f.points];
   }));
   [...rows.children].forEach((row,j)=>{
     const f=top[j];row.dataset.key=f.key;row.cells[2].title=f.value;
     row.onclick=e=>{if(!e.target.closest('button'))choose(frames.findIndex(r=>r.key===f.key))};
   });
  }
  $('back').onclick=()=>choose(mount.index-1);$('forward').onclick=()=>choose(mount.index+1);
  $('play').onclick=()=>{
   if(manual===null)choose(mount.index);else{
    manual=null;display(pick(scene));history.replaceState(null,'','#task='+t.id);
   }
  };
  $('share').onclick=async()=>{
   choose(mount.index);const u=location.href;
   try{await navigator.clipboard.writeText(u);$('share').textContent='Copied ✓';setTimeout(()=>$('share').textContent='Copy result link ↗',1600)}
   catch{$('origin').textContent=u}
  };
  display(manual??pick(scene));
 }
 function paintVisible(now){
   requestAnimationFrame(paintVisible);
   if(document.hidden||document.getElementById('searchLab')?.open||now-last<30)return;last=now;
   if($('detail').open){
    if(!mount)return;
    const {scene}=mount,i=manual??pick(scene);
    if(mount.index!==i)display(i);
    const title=paint($('stage'),scene,i,manual===null?localTime():stopped);
    if(title!==$('legend').textContent)$('legend').textContent=title;
    return;
   }
   // Read layout once for all cards before canvas or label writes.
   const queue=[],people=$('people').open,seconds=localTime();
   for(const [b,s] of visible){
    if(!s||!b.isConnected||(people&&!b.closest('dialog')))continue;
    queue.push([b,s,b.firstChild.clientWidth,b.firstChild.clientHeight]);
   }
   for(const [b,s,w,h] of queue){
    const i=b.entry?Math.max(0,s.frames.findIndex(r=>r.key===b.entry)):b.dataset.family?atlasLeader(s.frames):pick(s),r=s.frames[i];
    const label=paint(b.firstChild,s,i,seconds,w,h);
    if(b.title!==label)b.title=label;
    if(b.dataset.key!==r.key){
     b.dataset.key=r.key;
     const meta=b.lastChild;
     meta.replaceChildren();
     if(!b.entry){
      if(r.place)meta.append(rankBadge(r.place,'#'),b.dataset.family?'':' · ');
      meta.append(r.who+' · '+short(r.value));
     }
    }
   }
 }
 function start(){
  requestAnimationFrame(paintVisible);
  // Warm just the first group for visitors entering from the landing page.
  if(!location.hash)prefetch(document.querySelector('#gallery .constellation')?.task);
 }
 function refresh(changed){
   for(const k of changed)resources.delete(k);
   for(const [el] of visible){
     if(!changed.has(el.task.id))continue;
     delete el.dataset.key;
     requestCard(el);
   }
   if($('detail').open&&active&&changed.has(active.id)){
     const key=new URLSearchParams(location.hash.slice(1)).get('entry')||(mount&&manual!==null?mount.scene.frames[manual].key:null);
     const scroll=$('detail').scrollTop;
     open(active,key).then(()=>{$('detail').scrollTop=scroll});
   }
 }
 return{start,open,refresh,hide,clear,card,load,pick,draw,localTime,lineTable,action,restart(){cycleStart=performance.now()+1500}};
})();

// The publisher appends accepted programs in order. Respect its exact ranks.
function atlasLeader(frames){
 const user=frames.findIndex(f=>f.place===1&&f.author);
 if(user>=0)return user;
 const ranked=frames.findIndex(f=>f.place===1);
 return ranked>=0?ranked:Math.max(0,frames.findIndex(f=>f.key==='ref'));
}
