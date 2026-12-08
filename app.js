/* Movin' Local prototype. All listings are invented example data. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('movinlocal:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
          set(k,v){try{localStorage.setItem('movinlocal:'+k,JSON.stringify(v));return true}catch(e){toast('Storage is full, try a smaller photo');return false}}};

const ICONS={
  business:'<path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',
  artists:'<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5s-.8-1.2-.8-2.2c0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.3-4-7.8-9-7.8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  vendors:'<path d="M3 10l2-6h14l2 6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 13v7h14v-7"/>',
  handyman:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  detailers:'<path d="M3 13l2-5h14l2 5v4H3zM6 17v2M18 17v2M7 13.5h.01M17 13.5h.01"/>',
  shoes:'<path d="M2 16h20v-1.5c0-1.2-1-2-3-2.5l-6-1.5-2-4H8L7 9H4l-2 3zM2 16v2.5h20V16M9 10l1.5 1M11 9l1.5 1"/>',
  venues:'<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4zM14 6v14" />'
};
const I={
  
  pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/></svg>',
  msg:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/></svg>',
  chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg>',
  share:'<svg viewBox="0 0 24 24"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>',
  back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  send:'<svg viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>',
  star:'<svg viewBox="0 0 24 24"><path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>',
  map:'<svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  prev:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
};
const catIcon=(id,cls='')=>`<svg viewBox="0 0 24 24" class="${cls}">${ICONS[id]||ICONS.business}</svg>`;
const featBadge=()=>`<span class="feat-badge">${I.star}Featured</span>`;

/* ---------- generative art (no image files needed) ---------- */
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const PAL=['#1A6AFF','#FF3D7F','#FFB020','#D7F23A','#00C2A8','#9B5CFF','#FF6B2C','#0a0a0f','#ffffff'];
const artCache={};
function art(seed,color,w=800,h=600){
  const key=seed+color+w+h; if(artCache[key])return artCache[key];
  const r=rng(hash(seed)); const pick=()=>PAL[Math.floor(r()*PAL.length)];
  let c2=pick(); if(c2===color)c2='#0a0a0f';
  const c3=pick(), c4=pick();
  const ang=Math.floor(r()*360);
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" gradientTransform="rotate(${ang} .5 .5)"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${c2}"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .25 0"/></filter></defs><rect width="100%" height="100%" fill="url(#g)"/>`;
  const mode=Math.floor(r()*4);
  if(mode===0){ // stripes
    const n=5+Math.floor(r()*6),sw=w/n/2;
    s+=`<g transform="rotate(${-30+r()*60} ${w/2} ${h/2})" opacity=".55">`;
    for(let i=-n;i<n*2;i++)s+=`<rect x="${i*sw*2}" y="${-h}" width="${sw}" height="${h*3}" fill="${i%2?c3:c4}"/>`;
    s+='</g>';
  }else if(mode===1){ // circles
    for(let i=0;i<6;i++)s+=`<circle cx="${r()*w}" cy="${r()*h}" r="${40+r()*220}" fill="${pick()}" opacity="${.35+r()*.5}"/>`;
  }else if(mode===2){ // blob + rings
    const cx=w*(.3+r()*.4),cy=h*(.3+r()*.4);
    for(let i=6;i>0;i--)s+=`<circle cx="${cx}" cy="${cy}" r="${i*55}" fill="none" stroke="${i%2?c3:'#0a0a0f'}" stroke-width="${10+r()*18}" opacity=".6"/>`;
  }else{ // grid of shapes
    const g=4+Math.floor(r()*3),cw=w/g;
    for(let x=0;x<g;x++)for(let y=0;y<Math.ceil(h/cw);y++){const f=pick(),t=r();
      if(t<.33)s+=`<circle cx="${x*cw+cw/2}" cy="${y*cw+cw/2}" r="${cw*.38}" fill="${f}" opacity=".8"/>`;
      else if(t<.66)s+=`<path d="M${x*cw} ${y*cw+cw}A${cw} ${cw} 0 0 1 ${x*cw+cw} ${y*cw}V${y*cw+cw}z" fill="${f}" opacity=".8"/>`;
      else s+=`<rect x="${x*cw+cw*.15}" y="${y*cw+cw*.15}" width="${cw*.7}" height="${cw*.7}" rx="${cw*.1}" fill="${f}" opacity=".7"/>`;}
  }
  // a big squiggle
  let d=`M${-20} ${h*(.3+r()*.4)}`;for(let i=1;i<=5;i++)d+=` Q${w*(i-.5)/5} ${r()*h} ${w*i/5} ${h*(.2+r()*.6)}`;
  s+=`<path d="${d}" fill="none" stroke="${c4==='#0a0a0f'?'#fff':'#0a0a0f'}" stroke-width="${8+r()*14}" stroke-linecap="round" opacity=".55"/>`;
  s+=`<rect width="100%" height="100%" filter="url(#n)"/></svg>`;
  return artCache[key]=`url('data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}')`;
}

/* ---------- state ---------- */
const S={cats:[],cat:{},L:[],by:{},posts:[],spot:null,mapFilter:new Set(),feedFilter:null,q:'',map:null,markers:{},sel:null,heroIdx:0,heroTimer:null,curThread:null,composeArt:null,composeImg:null};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),2200)}
const C=l=>S.cat[l.cat]||{color:'#888',ink:'#fff',label:'',short:''};
const cvars=l=>`--c:${C(l).color};--ink:${C(l).ink}`;
const initials=n=>n.replace(/^The /,'').split(/\s+/).filter(w=>/^[A-Za-z0-9]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase();
function avatar(l,cls=''){return `<div class="av ${cls}" style="${cvars(l)}">${esc(initials(l.name))}</div>`}
function ago(ts){const m=Math.max(0,Math.round((Date.now()-ts)/60000));if(m<1)return'just now';if(m<60)return m+'m';const h=Math.round(m/60);if(h<24)return h+'h';const d=Math.round(h/24);return d+'d'}
const fmtTime=d=>d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}).replace(':00','');
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

