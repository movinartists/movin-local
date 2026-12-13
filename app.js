/* Movin' Local. Example listings are invented; real accounts, posts, events and messages live in Supabase. */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.120.0';
(function(){
'use strict';
/* Publishable key: designed to be public. Row Level Security in the database decides what each visitor may read or write. */
const SB_URL='https://yzdsoslvjmwcmestxtvr.supabase.co';
const SB_KEY='sb_publishable_9JnlBOpCvA5WoomN51uRQA_Wj9Whera';
const SITE=location.origin+location.pathname;
const sb=createClient(SB_URL,SB_KEY,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const MEDIA=SB_URL+'/storage/v1/object/public/media/';
const okImg=u=>typeof u==='string'&&u.startsWith(MEDIA)&&!/['"()\\\s<>]/.test(u);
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
const S={cats:[],cat:{},L:[],by:{},posts:[],dbEvents:[],people:{},spot:null,mapFilter:new Set(),feedFilter:null,q:'',map:null,markers:{},sel:null,heroIdx:0,heroTimer:null,curThread:null,composeArt:null,composeImg:null,composeBlob:null,user:null,me:null,follows:new Set(),saved:new Set(),convs:{},threads:{},ready:false};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),2200)}
const C=l=>S.cat[l.cat]||{color:'#888',ink:'#fff',label:'',short:''};
const cvars=l=>`--c:${C(l).color};--ink:${C(l).ink}`;
const initials=n=>n.replace(/^The /,'').split(/\s+/).filter(w=>/^[A-Za-z0-9]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase();
function avatar(l,cls=''){if(l.avatar&&okImg(l.avatar))return `<div class="av ${cls} av-img" style="${cvars(l)};background-image:url('${l.avatar}')"></div>`;return `<div class="av ${cls}" style="${cvars(l)}">${esc(initials(l.name)||'?')}</div>`}
function ago(ts){const m=Math.max(0,Math.round((Date.now()-ts)/60000));if(m<1)return'just now';if(m<60)return m+'m';const h=Math.round(m/60);if(h<24)return h+'h';const d=Math.round(h/24);return d+'d'}
const fmtTime=d=>d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}).replace(':00','');
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

/* ---------- boot ---------- */
const OLD_DEMO_KEYS=['accounts','session','listingData','userPosts','userEvents','threads','bizinbox','seeded','likes','comments'];
const BOOT_PARAMS=new URLSearchParams(location.search);
Promise.all([fetch('listings.json').then(r=>r.json()),fetch('spotlight.json').then(r=>r.json())]).then(async([d,sp])=>{
  try{OLD_DEMO_KEYS.forEach(k=>localStorage.removeItem('movinlocal:'+k));Object.keys(localStorage).filter(k=>/^movinlocal:(follow|saved):/.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}
  S.cats=d.categories;S.cats.forEach(c=>S.cat[c.id]=c);
  S.L=d.listings.map(l=>({...l,example:true}));S.L.forEach(l=>S.by[l.id]=l);
  S.seedPosts=d.posts;S.spot=sp;
  initTypes();
  buildChips();buildComposer();buildMenus();renderAcct();
  $('#menuBtn').onclick=openDrawer;$('#drawerBackdrop').onclick=closeDrawer;$$('[data-menu-close]').forEach(b=>b.onclick=closeDrawer);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
  window.addEventListener('hashchange',route);route();
  setInterval(tick,1000);
  await loadPublic();
  const {data:{session}}=await sb.auth.getSession();
  await onSession(session);
  sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='PASSWORD_RECOVERY'){S.recovery=true;setTimeout(()=>{location.hash='#/reset'},0)}
    if(ev==='SIGNED_IN'||ev==='SIGNED_OUT'||ev==='USER_UPDATED')setTimeout(()=>onSession(session,ev==='USER_UPDATED'),0);
  });
  if(BOOT_PARAMS.has('code')||BOOT_PARAMS.has('reset')||BOOT_PARAMS.has('error')){
    const wantReset=BOOT_PARAMS.has('reset'),err=BOOT_PARAMS.get('error_description');
    history.replaceState(null,'',location.pathname+location.hash);
    if(err)toast(err);
    if(wantReset&&S.user){S.recovery=true;location.hash='#/reset'}
    else if(S.user&&!wantReset){toast('Email confirmed. Welcome!');if(!location.hash||location.hash==='#/spotlight')location.hash='#/account'}
  }
  S.ready=true;softRoute();
}).catch(e=>{console.warn(e);document.querySelector('.main').insertAdjacentHTML('afterbegin','<p style="padding:20px">Could not load data. Check your connection and refresh.</p>')});

