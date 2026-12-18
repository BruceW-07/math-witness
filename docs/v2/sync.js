// Use one reviewed generation for the visible cards, results and profiles.
(()=>{
 const base=document.querySelector('meta[name="atlas-base"]').content;
 const initial=new Map(tasks.map(t=>[t.id,{revision:t.revision,frames:t.frames}]));
 let previous=new Set(),revision=window.initialRevision||null,busy=false;
 function apply(feed){
   if(feed.version!==atlas.version||feed.base!==base)throw Error('Render version mismatch');
   const changed=new Set(),staged=[];
   for(const item of feed.changes){
     const {id,prior,scene,frames}=item;
     if(changed.has(id)||initial.get(id)?.revision!==prior||id!==scene.id||scene.frames.length!==frames.length)throw Error('Scene version mismatch');
     scene.frames.forEach((f,j)=>{
       if(['key','value','points','who','author'].some(key=>f[key]!==frames[j][key]))throw Error('Result mismatch');
       JSON.parse(f.raw);
     });
     changed.add(id);staged.push([lookup(id),item])
   }
   const affected=new Set([...previous,...changed]);
   window.renderUpdates??={};
   for(const id of previous)if(!changed.has(id)){
     delete window.renderUpdates[id];Object.assign(lookup(id),initial.get(id))
   }
   for(const [t,item]of staged){
     t.revision=item.revision;t.frames=item.frames;
     window.renderUpdates[t.id]=item.scene;
   }
   previous=changed;atlas.users=feed.users;community();viewer.refresh(affected);
   if($('people').open){
     const top=$('people').scrollTop;
     profile(new URLSearchParams(location.hash.slice(1)).get('profiles')||'');$('people').scrollTop=top
   }
   document.documentElement.dataset.synced='true';
 }
 if(window.initialFeed)apply(window.initialFeed);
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
         apply(window.initialFeed);revision=window.latestRevision;
       }
     }catch(e){console.warn('Keeping the previous verified revision',e.message)}
     finally{busy=false}
   };
   setInterval(check,15000);document.addEventListener('visibilitychange',check);
   return
 }
 async function refresh(){
   if(document.hidden||busy)return;
   busy=true;
   try{
     const next=(await (await fetch('revision.json?generation='+Math.floor(Date.now()/30000),{cache:'no-store'})).json()).revision;
     if(!next||next===revision||!/^[0-9a-f]{64}$/.test(next))return;
     const bytes=await (await fetch('updates/'+next+'.json')).arrayBuffer();
     if(crypto.subtle){
       const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
       if(Array.from(hash,v=>v.toString(16).padStart(2,'0')).join('')!==next)throw Error('Stale snapshot');
     }
     apply(JSON.parse(new TextDecoder().decode(bytes)));revision=next;
   }catch(e){console.warn('Keeping the previous verified revision',e.message)}
   finally{busy=false}
 }
 setInterval(refresh,15000);document.addEventListener('visibilitychange',refresh);refresh()
})();