/* ---------- boot ---------- */
Promise.all([fetch('listings.json').then(r=>r.json()),fetch('spotlight.json').then(r=>r.json())]).then(([d,sp])=>{
  S.cats=d.categories;S.cats.forEach(c=>S.cat[c.id]=c);
  S.L=d.listings;S.L.forEach(l=>S.by[l.id]=l);
  S.seedPosts=d.posts;S.spot=sp;
  seedThreads();
  buildChips();buildComposer();buildMenus();
  $('#menuBtn').onclick=openDrawer;$('#drawerBackdrop').onclick=closeDrawer;$$('[data-menu-close]').forEach(b=>b.onclick=closeDrawer);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
  window.addEventListener('hashchange',route);route();
  setInterval(tick,1000);
}).catch(e=>{console.error(e);document.querySelector('.main').insertAdjacentHTML('afterbegin','<p style="padding:20px">Could not load data.</p>')});

/* ---------- router ---------- */
function route(){
  closeDrawer();
  const h=location.hash.replace(/^#\/?/,'')||'spotlight';const [v,id]=h.split('/');
  const view=['map','feed','messages','spotlight','p'].includes(v)?v:'spotlight';
  $$('.view').forEach(x=>x.classList.toggle('on',x.dataset.view===(view==='p'?'profile':view)));
  $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.tab===view));
  updateMenuActive(view,id);
  if(view!=='spotlight')stopHero();
  if(view==='map')showMap(id);
  else if(view==='feed')renderFeed();
  else if(view==='messages')renderMessages(id);
  else if(view==='spotlight')renderSpotlight();
  else if(view==='p')renderProfile(id);
  const active=$('.view.on');if(active&&view!=='messages'&&view!=='map')active.scrollTop=0;
  updateBadge();
}

/* ---------- chips ---------- */
function chipHTML(c,on){return `<button class="chip${on?' on':''}" data-cat="${c.id}" style="--c:${c.color};--ink:${c.ink}"><span class="dot"></span>${esc(c.label)}</button>`}
function buildChips(){
  const all=`<button class="chip on" data-cat="all" style="--c:#fff;--ink:#000">All</button>`;
  $('#mapChips').innerHTML=all+S.cats.map(c=>chipHTML(c)).join('');
  $('#mapChips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const id=b.dataset.cat;
    S.q='';$('#mapSearch').value='';
    const cur=location.hash.replace(/^#\/?/,'');
    if(id==='all'){if(cur==='map')showMap();else location.hash='#/map'}
    else if(cur==='map/'+id)showMap(id);
    else location.hash='#/map/'+id;});
  $('#mapSearch').addEventListener('input',e=>{S.q=e.target.value.trim().toLowerCase();applyMapFilter()});
  $('#feedChips').innerHTML=all+S.cats.map(c=>chipHTML(c)).join('');
  $('#feedChips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;S.feedFilter=b.dataset.cat==='all'?null:b.dataset.cat;
    $$('#feedChips .chip').forEach(x=>x.classList.toggle('on',x.dataset.cat===(S.feedFilter||'all')));renderFeed();});
}

