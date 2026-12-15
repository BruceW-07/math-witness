(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const root=$('portfolio'), escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const html=escape, num=v=>Number(v).toFixed(2);
  const hash=()=>location.hash.slice(1).split('/');
  const points=v=>v>0 && v<.005?'&lt;0.01':num(v);
  const icon=(name)=>'<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">'+({
    find:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
    left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
    close:'<path d="m5 5 14 14m0-14L5 19"/>',share:'<path d="M9 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M15 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/>'
  })[name]+'</svg>';
  const storageKey='math-witness:preferred-profile';
  function pinned(){try {const id=localStorage.getItem(storageKey);return /^\d+$/.test(id)?id:''}catch{return ''}}
  const profileURL=id=>'./profile.html#'+id;
  const homeLinks=()=>document.querySelectorAll('[data-open-profiles]').forEach(a=>a.href=profileURL(pinned()));
  const rules=`<details class="rank-rules"><summary>How rankings work</summary>
    <p><b>Points.</b> For each size, only your best verified score counts. Subtract 50 (the current Base), keep positive differences and add them across all problems. A score of 62 earns 12 points. Reproductions earn none.</p>
    <p><b>Breakthroughs.</b> Each size where you beat the current Base or contributed a construction later adopted as Base counts once. This breaks ties on points. Equal totals on both measures share a rank.</p>
    <p><b>Rank by size.</b> Each result is compared with the best result of every other contributor at that size. Equal results share a place. Models are excluded. Archived sizes do not earn points.</p></details>`;
  let index,all=[],current,focus=0,seq=0;
  const cache=new Map();
  async function load(key){
    if(window.mwPreview?.files[key])return window.mwPreview.files[key];
    if(key!=='index'&&!/^[a-f0-9]{64}$/.test(key))throw Error('Invalid file id');
    const response=await fetch('./atlas-data/profiles/'+key+'.json',{cache:key==='index'?'no-cache':'default'});
    if(!response.ok)throw Error('Profile data unavailable');
    return response.json();
  }
  function asset(key){
    if(!cache.has(key))cache.set(key,load(key).catch(e=>{cache.delete(key);throw e}));
    return cache.get(key);
  }
  function board(users){
    if(!index.users.length)return '<p>No verified contributions yet.</p>';
    if(!users.length)return '<p class="profile-empty">No matching contributors. Check the GitHub username or try another name.</p>';
    return `<table class="people"><thead><tr><th>Rank</th><th>Contributor</th><th>Current points</th><th>Breakthroughs</th><th>Verified results</th><th>Adopted as Base</th></tr></thead><tbody>`+users.map(u=>
      `<tr><td>${u.rank?'#'+u.rank:'—'}</td><th scope="row"><a href="${profileURL(u.id)}">${html(u.name)}<span aria-hidden="true"> ↗</span></a></th><td>${points(u.points)}</td><td>${u.breakthroughs}</td><td>${u.verified}</td><td>${u.adopted}</td></tr>`).join('')+'</tbody></table>';
  }
  function directory(el,users,compact){
    const query=$('profile-search')?.value||'';
    el.innerHTML=`<div class="profile-tools"><label class="profile-search">${icon('find')}<input type="search" id="profile-search" aria-label="Find a GitHub username" placeholder="Find a GitHub username" autocomplete="off"></label>${compact?'<a href="./profile.html">Browse profiles ↗</a>':rules}</div><div class="people-wrap" id="people-list"></div>${compact?rules:''}`;
    const input=$('profile-search');input.value=query;
    function update(){
      const term=input.value.trim().replace(/^@/,'').toLowerCase();
      $('people-list').innerHTML=board(users.filter(u=>u.name.toLowerCase().includes(term)||u.id===term));
    }
    input.oninput=update;
    input.onkeydown=e=>{if(e.key==='Enter')$('people-list').querySelector('a')?.click()};
    update();
  }
  const label=r=>r.family_id+' · n = '+r.n;
  const status=r=>r.archived?'Archived':r.adopted?'Adopted as Base':r.reproduction?'Base reproduction':r.outcome==='win'?'Above Base':r.outcome==='draw'?'Matched Base':'Below Base';
  const place=r=>r.archived?'Archived':'#'+r.rank+' of '+r.of;
  const score=r=>num(r.score)+(num(r.score)==='50.00'&&r.outcome!=='draw'?(r.outcome==='win'?'⁺':'⁻'):'');
  const pr=r=>'<a href="https://github.com/ZJUVAI/math-witness/pull/'+r.pr+'" target="_blank" rel="noopener noreferrer">PR #'+r.pr+' ↗</a>';
  const scenes=new WeakMap();
  const resize=new ResizeObserver(entries=>{
    for(const e of entries){
      const c=e.target;if(!c.isConnected){resize.unobserve(c);continue}
      if(e.contentRect.width<1)continue;
      const {ctx,w,h}=fitCanvas(c);
      if(c.id==='dust'){drawSkyBackground(ctx,w,h,520);continue}
      const scene=scenes.get(c);if(!scene)continue;
      const box=boxIn(scene.aspect||1,6,6,w-12,h-12);
      const scale=scene.frames[0].els.length>120?.65:.89;
      for(const el of scene.frames[0].els)drawEl(ctx,el,box,1,scale);
    }
  });
  // Minimum overlap is defined by the highest bar among signed A − B differences.
  function overlap(values,n){
    const set=new Set(values),freq=new Array(4*n-1).fill(0);
    for(let b=0;b<2*n;b++)if(!set.has(b))for(const a of set)freq[a-b+2*n-1]++;
    const peak=Math.max(...freq),els=[];
    const cell=(x,y,w,h,c)=>els.push({t:'cell',x,y,w,h,c});
    const step=.94/freq.length;
    freq.forEach((v,i)=>{if(v)cell(.03+i*step,.84-.66*v/peak,step,.66*v/peak,v===peak?'hot':'a')});
    for(let i=0;i<2*n;i++)cell(.03+i*.94/(2*n),.062,.94/(2*n),.053,set.has(i)?'b':'off');
    return {aspect:2.05,frames:[{els}]};
  }
  async function draw(canvas,r){
    try{
      const item=await asset(r.asset);
      if(!canvas.isConnected)return;
      const scene=r.family_id==='AN02' ? overlap(JSON.parse(item.json).construction,r.n) : officialConstruction(r.family_id,{public_n:r.n,objective:r.objective,witness:JSON.parse(item.json),source:r.id,unit_edges:item.edges},r.direction,item.view);
      if(!scene?.frames?.[0]?.els.length)throw Error('Drawing unavailable');
      scenes.set(canvas,scene);resize.observe(canvas);
    }catch{canvas.replaceWith(Object.assign(document.createElement('span'),{textContent:'Preview unavailable. Open the result to view its JSON.'}))}
  }
  const lazy=new IntersectionObserver(entries=>{
    for(const {target:c,isIntersecting}of entries)if(isIntersecting){
      lazy.unobserve(c);const r=all.find(t=>t.id===c.dataset.key);if(r)draw(c,r);
    }
  },{rootMargin:'400px'});
  function stage(r,cl=''){
    return `<canvas class="${cl}" data-key="${r.id}" aria-label="${html(r.title)}, n = ${r.n}, PR ${r.pr}"></canvas>`;
  }
  function feature(){
    const r=all[focus],el=$('feature');
    el.innerHTML=`<button class="focus-art" data-view="${r.id}" aria-label="Enlarge ${label(r)}">${stage(r)}</button>
    <div class="flip"><button id="prev" aria-label="Previous construction">${icon('left')}</button><button data-view="${r.id}">${label(r)} <span>PR #${r.pr}</span></button><button id="next" aria-label="Next construction">${icon('right')}</button></div>`;
    if(all.length===1){$('prev').hidden=true;$('next').hidden=true}
    draw(el.querySelector('canvas'),r);
    for(const id of ['prev','next'])$(id).onclick=()=>{focus=(focus+(id==='prev'?-1:1)+all.length)%all.length;feature();$(id).focus({preventScroll:true})};
  }
  function gallery(){
    lazy.disconnect();
    const rows=all.filter(r=>(!$('family').value||r.family_id===$('family').value)&&(!$('type').value||status(r)===$('type').value));
    if($('sort').value==='score')rows.sort((a,b)=>b.score-a.score);
    if($('sort').value==='size')rows.sort((a,b)=>a.family_id.localeCompare(b.family_id)||a.n-b.n);
    $('how-many').textContent=rows.length;
    $('tiles').innerHTML=rows.map(r=>`<article>
      <button data-view="${r.id}" class="picture" aria-label="View ${label(r)}, PR ${r.pr}">
      ${stage(r)}<span class="open-arrow" aria-hidden="true">↗</span></button>
      <div class="pair"><b>${label(r)}</b><span class="place" title="Community rank at this size">${place(r)}</span></div>
      <h3><button data-view="${r.id}">${html(r.title)}</button></h3>
      <div class="pair detail"><span class="${r.adopted?'golden':r.outcome==='win'?'won':''}">${status(r)}</span>${pr(r)}</div>
      <div class="pair stats-line"><span>Score <b>${score(r)}</b>${r.original_version!==r.version?' <span class="was">(was '+num(r.original_score)+')</span>':''}</span><span>${r.credit?'+'+points(r.credit)+' pts':!r.best&&!r.archived?'Other attempt':''}</span></div></article>`).join('')||'<div class="profile-empty">No results for these filters. <button id="reset-all">Clear filters</button></div>';
    for(const c of $('tiles').querySelectorAll('canvas'))lazy.observe(c);
    if($('reset-all'))$('reset-all').onclick=()=>{$('type').value=$('family').value='';gallery()};
  }
  const dialog=$('witness');
  let blob;
  async function detail(r){
    const url='./?open='+r.family_id+'&config='+r.config_id+(r.listed?'&entry='+r.id:'');
    const text=r.adopted?'This result beat the earlier Base and was adopted as a new reference. Its breakthrough credit is preserved.':r.reproduction?'Reproducing the Base earns no ranking points.':!r.best?'Only your best result at this size earns points.':'';
    dialog.innerHTML=`<div class="expanded"><button class="close-art" aria-label="Close">${icon('close')}</button>${stage(r)}</div>
    <div class="sheet"><div class="pair"><b>${label(r)}</b>${pr(r)}</div><h2 id="witness-title">${html(r.title)}</h2>
    <p>${status(r)} · Community rank ${place(r)}</p>
    ${r.family_id==='AN02'?'<p>Gold marks set A along the top. Each bar counts pairs with a given signed difference. Coral marks the peak.</p>':''}
    <dl><div><dt>Objective</dt><dd>${html(r.objective)}</dd></div>${r.base==null?'':'<div><dt>Base objective</dt><dd>'+html(r.base)+'</dd></div>'}
    <div><dt>Submission score</dt><dd>${score(r)}</dd></div>${r.original_version!==r.version?'<div><dt>Original score</dt><dd>'+num(r.original_score)+'</dd></div>':''}
    <div><dt>Ranking points</dt><dd>${points(r.credit||0)}</dd></div></dl>
    ${text?'<p>'+text+'</p>':''}<div class="actions"><a href="${url}">Open problem ↗</a><a hidden id="download">Download JSON</a></div></div>`;
    dialog.querySelector('button').onclick=()=>dialog.close();
    if(!dialog.open)dialog.showModal();
    draw(dialog.querySelector('canvas'),r);
    const link=$('download');
    try{
      const file=await asset(r.asset);if(!link.isConnected||!dialog.open)return;
      blob=URL.createObjectURL(new Blob([file.json],{type:'application/json'}));
      link.href=blob;link.download=r.family_id+'-'+r.n+'-PR'+r.pr+'.json';link.hidden=false;
    }catch{link.replaceWith('JSON unavailable')}
  }
  function showUser(u){
    const pos=all.findIndex(r=>r.adopted);
    focus=Math.max(0,pos);
    document.title=u.name+' · Math Witness';
    $('identity').innerHTML=`<section class="identity-copy">
      <a class="back" href="./profile.html">‹ All contributors</a>
      <h1>${html(u.name)}</h1>
      <div class="identity-links"><a href="https://github.com/${encodeURIComponent(u.name)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><button id="share" aria-live="polite">${icon('share')} Share profile</button></div>
      <dl class="marks"><div><dt>Overall rank</dt><dd>#${u.rank??'—'} <small>of ${index.users.length}</small></dd></div><div><dt>Current points</dt><dd>${points(u.points)}</dd></div><div><dt>Breakthroughs</dt><dd>${u.breakthroughs}</dd></div></dl>
      <label class="remember"><input id="remember" type="checkbox" ${pinned()===u.id?'checked':''}> Open this profile by default on this device</label>
    </section><section id="feature" aria-label="Featured construction"></section>`;
    feature();
    $('remember').onchange=e=>{try{if(e.target.checked)localStorage.setItem(storageKey,u.id);else localStorage.removeItem(storageKey)}catch{e.target.checked=false;e.target.parentElement.append(' Storage unavailable.')}};
    $('share').onclick=async e=>{const btn=e.currentTarget;try{await navigator.clipboard.writeText(location.href);btn.textContent='Link copied'}catch{prompt('Copy profile link',location.href)}};
    const options=arr=>[...new Set(arr)].sort().map(t=>'<option>'+html(t)+'</option>').join('');
    root.innerHTML=`<div class="gallery-heading"><h2>Verified constructions <span id="how-many"></span></h2>
      <div class="controls"><select id="family" aria-label="Filter by problem"><option value="">All problems</option>${options(all.map(r=>r.family_id))}</select>
      <select id="type" aria-label="Filter by result"><option value="">All results</option>${options(all.map(status))}</select>
      <select id="sort" aria-label="Sort constructions"><option value="date">Newest first</option><option value="score">Highest score</option><option value="size">Problem and size</option></select></div></div>
      <div class="gallery-intro"><p>Across ${u.sizes} ${u.sizes===1?"size":"sizes"} · ${u.adopted} adopted as Base</p>${rules}</div>
      <div class="collection" id="tiles"></div>`;
    for(const sel of root.querySelectorAll('select'))sel.onchange=gallery;
    gallery();
  }
  async function route(){
    const request=++seq;
    if(dialog?.open)dialog.close();
    if(!root){directory($('contributors-board'),index.users,true);homeLinks();return}
    const parts=hash(),key=parts[0];
    const u=index.users.find(x=>x.id===key||x.name.toLowerCase()===key.toLowerCase());
    if(!u || current!==u.id){
      current=null;
      lazy.disconnect();
      resize.disconnect();resize.observe($('dust'));
    }
    if(!u){
      document.title='Contributor profiles · Math Witness';
      $('identity').innerHTML='<section class="directory-title"><h1>Contributor profiles</h1><p>Explore verified constructions, scores and rankings by GitHub username.</p></section>';
      directory(root,index.users,false);
      if(key)$('people-list').insertAdjacentHTML('beforebegin','<p role="status">Profile not found. Choose a contributor below.</p>');
      return;
    }
    if(current!==u.id){
      $('identity').innerHTML='<p role="status">Loading constructions…</p>';root.replaceChildren();
      const data=await asset(u.file);
      if(request!==seq)return;
      if(data.id!==u.id)throw Error('Mismatched account');
      all=data.items;current=u.id;showUser(u);window.scrollTo(0,0);
    }
    if(parts[1]){const found=all.find(r=>r.id===parts[1]);if(found)detail(found)}
  }
  async function refresh(){
    try{
      const next=await load('index');
      if(!next.users.every(u=>/^\d+$/.test(u.id)&&/^[a-f0-9]{64}$/.test(u.file)))throw Error('Invalid data');
      if(JSON.stringify(next)===JSON.stringify(index))return;
      index=next;current=null;await route();
    }catch{
      if(index?.users?.length && current)return;
      const el=root||$('contributors-board');
      if(root)$('identity').textContent='Contributor profiles';
      el.innerHTML='<p class="profile-empty">Could not load contributors. <button id="retry-profiles">Try again</button></p>';
      index=null;$('retry-profiles').onclick=refresh;
    }
  }
  if(root){
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    dialog.onclose=()=>{if(blob){URL.revokeObjectURL(blob);blob=null}};
    document.addEventListener('click',e=>{const t=e.target.closest('[data-view]');if(t)detail(all.find(r=>r.id===t.dataset.view))});
    window.addEventListener('hashchange',()=>route().catch(()=>{index=null;refresh()}));
  }else{
    homeLinks();window.addEventListener('pageshow',homeLinks);
    const panel=$('authors');
    panel.querySelectorAll('[data-community]').forEach(t=>t.onclick=()=>{
      panel.dataset.view=t.dataset.community;
      for(const b of panel.querySelectorAll('[data-community]'))b.setAttribute('aria-pressed',String(b===t));
    });
  }
  refresh();
  if(!window.mwPreview)setInterval(()=>{if(!document.hidden&&!dialog?.open)refresh()},90000);
})();
