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
  customer:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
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
I.user='<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
I.warn='<svg viewBox="0 0 24 24"><path d="M12 3 2 21h20zM12 10v5M12 18h.01"/></svg>';
I.edit='<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg>';
I.bookmark='<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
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
  loadUserData();
  seedThreads();
  buildChips();buildComposer();buildMenus();renderAcct();
  $('#menuBtn').onclick=openDrawer;$('#drawerBackdrop').onclick=closeDrawer;$$('[data-menu-close]').forEach(b=>b.onclick=closeDrawer);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
  window.addEventListener('hashchange',route);route();
  setInterval(tick,1000);
}).catch(e=>{console.error(e);document.querySelector('.main').insertAdjacentHTML('afterbegin','<p style="padding:20px">Could not load data.</p>')});

/* ---------- router ---------- */
function route(){
  closeDrawer();
  const h=location.hash.replace(/^#\/?/,'')||'spotlight';const [v,id,sid]=h.split('/');
  const view=['map','feed','messages','spotlight','p','join','signup','login','account'].includes(v)?v:'spotlight';
  if(view==='account'&&!S.me){location.replace('#/login');return}
  const sec={p:'profile',join:'auth',signup:'auth',login:'auth'}[view]||view;
  $$('.view').forEach(x=>x.classList.toggle('on',x.dataset.view===sec));
  $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.tab===view));
  updateMenuActive(view,id);
  if(view!=='spotlight')stopHero();
  if(view==='map')showMap(id);
  else if(view==='feed'){renderFeed();if(id==='compose')setTimeout(()=>{$('#composer').scrollIntoView({block:'center'});$('#postText').focus()},120)}
  else if(view==='join'||view==='login')renderAuth(view);
  else if(view==='signup')renderAuth('signup',id);
  else if(view==='account')renderAccount(id||'',sid||'');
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
  S.L.forEach(l=>makeMarker(l));
  $('#recenter').onclick=()=>S.map.flyTo(PVD,window.innerWidth<900?13:14,{duration:.8});
  $('#mapResults').addEventListener('click',e=>{const c=e.target.closest('.lcard');if(c)select(c.dataset.id,true)});
  applyMapFilter();
}
function makeMarker(l){
  const icon=L.divIcon({className:'',html:`<div class="pin" style="${cvars(l)}">${catIcon(l.cat)}</div>`,iconSize:[38,38],iconAnchor:[19,38],popupAnchor:[0,-36]});
  const m=L.marker([l.lat,l.lng],{icon,title:l.name,riseOnHover:true}).addTo(S.map);
  m.bindPopup(()=>popupHTML(S.by[l.id]),{maxWidth:260,minWidth:260,autoPanPaddingTopLeft:[20,150],autoPanPaddingBottomRight:[20,140]});
  m.on('click',()=>select(l.id,false));
  m.on('popupclose',()=>{if(S.sel===l.id)setSel(null)});
  S.markers[l.id]=m;return m;
}
function popupHTML(l){const c=C(l);return `<div class="pop">
  <div class="pop-art" style="background-image:${art(l.id,c.color,520,220)}"><span class="tag" style="${cvars(l)}"><i></i>${esc(c.short)}</span></div>
  <div class="pop-body"><h3>${esc(l.name)}</h3><p>${esc(l.blurb)}</p>
   <div class="pop-info"><span>${I.pin}${esc(l.hood)}</span><span>${I.clock}${esc(l.hours)}</span>${l.ig?`<span>${I.ig}@${esc(l.ig)}</span>`:''}</div>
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
    const p={id:'u'+Date.now(),by:(S.me&&S.me.listingId)||'me',cat:sel.value||null,text,ts:Date.now(),likes:0,comments:[],art:S.composeArt,img:S.composeImg};
    const ups=LS.get('userPosts',[]);ups.unshift(p);if(!LS.set('userPosts',ups))return;
    $('#postText').value='';S.composeArt=S.composeImg=null;sel.value='';showPreview();renderFeed();toast('Posted to the feed');};
}
function showPreview(){const pv=$('#postPreview');const bg=S.composeImg?`url('${S.composeImg}')`:S.composeArt?art(S.composeArt,PAL[hash(S.composeArt)%6]):null;
  if(!bg){pv.hidden=true;pv.innerHTML='';return}pv.hidden=false;pv.style.backgroundImage=bg;pv.innerHTML=`<button type="button" class="icon-btn" aria-label="Remove">${I.x}</button>`;
  pv.querySelector('button').onclick=()=>{S.composeArt=S.composeImg=null;showPreview()};}
function postAuthor(p){if(p.by==='me')return{name:S.me?S.me.name:'You',me:true,cat:p.cat};const l=S.by[p.by];return l?{name:l.name,l,cat:l.cat}:{name:p.by,cat:null}}
function nameOf(by){return by==='me'?(S.me?S.me.name:'You'):by==='Guest'?'Guest':(S.by[by]?.name||by)}
function composerIdentity(){
  const a=S.me,av=$('#composer .av'),as=$('#composeAs'),l=a&&a.listingId&&S.by[a.listingId];
  if(l){av.className='av';av.style.cssText=cvars(l);av.textContent=initials(l.name);as.innerHTML=`Posting as <b>${esc(l.name)}</b>`}
  else if(a){av.className='av av-me';av.style.cssText='';av.textContent=initials(a.name);as.innerHTML=`Posting as <b>${esc(a.name)}</b>`}
  else{av.className='av av-me';av.style.cssText='';av.textContent='You';as.innerHTML='Posting as <b>Guest</b> · <a class="lnk" href="#/join">Log in</a> to post as your listing'}
  $('#postCat').hidden=!!l;
}
function renderFeed(){
  composerIdentity();
  const likes=LS.get('likes',{}),extra=LS.get('comments',{});
  let posts=allPosts();if(S.feedFilter)posts=posts.filter(p=>postAuthor(p).cat===S.feedFilter);
  $('#posts').innerHTML=posts.length?posts.map(p=>{const a=postAuthor(p);const liked=!!likes[p.id];const cmts=[...(p.comments||[]),...(extra[p.id]||[])];
    const cat=a.cat?S.cat[a.cat]:null;
    const media=p.img?`url('${p.img}')`:(p.art||p.by!=='me')?art(p.art||p.id+p.by,cat?cat.color:'#1A6AFF',800,600):null;
    return `<article class="post" data-id="${p.id}">
      <div class="post-head">${a.me?`<div class="av av-me">${esc(S.me?initials(S.me.name):'You')}</div>`:a.l?avatar(a.l):'<div class="av">?</div>'}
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
  const ue=LS.get('userEvents',[]).filter(e=>S.by[e.listing]).map(e=>({...e,when:{start:e.start}}));
  return S.spot.events.concat(ue).map(e=>{const s=resolveWhen(e.when);const end=new Date(s.getTime()+(e.durationHours||2)*3600e3);return {...e,s,end}}).filter(e=>e.end>now).sort((a,b)=>a.s-b.s);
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
  $('#forYou').innerHTML=forYouHTML();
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
    <div class="prof-sub"><span class="tag"><i></i>${esc(c.label)}</span><span>${I.pin.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px"')} ${esc(l.hood)}, Providence</span>${isFeat?featBadge():''}${S.me&&S.me.listingId===id?'<span class="feat-badge own">Your listing</span>':''}</div>
    <p class="prof-blurb">${esc(l.blurb)}</p>
    <div class="prof-actions"><button class="btn btn-primary" data-act="msg" data-id="${id}">${I.msg}Message</button><button class="btn btn-lime" data-act="onmap" data-id="${id}">${I.map}See on map</button><button class="btn btn-ghost" id="followBtn">${LS.get(FK('follow'),{})[id]?'Following ✓':'+ Follow'}</button><button class="btn btn-ghost" id="saveBtn">${I.bookmark}<span>${LS.get(FK('saved'),{})[id]?'Saved':'Save'}</span></button>${S.me&&S.me.listingId===id?`<a class="btn btn-ghost" href="#/account/edit">${I.edit}Edit profile</a>`:''}</div>
    <div class="info-grid"><div class="info"><small>Hours</small><b>${esc(l.hours)}</b></div><div class="info"><small>Price</small><b>${esc(l.price||'—')}</b></div><div class="info"><small>Instagram</small><b>${l.ig?'@'+esc(l.ig):'—'}</b></div><div class="info"><small>Neighborhood</small><b>${esc(l.hood)}</b></div></div>
    ${(l.extras&&l.extras.length)?`<div class="info-grid extra">${l.extras.map(([k,v])=>`<div class="info"><small>${esc(k)}</small><b>${/^https?:\/\//.test(v)?`<a class="lnk" href="${esc(v)}" target="_blank" rel="noopener">${esc(v.replace(/^https?:\/\//,''))}</a>`:esc(v)}</b></div>`).join('')}</div>`:''}
    <div class="tags">${(l.tags||[]).map(t=>`<span>#${esc(t)}</span>`).join('')}</div>
    ${evs.length?`<h2 class="h-sec">Up<em>coming</em></h2><div class="tl-items" style="--hc:${c.color}">${evs.map(e=>`<div class="ev${e.featured?' is-feat':''}" style="${cvars(l)}"><div class="ea" style="background-image:${art('ev-'+e.id,c.color,240,240)}"></div><div class="eb"><span class="etime">${e.s<=new Date()?'Live now':whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p><div class="erow">${e.featured?featBadge():''}<span class="pill-cd" ${e.s<=new Date()?`data-cd-end="${e.end.getTime()}"`:`data-cd="${e.s.getTime()}"`}></span></div></div></div>`).join('')}</div>`:''}
    <h2 class="h-sec">Gal<em>lery</em></h2><div class="gallery">${[0,1,2,3,4,5,6,7].map(i=>`<div style="background-image:${art(l.id+'-g'+i,i%2?c.color:PAL[(hash(l.id)+i)%6],300,300)}"></div>`).join('')}</div>
    ${posts.length?`<h2 class="h-sec">Recent <em>posts</em></h2>${posts.map(p=>`<div class="info" style="margin-bottom:8px"><small>${ago(p.ts)} ago</small>${esc(p.text)}</div>`).join('')}`:''}
   </div></div>`;
  $('#saveBtn').onclick=()=>{const f=LS.get(FK('saved'),{});f[id]?delete f[id]:f[id]=1;LS.set(FK('saved'),f);$('#saveBtn span').textContent=f[id]?'Saved':'Save';toast(f[id]?'Saved to your spots':'Removed from saved')};
  $('#followBtn').onclick=()=>{const f=LS.get(FK('follow'),{});f[id]?delete f[id]:f[id]=1;LS.set(FK('follow'),f);$('#followBtn').textContent=f[id]?'Following ✓':'+ Follow';toast(f[id]?`Following ${l.name}`:'Unfollowed')};
  tick();
}

/* =====================================================================
   DEMO ACCOUNTS (frontend only, localStorage). Passwords are NEVER read
   into storage. Any password works for a demo account that exists.
   ===================================================================== */
const HOODS={'Fox Point':[41.8208,-71.3992],'Federal Hill':[41.8203,-71.4285],'Downcity':[41.8236,-71.4121],'Olneyville':[41.8192,-71.4462],'Wayland Square':[41.8262,-71.3896],'West End':[41.8112,-71.4296],'Smith Hill':[41.8338,-71.4176],'Valley':[41.8326,-71.4318],'Armory':[41.8148,-71.4372],'Elmwood':[41.8002,-71.4238],'College Hill':[41.8271,-71.4031],'Charles':[41.8497,-71.4152],'Mount Pleasant':[41.8352,-71.4497],'Elmhurst':[41.8448,-71.4382],'South Providence':[41.8004,-71.4126],'Silver Lake':[41.8131,-71.4628],'Washington Park':[41.7852,-71.4058],'Jewelry District':[41.8172,-71.4088],'Blackstone':[41.8372,-71.3858]};
const CATOF={business:'business',artist:'artists',vendor:'vendors',handyman:'handyman',detailer:'detailers',shoes:'shoes',venue:'venues'};
const OPT=(a)=>a;
const TYPES={
  customer:{label:'Customer',color:'#38BDF8',ink:'#111111',icon:'customer',desc:'Explore, follow & message local spots',nameLabel:'Your name',
    fields:[{k:'interests',kind:'chips',label:'Interests: categories to follow',options:'CATS',help:'Powers your “For you” row on Spotlight.'}]},
  business:{label:'Local Business',desc:'Cafés, shops, studios & services',nameLabel:'Business name',
    fields:[{k:'bcat',kind:'select',label:'Business category',options:['Café / Restaurant','Retail shop','Salon / Barber','Studio / Gym','Professional service','Other'],req:1},{k:'hours',kind:'text',label:'Hours',ph:'Mon–Sat 9am–6pm',req:1},{k:'address',kind:'text',label:'Street address',ph:'12 Example St'}]},
  artist:{label:'Artist',desc:'Muralists, DJs, makers & photographers',nameLabel:'Artist / stage name',
    fields:[{k:'medium',kind:'text',label:'Medium / craft',ph:'Murals, ceramics, DJ sets…',req:1},{k:'portfolio',kind:'url',label:'Portfolio link',ph:'https://'},{k:'commissions',kind:'toggle',label:'Commissions open?'}]},
  vendor:{label:'Vendor',desc:'Food trucks, pop-ups & market sellers',nameLabel:'Vendor / shop name',
    fields:[{k:'products',kind:'text',label:'Products',ph:'Candles, arepas, vintage denim…',req:1},{k:'markets',kind:'text',label:'Markets attended',ph:'Blackstone Maker Market, Olneyville…'}]},
  handyman:{label:'Handyman',desc:'Repairs, painting, installs & more',nameLabel:'Business / your name',
    fields:[{k:'services',kind:'chips',label:'Services',options:['Drywall','Painting','Plumbing','Electrical','Assembly','TV mounting','Gutters','Carpentry','Other'],req:1},{k:'area',kind:'text',label:'Service area',ph:'Providence & Cranston'},{k:'licensed',kind:'toggle',label:'Licensed & insured'},{k:'rates',kind:'text',label:'Rates',ph:'$60/hr or by quote'}]},
  detailer:{label:'Detailer',desc:'Car washes, detailing & coatings',nameLabel:'Business name',
    fields:[{k:'packages',kind:'textarea',label:'Packages offered',ph:'Interior reset, Paint correction, Ceramic coating…',req:1},{k:'mobile',kind:'toggle',label:'Mobile service (we come to you)'},{k:'range',kind:'select',label:'Price range',options:['$ (under $100)','$$ ($100–250)','$$$ ($250+)']}]},
  shoes:{label:'Shoe Cleaner',desc:'Sneaker cleaning & restoration',nameLabel:'Shop name',
    fields:[{k:'services',kind:'chips',label:'Services',options:['Cleaning','Sole swap','Repaint / customs','Crease removal','Suede & leather care','Restoration'],req:1},{k:'turnaround',kind:'select',label:'Turnaround',options:['Same day','1–3 days','3–5 days','1–2 weeks']},{k:'dropoff',kind:'chips',label:'Drop-off options',options:['Drop-off','Mail-in','Pickup & delivery']}]},
  venue:{label:'Venue',desc:'Stages, galleries & event spaces',nameLabel:'Venue name',
    fields:[{k:'capacity',kind:'number',label:'Capacity',ph:'150',req:1},{k:'events',kind:'chips',label:'Event types',options:['Concerts','Markets','Weddings','Gallery shows','Private parties','Workshops'],req:1},{k:'booking',kind:'text',label:'Booking contact',ph:'bookings@yourvenue.example'},{k:'amenities',kind:'chips',label:'Amenities',options:['Sound system','Stage','Bar','Kitchen','Parking','Wheelchair accessible','Outdoor space','Rooftop']}]}
};
function initTypes(){Object.keys(CATOF).forEach(t=>{const c=S.cat[CATOF[t]]||{};TYPES[t].cat=CATOF[t];TYPES[t].color=c.color;TYPES[t].ink=c.ink;TYPES[t].icon=CATOF[t]})}
const tvars=t=>`--c:${t.color};--ink:${t.ink}`;
const DEMOS={
  customer:{name:'Casey Rivera',hood:'Fox Point',bio:'Sneakerhead, mural chaser and live-music regular.',ig:'caseyrivera.example',fields:{interests:['artists','shoes','venues']},follow:['mara-okafor','sole-revival'],saved:['foundry-room','arepa-wagon','halfmoon']},
  business:{listing:'halfmoon',fields:{bcat:'Café / Restaurant',hours:'Daily 7am–3pm',address:'12 Wickenden St (example)'}},
  artist:{listing:'mara-okafor',fields:{medium:'Murals & portraits',portfolio:'https://example.com/mara',commissions:true}},
  vendor:{listing:'arepa-wagon',fields:{products:'Arepas, cachapas, papelón con limón',markets:'Olneyville Night Market, Blackstone Maker Market'}},
  handyman:{listing:'two-hands',fields:{services:['Drywall','Painting','Assembly'],area:'Providence & Cranston',licensed:true,rates:'$60–85/hr'}},
  detailer:{listing:'mirror-finish',fields:{packages:'Interior reset, Paint correction, Pet-hair rescue',mobile:true,range:'$$ ($100–250)'}},
  shoes:{listing:'sole-revival',fields:{services:['Cleaning','Sole swap','Repaint / customs'],turnaround:'3–5 days',dropoff:['Drop-off','Mail-in']}},
  venue:{listing:'foundry-room',fields:{capacity:'250',events:['Concerts','Markets'],booking:'book@foundryroom.example',amenities:['Sound system','Stage','Bar']}}
};
const demoEmail=t=>`demo.${t}@movinlocal.example`;
const isBiz=t=>t!=='customer';
const accounts=()=>LS.get('accounts',{});
const FK=n=>n+':'+(S.me?S.me.email:'guest');
const NEEDED_TYPES=Object.keys(TYPES);
function acctAvatar(a,cls=''){
  const l=a.listingId&&S.by[a.listingId];if(l)return avatar(l,cls);
  const t=TYPES[a.type];return `<div class="av ${cls}" style="${tvars(t)};${a.type==='customer'?'background:linear-gradient(135deg,#38BDF8,#7C5CFF);color:#fff':''}">${esc(initials(a.name)||'?')}</div>`}
function loadUserData(){
  initTypes();
  const ld=LS.get('listingData',{});
  Object.values(ld).forEach(l=>upsertListing(l,true));
  const em=LS.get('session',null);const a=em&&accounts()[em];S.me=a||null;
}
function upsertListing(l,boot){
  if(S.by[l.id]){Object.assign(S.by[l.id],l)}else{S.L.push(l);S.by[l.id]=l}
  if(boot||!S.map)return;
  if(S.markers[l.id]){S.markers[l.id].remove();delete S.markers[l.id]}
  makeMarker(S.by[l.id]);applyMapFilter(false);
}
function saveListing(l){const ld=LS.get('listingData',{});ld[l.id]=l;LS.set('listingData',ld);upsertListing(l)}
function listify(v){return Array.isArray(v)?v:String(v||'').split(/[,;]+/).map(s=>s.trim()).filter(Boolean)}
function deriveListing(a,base){
  const f=a.fields||{},yn=v=>v?'Yes':'No';let hours='Contact for hours',price='—',tags=[],extras=[];
  switch(a.type){
    case'business':hours=f.hours||hours;tags=[f.bcat];extras=[['Category',f.bcat],['Address',f.address]];break;
    case'artist':hours=f.commissions?'Commissions open':'Commissions closed';price='Quote';tags=[f.medium];extras=[['Medium',f.medium],['Portfolio',f.portfolio],['Commissions',f.commissions?'Open':'Closed']];break;
    case'vendor':hours='Find us at markets';price='$';tags=listify(f.products).slice(0,4);extras=[['Products',f.products],['Markets attended',f.markets]];break;
    case'handyman':hours='By appointment';price=f.rates||'Quote';tags=listify(f.services).slice(0,4);extras=[['Services',listify(f.services).join(', ')],['Service area',f.area],['Licensed & insured',yn(f.licensed)],['Rates',f.rates]];break;
    case'detailer':hours='By appointment';price=(f.range||'').split(' ')[0]||'$$';tags=[f.mobile?'mobile':'shop', 'detailing'];extras=[['Packages',f.packages],['Mobile service',yn(f.mobile)],['Price range',f.range]];break;
    case'shoes':hours=f.turnaround?'Turnaround: '+f.turnaround:'Ask for details';price='$$';tags=listify(f.services).slice(0,4).map(s=>s.toLowerCase());extras=[['Services',listify(f.services).join(', ')],['Turnaround',f.turnaround],['Drop-off options',listify(f.dropoff).join(', ')]];break;
    case'venue':hours='Event nights';price='Rental';tags=listify(f.events).slice(0,3).map(s=>s.toLowerCase());if(f.capacity)tags.push(f.capacity+' cap');extras=[['Capacity',f.capacity],['Event types',listify(f.events).join(', ')],['Booking contact',f.booking],['Amenities',listify(f.amenities).join(', ')]];break;
  }
  const id=base?.id||('u-'+a.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,24)+'-'+Date.now().toString(36));
  return {id,name:a.name,cat:CATOF[a.type],hood:a.hood,lat:a.lat??base?.lat,lng:a.lng??base?.lng,blurb:a.bio||`${TYPES[a.type].label} in ${a.hood}.`,hours,tags:tags.filter(Boolean).map(s=>String(s).toLowerCase()),ig:(a.ig||'').replace(/^@/,''),price,extras:extras.filter(x=>x[1]),owner:a.email,mine:true};
}
function setSession(email){LS.set('session',email);S.me=email?accounts()[email]:null;renderAcct();if(S.map)S.map.closePopup()}
function renderAcct(){
  const a=S.me;
  $$('[data-acct]').forEach(el=>{el.innerHTML=a?`<a class="acct-card" href="#/account">${acctAvatar(a)}<span class="ac-txt"><b>${esc(a.name)}</b><small>${esc(TYPES[a.type].label)} · Demo</small></span>${I.next}</a><div class="acct-links"><button data-do="switch">Switch account</button><button data-do="logout">Log out</button></div>`
    :`<a class="acct-join" href="#/join"><span>${I.user}Sign up / Log in</span></a>`});
  const t=$('#topAcct');if(t){t.innerHTML=a?acctAvatar(a):I.user;t.setAttribute('href',a?'#/account':'#/join');t.setAttribute('aria-label',a?'My account':'Sign up or log in');t.classList.toggle('has-av',!!a)}
}
function ensureDemo(type){
  const em=demoEmail(type),all=accounts();if(all[em])return all[em];
  const d=DEMOS[type];let a;
  if(type==='customer'){a={email:em,type,name:d.name,hood:d.hood,ig:d.ig,bio:d.bio,fields:d.fields,created:Date.now(),demo:true};
    const fo=LS.get('follow:'+em,{});d.follow.forEach(x=>fo[x]=1);LS.set('follow:'+em,fo);const sv=LS.get('saved:'+em,{});d.saved.forEach(x=>sv[x]=1);LS.set('saved:'+em,sv)}
  else{const l=S.by[d.listing];a={email:em,type,name:l.name,hood:l.hood,ig:l.ig,bio:l.blurb,fields:d.fields,listingId:l.id,created:Date.now(),demo:true};
    saveListing({...l,extras:deriveListing({...a,lat:l.lat,lng:l.lng},l).extras,owner:em,mine:true})}
  all[em]=a;LS.set('accounts',all);return a;
}
function loginAs(email){setSession(email);toast(`Logged in as ${S.me.name}`);if(location.hash==='#/account')route();else location.hash='#/account'}

/* ---------- auth screens ---------- */
const personIcon=ICONS.customer;
function demoButtons(cls=''){return `<div class="demo-grid ${cls}">${NEEDED_TYPES.map(t=>{const T=TYPES[t];return `<button type="button" class="demo-btn" data-demo="${t}" style="${tvars(T)}"><span class="mc-ico">${catIcon(T.icon)}</span><span>${esc(T.label)}</span></button>`}).join('')}</div>`}
function renderAuth(kind,type){
  const v=$('#view-auth');
  if(kind==='join'){
    v.innerHTML=`<div class="auth-wrap"><div class="join-card">
      <div class="brand-mark big">M</div>
      <h1 class="h-display">Join <em>Movin' Local</em></h1>
      <p class="lead">One place for Providence artists, vendors, venues, handymen, detailers, shoe cleaners and the neighbors who hire them.</p>
      <div class="join-actions"><a class="btn btn-primary btn-lg" href="#/signup">Create an account</a><a class="btn btn-ghost btn-lg" href="#/login">Log in</a></div>
      <div class="perks"><div><b>Get on the map</b><span>Your pin, hours and profile in front of locals.</span></div><div><b>Post &amp; promote</b><span>Share drops and events on the feed and Spotlight.</span></div><div><b>Get messages</b><span>Customers reach you straight from the map.</span></div></div>
      <div class="demo-note">Demo accounts only. Nothing is sent anywhere, and data stays in this browser.</div>
      <div class="auth-sub">Or jump in with a demo account</div>${demoButtons()}
    </div></div>`;return}
  if(kind==='login'){
    v.innerHTML=`<div class="auth-wrap narrow"><div class="auth-card">
      <h1 class="h-display">Log <em>in</em></h1>
      <div class="demo-banner">${I.warn}<div><b>Demo login: don't use a real password.</b><span>Passwords are never stored. Any password works for a demo account that exists.</span></div></div>
      <form id="loginForm" novalidate>
        <label class="fld"><span>Email</span><input id="lgEmail" type="email" autocomplete="off" placeholder="you@example.com"></label>
        <label class="fld"><span>Password</span><input id="lgPass" type="password" autocomplete="new-password" placeholder="Anything, e.g. demo"></label>
        <div class="form-err" id="lgErr" hidden></div>
        <button class="btn btn-primary btn-lg" type="submit">Log in</button>
      </form>
      <div class="auth-sub">Try a demo account</div>${demoButtons()}
      <p class="muted small">New here? <a class="lnk" href="#/signup">Create an account</a></p>
    </div></div>`;
    $('#loginForm').onsubmit=e=>{e.preventDefault();const em=$('#lgEmail').value.trim().toLowerCase(),pw=$('#lgPass').value;const err=$('#lgErr');
      const all=accounts();const isDemoEmail=NEEDED_TYPES.some(t=>demoEmail(t)===em);
      if(!em){err.textContent='Enter your email.';err.hidden=false;return}
      if(!pw){err.textContent='Enter any password (it isn\'t stored).';err.hidden=false;return}
      $('#lgPass').value='';
      if(all[em])return loginAs(em);
      if(isDemoEmail){return loginAs(ensureDemo(NEEDED_TYPES.find(t=>demoEmail(t)===em)).email)}
      err.innerHTML='No demo account with that email yet. <a class="lnk" href="#/signup">Sign up</a> or use a demo account below.';err.hidden=false};
    return}
  if(kind==='signup'&&!type){
    v.innerHTML=`<div class="auth-wrap"><div class="steps"><span class="on">1 Profile type</span><i></i><span>2 Your details</span></div>
      <h1 class="h-display">Who are <em>you?</em></h1><p class="lead">Pick the profile that fits. You can browse as a customer for free, or put your business on the map.</p>
      <div class="type-grid">${NEEDED_TYPES.map(t=>{const T=TYPES[t];return `<a class="type-card" href="#/signup/${t}" style="${tvars(T)}"><span class="tc-ico">${catIcon(T.icon)}</span><b>${esc(T.label)}</b><small>${esc(T.desc)}</small><span class="tc-go">${I.next}</span></a>`}).join('')}</div>
      <p class="muted small center">Already have a demo account? <a class="lnk" href="#/login">Log in</a></p></div>`;return}
  if(kind==='signup'&&TYPES[type]){
    v.innerHTML=`<div class="auth-wrap narrow"><div class="steps"><a href="#/signup">1 Profile type</a><i></i><span class="on">2 Your details</span></div><div id="formHost"></div></div>`;
    renderForm($('#formHost'),type,null);return}
  location.hash='#/signup';
}
function fieldHTML(f,val,type){
  const id='f_'+f.k,req=f.req?'<em class="req">*</em>':'';
  if(f.kind==='toggle')return `<label class="toggle-row"><input type="checkbox" name="${f.k}" ${val?'checked':''}><span class="sw"></span><span>${esc(f.label)}</span></label>`;
  if(f.kind==='chips'){const opts=f.options==='CATS'?S.cats.map(c=>[c.id,c.label,c.color]):f.options.map(o=>[o,o]);const sel=listify(val);
    return `<div class="fld"><span>${esc(f.label)}${req}</span><div class="chipset" data-k="${f.k}">${opts.map(([v,l,c])=>`<label class="cchip" ${c?`style="--c:${c}"`:''}><input type="checkbox" value="${esc(v)}" ${sel.includes(v)?'checked':''}><span>${esc(l)}</span></label>`).join('')}</div>${f.help?`<small class="muted">${esc(f.help)}</small>`:''}</div>`}
  if(f.kind==='select')return `<label class="fld"><span>${esc(f.label)}${req}</span><select name="${f.k}"><option value="">Select…</option>${f.options.map(o=>`<option ${o===val?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
  if(f.kind==='textarea')return `<label class="fld"><span>${esc(f.label)}${req}</span><textarea name="${f.k}" rows="3" placeholder="${esc(f.ph||'')}">${esc(val||'')}</textarea></label>`;
  return `<label class="fld"><span>${esc(f.label)}${req}</span><input name="${f.k}" type="${f.kind}" value="${esc(val??'')}" placeholder="${esc(f.ph||'')}" ${f.kind==='number'?'min="1" inputmode="numeric"':''}></label>`;
}
function renderForm(host,type,acct){
  const T=TYPES[type],editing=!!acct,biz=isBiz(type);const f0=acct?.fields||{};
  const l=acct?.listingId&&S.by[acct.listingId];
  host.innerHTML=`<div class="form-head" style="${tvars(T)}"><span class="tc-ico">${catIcon(T.icon)}</span><div><span class="tag"><i></i>${esc(T.label)}</span><h1 class="h-display">${editing?'Edit <em>profile</em>':'Your <em>details</em>'}</h1></div></div>
   ${editing?'':`<div class="demo-banner soft">${I.warn}<div><b>Demo sign-up.</b><span>No password is collected or stored. Everything stays in this browser.</span></div></div>`}
   <form id="acctForm" class="acct-form" novalidate>
    <div class="form-sec"><h3>The basics</h3>
     <label class="fld"><span>${esc(T.nameLabel)}<em class="req">*</em></span><input name="name" value="${esc(acct?.name||'')}" placeholder="${biz?'Name people will see':'Your first name'}" maxlength="60"></label>
     <label class="fld"><span>Email<em class="req">*</em></span><input name="email" type="email" value="${esc(acct?.email||'')}" ${editing?'readonly':''} placeholder="you@example.com" autocomplete="off"></label>
     <label class="fld"><span>Neighborhood<em class="req">*</em></span><select name="hood"><option value="">Select…</option>${Object.keys(HOODS).sort().map(h=>`<option ${acct?.hood===h?'selected':''}>${esc(h)}</option>`).join('')}</select></label>
     <label class="fld"><span>Instagram <small>(optional)</small></span><input name="ig" value="${esc(acct?.ig||'')}" placeholder="@yourhandle" autocomplete="off"></label>
     <label class="fld"><span>Bio</span><textarea name="bio" rows="3" maxlength="240" placeholder="${biz?'One or two lines about what you do.':'Tell locals what you\'re into.'}">${esc(acct?.bio||'')}</textarea></label>
    </div>
    <div class="form-sec"><h3>${esc(T.label)} details</h3>${T.fields.map(f=>fieldHTML(f,f0[f.k],type)).join('')}</div>
    ${biz?`<div class="form-sec"><h3>Your pin on the map</h3><p class="muted small" id="pickHelp">Choose a neighborhood, then tap the map or drag the pin to the exact spot.</p><div id="pickMap" class="pick-map"></div><div class="muted small" id="pickCoords"></div></div>`:''}
    <div class="form-err" id="formErr" hidden></div>
    <div class="form-actions">${editing?`<a class="btn btn-ghost" href="#/account">Cancel</a>`:`<a class="btn btn-ghost" href="#/signup">Back</a>`}<button class="btn btn-primary btn-lg" type="submit">${editing?'Save changes':'Create my account'}</button></div>
   </form>`;
  const form=$('#acctForm');
  if(biz){
    const start=acct?.listingId&&l?[l.lat,l.lng]:null;initPick(start,form.hood.value,!!start);
    form.hood.onchange=()=>{if(HOODS[form.hood.value]){if(!S.pick.touched)setPick(HOODS[form.hood.value],true);else S.pick.map.panTo(HOODS[form.hood.value])}};
  }
  form.onsubmit=e=>{e.preventDefault();submitForm(form,type,acct)};
}
function initPick(start,hood,touched){
  if(S.pick&&S.pick.map)S.pick.map.remove();
  const ctr=start||HOODS[hood]||PVD;
  const map=L.map('pickMap',{zoomControl:true,attributionControl:true}).setView(ctr,start?15:14);map.attributionControl.setPrefix(false);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'tiles-dark',attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  const icon=L.divIcon({className:'',html:`<div class="pin sel" style="--c:#D7F23A;--ink:#111">${catIcon('business')}</div>`,iconSize:[38,38],iconAnchor:[19,38]});
  const mk=L.marker(ctr,{icon,draggable:true}).addTo(map);
  S.pick={map,mk,touched:!!touched,lat:ctr[0],lng:ctr[1],set:!!(start||HOODS[hood])};
  const upd=()=>{const p=mk.getLatLng();S.pick.lat=+p.lat.toFixed(5);S.pick.lng=+p.lng.toFixed(5);S.pick.set=true;$('#pickCoords').textContent=`Pin set at ${S.pick.lat}, ${S.pick.lng}`};
  mk.on('dragend',()=>{S.pick.touched=true;upd()});
  map.on('click',e=>{S.pick.touched=true;mk.setLatLng(e.latlng);upd()});
  if(S.pick.set)upd();else $('#pickCoords').textContent='Pick a neighborhood to place your pin.';
  setTimeout(()=>map.invalidateSize(),120);
}
function setPick(ll,fly){const p=S.pick;p.mk.setLatLng(ll);p.lat=+ll[0].toFixed(5);p.lng=+ll[1].toFixed(5);p.set=true;p.map.flyTo(ll,15,{duration:.5});$('#pickCoords').textContent=`Pin set at ${p.lat}, ${p.lng}`}
function submitForm(form,type,acct){
  const T=TYPES[type],err=$('#formErr'),editing=!!acct;const fail=m=>{err.textContent=m;err.hidden=false;err.scrollIntoView({block:'center',behavior:'smooth'})};
  const g=n=>(form.elements[n]?.value||'').trim();
  const name=g('name'),email=g('email').toLowerCase(),hood=g('hood');
  if(!name)return fail(`Please enter your ${T.nameLabel.toLowerCase()}.`);
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return fail('Enter a valid email address.');
  if(!hood)return fail('Pick your neighborhood.');
  if(!editing&&accounts()[email])return fail('That email already has a demo account. Log in instead.');
  const fields={};
  for(const f of T.fields){let v;
    if(f.kind==='toggle')v=form.elements[f.k].checked;
    else if(f.kind==='chips')v=$$(`.chipset[data-k="${f.k}"] input:checked`,form).map(i=>i.value);
    else v=g(f.k);
    if(f.req&&(Array.isArray(v)?!v.length:!v))return fail(`Please fill in: ${f.label.replace(/:.*/,'')}.`);
    if(f.kind==='url'&&v&&!/^https?:\/\//i.test(v))v='https://'+v;
    fields[f.k]=v}
  const a={...(acct||{}),email,type,name,hood,ig:g('ig').replace(/^@/,''),bio:g('bio'),fields,created:acct?.created||Date.now()};
  if(isBiz(type)){
    if(!S.pick?.set)return fail('Drop your pin on the map.');
    a.lat=S.pick.lat;a.lng=S.pick.lng;
    const base=acct?.listingId?S.by[acct.listingId]:null;
    const l=deriveListing(a,base);a.listingId=l.id;saveListing(l);
    if(S.pick.map){S.pick.map.remove();S.pick=null}
    buildMenus();updateMenuActive('x');
  }
  const all=accounts();all[email]=a;LS.set('accounts',all);
  if(editing){S.me=a;renderAcct();toast('Profile saved');location.hash='#/account'}
  else{setSession(email);toast(isBiz(type)?`Welcome! ${name} is on the map`:`Welcome, ${name}!`);location.hash='#/account'}
}

/* ---------- dashboard ---------- */
const dnum=(id,k,lo,hi)=>lo+hash(id+k)%(hi-lo+1);
function bizInbox(id){
  const all=LS.get('bizinbox',{});if(all[id])return all;
  const l=S.by[id],now=Date.now();
  const first={artists:'Hi! Do you take commissions? I have a wall in Olneyville.',venues:'Is your space available for a 100-person showcase in March?',detailers:'How much for an interior deep clean on an SUV?',shoes:'Can you un-yellow soles on white Air Force 1s?',handyman:'Can you patch a hole in drywall this week?',vendors:'Will you be at the market this Saturday?',business:'Are you open tomorrow? And do you take cards?'}[l.cat]||'Hi! Are you taking new customers?';
  all[id]=[{id:'t1',name:'Jordan P.',unread:1,msgs:[{f:'them',t:first,ts:now-2*3600e3}]},{id:'t2',name:'Alex R.',unread:1,msgs:[{f:'them',t:'Saw you on the Movin\' Local map. Love what you do! Can I get some pricing info?',ts:now-26*3600e3}]},{id:'t3',name:'Sam T.',unread:0,msgs:[{f:'them',t:'Thanks again, see you Saturday!',ts:now-3*86400e3}]}];
  LS.set('bizinbox',all);return all;
}
function myEvents(id){return events().filter(e=>e.listing===id||e.venue===id)}
function statsHTML(l){
  const id=l.id,bars=[...Array(7)].map((_,i)=>dnum(id,'b'+i,25,100));
  const cell=(n,lab)=>`<div class="stat"><b>${n}</b><small>${lab}</small></div>`;
  return `<div class="stats-wrap"><div class="stats">${cell(dnum(id,'v',180,950),'Profile views')}${cell(dnum(id,'m',60,420),'Map taps')}${cell(dnum(id,'f',12,140),'Followers')}${cell(dnum(id,'i',3,40),'Inquiries')}</div>
   <div class="spark" aria-hidden="true">${bars.map(h=>`<i style="height:${h}%"></i>`).join('')}</div><small class="muted">Last 7 days · <b>Example numbers</b>, not real analytics</small></div>`;
}
function renderAccount(sub,sid){
  const a=S.me;if(!a){location.replace('#/login');return}
  const v=$('#view-account'),T=TYPES[a.type],l=a.listingId&&S.by[a.listingId];
  const head=`<div class="acct-head" style="${tvars(T)}">${acctAvatar(a,'prof-av')}<div class="ah-txt"><span class="tag"><i></i>${esc(T.label)}</span><h1>${esc(a.name)}</h1><small>${esc(a.email)} · ${a.demo?'Demo account':'Demo sign-up'}</small></div>
    <div class="ah-actions"><button class="btn btn-ghost" data-do="switch">Switch</button><button class="btn btn-ghost" data-do="logout">Log out</button></div></div>`;
  const back=`<a class="back-link" href="#/account">${I.back}Dashboard</a>`;
  let body='';
  if(sub==='edit'){v.innerHTML=`<div class="dash"><div class="auth-wrap narrow flush">${back}<div id="formHost"></div></div></div>`;renderForm($('#formHost'),a.type,a);return}
  if(sub==='event'&&l){
    const dmin=new Date(),dmax=new Date(Date.now()+7*86400e3),iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
    v.innerHTML=`<div class="dash"><div class="auth-wrap narrow flush">${back}<h1 class="h-display">Create <em>event</em></h1><p class="muted">Events in the next 7 days appear on the Spotlight timeline and your profile.</p>
     <form id="evForm" class="acct-form" novalidate><div class="form-sec">
      <label class="fld"><span>Event title<em class="req">*</em></span><input name="title" maxlength="60" placeholder="Pop-up sale, live set, open studio…"></label>
      <div class="two"><label class="fld"><span>Date<em class="req">*</em></span><input name="date" type="date" min="${iso(dmin)}" max="${iso(dmax)}" value="${iso(dmin)}"></label><label class="fld"><span>Start time<em class="req">*</em></span><input name="time" type="time" value="19:00"></label></div>
      <label class="fld"><span>Length</span><select name="dur"><option value="1">1 hour</option><option value="2" selected>2 hours</option><option value="3">3 hours</option><option value="4">4 hours</option><option value="6">6 hours</option></select></label>
      <label class="fld"><span>Details</span><textarea name="blurb" rows="3" maxlength="200" placeholder="What should people know?"></textarea></label>
      <div class="form-err" id="evErr" hidden></div>
      <div class="form-actions"><a class="btn btn-ghost" href="#/account">Cancel</a><button class="btn btn-primary btn-lg">Publish event</button></div></div></form></div></div>`;
    $('#evForm').onsubmit=e=>{e.preventDefault();const f=e.target,er=$('#evErr');const title=f.title.value.trim();if(!title||!f.date.value||!f.time.value){er.textContent='Add a title, date and time.';er.hidden=false;return}
      const st=new Date(f.date.value+'T'+f.time.value);if(isNaN(st)){er.textContent='That date looks off.';er.hidden=false;return}
      const ue=LS.get('userEvents',[]);ue.push({id:'ue'+Date.now(),listing:l.id,title,start:st.toISOString(),durationHours:+f.dur.value,blurb:f.blurb.value.trim()||'Details coming soon.',featured:false,mine:true});LS.set('userEvents',ue);toast('Event published to Spotlight');location.hash='#/account'};return}
  if(sub==='inbox'&&l){
    const all=bizInbox(l.id),ths=all[l.id];const cur=ths.find(t=>t.id===sid);
    const list=`<div class="bi-list">${ths.map(t=>`<a class="trow${t.unread?' unread':''}${cur&&cur.id===t.id?' on':''}" href="#/account/inbox/${t.id}"><div class="av" style="background:#2a2a38;color:#fff">${esc(initials(t.name))}</div><div class="mid"><b>${esc(t.name)}</b><p>${esc(t.msgs.at(-1).t)}</p></div><time>${ago(t.msgs.at(-1).ts)}</time>${t.unread?'<span class="udot"></span>':''}</a>`).join('')}</div>`;
    let pane=`<div class="bi-pane empty"><p class="muted">Select a conversation.</p></div>`;
    if(cur){cur.unread=0;LS.set('bizinbox',all);pane=`<div class="bi-pane"><div class="bi-thread">${cur.msgs.map(m=>`<div class="bub ${m.f==='me'?'me':'them'}">${esc(m.t)}</div>`).join('')}</div><form class="th-form" id="biReply"><input placeholder="Reply to ${esc(cur.name)}…" maxlength="400" autocomplete="off"><button class="btn btn-primary" aria-label="Send">${I.send}</button></form></div>`}
    v.innerHTML=`<div class="dash"><div class="auth-wrap flush">${back}<h1 class="h-display">Customer <em>messages</em></h1><p class="muted small">Example customers, for the prototype. Real inquiries need a backend.</p><div class="bi ${cur?'open':''}">${list}${pane}</div></div></div>`;
    const f=$('#biReply');if(f)f.onsubmit=e=>{e.preventDefault();const inp=f.querySelector('input'),t=inp.value.trim();if(!t)return;cur.msgs.push({f:'me',t,ts:Date.now()});LS.set('bizinbox',all);renderAccount('inbox',cur.id);
      setTimeout(()=>{const a2=LS.get('bizinbox',{});const c2=a2[l.id].find(x=>x.id===cur.id);c2.msgs.push({f:'them',t:'Thank you! 🙏 That works for me.',ts:Date.now()});LS.set('bizinbox',a2);if(/#\/account\/inbox/.test(location.hash))renderAccount('inbox',cur.id)},1600)};
    return}
  if(isBiz(a.type)&&l){
    const evs=myEvents(l.id),posts=allPosts().filter(p=>p.by===l.id).slice(0,3),ib=bizInbox(l.id)[l.id],unread=ib.filter(t=>t.unread).length;
    const tile=(href,ico,t,s,badge)=>`<a class="dtile" href="${href}"><span class="dt-ico">${ico}</span><b>${t}</b><small>${s}</small>${badge?`<i class="badge">${badge}</i>`:''}</a>`;
    body=`<div class="dtiles">${tile('#/account/edit',I.edit,'Edit profile','Details, hours, pin')}${tile('#/p/'+l.id,I.user,'My public profile','What customers see')}${tile('#/feed/compose',I.chat,'Create post','Post to the feed as '+esc(l.name))}${tile('#/account/event',I.cal,'Create event','Show up on Spotlight')}${tile('#/account/inbox',I.msg,'Customer messages',ib.length+' conversations',unread||'')}${tile('#/map/'+l.id,I.map,'See my pin','Open the map')}</div>
     <h2 class="h-sec">My listing <em>preview</em></h2>
     <div class="listing-prev" style="${cvars(l)}"><div class="lp-art" style="background-image:${art(l.id,C(l).color,600,260)}"><span class="tag"><i></i>${esc(C(l).short)}</span><span class="feat-badge own">Your listing</span></div><div class="lp-body"><h3>${esc(l.name)}</h3><p>${esc(l.blurb)}</p><div class="pop-info"><span>${I.pin}${esc(l.hood)}</span><span>${I.clock}${esc(l.hours)}</span>${l.ig?`<span>${I.ig}@${esc(l.ig)}</span>`:''}</div><div class="pop-actions"><a class="btn btn-lime" href="#/p/${l.id}">View public profile</a><a class="btn btn-ghost" href="#/map/${l.id}">See on map</a></div></div></div>
     <h2 class="h-sec">Your <em>stats</em></h2>${statsHTML(l)}
     <h2 class="h-sec">Upcoming <em>events</em></h2>${evs.length?`<div class="tl-items" style="--hc:${C(l).color}">${evs.map(e=>`<div class="ev" style="${cvars(l)}"><div class="eb"><span class="etime">${e.s<=new Date()?'Live now':whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p>${e.mine?`<button class="mini-map" data-do="delev" data-id="${e.id}">Remove</button>`:''}</div></div>`).join('')}</div>`:`<div class="empty-res">No events yet. <a class="lnk" href="#/account/event">Create one</a> and it shows on Spotlight.</div>`}
     <h2 class="h-sec">Recent <em>posts</em></h2>${posts.length?posts.map(p=>`<div class="info" style="margin-bottom:8px"><small>${ago(p.ts)} ago</small>${esc(p.text)}</div>`).join(''):`<div class="empty-res">No posts yet. <a class="lnk" href="#/feed/compose">Write your first one</a>.</div>`}`;
  }else{
    const fo=Object.keys(LS.get(FK('follow'),{})).filter(x=>S.by[x]),sv=Object.keys(LS.get(FK('saved'),{})).filter(x=>S.by[x]),th=threads(),tids=Object.keys(th).filter(k=>S.by[k]&&th[k].msgs.length).sort((x,y)=>th[y].msgs.at(-1).ts-th[x].msgs.at(-1).ts);
    const mini=ids=>ids.length?`<div class="mini-grid">${ids.map(id=>{const x=S.by[id];return `<div class="lcard flat" data-act="prof" data-id="${id}" style="${cvars(x)}"><div class="thumb" style="background-image:${art(id,C(x).color,200,200)}"></div><div class="meta"><span class="tag"><i></i>${esc(C(x).short)} · ${esc(x.hood)}</span><h4>${esc(x.name)}</h4><button class="mini-map" data-act="onmap" data-id="${id}">${I.map}See on map</button></div></div>`}).join('')}</div>`:'';
    const ints=listify(a.fields.interests);
    body=`<div class="dtiles three"><a class="dtile" href="#/spotlight"><span class="dt-ico">${I.star}</span><b>For you</b><small>${ints.length?ints.length+' interests':'Pick interests'}</small></a><a class="dtile" href="#/map"><span class="dt-ico">${I.map}</span><b>Explore the map</b><small>${S.L.length} listings</small></a><a class="dtile" href="#/account/edit"><span class="dt-ico">${I.edit}</span><b>Edit profile</b><small>Name, interests</small></a></div>
     <h2 class="h-sec">My <em>interests</em></h2><div class="tags">${ints.length?ints.map(i=>`<span>${esc(S.cat[i]?.label||i)}</span>`).join(''):'<span>None yet</span>'}</div>
     <h2 class="h-sec">Following <em>(${fo.length})</em></h2>${fo.length?mini(fo):`<div class="empty-res">You're not following anyone yet. Open any profile and tap “+ Follow”.</div>`}
     <h2 class="h-sec">Saved <em>spots (${sv.length})</em></h2>${sv.length?mini(sv):`<div class="empty-res">Nothing saved yet. Tap “Save” on a profile.</div>`}
     <h2 class="h-sec">My <em>messages</em></h2>${tids.length?`<div class="threads">${tids.slice(0,5).map(k=>{const x=S.by[k],last=th[k].msgs.at(-1);return `<a class="trow${th[k].unread?' unread':''}" href="#/messages/${k}">${avatar(x)}<div class="mid"><b>${esc(x.name)}</b><p>${last.f==='me'?'You: ':''}${esc(last.t)}</p></div><time>${ago(last.ts)}</time></a>`}).join('')}</div>`:`<div class="empty-res">No conversations yet.</div>`}`;
  }
  v.innerHTML=`<div class="dash"><div class="auth-wrap flush">${head}${body}<p class="muted small center">Prototype: accounts, posts and messages live only in this browser.</p></div></div>`;
  tick();
}
function openSwitch(){
  const all=Object.values(accounts());const sh=$('#acctSheet');
  $('#acctList').innerHTML=all.map(a=>`<div class="trow${S.me&&S.me.email===a.email?' on':''}" data-email="${esc(a.email)}">${acctAvatar(a)}<div class="mid"><b>${esc(a.name)}</b><p>${esc(TYPES[a.type].label)} · ${esc(a.email)}</p></div>${S.me&&S.me.email===a.email?'<span class="mc-count">Active</span>':''}</div>`).join('')||'<div class="empty-res">No accounts yet.</div>';
  sh.hidden=false;
}
document.addEventListener('click',e=>{
  const d=e.target.closest('[data-do]');
  if(d){const act=d.dataset.do;closeDrawer();
    if(act==='logout'){setSession(null);toast('Logged out');if(location.hash.startsWith('#/account'))location.hash='#/spotlight';else route()}
    else if(act==='switch')openSwitch();
    else if(act==='delev'){const ue=LS.get('userEvents',[]).filter(x=>x.id!==d.dataset.id);LS.set('userEvents',ue);toast('Event removed');renderAccount('');}
    return}
  const dm=e.target.closest('[data-demo]');
  if(dm){const t=dm.dataset.demo;const em=$('#lgEmail');if(em){em.value=demoEmail(t);$('#lgPass').value='demo-password'}
    const a=ensureDemo(t);setTimeout(()=>{if($('#lgPass'))$('#lgPass').value='';loginAs(a.email)},em?350:0);return}
  const row=e.target.closest('#acctList .trow');
  if(row){$('#acctSheet').hidden=true;loginAs(row.dataset.email);return}
  if(e.target.id==='acctSheet'||e.target.closest('[data-close-acct]'))$('#acctSheet').hidden=true;
  if(e.target.closest('[data-new-acct]')){$('#acctSheet').hidden=true;location.hash='#/signup'}
  if(e.target.closest('[data-other-login]')){$('#acctSheet').hidden=true;location.hash='#/login'}
});

function forYouHTML(){
  const a=S.me;if(!a||a.type!=='customer')return'';
  const ints=listify(a.fields.interests),fo=LS.get(FK('follow'),{}),evs=events();
  if(!ints.length)return `<h2 class="h-sec">For <em>you</em></h2><div class="empty-res">Pick a few interests to personalize this row. <a class="lnk" href="#/account/edit">Choose interests</a></div>`;
  const picks=S.L.filter(l=>ints.includes(l.cat)&&!l.mine).sort((x,y)=>(fo[y.id]?1:0)-(fo[x.id]?1:0)||hash(a.email+x.id)-hash(a.email+y.id)).slice(0,10);
  return `<h2 class="h-sec">For <em>you, ${esc(a.name.split(' ')[0])}</em></h2><p class="muted small foryou-sub">Picked from your interests: ${ints.map(i=>esc(S.cat[i]?.label||i)).join(', ')}</p>
   <div class="feat-row">${picks.map(l=>{const ev=evs.find(e=>e.listing===l.id);return `<div class="fcard" data-act="prof" data-id="${l.id}" style="${cvars(l)}"><div class="fa" style="background-image:${art(l.id,C(l).color,340,300)}">${fo[l.id]?'<span class="feat-badge">Following</span>':''}</div><div class="fb"><span class="tag"><i></i>${esc(C(l).short)}</span><b>${esc(l.name)}</b>${ev?`<small class="muted">${esc(ev.title)} · ${whenLabel(ev)}</small>`:`<small class="muted">${esc(l.hood)}</small>`}<button class="mini-map" data-act="onmap" data-id="${l.id}">${I.map}See on map</button></div></div>`}).join('')}</div>`;
}

})();