/* ---------- MAP ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;e.preventDefault();
    const id=b.dataset.id;if(b.dataset.act==='msg')location.hash='#/messages/'+id;else if(b.dataset.act==='prof')location.hash='#/p/'+id;else if(b.dataset.act==='onmap'){const onMapView=$('#view-map').classList.contains('on');const same=onMapView&&S.sel===id&&S.markers[id]&&S.markers[id].isPopupOpen();closeDrawer();if(same||(onMapView&&decodeURIComponent(location.hash).replace(/^#\/?/,'')==='map/'+id)){if(S.map)select(id,true)}else location.hash='#/map/'+id}});

const PVD=[41.8236,-71.4222];
function initMap(){
  if(S.map)return;
  S.map=L.map('map',{zoomControl:true,attributionControl:true,tap:true}).setView(PVD,window.innerWidth<900?13:14);
  S.map.attributionControl.setPrefix(false);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'tiles-dark',attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(S.map);
  S.L.forEach(l=>{
    const icon=L.divIcon({className:'',html:`<div class="pin" style="${cvars(l)}">${catIcon(l.cat)}</div>`,iconSize:[38,38],iconAnchor:[19,38],popupAnchor:[0,-36]});
    const m=L.marker([l.lat,l.lng],{icon,title:l.name,riseOnHover:true}).addTo(S.map);
    m.bindPopup(()=>popupHTML(l),{maxWidth:260,minWidth:260,autoPanPaddingTopLeft:[20,150],autoPanPaddingBottomRight:[20,140]});
    m.on('click',()=>select(l.id,false));
    m.on('popupclose',()=>{if(S.sel===l.id)setSel(null)});
    S.markers[l.id]=m;
  });
  $('#recenter').onclick=()=>S.map.flyTo(PVD,window.innerWidth<900?13:14,{duration:.8});
  $('#mapResults').addEventListener('click',e=>{const c=e.target.closest('.lcard');if(c)select(c.dataset.id,true)});
  applyMapFilter();
}
function popupHTML(l){const c=C(l);return `<div class="pop">
  <div class="pop-art" style="background-image:${art(l.id,c.color,520,220)}"><span class="tag" style="${cvars(l)}"><i></i>${esc(c.short)}</span></div>
  <div class="pop-body"><h3>${esc(l.name)}</h3><p>${esc(l.blurb)}</p>
   <div class="pop-info"><span>${I.pin}${esc(l.hood)}</span><span>${I.clock}${esc(l.hours)}</span><span>${I.ig}@${esc(l.ig)}</span></div>
   <div class="pop-actions"><button class="btn btn-primary" data-act="msg" data-id="${l.id}">${I.msg}Message</button><button class="btn btn-ghost" data-act="prof" data-id="${l.id}">View profile</button></div></div></div>`}
function matches(l){
  if(S.mapFilter.size&&!S.mapFilter.has(l.cat))return false;
  if(!S.q)return true;
  return [l.name,l.hood,l.blurb,C(l).label,...(l.tags||[])].join(' ').toLowerCase().includes(S.q);
}
function applyMapFilter(fit=true){
  const vis=S.L.filter(matches);
  S.L.forEach(l=>{const m=S.markers[l.id];if(!m)return;const on=vis.includes(l);if(on&&!S.map.hasLayer(m))m.addTo(S.map);if(!on&&S.map.hasLayer(m))m.remove();});
  $('#mapResults').innerHTML=vis.length?vis.map(l=>`<div class="lcard${S.sel===l.id?' sel':''}" data-id="${l.id}" style="${cvars(l)}">
     <div class="thumb" style="background-image:${art(l.id,C(l).color,200,200)}"></div>
     <div class="meta"><span class="tag"><i></i>${esc(C(l).short)} · ${esc(l.hood)}</span><h4>${esc(l.name)}</h4><p>${esc(l.blurb)}</p></div></div>`).join('')
     :`<div class="empty-res">No listings match. Try another category or search.</div>`;
  $('#mapCount').textContent=`${vis.length} of ${S.L.length} listings`;
  if(fit&&vis.length&&(S.q||S.mapFilter.size)&&S.map){const b=L.latLngBounds(vis.map(l=>[l.lat,l.lng]));S.map.flyToBounds(b,{padding:[60,60],maxZoom:15,duration:.6})}
}
function setSel(id){
  if(S.sel&&S.markers[S.sel]){const el=S.markers[S.sel].getElement();el&&el.querySelector('.pin')?.classList.remove('sel')}
  S.sel=id;
  $$('#mapResults .lcard').forEach(c=>c.classList.toggle('sel',c.dataset.id===id));
  if(id&&S.markers[id]){const el=S.markers[id].getElement();el&&el.querySelector('.pin')?.classList.add('sel')}
}
function select(id,fly){
  const l=S.by[id];if(!l)return;setSel(id);
  const card=$(`#mapResults .lcard[data-id="${id}"]`);if(card){const box=$('#mapResults');const horiz=box.scrollWidth>box.clientWidth+4;box.scrollTo(horiz?{left:card.offsetLeft-(box.clientWidth-card.offsetWidth)/2,behavior:'smooth'}:{top:card.offsetTop-box.clientHeight/2+card.offsetHeight/2,behavior:'smooth'})}
  const m=S.markers[id];if(!m)return;
  if(!S.map.hasLayer(m))m.addTo(S.map);
  if(fly)focusListing(l,m);
}
function focusListing(l,m){
  clearTimeout(focusListing._t);
  const open=()=>{focusListing._t=setTimeout(()=>m.openPopup(),80)};
  const tgt=L.latLng(l.lat,l.lng),z=Math.max(S.map.getZoom(),15);
  if(S.map.getCenter().distanceTo(tgt)<2&&S.map.getZoom()>=15){open();return}
  S.map.once('moveend',open);
  S.map.flyTo(tgt,z,{duration:.6});
}
function syncMapChips(){
  const on=$('#mapChips .chip.on');const box=$('#mapChips');if(on&&box.scrollWidth>box.clientWidth)box.scrollTo({left:on.getBoundingClientRect().left-box.getBoundingClientRect().left+box.scrollLeft-12,behavior:'smooth'});
  $$('#mapChips .chip').forEach(x=>x.classList.toggle('on',x.dataset.cat==='all'?S.mapFilter.size===0:S.mapFilter.has(x.dataset.cat)));
}
function showMap(id){
  initMap();
  const isCat=!!(id&&S.cat[id]), isList=!!(id&&S.by[id]);
  S.mapFilter.clear(); if(isCat)S.mapFilter.add(id);
  if(isCat||!id){S.q='';$('#mapSearch').value=''}
  syncMapChips();
  updateMenuActive('map',id);
  setTimeout(()=>{
    S.map.invalidateSize();syncMapChips();
    if(isList){
      if(S.mapFilter.size)S.mapFilter.clear();
      applyMapFilter(false);
      select(id,true);
    }else{
      if(S.sel){S.map.closePopup();setSel(null)}
      applyMapFilter(true);
      if(!isCat)S.map.flyTo(PVD,window.innerWidth<900?13:14,{duration:.5});
    }
  },80);
}

/* ---------- MENU ---------- */
function catCount(cid){return S.L.filter(l=>l.cat===cid).length}
function menuHTML(){
  return `<a class="menu-explore" href="#/map"><span class="me-ico">${I.map}</span><span class="me-txt"><b>Explore the map</b><small>All ${S.L.length} listings across Providence</small></span>${I.next}</a>
   <div class="menu-label">Browse by category</div>
   <div class="menu-cats">${S.cats.map(c=>`<a class="menu-cat" href="#/map/${c.id}" data-cat="${c.id}" style="--c:${c.color};--ink:${c.ink}"><span class="mc-ico">${catIcon(c.id)}</span><span class="mc-name">${esc(c.label)}</span><span class="mc-count">${catCount(c.id)}</span></a>`).join('')}</div>
   <div class="menu-label menu-label-go">Go to</div>
   <div class="menu-links"><a href="#/spotlight">Spotlight</a><a href="#/feed">Feed</a><a href="#/messages">Messages</a></div>`;
}
function buildMenus(){$$('[data-menu]').forEach(el=>el.innerHTML=menuHTML())}
function openDrawer(){const d=$('#drawer');d.classList.add('open');d.setAttribute('aria-hidden','false');$('#drawerBackdrop').hidden=false;$('#menuBtn').setAttribute('aria-expanded','true')}
function closeDrawer(){const d=$('#drawer');if(!d||!d.classList.contains('open'))return;d.classList.remove('open');d.setAttribute('aria-hidden','true');$('#drawerBackdrop').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false')}
function updateMenuActive(view,id){
  const cats=view==='map'?(S.by[id]?[S.by[id].cat]:S.cat[id]?[id]:[]):[];
  $$('[data-menu] .menu-cat').forEach(a=>a.classList.toggle('on',cats.includes(a.dataset.cat)));
  $$('[data-menu] .menu-explore').forEach(a=>a.classList.toggle('on',view==='map'&&!id));
}

/* ---------- FEED ---------- */
function allPosts(){
  const now=Date.now();const base=LS.get('seedBase',null)||(LS.set('seedBase',now),now);
  const seeded=S.seedPosts.map(p=>({...p,ts:base-p.minutesAgo*60000}));
  return [...LS.get('userPosts',[]),...seeded].sort((a,b)=>b.ts-a.ts);
}
function buildComposer(){
  const sel=$('#postCat');sel.innerHTML='<option value="">Tag a category</option>'+S.cats.map(c=>`<option value="${c.id}">${esc(c.label)}</option>`).join('');
  $('#postArt').onclick=()=>{S.composeImg=null;S.composeArt='me-'+Date.now();showPreview()};
  $('#postImage').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();const rd=new FileReader();
    rd.onload=()=>{img.onload=()=>{const max=900,sc=Math.min(1,max/Math.max(img.width,img.height));const cv=document.createElement('canvas');cv.width=img.width*sc;cv.height=img.height*sc;cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);S.composeImg=cv.toDataURL('image/jpeg',.78);S.composeArt=null;showPreview()};img.src=rd.result};rd.readAsDataURL(f);e.target.value='';};
  $('#composer').onsubmit=e=>{e.preventDefault();const text=$('#postText').value.trim();
    if(!text&&!S.composeImg&&!S.composeArt){toast('Write something first');return}
    const p={id:'u'+Date.now(),by:'me',cat:sel.value||null,text,ts:Date.now(),likes:0,comments:[],art:S.composeArt,img:S.composeImg};
    const ups=LS.get('userPosts',[]);ups.unshift(p);if(!LS.set('userPosts',ups))return;
    $('#postText').value='';S.composeArt=S.composeImg=null;sel.value='';showPreview();renderFeed();toast('Posted to the feed');};
}
function showPreview(){const pv=$('#postPreview');const bg=S.composeImg?`url('${S.composeImg}')`:S.composeArt?art(S.composeArt,PAL[hash(S.composeArt)%6]):null;
  if(!bg){pv.hidden=true;pv.innerHTML='';return}pv.hidden=false;pv.style.backgroundImage=bg;pv.innerHTML=`<button type="button" class="icon-btn" aria-label="Remove">${I.x}</button>`;
  pv.querySelector('button').onclick=()=>{S.composeArt=S.composeImg=null;showPreview()};}
