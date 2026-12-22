// Use one reviewed generation for the visible cards, results and profiles.
(()=>{
 const base=document.querySelector('meta[name="atlas-base"]').content;
 const initial=new Map(tasks.map(t=>[t.id,{revision:t.revision,frames:t.frames,w:t.w,room:t.room}]));
 let previous=new Set(),revision=window.initialRevision||null,busy=false;
 async function apply(feed){
   if(feed.version!==atlas.version||feed.base!==base)throw Error('Render version mismatch');
   const changed=new Set(),staged=[];
   if(!Array.isArray(feed.users)||!Array.isArray(feed.changes))throw Error('Incomplete feed');
   const encode=new TextEncoder();
   const digest=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',encode.encode(text))),x=>x.toString(16).padStart(2,'0')).join('');
   for(const item of feed.changes){
     const {id,prior,scene,frames}=item;
     if(changed.has(id)||initial.get(id)?.revision!==prior||id!==scene.id||scene.frames.length!==frames.length)throw Error('Scene version mismatch');
     scene.frames.forEach((f,j)=>{
       const mismatch=['key','value','points','who','author'].find(key=>f[key]!==frames[j][key]);
       if(mismatch)throw Error('Result mismatch on '+id+' / '+f.key+' / '+mismatch);
       JSON.parse(f.raw);
     });
     const t=lookup(id),keys=new Set(frames.map(f=>f.key));
     if(!t||t.group!=='Challenge'||keys.size!==frames.length||initial.get(id).frames.some((f,i)=>f.key!==frames[i]?.key||f.value!==frames[i]?.value))throw Error('Wrong panel');
     await Promise.all(scene.frames.map(async f=>{
       if(await digest(f.raw)!==f.sha)throw Error('Invalid construction');
       const object=JSON.parse(f.raw);
       const ctx=document.createElement('canvas').getContext('2d');
       const label=drawWitness(ctx,{x:0,y:0,w:140,h:120},{...t,instance:scene.instance},f.links?{...object,links:f.links}:object,0);
       if(!label||/awaiting|no reviewed/i.test(label))throw Error('Unsupported construction');
     }));
     changed.add(id);staged.push([t,item])
   }
   for(const u of feed.users){
     if(!Array.isArray(u.history)||!u.history.every(e=>staged.some(([t,item])=>t.id===e.task&&item.frames.some(f=>f.author===u.id&&f.key===e.key))))throw Error('Orphan result');
   }
   const affected=new Set([...previous,...changed]);
   window.renderUpdates??={};
   for(const id of previous)if(!changed.has(id)){
     delete window.renderUpdates[id];Object.assign(lookup(id),initial.get(id))
   }
   for(const [t,item]of staged){
     t.revision=item.revision;t.frames=item.frames;
     t.w=item.best??initial.get(t.id).w;t.room=item.room??initial.get(t.id).room;
     window.renderUpdates[t.id]=item.scene;
   }
   previous=changed;atlas.users=feed.users;community(true);viewer.refresh(affected);
   for(const row of document.querySelectorAll('#atlasTable tbody tr'))row.refreshResult?.();
   if($('people').open){
     const top=$('people').scrollTop;
     profile(new URLSearchParams(location.hash.slice(1)).get('profiles')||'');$('people').scrollTop=top
   }
   document.documentElement.dataset.synced='true';
 }
 if(window.initialFeed)apply(window.initialFeed).catch(e=>console.warn('Keeping the original panel',e.message));
 if(location.protocol==='file:'){
   if(!document.querySelector('meta[name="internal"]'))return;
   const load=name=>new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     tag.onload=()=>{tag.remove();resolve()};
     tag.onerror=()=>{tag.remove();reject(Error(name))};
     tag.src=name+'.js?time='+Date.now();document.head.append(tag)
   });
   const check=async()=>{
     if(document.hidden||busy)return;
     busy=true;
     try{
       await load('revision');
       if(window.latestRevision!==revision){
         await load('feed');
         if(window.initialRevision!==window.latestRevision)throw Error('Refresh pending');
         await apply(window.initialFeed);revision=window.latestRevision;
       }
     }catch(e){console.warn('Keeping the previous verified revision',e.message)}
     finally{busy=false}
   };
   setInterval(check,15000);document.addEventListener('visibilitychange',check);
   return
 }
 function unavailable(){
   $('communityNote').dataset.retry='true';
   $('communityNote').textContent=revision
    ?'Showing the last verified standings. Retrying the update…'
    :'Verified standings are temporarily unavailable. Retrying…';
 }
 async function refresh(){
   if(document.hidden||busy)return;
   busy=true;
   try{
     const response=await fetch('revision.json?generation='+Math.floor(Date.now()/30000),{cache:'no-store'});
     if(!response.ok)throw Error('Leaderboard request failed');
     const next=(await response.json()).revision;
     if(!/^[0-9a-f]{64}$/.test(next))throw Error('Invalid leaderboard revision');
     if(next===revision){
       if($('communityNote').dataset.retry){community(true);delete $('communityNote').dataset.retry}
       return;
     }
     const bytes=await (await fetch('updates/'+next+'.json')).arrayBuffer();
     if(!crypto.subtle)throw Error('Verification requires a secure origin');
     {
       const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
       if(Array.from(hash,v=>v.toString(16).padStart(2,'0')).join('')!==next)throw Error('Stale snapshot');
     }
     await apply(JSON.parse(new TextDecoder().decode(bytes)));revision=next;
     delete $('communityNote').dataset.retry;
   }catch(e){unavailable();console.warn('Keeping the previous verified revision',e.message)}
   finally{busy=false}
 }
 setInterval(refresh,15000);document.addEventListener('visibilitychange',refresh);refresh()
})();