/* ---------- Supabase data ---------- */
async function loadPublic(){
  const since=new Date(Date.now()-24*3600e3).toISOString();
  const [pr,ev]=await Promise.all([
    sb.from('profiles').select('id,type,display_name,neighborhood,instagram,bio,details,lat,lng,avatar_url,created_at').order('created_at',{ascending:false}).limit(1000),
    sb.from('events').select('id,host_id,title,description,starts_at,ends_at,venue_name,neighborhood').gte('starts_at',since).order('starts_at').limit(300)]);
  if(pr.error)console.warn('profiles',pr.error.message);if(ev.error)console.warn('events',ev.error.message);
  syncPeople(pr.data||[]);
  S.dbEvents=ev.data||[];
  await loadPosts();
  refreshAll();
}
function syncPeople(rows){
  rows.forEach(p=>S.people[p.id]=p);
  const keep=new Set(rows.filter(p=>isBiz(p.type)&&p.lat!=null).map(p=>p.id));
  S.L.filter(l=>l.real&&!keep.has(l.id)).forEach(l=>removeListing(l.id));
  rows.forEach(p=>{if(keep.has(p.id))upsertListing(profileToListing(p))});
}
async function loadPosts(){
  const r=await sb.from('posts').select('id,author_id,body,image_url,created_at,post_likes(user_id),comments(id,author_id,body,created_at)').order('created_at',{ascending:false}).limit(100);
  if(r.error){console.warn('posts',r.error.message);return}
  S.posts=(r.data||[]).map(row=>({id:'r'+row.id,dbid:row.id,by:row.author_id,real:true,text:row.body,ts:Date.parse(row.created_at),
    img:okImg(row.image_url)?row.image_url:null,art:(row.image_url||'').startsWith('art:')?row.image_url.slice(4,40):null,
    likers:new Set((row.post_likes||[]).map(x=>x.user_id)),comments:(row.comments||[]).sort((a,b)=>a.id-b.id).map(c=>({by:c.author_id,text:c.body}))}));
}
async function loadEvents(){const since=new Date(Date.now()-24*3600e3).toISOString();const r=await sb.from('events').select('id,host_id,title,description,starts_at,ends_at,venue_name,neighborhood').gte('starts_at',since).order('starts_at').limit(300);if(!r.error)S.dbEvents=r.data||[]}
async function ensurePerson(uid){if(S.people[uid])return S.people[uid];const r=await sb.from('profiles').select('id,type,display_name,neighborhood,instagram,bio,details,lat,lng,avatar_url,created_at').eq('id',uid).maybeSingle();if(r.data){S.people[uid]=r.data;if(isBiz(r.data.type)&&r.data.lat!=null)upsertListing(profileToListing(r.data))}return r.data}
function meFromProfile(p,email){return {id:p.id,type:p.type,name:p.display_name,hood:p.neighborhood||'',ig:p.instagram||'',bio:p.bio||'',fields:p.details||{},lat:p.lat,lng:p.lng,avatar_url:p.avatar_url,email,created:p.created_at,listingId:(isBiz(p.type)&&p.lat!=null)?p.id:null}}
let sessionChain=Promise.resolve();
function onSession(session,force){return sessionChain=sessionChain.then(()=>doSession(session,force)).catch(e=>console.warn(e))}
async function doSession(session,force){
  if(!force){const cur=await sb.auth.getSession();session=cur.data.session}
  const uid=session?.user?.id||null;
  if(!force&&uid&&S.user&&S.user.id===uid&&S.me){S.user=session.user;return}
  if(!uid&&!S.user&&S.ready)return;
  S.user=session?.user||null;S.me=null;S.needsProfile=false;S.follows=new Set();S.saved=new Set();S.convs={};S.threads={};teardownRealtime();
  if(S.user){
    let {data:p}=await sb.from('profiles').select('*').eq('id',uid).maybeSingle();
    if(!p)p=await createProfileFromPending();
    if(p){S.people[p.id]=p;if(isBiz(p.type)&&p.lat!=null)upsertListing(profileToListing(p));S.me=meFromProfile(p,S.user.email)}
    else S.needsProfile=true;
    if(S.me){await Promise.all([loadMine(),loadConversations()]);setupRealtime()}
  }
  refreshAll();
  if(S.ready)softRoute();
}
/* Re-render after data loads, but never wipe a form the visitor is typing in. */
function softRoute(){const v=(location.hash.replace(/^#\/?/,'')||'spotlight').split('/')[0];if(['signup','login','join','forgot','check-email'].includes(v)&&!S.me&&!S.needsProfile&&$('#view-auth.on form, #view-auth.on .join-card, #view-auth.on .check-card'))return;route()}
async function createProfileFromPending(){
  const md=S.user.user_metadata||{};let p=md.pending_profile||null;const loc=LS.get('pendingProfile',null);
  if(!p&&loc&&loc.email===S.user.email)p=loc;
  if(!p||!TYPES[p.type])return null;
  const row={id:S.user.id,type:p.type,display_name:String(p.display_name||'').slice(0,80),neighborhood:p.neighborhood||null,instagram:p.instagram||null,bio:p.bio||null,details:p.details||{},lat:isBiz(p.type)?p.lat:null,lng:isBiz(p.type)?p.lng:null};
  const r=await sb.from('profiles').insert(row).select().single();
  if(r.error){if(r.error.code==='23505'){const again=await sb.from('profiles').select('*').eq('id',S.user.id).maybeSingle();return again.data}console.warn('profile',r.error.message);return null}
  try{localStorage.removeItem('movinlocal:pendingProfile')}catch(e){}
  sb.auth.updateUser({data:{pending_profile:null}}).catch(()=>{});
  return r.data;
}
async function loadMine(){
  const me=S.user.id;
  const [fo,sv]=await Promise.all([sb.from('follows').select('followee_id').eq('follower_id',me),sb.from('saved_spots').select('spot_key').eq('user_id',me)]);
  S.follows=new Set((fo.data||[]).map(r=>r.followee_id));S.saved=new Set();
  (sv.data||[]).forEach(r=>{if(r.spot_key.startsWith('f:'))S.follows.add(r.spot_key.slice(2));else S.saved.add(r.spot_key)});
}
function refreshAll(){renderAcct();buildMenus();if(S.map)applyMapFilter(false);updateBadge()}

/* ---------- router ---------- */
function route(){
  closeDrawer();
  const h=location.hash.replace(/^#\/?/,'')||'spotlight';const [v,id,sid]=h.split('/');
  const view=['map','feed','messages','spotlight','p','join','signup','login','forgot','reset','check-email','account'].includes(v)?v:'spotlight';
  if(view==='account'&&!S.me){
    if(!S.ready){$$('.view').forEach(x=>x.classList.toggle('on',x.dataset.view==='auth'));$('#view-auth').innerHTML='<div class="auth-wrap narrow"><p class="muted center">Loading your account…</p></div>';return}
    location.replace(S.needsProfile?'#/signup':'#/login');return}
  const sec={p:'profile',join:'auth',signup:'auth',login:'auth',forgot:'auth',reset:'auth','check-email':'auth'}[view]||view;
  $$('.view').forEach(x=>x.classList.toggle('on',x.dataset.view===sec));
  $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.tab===view));
  updateMenuActive(view,id);
  if(view!=='spotlight')stopHero();
  if(view==='map')showMap(id);
  else if(view==='feed'){renderFeed();if(id==='compose')setTimeout(()=>{$('#composer').scrollIntoView({block:'center'});$('#postText').focus()},120)}
  else if(sec==='auth')renderAuth(view,id);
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


/* ---------- GET DIRECTIONS ---------- */
/* Opens Apple Maps on iPhone/iPad and on Safari for Mac; Google Maps everywhere else. */
I.dir='<svg viewBox="0 0 24 24"><path d="M21.5 3.5 2.8 10.6l8.1 2.9 2.9 8.1z"/><path d="M10.9 13.5 21.5 3.5"/></svg>';
const IS_APPLE_MAPS=(()=>{const ua=navigator.userAgent||'',p=navigator.platform||'';
  const ios=/iP(hone|ad|od)/.test(ua)||(p==='MacIntel'&&navigator.maxTouchPoints>1);
  const macSafari=/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua);
  return ios||macSafari})();
function dirDest(l){
  if(!l)return '';
  const lat=Number(l.lat),lng=Number(l.lng);
  if(l.lat!=null&&l.lng!=null&&l.lat!==''&&l.lng!==''&&Number.isFinite(lat)&&Number.isFinite(lng)&&!(lat===0&&lng===0))return lat+','+lng;
  const a=(l.extras||[]).find(x=>/^address$/i.test(x[0]));
  const addr=(l.address||(a&&a[1])||'').toString().trim();
  return addr?addr+(addr.toLowerCase().includes('providence')?'':', Providence, RI'):'';
}
function dirURL(dest){const d=encodeURIComponent(dest);return IS_APPLE_MAPS?`https://maps.apple.com/?daddr=${d}&dirflg=d`:`https://www.google.com/maps/dir/?api=1&destination=${d}`}
function dirBtn(l,cls){const dest=dirDest(l);if(!dest)return'';
  return `<a class="${cls} dir-btn" href="${esc(dirURL(dest))}" target="_blank" rel="noopener noreferrer" data-dir="1" aria-label="Get directions to ${esc(l.name)}" title="Get directions to ${esc(l.name)}">${I.dir}<span>Get directions</span></a>`}

/* ---------- MAP ---------- */
document.addEventListener('click',e=>{if(e.target.closest('[data-dir]'))return;const b=e.target.closest('[data-act]');if(!b)return;e.preventDefault();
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
  <div class="pop-body">${l.example?'<span class="ex-pill">Example listing</span>':''}<h3>${esc(l.name)}</h3><p>${esc(l.blurb)}</p>
   <div class="pop-info"><span>${I.pin}${esc(l.hood)}</span><span>${I.clock}${esc(l.hours)}</span>${l.ig?`<span>${I.ig}@${esc(l.ig)}</span>`:''}</div>
   <div class="pop-actions"><button class="btn btn-primary" data-act="msg" data-id="${l.id}">${I.msg}Message</button><button class="btn btn-ghost" data-act="prof" data-id="${l.id}">View profile</button>${dirBtn(l,'btn btn-ghost')}</div></div></div>`}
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
     <div class="meta"><span class="tag"><i></i>${esc(C(l).short)} · ${esc(l.hood)}</span>${l.example?'<span class="ex-pill">Example</span>':''}<h4>${esc(l.name)}</h4><p>${esc(l.blurb)}</p></div></div>`).join('')
     :`<div class="empty-res">No listings match. Try another category or search.</div>`;
  {const nr=S.L.filter(l=>l.real).length;$('#mapCount').textContent=`${vis.length} of ${S.L.length} listings · ${nr} member${nr===1?'':'s'}, ${S.L.length-nr} examples`;}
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
  return `<a class="menu-explore" href="#/map"><span class="me-ico">${I.map}</span><span class="me-txt"><b>Explore the map</b><small>All ${S.L.length} listings across Providence (incl. examples)</small></span>${I.next}</a>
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


/* ---------- people helpers ---------- */
function personName(uid){return S.people[uid]?.display_name||'Member'}
function personAvatar(uid,cls=''){
  const l=S.by[uid];if(l)return avatar(l,cls);const p=S.people[uid];
  if(p&&okImg(p.avatar_url))return `<div class="av ${cls} av-img" style="background-image:url('${p.avatar_url}')"></div>`;
  return `<div class="av ${cls}" style="background:linear-gradient(135deg,#38BDF8,#7C5CFF);color:#fff">${esc(initials(p?.display_name||'?')||'?')}</div>`}
function personSub(uid){const l=S.by[uid];if(l)return `${C(l).short} · ${l.hood}`;const p=S.people[uid];return p?`${TYPES[p.type]?.label||'Member'}${p.neighborhood?' · '+p.neighborhood:''}`:'Member'}

/* ---------- FEED ---------- */
function allPosts(){
  const now=Date.now();const base=LS.get('seedBase',null)||(LS.set('seedBase',now),now);
  const seeded=S.seedPosts.map(p=>({...p,example:true,ts:base-p.minutesAgo*60000}));
  return [...S.posts,...seeded].sort((a,b)=>b.ts-a.ts);
}
function resizeImage(file,max,cb){const img=new Image();const rd=new FileReader();
  rd.onload=()=>{img.onload=()=>{const sc=Math.min(1,max/Math.max(img.width,img.height));const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);cv.toBlob(b=>cb(b,cv.toDataURL('image/jpeg',.8)),'image/jpeg',.82)};img.onerror=()=>toast('That file is not an image we can read');img.src=rd.result};rd.readAsDataURL(file)}
async function uploadImage(blob,folder){
  if(!S.user)throw new Error('Log in first');if(blob.size>5*1024*1024)throw new Error('Image is over 5 MB');
  const path=`${S.user.id}/${folder}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}.jpg`;
  const {error}=await sb.storage.from('media').upload(path,blob,{contentType:'image/jpeg',upsert:false});
  if(error)throw error;return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}
function buildComposer(){
  $('#postCat').hidden=true;
  $('#postArt').onclick=()=>{S.composeImg=S.composeBlob=null;S.composeArt='me-'+Date.now();showPreview()};
  $('#postImage').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;resizeImage(f,1200,(blob,url)=>{S.composeBlob=blob;S.composeImg=url;S.composeArt=null;showPreview()})};
  $('#composer').onsubmit=async e=>{e.preventDefault();
    if(!S.me){toast('Log in to post');location.hash='#/login';return}
    const text=$('#postText').value.trim();
    if(!text&&!S.composeBlob&&!S.composeArt){toast('Write something first');return}
    const btn=$('#composer button[type=submit]');btn.disabled=true;
    try{let image_url=null;
      if(S.composeBlob)image_url=await uploadImage(S.composeBlob,'posts');else if(S.composeArt)image_url='art:'+S.composeArt;
      const {error}=await sb.from('posts').insert({author_id:S.user.id,body:text,image_url});if(error)throw error;
      $('#postText').value='';S.composeArt=S.composeImg=S.composeBlob=null;showPreview();await loadPosts();renderFeed();toast('Posted to the feed');
    }catch(err){toast('Could not post: '+(err.message||err))}finally{btn.disabled=false}};
}
function showPreview(){const pv=$('#postPreview');const bg=S.composeImg?`url('${S.composeImg}')`:S.composeArt?art(S.composeArt,PAL[hash(S.composeArt)%6]):null;
  if(!bg){pv.hidden=true;pv.innerHTML='';return}pv.hidden=false;pv.style.backgroundImage=bg;pv.innerHTML=`<button type="button" class="icon-btn" aria-label="Remove">${I.x}</button>`;
  pv.querySelector('button').onclick=()=>{S.composeArt=S.composeImg=S.composeBlob=null;showPreview()};}
function postAuthor(p){
  if(p.real){const l=S.by[p.by];return {name:personName(p.by),l,uid:p.by,cat:l?l.cat:null,me:!!(S.user&&p.by===S.user.id)}}
  const l=S.by[p.by];return l?{name:l.name,l,cat:l.cat,example:true}:{name:p.by,cat:null,example:true}}
function nameOf(by){return S.people[by]?.display_name||(by==='Guest'?'Guest':(S.by[by]?.name||by))}
function composerIdentity(){
  const a=S.me,av=$('#composer .av'),as=$('#composeAs'),l=a&&a.listingId&&S.by[a.listingId];
  if(l){av.outerHTML=avatar(l);as.innerHTML=`Posting as <b>${esc(l.name)}</b>`}
  else if(a){av.outerHTML=personAvatar(a.id);as.innerHTML=`Posting as <b>${esc(a.name)}</b>`}
  else{av.outerHTML='<div class="av av-me">You</div>';as.innerHTML='<a class="lnk" href="#/login">Log in</a> or <a class="lnk" href="#/signup">sign up</a> to post'}
}
function renderFeed(){
  composerIdentity();
  const me=S.user?.id;
  let posts=allPosts();if(S.feedFilter)posts=posts.filter(p=>postAuthor(p).cat===S.feedFilter);
  $('#posts').innerHTML=posts.length?posts.map(p=>{const a=postAuthor(p);const liked=!!(p.real&&me&&p.likers.has(me));const cmts=p.comments||[];
    const cat=a.cat?S.cat[a.cat]:null;
    const media=p.img?`url('${p.img}')`:(p.art||!p.real)?art(p.art||p.id+p.by,cat?cat.color:'#1A6AFF',800,600):null;
    const nLikes=p.real?p.likers.size:(p.likes||0);
    const who=a.l?`<a href="#/p/${a.l.id}">${esc(a.name)}</a>`:esc(a.name);
    return `<article class="post" data-id="${p.id}">
      <div class="post-head">${a.uid?personAvatar(a.uid):a.l?avatar(a.l):'<div class="av">?</div>'}
        <div class="who"><b>${who}</b><small>${a.example?'<span class="ex-pill">Example</span> ':''}${cat?`<span class="tag" style="--c:${cat.color}"><i></i>${esc(cat.short)}</span> · `:''}${a.l?esc(a.l.hood)+' · ':''}${ago(p.ts)}</small></div>
        ${(a.uid&&!a.me)||a.l?`<button class="icon-btn" data-act="msg" data-id="${a.uid||a.l.id}" aria-label="Message">${I.msg}</button>`:''}</div>
      ${p.text?`<p class="post-text">${esc(p.text)}</p>`:''}
      ${media?`<div class="post-media" style="background-image:${media}"></div>`:''}
      <div class="post-actions"><button class="like${liked?' liked':''}" aria-label="Like">${I.heart}<span>${nLikes}</span></button>
        <button class="cbtn" aria-label="Comment">${I.chat}<span>${cmts.length}</span></button><span class="spacer"></span>
        ${a.l?`<button class="onmap-btn" data-act="onmap" data-id="${a.l.id}" title="See ${esc(a.name)} on the map">${I.map}<span>See on map</span></button>`:''}
        ${a.me?`<button class="sharebtn delpost" aria-label="Delete post" title="Delete post">${I.x}</button>`:''}
        <button class="sharebtn" data-share aria-label="Share">${I.share}</button></div>
      <div class="comments">${cmts.slice(-3).map(c=>`<div class="comment"><b>${esc(nameOf(c.by))}</b>${esc(c.text)}</div>`).join('')}
        <form class="c-form" hidden><input placeholder="Add a comment…" maxlength="500"><button class="btn btn-primary">Send</button></form></div>
    </article>`}).join(''):`<div class="empty-res">No posts in this category yet. Be the first!</div>`;
}
const postById=id=>allPosts().find(p=>p.id===id);
$('#posts').addEventListener('click',e=>{
  const post=e.target.closest('.post');if(!post)return;const id=post.dataset.id;const p=postById(id);if(!p)return;
  if(e.target.closest('.like'))toggleLike(p,post);
  else if(e.target.closest('.cbtn')){if(!p.real){toast('Example post: comments work on real members\u2019 posts');return}if(!S.me){toast('Log in to comment');location.hash='#/login';return}const f=post.querySelector('.c-form');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('input').focus()}
  else if(e.target.closest('.delpost')){if(!confirm('Delete this post?'))return;sb.from('posts').delete().eq('id',p.dbid).then(async({error})=>{if(error)return toast('Could not delete');await loadPosts();renderFeed();toast('Post deleted')})}
  else if(e.target.closest('[data-share]')){navigator.clipboard?.writeText(location.href.split('#')[0]+'#/feed').catch(()=>{});toast('Link copied')}
});
$('#posts').addEventListener('dblclick',e=>{const m=e.target.closest('.post-media');if(!m)return;const post=m.closest('.post');const p=postById(post.dataset.id);
  if(p&&p.real&&S.user&&!p.likers.has(S.user.id))toggleLike(p,post);
  m.insertAdjacentHTML('beforeend',`<svg class="heart-burst" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/></svg>`);
  setTimeout(()=>m.querySelector('.heart-burst')?.remove(),800);});
$('#posts').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;const post=f.closest('.post');const p=postById(post.dataset.id);const inp=f.querySelector('input');const v=inp.value.trim();if(!v||!p||!p.real||!S.me)return;
  inp.disabled=true;const {error}=await sb.from('comments').insert({post_id:p.dbid,author_id:S.user.id,body:v});inp.disabled=false;
  if(error){toast('Could not comment');return}
  await loadPosts();renderFeed();const np=$(`.post[data-id="${post.dataset.id}"] .c-form`);if(np)np.hidden=false;});
async function toggleLike(p,post){
  if(!p.real){toast('Example post: likes work on real members\u2019 posts');return}
  if(!S.user){toast('Log in to like posts');location.hash='#/login';return}
  const me=S.user.id,on=!p.likers.has(me);on?p.likers.add(me):p.likers.delete(me);
  const b=post.querySelector('.like');b.classList.toggle('liked',on);b.querySelector('span').textContent=p.likers.size;
  const {error}=on?await sb.from('post_likes').insert({post_id:p.dbid,user_id:me}):await sb.from('post_likes').delete().eq('post_id',p.dbid).eq('user_id',me);
  if(error){on?p.likers.delete(me):p.likers.add(me);b.classList.toggle('liked',!on);b.querySelector('span').textContent=p.likers.size;toast('Could not save that like')}
}

/* ---------- MESSAGES (real, between accounts, live via Supabase Realtime) ---------- */
const QUICK=['Are you open today?','How much for…','Can I book you?','Do you take Venmo?'];
async function loadConversations(){
  S.convs={};S.threads={};if(!S.user)return;const me=S.user.id;
  const {data:mine,error}=await sb.from('conversation_participants').select('conversation_id,last_read_at').eq('user_id',me);
  if(error){console.warn('convs',error.message);return}
  const ids=(mine||[]).map(r=>r.conversation_id);
  (mine||[]).forEach(r=>S.convs[r.conversation_id]={id:r.conversation_id,lastRead:r.last_read_at?Date.parse(r.last_read_at):0,other:null});
  if(ids.length){
    const [o,m]=await Promise.all([sb.from('conversation_participants').select('conversation_id,user_id').in('conversation_id',ids).neq('user_id',me),
      sb.from('messages').select('id,conversation_id,sender_id,body,created_at').in('conversation_id',ids).order('created_at',{ascending:true}).limit(2000)]);
    (o.data||[]).forEach(r=>{if(S.convs[r.conversation_id])S.convs[r.conversation_id].other=r.user_id});
    await Promise.all([...new Set((o.data||[]).map(r=>r.user_id))].map(ensurePerson));
    Object.values(S.convs).forEach(c=>{if(c.other)thread(c.other).convIds.push(c.id)});
    (m.data||[]).forEach(addMsg);
  }
  updateBadge();
}
function thread(uid){return S.threads[uid]||(S.threads[uid]={convIds:[],msgs:[],ids:new Set()})}
function addMsg(m){const c=S.convs[m.conversation_id];if(!c||!c.other)return false;const t=thread(c.other);if(t.ids.has(m.id))return false;t.ids.add(m.id);
  if(!t.convIds.includes(c.id))t.convIds.push(c.id);
  t.msgs.push({id:m.id,f:m.sender_id===S.user.id?'me':'them',t:m.body,ts:Date.parse(m.created_at)});t.msgs.sort((a,b)=>a.ts-b.ts||a.id-b.id);return true}
function lastRead(uid){const t=S.threads[uid];return t?Math.max(0,...t.convIds.map(id=>S.convs[id]?.lastRead||0)):0}
function isUnread(uid){const t=S.threads[uid];if(!t)return false;const lr=lastRead(uid);return t.msgs.some(m=>m.f==='them'&&m.ts>lr)}
async function markRead(uid){const t=S.threads[uid];if(!t||!t.convIds.length||!S.user)return;const now=new Date();t.convIds.forEach(id=>{if(S.convs[id])S.convs[id].lastRead=now.getTime()});updateBadge();
  await sb.from('conversation_participants').update({last_read_at:now.toISOString()}).in('conversation_id',t.convIds).eq('user_id',S.user.id)}
function setupRealtime(){
  teardownRealtime();if(!S.user)return;
  S.rt=sb.channel('inbox-'+S.user.id).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},pl=>onRtMessage(pl.new)).subscribe();
}
function teardownRealtime(){if(S.rt){sb.removeChannel(S.rt);S.rt=null}}
async function onRtMessage(m){
  if(!S.user)return;
  if(!S.convs[m.conversation_id]||!S.convs[m.conversation_id].other)await loadConversations();else addMsg(m);
  const c=S.convs[m.conversation_id];if(!c||!c.other)return;const other=c.other;
  const viewing=S.curThread===other&&location.hash.startsWith('#/messages/');
  if(m.sender_id!==S.user.id){if(viewing&&document.visibilityState!=='hidden')markRead(other);else toast(`New message from ${personName(other)}`)}
  if(S.curThread===other)drawBubbles(other);
  if(location.hash.startsWith('#/messages'))renderThreadList(S.curThread);
  updateBadge();
}
function updateBadge(){const n=S.user?Object.keys(S.threads).filter(isUnread).length:0;const b=$('#unreadBadge');if(!b)return;b.hidden=!n;b.textContent=n}
function renderMessages(id){
  renderThreadList(id);
  if(id){openThread(decodeURIComponent(id))}else{S.curThread=null;$('#msgWrap').classList.remove('open');$('#thread').innerHTML=$('#thread').dataset.empty||$('#thread').innerHTML}
}
function renderThreadList(cur){
  if(!S.user){$('#threads').innerHTML=`<div class="empty-res">Messages are private between members. <a class="lnk" href="#/login">Log in</a> or <a class="lnk" href="#/signup">sign up</a> to message artists, shops and venues.</div>`;return}
  const ids=Object.keys(S.threads).filter(k=>S.threads[k].msgs.length).sort((a,b)=>S.threads[b].msgs.at(-1).ts-S.threads[a].msgs.at(-1).ts);
  $('#threads').innerHTML=ids.length?ids.map(k=>{const last=S.threads[k].msgs.at(-1),un=isUnread(k);return `<div class="trow${un?' unread':''}${cur===k?' on':''}" data-id="${k}">${personAvatar(k)}
    <div class="mid"><b>${esc(personName(k))}</b><p>${last.f==='me'?'You: ':''}${esc(last.t)}</p></div><time>${ago(last.ts)}</time>${un?'<span class="udot"></span>':''}</div>`}).join('')
    :`<div class="empty-res">No conversations yet. Tap “New” or message a member from the map or feed.</div>`;
}
$('#threads').addEventListener('click',e=>{const r=e.target.closest('.trow');if(r)location.hash='#/messages/'+r.dataset.id});
function threadShell(head,body){
  if(!$('#thread').dataset.empty)$('#thread').dataset.empty=$('#thread').innerHTML;
  $('#msgWrap').classList.add('open');
  $('#thread').innerHTML=`<div class="th-head"><button class="icon-btn th-back" aria-label="Back">${I.back}</button>${head}</div>${body}`;
  $('.th-back').onclick=()=>location.hash='#/messages';
}
async function openThread(id){
  const l=S.by[id];
  if(l&&l.example){S.curThread=null;threadShell(`${avatar(l)}<div class="who"><b>${esc(l.name)}</b><small>${esc(C(l).short)} · ${esc(l.hood)}</small></div><button class="btn btn-ghost" data-act="prof" data-id="${id}">Profile</button>`,
    `<div class="th-body"><div class="ex-note big">${I.warn}<div><b>This is an example listing.</b><span>It was made up to show how Movin' Local looks, so nobody will get your message. Real members can message each other here, live.</span></div></div></div>`);return}
  if(!S.user){S.curThread=null;threadShell('<div class="who"><b>Messages</b></div>',`<div class="th-body"><div class="ex-note big">${I.user}<div><b>Log in to send messages.</b><span><a class="lnk" href="#/login">Log in</a> or <a class="lnk" href="#/signup">create an account</a>.</span></div></div></div>`);return}
  if(id===S.user.id){toast('That\u2019s your own profile');location.replace('#/messages');return}
  const p=await ensurePerson(id);
  if(!p){S.curThread=null;threadShell('<div class="who"><b>Not found</b></div>','<div class="th-body"><div class="bub-time">That member could not be found.</div></div>');return}
  S.curThread=id;
  threadShell(`${personAvatar(id)}<div class="who"><b>${esc(p.display_name)}</b><small>${esc(personSub(id))}</small></div>${S.by[id]?`<button class="btn btn-ghost" data-act="prof" data-id="${id}">Profile</button>`:''}`,
    `<div class="th-body" id="thBody"></div>
    <div class="quick">${QUICK.map(q=>`<button type="button">${esc(q)}</button>`).join('')}</div>
    <form class="th-form" id="thForm"><input id="thInput" placeholder="Message ${esc(p.display_name)}…" autocomplete="off" maxlength="2000"><button class="btn btn-primary" aria-label="Send">${I.send}</button></form>`);
  $$('.quick button').forEach(b=>b.onclick=()=>{$('#thInput').value=b.textContent;$('#thInput').focus()});
  $('#thForm').onsubmit=e=>{e.preventDefault();const v=$('#thInput').value.trim();if(!v)return;$('#thInput').value='';send(id,v)};
  drawBubbles(id);renderThreadList(id);markRead(id);
  if(window.innerWidth>=900)$('#thInput').focus();
}
function drawBubbles(id){
  const b=$('#thBody');if(!b||S.curThread!==id)return;const msgs=S.threads[id]?.msgs||[];let last=0;
  b.innerHTML=(msgs.length?'':`<div class="bub-time">Say hi to ${esc(personName(id))} 👋</div>`)+msgs.map(m=>{let sep='';if(m.ts-last>3600e3){const d=new Date(m.ts);sep=`<div class="bub-time">${DAYS[d.getDay()]} ${fmtTime(d)}</div>`}last=m.ts;return sep+`<div class="bub ${m.f}${m.pending?' pending':''}">${esc(m.t)}</div>`}).join('');
  b.scrollTop=b.scrollHeight;
}
async function send(uid,text){
  const me=S.user.id,t=thread(uid);const tmp={id:-Date.now(),f:'me',t:text,ts:Date.now(),pending:true};t.msgs.push(tmp);drawBubbles(uid);
  try{
    let cid=t.convIds.at(-1);
    if(!cid){
      const c=await sb.from('conversations').insert({created_by:me}).select('id').single();if(c.error)throw c.error;cid=c.data.id;
      const pp=await sb.from('conversation_participants').insert([{conversation_id:cid,user_id:me,last_read_at:new Date().toISOString()},{conversation_id:cid,user_id:uid}]);if(pp.error)throw pp.error;
      S.convs[cid]={id:cid,lastRead:Date.now(),other:uid};t.convIds.push(cid);
    }
    const r=await sb.from('messages').insert({conversation_id:cid,sender_id:me,body:text}).select('id,conversation_id,sender_id,body,created_at').single();if(r.error)throw r.error;
    t.msgs=t.msgs.filter(m=>m!==tmp);addMsg(r.data);
  }catch(err){t.msgs=t.msgs.filter(m=>m!==tmp);toast('Message not sent: '+(err.message||err))}
  drawBubbles(uid);renderThreadList(uid);
}
$('#newMsg').onclick=()=>{if(!S.user){toast('Log in to message members');location.hash='#/login';return}$('#sheet').hidden=false;$('#pickSearch').value='';drawPick('');setTimeout(()=>$('#pickSearch').focus(),50)};
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet'||e.target.closest('[data-close]'))$('#sheet').hidden=true;const r=e.target.closest('.trow');if(r){$('#sheet').hidden=true;location.hash='#/messages/'+r.dataset.id}});
$('#pickSearch').addEventListener('input',e=>drawPick(e.target.value.toLowerCase()));
function drawPick(q){const ppl=Object.values(S.people).filter(p=>p.id!==S.user?.id&&(p.display_name+' '+(TYPES[p.type]?.label||'')+' '+(p.neighborhood||'')).toLowerCase().includes(q));
  $('#pickList').innerHTML=ppl.length?ppl.map(p=>`<div class="trow" data-id="${p.id}">${personAvatar(p.id)}<div class="mid"><b>${esc(p.display_name)}</b><p>${esc(personSub(p.id))}</p></div></div>`).join(''):`<div class="empty-res">${q?'No members match.':'No other members yet. Invite a friend to join!'}</div>`}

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
  const ue=(S.dbEvents||[]).filter(e=>S.by[e.host_id]).map(e=>{const st=Date.parse(e.starts_at),en=e.ends_at?Date.parse(e.ends_at):st+2*3600e3;return {id:'db'+e.id,dbid:e.id,listing:e.host_id,title:e.title,when:{start:e.starts_at},durationHours:Math.max(.5,(en-st)/3600e3),blurb:e.description||'Details coming soon.',featured:false,real:true,mine:!!(S.user&&e.host_id===S.user.id)}});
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
      <div class="s-row">${timer}<button class="btn btn-lime" data-act="prof" data-id="${l.id}">View profile</button><button class="btn btn-ghost" data-act="msg" data-id="${l.id}">${I.msg}Message</button><button class="btn btn-ghost" data-act="onmap" data-id="${l.id}">${I.map}See on map</button>${dirBtn((e&&e.venue&&S.by[e.venue])||l,'btn btn-ghost')}</div></div>`}).join('');
  $('#explore').innerHTML=`<a class="explore-cta" href="#/map"><span class="xc-ico">${I.map}</span><span class="xc-txt"><b>Explore the map</b><small>${S.L.length} local listings · 7 categories · Providence</small></span><span class="xc-go">Open map ${I.next}</span></a>
    <div class="cat-tiles">${S.cats.map(c=>`<a class="cat-tile" href="#/map/${c.id}" style="--c:${c.color};--ink:${c.ink}"><span class="ct-ico">${catIcon(c.id)}</span><b>${esc(c.label)}</b><small>${catCount(c.id)} on the map</small></a>`).join('')}</div>`;
  $('#forYou').innerHTML=forYouHTML();
  $('#hero').style.setProperty('--dur',dur+'s');
  $('#hero').onclick=e=>{if(e.target.closest('[data-dir]'))return;const b=e.target.closest('[data-h]');if(e.target.closest('[data-act]'))return;if(b){heroGo(S.heroIdx+(b.dataset.h==='next'?1:-1));return}const r=$('#hero').getBoundingClientRect();heroGo(S.heroIdx+(e.clientX<r.left+r.width/3?-1:1))};
  heroGo(S.heroIdx%feats.length||0);

  const featIds=[...new Set([...feats.map(f=>f.listing),...evs.filter(e=>e.featured).map(e=>e.listing)])];
  $('#featRow').innerHTML=featIds.map(id=>{const l=S.by[id];if(!l)return'';return `<div class="fcard" data-act="prof" data-id="${id}" style="${cvars(l)}"><div class="fa" style="background-image:${art(l.id,C(l).color,340,300)}">${featBadge()}</div><div class="fb"><span class="tag"><i></i>${esc(C(l).short)}</span><b>${esc(l.name)}</b><button class="mini-map" data-act="onmap" data-id="${id}">${I.map}See on map</button>${dirBtn(l,'mini-map')}</div></div>`}).join('');

  const B=[['now','Now','Happening right this minute','#ff2d55'],['tonight','Tonight','Later today','#FFB020'],['weekend','This Weekend','Fri – Sun','#FF3D7F'],['week','This Week','Coming up next','#1A6AFF']];
  const groups={};evs.forEach(e=>{const b=bucket(e);if(b)(groups[b]=groups[b]||[]).push(e)});
  $('#timeline').innerHTML=B.map(([k,t,sub,col])=>{const g=groups[k]||[];if(!g.length)return'';
    g.sort((a,b)=>(b.featured-a.featured)||(a.s-b.s));
    return `<section class="tl-sec" style="--hc:${col}"><div class="tl-head"><h2>${t}</h2><span>${sub} · ${g.length}</span></div><div class="tl-items">${g.map(e=>{const l=S.by[e.listing];if(!l)return'';const v=e.venue&&S.by[e.venue];const live=k==='now';
      return `<div class="ev${e.featured?' is-feat':''}" data-act="prof" data-id="${l.id}" style="${cvars(l)}"><div class="ea" style="background-image:${art('ev-'+e.id,C(l).color,240,240)}"></div>
       <div class="eb"><span class="etime">${live?'Live · until '+fmtTime(e.end):whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(l.name)}${v?' @ '+esc(v.name):''} · ${esc(e.blurb)}</p>
       <div class="erow">${e.featured?featBadge():''}${live?`<span class="pill-cd live-cd" data-cd-end="${e.end.getTime()}"></span>`:`<span class="pill-cd" data-cd="${e.s.getTime()}"></span>`}<span class="tag"><i></i>${esc(C(l).short)}</span><button class="mini-map" data-act="onmap" data-id="${l.id}">${I.map}See on map</button>${dirBtn(v||l,'mini-map')}</div></div></div>`}).join('')}</div></section>`}).join('');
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
const isMine=id=>!!(S.user&&S.user.id===id);
function renderProfile(id){
  id=decodeURIComponent(id||'');const l=S.by[id];const v=$('#view-profile');
  if(!l){v.innerHTML=`<div class="feed-wrap"><div class="empty-res">${S.ready?'Listing not found.':'Loading…'} <a href="#/map">Back to map</a></div></div>`;return}
  const c=C(l);const evs=events().filter(e=>e.listing===id||e.venue===id);const posts=allPosts().filter(p=>p.by===id);
  const isFeat=S.spot.featured.some(f=>f.listing===id)||evs.some(e=>e.featured);const mine=isMine(id);
  v.innerHTML=`<div class="prof" style="${cvars(l)}">
   <div class="prof-hero" style="background-image:${art('hero-'+l.id,c.color,1400,700)}"><button class="icon-btn prof-back" aria-label="Back" onclick="history.length>1?history.back():location.hash='#/map'">${I.back}</button></div>
   <div class="prof-main">${avatar(l,'prof-av')}
    <h1>${esc(l.name)}</h1>
    <div class="prof-sub"><span class="tag"><i></i>${esc(c.label)}</span><span>${I.pin.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px"')} ${esc(l.hood)}, Providence</span>${isFeat?featBadge():''}${l.example?'<span class="ex-pill">Example listing</span>':'<span class="feat-badge own">Member</span>'}${mine?'<span class="feat-badge own">Your listing</span>':''}</div>
    ${l.example?`<div class="ex-note">${I.warn}<div><b>Example listing.</b><span>Invented to show how Movin' Local looks. Real members' pins appear on the map alongside these.</span></div></div>`:''}
    <p class="prof-blurb">${esc(l.blurb)}</p>
    <div class="prof-actions">${mine?'':`<button class="btn btn-primary" data-act="msg" data-id="${id}">${I.msg}Message</button>`}<button class="btn btn-lime" data-act="onmap" data-id="${id}">${I.map}See on map</button>${dirBtn(l,'btn btn-ghost')}${mine?'':`<button class="btn btn-ghost" id="followBtn">${S.follows.has(id)?'Following ✓':'+ Follow'}</button><button class="btn btn-ghost" id="saveBtn">${I.bookmark}<span>${S.saved.has(id)?'Saved':'Save'}</span></button>`}${mine?`<a class="btn btn-ghost" href="#/account/edit">${I.edit}Edit profile</a>`:''}</div>
    <div class="info-grid"><div class="info"><small>Hours</small><b>${esc(l.hours)}</b></div><div class="info"><small>Price</small><b>${esc(l.price||'—')}</b></div><div class="info"><small>Instagram</small><b>${l.ig?'@'+esc(l.ig):'—'}</b></div><div class="info"><small>Neighborhood</small><b>${esc(l.hood)}</b></div></div>
    ${(l.extras&&l.extras.length)?`<div class="info-grid extra">${l.extras.map(([k,v])=>`<div class="info"><small>${esc(k)}</small><b>${/^https?:\/\//.test(v)?`<a class="lnk" href="${esc(v)}" target="_blank" rel="noopener nofollow ugc">${esc(v.replace(/^https?:\/\//,''))}</a>`:esc(v)}</b></div>`).join('')}</div>`:''}
    <div class="tags">${(l.tags||[]).map(t=>`<span>#${esc(t)}</span>`).join('')}</div>
    ${evs.length?`<h2 class="h-sec">Up<em>coming</em></h2><div class="tl-items" style="--hc:${c.color}">${evs.map(e=>`<div class="ev${e.featured?' is-feat':''}" style="${cvars(l)}"><div class="ea" style="background-image:${art('ev-'+e.id,c.color,240,240)}"></div><div class="eb"><span class="etime">${e.s<=new Date()?'Live now':whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p><div class="erow">${e.featured?featBadge():''}<span class="pill-cd" ${e.s<=new Date()?`data-cd-end="${e.end.getTime()}"`:`data-cd="${e.s.getTime()}"`}></span></div></div></div>`).join('')}</div>`:''}
    <h2 class="h-sec">Gal<em>lery</em></h2><div class="gallery">${[0,1,2,3,4,5,6,7].map(i=>`<div style="background-image:${art(l.id+'-g'+i,i%2?c.color:PAL[(hash(l.id)+i)%6],300,300)}"></div>`).join('')}</div>
    ${posts.length?`<h2 class="h-sec">Recent <em>posts</em></h2>${posts.map(p=>`<div class="info" style="margin-bottom:8px"><small>${ago(p.ts)} ago</small>${esc(p.text)}</div>`).join('')}`:''}
   </div></div>`;
  const sv=$('#saveBtn'),fb=$('#followBtn');
  if(sv)sv.onclick=async()=>{if(!S.user){toast('Log in to save spots');location.hash='#/login';return}const on=!S.saved.has(id);
    const {error}=on?await sb.from('saved_spots').insert({user_id:S.user.id,spot_key:id}):await sb.from('saved_spots').delete().eq('user_id',S.user.id).eq('spot_key',id);
    if(error)return toast('Could not save');on?S.saved.add(id):S.saved.delete(id);$('#saveBtn span').textContent=on?'Saved':'Save';toast(on?'Saved to your spots':'Removed from saved')};
  if(fb)fb.onclick=async()=>{if(!S.user){toast('Log in to follow');location.hash='#/login';return}const on=!S.follows.has(id);let r;
    if(l.example){const k='f:'+id;r=on?await sb.from('saved_spots').insert({user_id:S.user.id,spot_key:k}):await sb.from('saved_spots').delete().eq('user_id',S.user.id).eq('spot_key',k)}
    else r=on?await sb.from('follows').insert({follower_id:S.user.id,followee_id:id}):await sb.from('follows').delete().eq('follower_id',S.user.id).eq('followee_id',id);
    if(r.error)return toast('Could not update follow');on?S.follows.add(id):S.follows.delete(id);fb.textContent=on?'Following ✓':'+ Follow';toast(on?`Following ${l.name}`:'Unfollowed')};
  tick();
}

/* =====================================================================
   ACCOUNTS: real email + password sign-up via Supabase Auth.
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
const isBiz=t=>t!=='customer';
const NEEDED_TYPES=Object.keys(TYPES);
function acctAvatar(a,cls=''){
  const l=a.listingId&&S.by[a.listingId];if(l)return avatar(l,cls);
  if(okImg(a.avatar_url))return `<div class="av ${cls} av-img" style="background-image:url('${a.avatar_url}')"></div>`;
  const t=TYPES[a.type];return `<div class="av ${cls}" style="${tvars(t)};${a.type==='customer'?'background:linear-gradient(135deg,#38BDF8,#7C5CFF);color:#fff':''}">${esc(initials(a.name)||'?')}</div>`}
function upsertListing(l){
  if(S.by[l.id]){Object.assign(S.by[l.id],l)}else{S.L.push(l);S.by[l.id]=l}
  if(!S.map)return;
  if(S.markers[l.id]){S.markers[l.id].remove();delete S.markers[l.id]}
  makeMarker(S.by[l.id]);
}
function removeListing(id){S.L=S.L.filter(l=>l.id!==id);delete S.by[id];if(S.markers[id]){S.markers[id].remove();delete S.markers[id]}}
function listify(v){return Array.isArray(v)?v:String(v||'').split(/[,;]+/).map(s=>s.trim()).filter(Boolean)}
function profileToListing(p){return deriveListing({type:p.type,name:p.display_name,hood:p.neighborhood||'Providence',bio:p.bio,ig:p.instagram,fields:p.details||{},lat:p.lat,lng:p.lng},{id:p.id,avatar:p.avatar_url})}
function deriveListing(a,base){
  const f=a.fields||{},yn=v=>v?'Yes':'No';let hours='Contact for hours',price='—',tags=[],extras=[];
  switch(a.type){
    case'business':hours=f.hours||hours;tags=[f.bcat];extras=[['Category',f.bcat],['Address',f.address]];break;
    case'artist':hours=f.commissions?'Commissions open':'Commissions closed';price='Quote';tags=[f.medium];extras=[['Medium',f.medium],['Portfolio',f.portfolio],['Commissions',f.commissions?'Open':'Closed']];break;
    case'vendor':hours='Find us at markets';price='$';tags=listify(f.products).slice(0,4);extras=[['Products',f.products],['Markets attended',f.markets]];break;
    case'handyman':hours='By appointment';price=f.rates||'Quote';tags=listify(f.services).slice(0,4);extras=[['Services',listify(f.services).join(', ')],['Service area',f.area],['Licensed & insured',yn(f.licensed)],['Rates',f.rates]];break;
    case'detailer':hours='By appointment';price=(f.range||'').split(' ')[0]||'$$';tags=[f.mobile?'mobile':'shop','detailing'];extras=[['Packages',f.packages],['Mobile service',yn(f.mobile)],['Price range',f.range]];break;
    case'shoes':hours=f.turnaround?'Turnaround: '+f.turnaround:'Ask for details';price='$$';tags=listify(f.services).slice(0,4).map(s=>s.toLowerCase());extras=[['Services',listify(f.services).join(', ')],['Turnaround',f.turnaround],['Drop-off options',listify(f.dropoff).join(', ')]];break;
    case'venue':hours='Event nights';price='Rental';tags=listify(f.events).slice(0,3).map(s=>s.toLowerCase());if(f.capacity)tags.push(f.capacity+' cap');extras=[['Capacity',f.capacity],['Event types',listify(f.events).join(', ')],['Booking contact',f.booking],['Amenities',listify(f.amenities).join(', ')]];break;
  }
  return {id:base.id,name:a.name,cat:CATOF[a.type],hood:a.hood,lat:a.lat,lng:a.lng,blurb:a.bio||`${TYPES[a.type].label} in ${a.hood}.`,hours,tags:tags.filter(Boolean).map(s=>String(s).toLowerCase()),ig:(a.ig||'').replace(/^@/,''),price,extras:extras.filter(x=>x[1]).map(([k,v])=>[k,String(v)]),avatar:base.avatar||null,real:true};
}
function renderAcct(){
  const a=S.me;
  $$('[data-acct]').forEach(el=>{el.innerHTML=a?`<a class="acct-card" href="#/account">${acctAvatar(a)}<span class="ac-txt"><b>${esc(a.name)}</b><small>${esc(TYPES[a.type].label)}</small></span>${I.next}</a><div class="acct-links"><button data-do="logout">Log out</button></div>`
    :S.needsProfile?`<a class="acct-join" href="#/signup"><span>${I.user}Finish your profile</span></a>`:`<a class="acct-join" href="#/join"><span>${I.user}Sign up / Log in</span></a>`});
  const t=$('#topAcct');if(t){t.innerHTML=a?acctAvatar(a):I.user;t.setAttribute('href',a?'#/account':S.needsProfile?'#/signup':'#/join');t.setAttribute('aria-label',a?'My account':'Sign up or log in');t.classList.toggle('has-av',!!a)}
}

/* ---------- auth screens ---------- */
const pwField=(name,label,ph,ac)=>`<div class="fld"><span>${label}<em class="req">*</em></span><div class="pw"><input name="${name}" id="${name}" type="password" autocomplete="${ac}" placeholder="${ph}" minlength="8" maxlength="72"><button type="button" class="pw-toggle" aria-label="Show password" aria-pressed="false">Show</button></div></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('.pw-toggle');if(!b)return;const i=b.parentElement.querySelector('input');const show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-pressed',show);b.setAttribute('aria-label',show?'Hide password':'Show password')});
function authErr(m){const s=String(m||'');
  if(/invalid login credentials/i.test(s))return'Wrong email or password.';
  if(/email not confirmed/i.test(s))return'Please confirm your email first. Check your inbox (and spam) for the link.';
  if(/rate limit|too many/i.test(s))return'Too many attempts right now. Please wait a few minutes and try again.';
  if(/not authorized/i.test(s))return'We could not send an email to that address yet. Please try again later.';
  if(/already registered|already exists/i.test(s))return'That email already has an account. Log in instead.';
  if(/password/i.test(s)&&/(weak|short|least)/i.test(s))return'Choose a stronger password (at least 8 characters).';
  return s||'Something went wrong. Please try again.'}
const EMAIL_RE=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function renderAuth(kind,type){
  const v=$('#view-auth');
  if(kind==='login'&&S.me){location.replace('#/account');return}
  if(kind==='join'){
    v.innerHTML=`<div class="auth-wrap"><div class="join-card">
      <div class="brand-mark big">M</div>
      <h1 class="h-display">Join <em>Movin' Local</em></h1>
      <p class="lead">One place for Providence artists, vendors, venues, handymen, detailers, shoe cleaners and the neighbors who hire them.</p>
      <div class="join-actions"><a class="btn btn-primary btn-lg" href="#/signup">Create an account</a><a class="btn btn-ghost btn-lg" href="#/login">Log in</a></div>
      <div class="perks"><div><b>Get on the map</b><span>Your pin, hours and profile in front of locals.</span></div><div><b>Post &amp; promote</b><span>Share drops and events on the feed and Spotlight.</span></div><div><b>Get messages</b><span>Customers reach you straight from the map, live.</span></div></div>
    </div></div>`;return}
  if(kind==='login'){
    v.innerHTML=`<div class="auth-wrap narrow"><div class="auth-card">
      <h1 class="h-display">Log <em>in</em></h1>
      <form id="loginForm" novalidate>
        <label class="fld"><span>Email</span><input id="lgEmail" type="email" autocomplete="email" placeholder="you@example.com"></label>
        <div class="fld"><span>Password</span><div class="pw"><input id="lgPass" type="password" autocomplete="current-password" placeholder="Your password" maxlength="72"><button type="button" class="pw-toggle" aria-label="Show password" aria-pressed="false">Show</button></div></div>
        <div class="form-err" id="lgErr" hidden></div>
        <button class="btn btn-primary btn-lg" type="submit" id="lgBtn">Log in</button>
      </form>
      <p class="muted small"><a class="lnk" href="#/forgot">Forgot your password?</a></p>
      <p class="muted small">New here? <a class="lnk" href="#/signup">Create an account</a></p>
    </div></div>`;
    $('#loginForm').onsubmit=async e=>{e.preventDefault();const em=$('#lgEmail').value.trim().toLowerCase(),pw=$('#lgPass').value;const err=$('#lgErr');err.hidden=true;
      if(!EMAIL_RE.test(em)){err.textContent='Enter your email address.';err.hidden=false;return}
      if(!pw){err.textContent='Enter your password.';err.hidden=false;return}
      $('#lgBtn').disabled=true;$('#lgBtn').textContent='Logging in…';
      const {data,error}=await sb.auth.signInWithPassword({email:em,password:pw});
      $('#lgBtn').disabled=false;$('#lgBtn').textContent='Log in';
      if(error){err.innerHTML=esc(authErr(error.message))+(/not confirmed/i.test(error.message)?' <button type="button" class="lnk linkbtn" id="resend">Resend the link</button>':'');err.hidden=false;
        const rs=$('#resend');if(rs)rs.onclick=async()=>{const r=await sb.auth.resend({type:'signup',email:em,options:{emailRedirectTo:SITE}});toast(r.error?authErr(r.error.message):'Confirmation email sent')};return}
      $('#lgPass').value='';await onSession(data.session,true);toast(S.me?`Welcome back, ${S.me.name.split(' ')[0]}!`:'Logged in');location.hash=S.me?'#/account':'#/signup'};
    return}
  if(kind==='forgot'){
    v.innerHTML=`<div class="auth-wrap narrow"><div class="auth-card"><h1 class="h-display">Reset <em>password</em></h1><p class="muted">Enter your account email and we'll send you a link to choose a new password.</p>
      <form id="fgForm" novalidate><label class="fld"><span>Email</span><input id="fgEmail" type="email" autocomplete="email" placeholder="you@example.com"></label><div class="form-err" id="fgErr" hidden></div><button class="btn btn-primary btn-lg" id="fgBtn">Send reset link</button></form>
      <p class="muted small"><a class="lnk" href="#/login">Back to log in</a></p></div></div>`;
    $('#fgForm').onsubmit=async e=>{e.preventDefault();const em=$('#fgEmail').value.trim().toLowerCase(),err=$('#fgErr');if(!EMAIL_RE.test(em)){err.textContent='Enter a valid email address.';err.hidden=false;return}
      $('#fgBtn').disabled=true;const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:SITE+'?reset=1'});$('#fgBtn').disabled=false;
      if(error&&!/not authorized/i.test(error.message)){err.textContent=authErr(error.message);err.hidden=false;return}
      $('#fgForm').outerHTML=`<div class="ex-note ok">${I.msg}<div><b>Check your email.</b><span>If an account exists for ${esc(em)}, a reset link is on its way. Open it on this device.</span></div></div>`};
    return}
  if(kind==='reset'){
    if(!S.user){v.innerHTML=`<div class="auth-wrap narrow"><div class="auth-card"><h1 class="h-display">Choose a new <em>password</em></h1><p class="muted">${S.ready?'Open the reset link from your email on this device to set a new password.':'Loading…'}</p><p class="muted small"><a class="lnk" href="#/forgot">Send a new link</a></p></div></div>`;return}
    v.innerHTML=`<div class="auth-wrap narrow"><div class="auth-card"><h1 class="h-display">Choose a new <em>password</em></h1>
      <form id="rsForm" novalidate>${pwField('np1','New password','At least 8 characters','new-password')}${pwField('np2','Confirm new password','Type it again','new-password')}<div class="form-err" id="rsErr" hidden></div><button class="btn btn-primary btn-lg" id="rsBtn">Save new password</button></form></div></div>`;
    $('#rsForm').onsubmit=async e=>{e.preventDefault();const a=$('#np1').value,b=$('#np2').value,err=$('#rsErr');
      if(a.length<8){err.textContent='Use at least 8 characters.';err.hidden=false;return}if(a!==b){err.textContent='The passwords don\u2019t match.';err.hidden=false;return}
      $('#rsBtn').disabled=true;const {error}=await sb.auth.updateUser({password:a});$('#rsBtn').disabled=false;
      if(error){err.textContent=authErr(error.message);err.hidden=false;return}S.recovery=false;toast('Password updated');location.hash='#/account'};
    return}
  if(kind==='check-email'){
    const em=S.pendingEmail||'';
    v.innerHTML=`<div class="auth-wrap narrow"><div class="auth-card check-card"><div class="big-ico">${I.msg}</div><h1 class="h-display">Check your <em>email</em></h1>
      <p class="lead">We sent a confirmation link to <b>${esc(em||'your inbox')}</b>. Tap it to activate your account, then log in. Your profile${S.pendingBiz?' and map pin':''} will be ready.</p>
      <p class="muted small">Can't find it? Check spam or promotions. Links expire after 24 hours.</p>
      <div class="join-actions"><a class="btn btn-primary btn-lg" href="#/login">Go to log in</a>${em?'<button class="btn btn-ghost btn-lg" id="resendSu">Resend email</button>':''}</div></div></div>`;
    const r=$('#resendSu');if(r)r.onclick=async()=>{r.disabled=true;const x=await sb.auth.resend({type:'signup',email:em,options:{emailRedirectTo:SITE}});toast(x.error?authErr(x.error.message):'Sent again');setTimeout(()=>r.disabled=false,30000)};
    return}
  if(kind==='signup'&&S.me){location.replace('#/account');return}
  if(kind==='signup'&&!type){
    v.innerHTML=`<div class="auth-wrap"><div class="steps"><span class="on">1 Profile type</span><i></i><span>2 Your details</span></div>
      <h1 class="h-display">${S.needsProfile?'Finish your <em>profile</em>':'Who are <em>you?</em>'}</h1><p class="lead">${S.needsProfile?'You\u2019re logged in. Pick the profile that fits to finish setting up.':'Pick the profile that fits. You can browse as a customer for free, or put your business on the map.'}</p>
      <div class="type-grid">${NEEDED_TYPES.map(t=>{const T=TYPES[t];return `<a class="type-card" href="#/signup/${t}" style="${tvars(T)}"><span class="tc-ico">${catIcon(T.icon)}</span><b>${esc(T.label)}</b><small>${esc(T.desc)}</small><span class="tc-go">${I.next}</span></a>`}).join('')}</div>
      ${S.needsProfile?'':'<p class="muted small center">Already have an account? <a class="lnk" href="#/login">Log in</a></p>'}</div>`;return}
  if(kind==='signup'&&TYPES[type]){
    v.innerHTML=`<div class="auth-wrap narrow"><div class="steps"><a href="#/signup">1 Profile type</a><i></i><span class="on">2 Your details</span></div><div id="formHost"></div></div>`;
    renderForm($('#formHost'),type,null);return}
  location.hash='#/signup';
}
function fieldHTML(f,val,type){
  const req=f.req?'<em class="req">*</em>':'';
  if(f.kind==='toggle')return `<label class="toggle-row"><input type="checkbox" name="${f.k}" ${val?'checked':''}><span class="sw"></span><span>${esc(f.label)}</span></label>`;
  if(f.kind==='chips'){const opts=f.options==='CATS'?S.cats.map(c=>[c.id,c.label,c.color]):f.options.map(o=>[o,o]);const sel=listify(val);
    return `<div class="fld"><span>${esc(f.label)}${req}</span><div class="chipset" data-k="${f.k}">${opts.map(([v,l,c])=>`<label class="cchip" ${c?`style="--c:${c}"`:''}><input type="checkbox" value="${esc(v)}" ${sel.includes(v)?'checked':''}><span>${esc(l)}</span></label>`).join('')}</div>${f.help?`<small class="muted">${esc(f.help)}</small>`:''}</div>`}
  if(f.kind==='select')return `<label class="fld"><span>${esc(f.label)}${req}</span><select name="${f.k}"><option value="">Select…</option>${f.options.map(o=>`<option ${o===val?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
  if(f.kind==='textarea')return `<label class="fld"><span>${esc(f.label)}${req}</span><textarea name="${f.k}" rows="3" maxlength="400" placeholder="${esc(f.ph||'')}">${esc(val||'')}</textarea></label>`;
  return `<label class="fld"><span>${esc(f.label)}${req}</span><input name="${f.k}" type="${f.kind}" value="${esc(val??'')}" maxlength="200" placeholder="${esc(f.ph||'')}" ${f.kind==='number'?'min="1" inputmode="numeric"':''}></label>`;
}
function renderForm(host,type,acct){
  const T=TYPES[type],editing=!!acct,biz=isBiz(type),finishing=!editing&&!!S.user;const f0=acct?.fields||{};
  const l=acct?.listingId&&S.by[acct.listingId];
  host.innerHTML=`<div class="form-head" style="${tvars(T)}"><span class="tc-ico">${catIcon(T.icon)}</span><div><span class="tag"><i></i>${esc(T.label)}</span><h1 class="h-display">${editing?'Edit <em>profile</em>':'Your <em>details</em>'}</h1></div></div>
   <form id="acctForm" class="acct-form" novalidate>
    ${editing||finishing?'':`<div class="form-sec"><h3>Your login</h3>
     <label class="fld"><span>Email<em class="req">*</em></span><input name="email" type="email" placeholder="you@example.com" autocomplete="email" maxlength="254"></label>
     ${pwField('password','Password','At least 8 characters','new-password')}
     ${pwField('password2','Confirm password','Type it again','new-password')}
     <small class="muted">We'll email you a link to confirm your address.</small></div>`}
    <div class="form-sec"><h3>The basics</h3>
     <label class="fld"><span>${esc(T.nameLabel)}<em class="req">*</em></span><input name="name" value="${esc(acct?.name||'')}" placeholder="${biz?'Name people will see':'Your first name'}" maxlength="60"></label>
     ${editing?`<label class="fld"><span>Email</span><input value="${esc(acct.email||'')}" readonly></label>`:''}
     <label class="fld"><span>Neighborhood<em class="req">*</em></span><select name="hood"><option value="">Select…</option>${Object.keys(HOODS).sort().map(h=>`<option ${acct?.hood===h?'selected':''}>${esc(h)}</option>`).join('')}</select></label>
     <label class="fld"><span>Instagram <small>(optional)</small></span><input name="ig" value="${esc(acct?.ig||'')}" placeholder="@yourhandle" autocomplete="off" maxlength="40"></label>
     <label class="fld"><span>Bio</span><textarea name="bio" rows="3" maxlength="240" placeholder="${biz?'One or two lines about what you do.':'Tell locals what you\'re into.'}">${esc(acct?.bio||'')}</textarea></label>
     ${editing?`<label class="fld"><span>Profile photo <small>(optional, JPG/PNG, up to 5 MB)</small></span><input name="avatar" type="file" accept="image/*"></label>`:''}
    </div>
    <div class="form-sec"><h3>${esc(T.label)} details</h3>${T.fields.map(f=>fieldHTML(f,f0[f.k],type)).join('')}</div>
    ${biz?`<div class="form-sec"><h3>Your pin on the map</h3><p class="muted small" id="pickHelp">Choose a neighborhood, then tap the map or drag the pin to the exact spot. Everyone can see this pin.</p><div id="pickMap" class="pick-map"></div><div class="muted small" id="pickCoords"></div></div>`:''}
    <div class="form-err" id="formErr" hidden></div>
    <div class="form-actions">${editing?`<a class="btn btn-ghost" href="#/account">Cancel</a>`:`<a class="btn btn-ghost" href="#/signup">Back</a>`}<button class="btn btn-primary btn-lg" type="submit" id="formBtn">${editing?'Save changes':finishing?'Finish my profile':'Create my account'}</button></div>
   </form>`;
  const form=$('#acctForm');
  if(biz){
    const start=l?[l.lat,l.lng]:null;initPick(start,form.hood.value,!!start);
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
async function submitForm(form,type,acct){
  const T=TYPES[type],err=$('#formErr'),editing=!!acct,finishing=!editing&&!!S.user;const fail=m=>{err.textContent=m;err.hidden=false;err.scrollIntoView({block:'center',behavior:'smooth'})};
  err.hidden=true;
  const g=n=>(form.elements[n]?.value||'').trim();
  const name=g('name'),hood=g('hood');let email='',pw='';
  if(!editing&&!finishing){email=g('email').toLowerCase();pw=form.elements.password.value;
    if(!EMAIL_RE.test(email))return fail('Enter a valid email address.');
    if(pw.length<8)return fail('Your password needs at least 8 characters.');
    if(pw!==form.elements.password2.value)return fail('The two passwords don\u2019t match.');}
  if(!name)return fail(`Please enter your ${T.nameLabel.toLowerCase()}.`);
  if(!hood)return fail('Pick your neighborhood.');
  const fields={};
  for(const f of T.fields){let v;
    if(f.kind==='toggle')v=form.elements[f.k].checked;
    else if(f.kind==='chips')v=$$(`.chipset[data-k="${f.k}"] input:checked`,form).map(i=>i.value);
    else v=g(f.k);
    if(f.req&&(Array.isArray(v)?!v.length:!v))return fail(`Please fill in: ${f.label.replace(/:.*/,'')}.`);
    if(f.kind==='url'&&v&&!/^https?:\/\//i.test(v))v='https://'+v;
    fields[f.k]=v}
  const prof={type,display_name:name,neighborhood:hood,instagram:g('ig').replace(/^@/,'')||null,bio:g('bio')||null,details:fields,lat:null,lng:null};
  if(isBiz(type)){if(!S.pick?.set)return fail('Drop your pin on the map.');prof.lat=S.pick.lat;prof.lng=S.pick.lng}
  const btn=$('#formBtn');btn.disabled=true;const label=btn.textContent;btn.textContent='Saving…';
  try{
    if(editing){
      const file=form.elements.avatar?.files?.[0];
      if(file){const blob=await new Promise(res=>resizeImage(file,512,b=>res(b)));prof.avatar_url=await uploadImage(blob,'avatars')}
      const {type:_t,...upd}=prof;const {error}=await sb.from('profiles').update(upd).eq('id',S.user.id);if(error)throw error;
    }else if(finishing){
      const {error}=await sb.from('profiles').insert({...prof,id:S.user.id});if(error)throw error;
    }else{
      LS.set('pendingProfile',{...prof,email});
      const {data,error}=await sb.auth.signUp({email,password:pw,options:{emailRedirectTo:SITE,data:{pending_profile:prof}}});
      form.elements.password.value=form.elements.password2.value='';
      if(error)throw new Error(authErr(error.message));
      if(S.pick?.map){S.pick.map.remove();S.pick=null}
      if(data.session){await onSession(data.session,true);toast(`Welcome, ${name}!`);location.hash='#/account'}
      else{S.pendingEmail=email;S.pendingBiz=isBiz(type);location.hash='#/check-email'}
      return;
    }
    if(S.pick?.map){S.pick.map.remove();S.pick=null}
    const {data:{session}}=await sb.auth.getSession();await onSession(session,true);
    toast(editing?'Profile saved':isBiz(type)?`Welcome! ${name} is on the map`:`Welcome, ${name}!`);location.hash='#/account';
  }catch(e2){fail(e2.message||'Could not save. Please try again.')}
  finally{if(btn.isConnected){btn.disabled=false;btn.textContent=label}}
}

/* ---------- dashboard ---------- */
async function fillStats(id){
  const el=$('#statsBox');if(!el)return;
  const [fo]=await Promise.all([sb.from('follows').select('follower_id',{count:'exact',head:true}).eq('followee_id',id)]);
  const posts=S.posts.filter(p=>p.by===id),likes=posts.reduce((n,p)=>n+p.likers.size,0),evs=events().filter(e=>e.listing===id).length,convs=Object.keys(S.threads).length;
  const cell=(n,lab)=>`<div class="stat"><b>${n}</b><small>${lab}</small></div>`;
  if(!$('#statsBox'))return;
  $('#statsBox').innerHTML=`<div class="stats">${cell(fo.count??0,'Followers')}${cell(posts.length,'Posts')}${cell(likes,'Likes')}${cell(evs,'Upcoming events')}${cell(convs,'Conversations')}</div>`;
}
function myEvents(id){return events().filter(e=>e.listing===id||e.venue===id)}
function renderAccount(sub,sid){
  const a=S.me;if(!a){location.replace('#/login');return}
  const v=$('#view-account'),T=TYPES[a.type],l=a.listingId&&S.by[a.listingId];
  const since=a.created?new Date(a.created).toLocaleDateString([], {month:'short',year:'numeric'}):'';
  const head=`<div class="acct-head" style="${tvars(T)}">${acctAvatar(a,'prof-av')}<div class="ah-txt"><span class="tag"><i></i>${esc(T.label)}</span><h1>${esc(a.name)}</h1><small>${esc(a.email)}${since?' · Member since '+esc(since):''}</small></div>
    <div class="ah-actions"><button class="btn btn-ghost" data-do="logout">Log out</button></div></div>`;
  const back=`<a class="back-link" href="#/account">${I.back}Dashboard</a>`;
  let body='';
  if(sub==='edit'){v.innerHTML=`<div class="dash"><div class="auth-wrap narrow flush">${back}<div id="formHost"></div></div></div>`;renderForm($('#formHost'),a.type,a);return}
  if(sub==='inbox'){location.replace('#/messages');return}
  if(sub==='event'&&l){
    const dmin=new Date(),dmax=new Date(Date.now()+60*86400e3),iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
    v.innerHTML=`<div class="dash"><div class="auth-wrap narrow flush">${back}<h1 class="h-display">Create <em>event</em></h1><p class="muted">Events in the next 7 days appear on the Spotlight timeline. All upcoming events show on your profile.</p>
     <form id="evForm" class="acct-form" novalidate><div class="form-sec">
      <label class="fld"><span>Event title<em class="req">*</em></span><input name="title" maxlength="100" placeholder="Pop-up sale, live set, open studio…"></label>
      <div class="two"><label class="fld"><span>Date<em class="req">*</em></span><input name="date" type="date" min="${iso(dmin)}" max="${iso(dmax)}" value="${iso(dmin)}"></label><label class="fld"><span>Start time<em class="req">*</em></span><input name="time" type="time" value="19:00"></label></div>
      <label class="fld"><span>Length</span><select name="dur"><option value="1">1 hour</option><option value="2" selected>2 hours</option><option value="3">3 hours</option><option value="4">4 hours</option><option value="6">6 hours</option></select></label>
      <label class="fld"><span>Details</span><textarea name="blurb" rows="3" maxlength="500" placeholder="What should people know?"></textarea></label>
      <div class="form-err" id="evErr" hidden></div>
      <div class="form-actions"><a class="btn btn-ghost" href="#/account">Cancel</a><button class="btn btn-primary btn-lg" id="evBtn">Publish event</button></div></div></form></div></div>`;
    $('#evForm').onsubmit=async e=>{e.preventDefault();const f=e.target,er=$('#evErr');const title=f.title.value.trim();if(!title||!f.date.value||!f.time.value){er.textContent='Add a title, date and time.';er.hidden=false;return}
      const st=new Date(f.date.value+'T'+f.time.value);if(isNaN(st)){er.textContent='That date looks off.';er.hidden=false;return}
      const en=new Date(st.getTime()+(+f.dur.value)*3600e3);$('#evBtn').disabled=true;
      const {error}=await sb.from('events').insert({host_id:S.user.id,title,description:f.blurb.value.trim()||null,category:CATOF[a.type],starts_at:st.toISOString(),ends_at:en.toISOString(),venue_name:a.name,neighborhood:a.hood||null,lat:a.lat,lng:a.lng});
      $('#evBtn').disabled=false;if(error){er.textContent='Could not publish: '+error.message;er.hidden=false;return}
      await loadEvents();toast('Event published');location.hash='#/account'};return}
  const nThreads=Object.keys(S.threads).filter(k=>S.threads[k].msgs.length).length,unread=Object.keys(S.threads).filter(isUnread).length;
  const tids=Object.keys(S.threads).filter(k=>S.threads[k].msgs.length).sort((x,y)=>S.threads[y].msgs.at(-1).ts-S.threads[x].msgs.at(-1).ts);
  const msgList=tids.length?`<div class="threads">${tids.slice(0,5).map(k=>{const last=S.threads[k].msgs.at(-1);return `<a class="trow${isUnread(k)?' unread':''}" href="#/messages/${k}">${personAvatar(k)}<div class="mid"><b>${esc(personName(k))}</b><p>${last.f==='me'?'You: ':''}${esc(last.t)}</p></div><time>${ago(last.ts)}</time></a>`}).join('')}</div>`:`<div class="empty-res">No conversations yet.</div>`;
  if(isBiz(a.type)&&l){
    const evs=myEvents(l.id),posts=allPosts().filter(p=>p.by===l.id).slice(0,3);
    const tile=(href,ico,t,s,badge)=>`<a class="dtile" href="${href}"><span class="dt-ico">${ico}</span><b>${t}</b><small>${s}</small>${badge?`<i class="badge">${badge}</i>`:''}</a>`;
    body=`<div class="dtiles">${tile('#/account/edit',I.edit,'Edit profile','Details, hours, pin')}${tile('#/p/'+l.id,I.user,'My public profile','What customers see')}${tile('#/feed/compose',I.chat,'Create post','Post to the feed as '+esc(l.name))}${tile('#/account/event',I.cal,'Create event','Show up on Spotlight')}${tile('#/messages',I.msg,'Messages',nThreads+' conversation'+(nThreads===1?'':'s'),unread||'')}${tile('#/map/'+l.id,I.map,'See my pin','Open the map')}</div>
     <h2 class="h-sec">My listing <em>preview</em></h2>
     <div class="listing-prev" style="${cvars(l)}"><div class="lp-art" style="background-image:${art(l.id,C(l).color,600,260)}"><span class="tag"><i></i>${esc(C(l).short)}</span><span class="feat-badge own">Your listing</span></div><div class="lp-body"><h3>${esc(l.name)}</h3><p>${esc(l.blurb)}</p><div class="pop-info"><span>${I.pin}${esc(l.hood)}</span><span>${I.clock}${esc(l.hours)}</span>${l.ig?`<span>${I.ig}@${esc(l.ig)}</span>`:''}</div><div class="pop-actions"><a class="btn btn-lime" href="#/p/${l.id}">View public profile</a><a class="btn btn-ghost" href="#/map/${l.id}">See on map</a></div></div></div>
     <h2 class="h-sec">Your <em>numbers</em></h2><div class="stats-wrap" id="statsBox"><div class="muted small">Loading…</div></div>
     <h2 class="h-sec">Upcoming <em>events</em></h2>${evs.length?`<div class="tl-items" style="--hc:${C(l).color}">${evs.map(e=>`<div class="ev" style="${cvars(l)}"><div class="eb"><span class="etime">${e.s<=new Date()?'Live now':whenLabel(e)}</span><h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p>${e.mine?`<button class="mini-map" data-do="delev" data-id="${e.dbid}">Remove</button>`:''}</div></div>`).join('')}</div>`:`<div class="empty-res">No events yet. <a class="lnk" href="#/account/event">Create one</a> and it shows on Spotlight.</div>`}
     <h2 class="h-sec">Recent <em>posts</em></h2>${posts.length?posts.map(p=>`<div class="info" style="margin-bottom:8px"><small>${ago(p.ts)} ago</small>${esc(p.text)}</div>`).join(''):`<div class="empty-res">No posts yet. <a class="lnk" href="#/feed/compose">Write your first one</a>.</div>`}
     <h2 class="h-sec">Recent <em>messages</em></h2>${msgList}`;
  }else{
    const fo=[...S.follows].filter(x=>S.by[x]),sv=[...S.saved].filter(x=>S.by[x]);
    const mini=ids=>ids.length?`<div class="mini-grid">${ids.map(id=>{const x=S.by[id];return `<div class="lcard flat" data-act="prof" data-id="${id}" style="${cvars(x)}"><div class="thumb" style="background-image:${art(id,C(x).color,200,200)}"></div><div class="meta"><span class="tag"><i></i>${esc(C(x).short)} · ${esc(x.hood)}</span><h4>${esc(x.name)}</h4><button class="mini-map" data-act="onmap" data-id="${id}">${I.map}See on map</button></div></div>`}).join('')}</div>`:'';
    const ints=listify(a.fields.interests);
    body=`<div class="dtiles three"><a class="dtile" href="#/spotlight"><span class="dt-ico">${I.star}</span><b>For you</b><small>${ints.length?ints.length+' interests':'Pick interests'}</small></a><a class="dtile" href="#/map"><span class="dt-ico">${I.map}</span><b>Explore the map</b><small>${S.L.length} listings</small></a><a class="dtile" href="#/account/edit"><span class="dt-ico">${I.edit}</span><b>Edit profile</b><small>Name, interests</small></a></div>
     <h2 class="h-sec">My <em>interests</em></h2><div class="tags">${ints.length?ints.map(i=>`<span>${esc(S.cat[i]?.label||i)}</span>`).join(''):'<span>None yet</span>'}</div>
     <h2 class="h-sec">Following <em>(${fo.length})</em></h2>${fo.length?mini(fo):`<div class="empty-res">You're not following anyone yet. Open any profile and tap “+ Follow”.</div>`}
     <h2 class="h-sec">Saved <em>spots (${sv.length})</em></h2>${sv.length?mini(sv):`<div class="empty-res">Nothing saved yet. Tap “Save” on a profile.</div>`}
     <h2 class="h-sec">My <em>messages</em></h2>${msgList}`;
  }
  v.innerHTML=`<div class="dash"><div class="auth-wrap flush">${head}${body}</div></div>`;
  if(l)fillStats(l.id);
  tick();
}
document.addEventListener('click',async e=>{
  const d=e.target.closest('[data-do]');
  if(!d)return;const act=d.dataset.do;closeDrawer();
  if(act==='logout'){d.disabled=true;await sb.auth.signOut();await onSession(null,true);toast('Logged out');if(location.hash.startsWith('#/account'))location.hash='#/spotlight';else route()}
  else if(act==='delev'){const {error}=await sb.from('events').delete().eq('id',+d.dataset.id);if(error)return toast('Could not remove');await loadEvents();toast('Event removed');renderAccount('')}
});

function forYouHTML(){
  const a=S.me;if(!a||a.type!=='customer')return'';
  const ints=listify(a.fields.interests),fo=S.follows,evs=events();
  if(!ints.length)return `<h2 class="h-sec">For <em>you</em></h2><div class="empty-res">Pick a few interests to personalize this row. <a class="lnk" href="#/account/edit">Choose interests</a></div>`;
  const picks=S.L.filter(l=>ints.includes(l.cat)&&!isMine(l.id)).sort((x,y)=>(fo.has(y.id)?1:0)-(fo.has(x.id)?1:0)||(y.real?1:0)-(x.real?1:0)||hash(a.id+x.id)-hash(a.id+y.id)).slice(0,10);
  return `<h2 class="h-sec">For <em>you, ${esc(a.name.split(' ')[0])}</em></h2><p class="muted small foryou-sub">Picked from your interests: ${ints.map(i=>esc(S.cat[i]?.label||i)).join(', ')}</p>
   <div class="feat-row">${picks.map(l=>{const ev=evs.find(e=>e.listing===l.id);return `<div class="fcard" data-act="prof" data-id="${l.id}" style="${cvars(l)}"><div class="fa" style="background-image:${art(l.id,C(l).color,340,300)}">${fo.has(l.id)?'<span class="feat-badge">Following</span>':l.example?'<span class="ex-pill on-art">Example</span>':''}</div><div class="fb"><span class="tag"><i></i>${esc(C(l).short)}</span><b>${esc(l.name)}</b>${ev?`<small class="muted">${esc(ev.title)} · ${whenLabel(ev)}</small>`:`<small class="muted">${esc(l.hood)}</small>`}<button class="mini-map" data-act="onmap" data-id="${l.id}">${I.map}See on map</button>${dirBtn(l,'mini-map')}</div></div>`}).join('')}</div>`;
}

})();