function postAuthor(p){if(p.by==='me')return{name:'You',me:true,cat:p.cat};const l=S.by[p.by];return l?{name:l.name,l,cat:l.cat}:{name:p.by,cat:null}}
function nameOf(by){return by==='me'?'You':by==='Guest'?'Guest':(S.by[by]?.name||by)}
function renderFeed(){
  const likes=LS.get('likes',{}),extra=LS.get('comments',{});
  let posts=allPosts();if(S.feedFilter)posts=posts.filter(p=>postAuthor(p).cat===S.feedFilter);
  $('#posts').innerHTML=posts.length?posts.map(p=>{const a=postAuthor(p);const liked=!!likes[p.id];const cmts=[...(p.comments||[]),...(extra[p.id]||[])];
    const cat=a.cat?S.cat[a.cat]:null;
    const media=p.img?`url('${p.img}')`:(p.art||p.by!=='me')?art(p.art||p.id+p.by,cat?cat.color:'#1A6AFF',800,600):null;
    return `<article class="post" data-id="${p.id}">
      <div class="post-head">${a.me?'<div class="av av-me">You</div>':a.l?avatar(a.l):'<div class="av">?</div>'}
        <div class="who"><b>${a.l?`<a href="#/p/${a.l.id}">${esc(a.name)}</a>`:esc(a.name)}</b><small>${cat?`<span class="tag" style="--c:${cat.color}"><i></i>${esc(cat.short)}</span> · `:''}${a.l?esc(a.l.hood)+' · ':''}${ago(p.ts)}</small></div>
        ${a.l?`<button class="icon-btn" data-act="msg" data-id="${a.l.id}" aria-label="Message">${I.msg}</button>`:''}</div>
      ${p.text?`<p class="post-text">${esc(p.text)}</p>`:''}
      ${media?`<div class="post-media" style="background-image:${media}"></div>`:''}
      <div class="post-actions"><button class="like${liked?' liked':''}" aria-label="Like">${I.heart}<span>${(p.likes||0)+(liked?1:0)}</span></button>
        <button class="cbtn" aria-label="Comment">${I.chat}<span>${cmts.length}</span></button><span class="spacer"></span>
        ${a.l?`<button class="onmap-btn" data-act="onmap" data-id="${a.l.id}" title="See ${esc(a.name)} on the map">${I.map}<span>See on map</span></button>`:''}
        <button class="sharebtn" aria-label="Share">${I.share}</button></div>
      <div class="comments">${cmts.slice(-3).map(c=>`<div class="comment"><b>${esc(nameOf(c.by))}</b>${esc(c.text)}</div>`).join('')}
        <form class="c-form" hidden><input placeholder="Add a comment…" maxlength="200"><button class="btn btn-primary">Send</button></form></div>
    </article>`}).join(''):`<div class="empty-res">No posts in this category yet. Be the first!</div>`;
}
$('#posts').addEventListener('click',e=>{
  const post=e.target.closest('.post');if(!post)return;const id=post.dataset.id;
  if(e.target.closest('.like'))toggleLike(id,post);
  else if(e.target.closest('.cbtn')){const f=post.querySelector('.c-form');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('input').focus()}
  else if(e.target.closest('.sharebtn')){navigator.clipboard?.writeText(location.href.split('#')[0]+'#/feed').catch(()=>{});toast('Link copied')}
});
$('#posts').addEventListener('dblclick',e=>{const m=e.target.closest('.post-media');if(!m)return;const post=m.closest('.post');
  const likes=LS.get('likes',{});if(!likes[post.dataset.id])toggleLike(post.dataset.id,post);
  m.insertAdjacentHTML('beforeend',`<svg class="heart-burst" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/></svg>`);
  setTimeout(()=>m.querySelector('.heart-burst')?.remove(),800);});
$('#posts').addEventListener('submit',e=>{e.preventDefault();const f=e.target;const post=f.closest('.post');const v=f.querySelector('input').value.trim();if(!v)return;
  const extra=LS.get('comments',{});(extra[post.dataset.id]=extra[post.dataset.id]||[]).push({by:'me',text:v});LS.set('comments',extra);renderFeed();
  const np=$(`.post[data-id="${post.dataset.id}"] .c-form`);if(np)np.hidden=false;});
function toggleLike(id,post){const likes=LS.get('likes',{});likes[id]?delete likes[id]:likes[id]=1;LS.set('likes',likes);
  const b=post.querySelector('.like');const n=b.querySelector('span');const on=!!likes[id];b.classList.toggle('liked',on);n.textContent=(+n.textContent)+(on?1:-1);}

/* ---------- MESSAGES ---------- */
const REPLIES={
  business:["Thanks for reaching out! We're open today, swing by anytime.","Great question. I'll check and get right back to you.","Yes! We can hold one for you. What name should I put it under?"],
  artists:["Hey! Thanks for the message 🙏 What date are you thinking?","I'd love to. Send me a little about the project and budget and I'll put a quote together.","Appreciate you! My calendar's open next week if that works."],
  vendors:["Hi! We'll be at the market this weekend, come say hey.","Yes we do pre-orders. What would you like?","Thank you! I'll DM you the menu/price list."],
  handyman:["Hi, I can come take a look. What part of the city are you in?","Sounds like a quick job. I have an opening Thursday morning.","Send a photo if you can and I'll give you a rough price."],
  detailers:["Hey! We can come to you. What kind of vehicle is it?","Interior + exterior is about 3 hours. Want me to pencil you in?","We have a Saturday slot open, does that work?"],
  shoes:["Yo! Drop them off anytime, usually ready in 3–5 days.","Suede is no problem. Send a pic and I'll tell you what we can do.","We do mail-in too if that's easier 👟"],
  venues:["Thanks for your interest! What date and headcount are you planning for?","We have a few weekend dates left this month. Want the rental sheet?","Happy to give you a walkthrough this week."]
};
const QUICK=['Are you open today?','How much for…','Can I book you?','Do you take Venmo?'];
function threads(){return LS.get('threads',{})}
function saveThreads(t){LS.set('threads',t)}
function seedThreads(){
  if(LS.get('seeded',false))return;const now=Date.now();
  saveThreads({
    'sole-revival':{unread:1,msgs:[{f:'me',t:'Hey, can you get yellowing off white AF1 soles?',ts:now-3.2*3600e3},{f:'them',t:"For sure. Un-yellowing is $35 and takes about 3 days. Want to drop them off Saturday?",ts:now-3*3600e3}]},
    'mara-okafor':{unread:1,msgs:[{f:'me',t:'Love the West End wall! Do you take small business commissions?',ts:now-26*3600e3},{f:'them',t:"Thank you!! Yes, storefronts are my favorite. Send me your wall size and a few photos 🎨",ts:now-25*3600e3}]},
    'foundry-room':{unread:0,msgs:[{f:'me',t:'Is the Foundry Room available for a 150-person showcase in March?',ts:now-3*86400e3},{f:'them',t:'We have March 14 and 21 open. I can send the rental sheet.',ts:now-3*86400e3+3600e3},{f:'me',t:'Perfect, please do!',ts:now-3*86400e3+4000e3}]}
  });LS.set('seeded',true);
}
function updateBadge(){const n=Object.values(threads()).reduce((a,t)=>a+(t.unread?1:0),0);const b=$('#unreadBadge');b.hidden=!n;b.textContent=n;}
function renderMessages(id){
  renderThreadList(id);
  if(id&&S.by[id]){openThread(id)}else{S.curThread=null;$('#msgWrap').classList.remove('open');$('#thread').innerHTML=$('#thread').dataset.empty||$('#thread').innerHTML}
}
function renderThreadList(cur){
  const t=threads();const ids=Object.keys(t).filter(k=>S.by[k]&&t[k].msgs.length).sort((a,b)=>t[b].msgs.at(-1).ts-t[a].msgs.at(-1).ts);
  $('#threads').innerHTML=ids.length?ids.map(k=>{const l=S.by[k],last=t[k].msgs.at(-1);return `<div class="trow${t[k].unread?' unread':''}${cur===k?' on':''}" data-id="${k}">${avatar(l)}
    <div class="mid"><b>${esc(l.name)}</b><p>${last.f==='me'?'You: ':''}${esc(last.t)}</p></div><time>${ago(last.ts)}</time>${t[k].unread?'<span class="udot"></span>':''}</div>`}).join('')
    :`<div class="empty-res">No conversations yet. Tap “New” or message someone from the map.</div>`;
}
$('#threads').addEventListener('click',e=>{const r=e.target.closest('.trow');if(r)location.hash='#/messages/'+r.dataset.id});
function openThread(id){
  const l=S.by[id];S.curThread=id;const t=threads();if(!t[id])t[id]={unread:0,msgs:[]};t[id].unread=0;saveThreads(t);updateBadge();
  if(!$('#thread').dataset.empty)$('#thread').dataset.empty=$('#thread').innerHTML;
  $('#msgWrap').classList.add('open');
  $('#thread').innerHTML=`<div class="th-head"><button class="icon-btn th-back" aria-label="Back">${I.back}</button>${avatar(l)}
     <div class="who"><b>${esc(l.name)}</b><small>${esc(C(l).short)} · ${esc(l.hood)} · usually replies fast</small></div>
     <button class="btn btn-ghost" data-act="prof" data-id="${id}">Profile</button></div>
    <div class="th-body" id="thBody"></div>
    <div class="quick">${QUICK.map(q=>`<button type="button">${esc(q)}</button>`).join('')}</div>
    <form class="th-form" id="thForm"><input id="thInput" placeholder="Message ${esc(l.name)}…" autocomplete="off" maxlength="500"><button class="btn btn-primary" aria-label="Send">${I.send}</button></form>`;
  $('.th-back').onclick=()=>location.hash='#/messages';
  $$('.quick button').forEach(b=>b.onclick=()=>{$('#thInput').value=b.textContent;$('#thInput').focus()});
  $('#thForm').onsubmit=e=>{e.preventDefault();const v=$('#thInput').value.trim();if(!v)return;$('#thInput').value='';send(id,v)};
  drawBubbles(id);
  renderThreadList(id);
  if(window.innerWidth>=900)$('#thInput').focus();
}
function drawBubbles(id,typing){
  const b=$('#thBody');if(!b||S.curThread!==id)return;const msgs=threads()[id]?.msgs||[];let last=0;
  b.innerHTML=(msgs.length?'':`<div class="bub-time">Say hi to ${esc(S.by[id].name)} 👋</div>`)+msgs.map(m=>{let sep='';if(m.ts-last>3600e3){const d=new Date(m.ts);sep=`<div class="bub-time">${DAYS[d.getDay()]} ${fmtTime(d)}</div>`}last=m.ts;return sep+`<div class="bub ${m.f}">${esc(m.t)}</div>`}).join('')+(typing?'<div class="typing"><i></i><i></i><i></i></div>':'');
  b.scrollTop=b.scrollHeight;
}
function send(id,text){
  const t=threads();(t[id]=t[id]||{unread:0,msgs:[]}).msgs.push({f:'me',t:text,ts:Date.now()});saveThreads(t);drawBubbles(id);renderThreadList(id);
  const l=S.by[id];const pool=REPLIES[l.cat]||REPLIES.business;const n=t[id].msgs.filter(m=>m.f==='them').length;const q=text.toLowerCase();
  let reply=pool[n%pool.length];
  if(/\b(open|hours|today|tonight|when)\b/.test(q))reply=`Our hours are ${l.hours}. Come through! 🙌`;
  else if(/(how much|price|cost|\$|quote|rate)/.test(q))reply=`Depends on the job, but most folks land in the ${l.price==='$'?'$20–60':l.price==='$$$'?'$200+':'$60–150'} range. Tell me a bit more and I'll quote you exactly.`;
  else if(/(venmo|cash app|cashapp|card|pay)/.test(q))reply='We take Venmo, Cash App, cards and cash 👍';
  else if(/(book|available|availability|saturday|sunday|friday|weekend|drop off|appointment)/.test(q))reply=pool[(n+1)%pool.length].includes('?')?pool[(n+1)%pool.length]:'Yes! I have openings this week. What day and time work best for you?';
  else if(/^(hi|hey|hello|yo|sup)\b/.test(q))reply=`Hey! Thanks for reaching out to ${l.name}. What can I help you with?`;
  setTimeout(()=>drawBubbles(id,true),600);
  setTimeout(()=>{const t2=threads();t2[id].msgs.push({f:'them',t:reply,ts:Date.now()});if(S.curThread!==id||location.hash.indexOf('#/messages/'+id)!==0){t2[id].unread=1;toast(`${l.name} replied`)}saveThreads(t2);drawBubbles(id);if(location.hash.startsWith('#/messages'))renderThreadList(S.curThread);updateBadge();},1900+Math.random()*900);
}
$('#newMsg').onclick=()=>{$('#sheet').hidden=false;$('#pickSearch').value='';drawPick('');setTimeout(()=>$('#pickSearch').focus(),50)};
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet'||e.target.closest('[data-close]'))$('#sheet').hidden=true;const r=e.target.closest('.trow');if(r){$('#sheet').hidden=true;location.hash='#/messages/'+r.dataset.id}});
$('#pickSearch').addEventListener('input',e=>drawPick(e.target.value.toLowerCase()));
function drawPick(q){$('#pickList').innerHTML=S.L.filter(l=>(l.name+' '+C(l).label+' '+l.hood).toLowerCase().includes(q)).map(l=>`<div class="trow" data-id="${l.id}">${avatar(l)}<div class="mid"><b>${esc(l.name)}</b><p>${esc(C(l).short)} · ${esc(l.hood)}</p></div></div>`).join('')}

/* ---------- SPOTLIGHT ---------- */
function resolveWhen(w){
  const now=new Date();const at=(d,hm)=>{const [h,m]=(hm||'12:00').split(':').map(Number);const x=new Date(d);x.setHours(h,m||0,0,0);return x};
  if(w.start)return new Date(w.start);
  if(w.startsInHours!=null){const x=new Date(now.getTime()+w.startsInHours*3600e3);x.setMinutes(Math.round(x.getMinutes()/15)*15,0,0);return x}
  if(w.tonight){const x=at(now,w.tonight);if(x>now)return x;const y=new Date(now.getTime()+90*60e3);y.setMinutes(Math.ceil(y.getMinutes()/15)*15%60,0,0);if(y<now)y.setHours(y.getHours()+1);return y}
  if(w.weekday){const target=['sun','mon','tue','wed','thu','fri','sat'].indexOf(w.weekday.slice(0,3).toLowerCase());let x=at(now,w.time);let add=(target-now.getDay()+7)%7;x.setDate(x.getDate()+add);if(x<now)x.setDate(x.getDate()+7);return x}
  if(w.dayOffset!=null){const x=at(now,w.time);x.setDate(x.getDate()+w.dayOffset);return x}
  return now;
}
function events(){
  const now=Date.now();
  return S.spot.events.map(e=>{const s=resolveWhen(e.when);const end=new Date(s.getTime()+(e.durationHours||2)*3600e3);return {...e,s,end}}).filter(e=>e.end>now).sort((a,b)=>a.s-b.s);
}
function bucket(e){
  const now=new Date();
  if(e.s<=now&&e.end>now)return'now';
  const sameDay=e.s.toDateString()===now.toDateString();
  const lateNight=e.s.getTime()-now.getTime()<12*3600e3&&e.s.getHours()<4;
  if(sameDay||lateNight)return'tonight';
  const diff=e.s-now;if(diff>8*86400e3)return null;
  const d=e.s.getDay();if((d===5||d===6||d===0)&&diff<7*86400e3)return'weekend';
  return'week';
}
function cdParts(ms){ms=Math.max(0,ms);const d=Math.floor(ms/86400e3),h=Math.floor(ms%86400e3/3600e3),m=Math.floor(ms%3600e3/60e3),s=Math.floor(ms%60e3/1000);return{d,h,m,s}}
function cdShort(ms){const p=cdParts(ms);return p.d?`${p.d}d ${p.h}h`:p.h?`${p.h}h ${p.m}m`:`${p.m}m ${String(p.s).padStart(2,'0')}s`}
function whenLabel(e){const now=new Date();const t=fmtTime(e.s);if(e.s.toDateString()===now.toDateString())return `Today · ${t}`;const tm=new Date(now);tm.setDate(tm.getDate()+1);if(e.s.toDateString()===tm.toDateString())return `Tomorrow · ${t}`;return `${DAYS[e.s.getDay()]} ${e.s.getMonth()+1}/${e.s.getDate()} · ${t}`}
function renderSpotlight(){
  const evs=events();const evBy={};evs.forEach(e=>evBy[e.id]=e);
  const feats=S.spot.featured.filter(f=>S.by[f.listing]);
  const dur=S.spot.rotateSeconds||6;
  $('#hero').innerHTML=`<div class="bars">${feats.map(()=>'<i><b></b></i>').join('')}</div>
   <div class="hero-nav"><button data-h="prev" aria-label="Previous">${I.prev}</button><button data-h="next" aria-label="Next">${I.next}</button></div>`+
   feats.map((f,i)=>{const l=S.by[f.listing];const e=f.event&&evBy[f.event];const c=C(l);
    let timer='';if(e){timer=e.s<=new Date()?`<span class="live"><i></i>Live now</span><span class="pill-cd" data-cd-end="${e.end.getTime()}"></span>`:`<div class="cd-big" data-cd="${e.s.getTime()}"></div>`}
    return `<div class="slide" data-i="${i}" style="${cvars(l)}"><div class="art" style="background-image:${art('hero-'+l.id,c.color,1400,900)}"></div>
      <span class="kick">${I.star}${esc(f.kicker||'Featured')}</span><h2>${esc(f.headline)}</h2>
      <div class="s-sub"><span class="tag"><i></i>${esc(c.short)}</span><span>${esc(l.name)}</span>${e?`<span class="muted">· ${esc(e.title)} · ${whenLabel(e)}</span>`:`<span class="muted">· ${esc(l.hood)}</span>`}</div>
      <div class="s-row">${timer}<button class="btn btn-lime" data-act="prof" data-id="${l.id}">View profile</button><button class="btn btn-ghost" data-act="msg" data-id="${l.id}">${I.msg}Message</button><button class="btn btn-ghost" data-act="onmap" data-id="${l.id}">${I.map}See on map</button></div></div>`}).join('');
  $('#explore').innerHTML=`<a class="explore-cta" href="#/map"><span class="xc-ico">${I.map}</span><span class="xc-txt"><b>Explore the map</b><small>${S.L.length} local listings · 7 categories · Providence</small></span><span class="xc-go">Open map ${I.next}</span></a>
    <div class="cat-tiles">${S.cats.map(c=>`<a class="cat-tile" href="#/map/${c.id}" style="--c:${c.color};--ink:${c.ink}"><span class="ct-ico">${catIcon(c.id)}</span><b>${esc(c.label)}</b><small>${catCount(c.id)} on the map</small></a>`).join('')}</div>`;
  $('#hero').style.setProperty('--dur',dur+'s');
  $('#hero').onclick=e=>{const b=e.target.closest('[data-h]');if(e.target.closest('[data-act]'))return;if(b){heroGo(S.heroIdx+(b.dataset.h==='next'?1:-1));return}const r=$('#hero').getBoundingClientRect();heroGo(S.heroIdx+(e.clientX<r.left+r.width/3?-1:1))};
  heroGo(S.heroIdx%feats.length||0);

  const featIds=[...new Set([...feats.map(f=>f.listing),...evs.filter(e=>e.featured).map(e=>e.listing)])];
  $('#featRow').innerHTML=featIds.map(id=>{const l=S.by[id];if(!l)return'';return `<div class="fcard" data-act="prof" data-id="${id}" style="${cvars(l)}"><div class="fa" style="background-image:${art(l.id,C(l).color,340,300)}">${featBadge()}</div><div class="fb"><span class="tag"><i></i>${esc(C(l).short)}</span><b>${esc(l.name)}</b><button class="mini-map" data-act="onmap" data-id="${id}">${I.map}See on map</button></div></div>`}).join('');

  const B=[['now','Now','Happening right this minute','#ff2d55'],['tonight','Tonight','Later today','#FFB020'],['weekend','This Weekend','Fri – Sun','#FF3D7F'],['week','This Week','Coming up next','#1A6AFF']];
  const groups={};evs.forEach(e=>{const b=bucket(e);if(b)(groups[b]=groups[b]||[]).push(e)});
  $('#timeline').innerHTML=B.map(([k,t,sub,col])=>{const g=groups[k]||[];if(!g.length)return'';
    g.sort((a,b)=>(b.featured-a.featured)||(a.s-b.s));
    return `<section class="tl-sec" style="--hc:${col}"><div class="tl-head"><h2>${t}</h2><span>${sub} · ${g.length}</span></div><div class="tl-items">${g.map(e=>{const l=S.by[e.listing];if(!l)return'';const v=e.venue&&S.by[e.venue];const live=k==='now';
      return `<div class="ev${e.featured?' is-feat':''}" data-act="prof" data-id="${l.id}" style="${cvars(l)}"><div class="ea" style="background-image:${art('ev-'+e.id,C(l).color,240,240)}"></div>
       <div class="eb"><span class="etime">${live?'Live · until '+fmtTime(e.end):whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(l.name)}${v?' @ '+esc(v.name):''} · ${esc(e.blurb)}</p>
       <div class="erow">${e.featured?featBadge():''}${live?`<span class="pill-cd live-cd" data-cd-end="${e.end.getTime()}"></span>`:`<span class="pill-cd" data-cd="${e.s.getTime()}"></span>`}<span class="tag"><i></i>${esc(C(l).short)}</span><button class="mini-map" data-act="onmap" data-id="${l.id}">${I.map}See on map</button></div></div></div>`}).join('')}</div></section>`}).join('');
  tick();
}
function heroGo(i){
  const slides=$$('#hero .slide');if(!slides.length)return;const n=slides.length;i=((i%n)+n)%n;S.heroIdx=i;
  slides.forEach((s,k)=>s.classList.toggle('on',k===i));
  $$('#hero .bars i').forEach((b,k)=>{b.className=k<i?'done':'';if(k===i){void b.offsetWidth;b.className='cur'}});
  clearTimeout(S.heroTimer);S.heroTimer=setTimeout(()=>{if(location.hash.replace(/^#\/?/,'').split('/')[0]==='spotlight'||!location.hash)heroGo(S.heroIdx+1)},(S.spot.rotateSeconds||6)*1000);
}
function stopHero(){clearTimeout(S.heroTimer)}
$('#hero').addEventListener('mouseenter',()=>clearTimeout(S.heroTimer));
$('#hero').addEventListener('mouseleave',()=>heroGo(S.heroIdx));
function tick(){
  const now=Date.now();
  $$('[data-cd]').forEach(el=>{const ms=+el.dataset.cd-now;if(el.classList.contains('cd-big')){const p=cdParts(ms);const cells=p.d?[[p.d,'days'],[p.h,'hrs'],[p.m,'min']]:[[p.h,'hrs'],[p.m,'min'],[p.s,'sec']];el.innerHTML=cells.map(([v,u])=>`<span>${String(v).padStart(2,'0')}<small>${u}</small></span>`).join('')}else el.textContent=ms>0?'Starts in '+cdShort(ms):'Starting now'});
  $$('[data-cd-end]').forEach(el=>{const ms=+el.dataset.cdEnd-now;el.textContent=ms>0?'Ends in '+cdShort(ms):'Wrapping up'});
}

/* ---------- PROFILE ---------- */
function renderProfile(id){
  const l=S.by[id];const v=$('#view-profile');
  if(!l){v.innerHTML='<div class="feed-wrap"><div class="empty-res">Listing not found. <a href="#/map">Back to map</a></div></div>';return}
  const c=C(l);const evs=events().filter(e=>e.listing===id||e.venue===id);const posts=allPosts().filter(p=>p.by===id);
  const isFeat=S.spot.featured.some(f=>f.listing===id)||evs.some(e=>e.featured);
  v.innerHTML=`<div class="prof" style="${cvars(l)}">
   <div class="prof-hero" style="background-image:${art('hero-'+l.id,c.color,1400,700)}"><button class="icon-btn prof-back" aria-label="Back" onclick="history.length>1?history.back():location.hash='#/map'">${I.back}</button></div>
   <div class="prof-main">${avatar(l,'prof-av')}
    <h1>${esc(l.name)}</h1>
    <div class="prof-sub"><span class="tag"><i></i>${esc(c.label)}</span><span>${I.pin.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px"')} ${esc(l.hood)}, Providence</span>${isFeat?featBadge():''}</div>
    <p class="prof-blurb">${esc(l.blurb)}</p>
    <div class="prof-actions"><button class="btn btn-primary" data-act="msg" data-id="${id}">${I.msg}Message</button><button class="btn btn-lime" data-act="onmap" data-id="${id}">${I.map}See on map</button><button class="btn btn-ghost" id="followBtn">${LS.get('follow',{})[id]?'Following ✓':'+ Follow'}</button></div>
    <div class="info-grid"><div class="info"><small>Hours</small><b>${esc(l.hours)}</b></div><div class="info"><small>Price</small><b>${esc(l.price||'—')}</b></div><div class="info"><small>Instagram</small><b>@${esc(l.ig)}</b></div><div class="info"><small>Neighborhood</small><b>${esc(l.hood)}</b></div></div>
    <div class="tags">${(l.tags||[]).map(t=>`<span>#${esc(t)}</span>`).join('')}</div>
    ${evs.length?`<h2 class="h-sec">Up<em>coming</em></h2><div class="tl-items" style="--hc:${c.color}">${evs.map(e=>`<div class="ev${e.featured?' is-feat':''}" style="${cvars(l)}"><div class="ea" style="background-image:${art('ev-'+e.id,c.color,240,240)}"></div><div class="eb"><span class="etime">${e.s<=new Date()?'Live now':whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p><div class="erow">${e.featured?featBadge():''}<span class="pill-cd" ${e.s<=new Date()?`data-cd-end="${e.end.getTime()}"`:`data-cd="${e.s.getTime()}"`}></span></div></div></div>`).join('')}</div>`:''}
    <h2 class="h-sec">Gal<em>lery</em></h2><div class="gallery">${[0,1,2,3,4,5,6,7].map(i=>`<div style="background-image:${art(l.id+'-g'+i,i%2?c.color:PAL[(hash(l.id)+i)%6],300,300)}"></div>`).join('')}</div>
    ${posts.length?`<h2 class="h-sec">Recent <em>posts</em></h2>${posts.map(p=>`<div class="info" style="margin-bottom:8px"><small>${ago(p.ts)} ago</small>${esc(p.text)}</div>`).join('')}`:''}
   </div></div>`;
  $('#followBtn').onclick=()=>{const f=LS.get('follow',{});f[id]?delete f[id]:f[id]=1;LS.set('follow',f);$('#followBtn').textContent=f[id]?'Following ✓':'+ Follow';toast(f[id]?`Following ${l.name}`:'Unfollowed')};
  tick();
}
})();
