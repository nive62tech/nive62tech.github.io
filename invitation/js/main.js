// language toggle (remembered): en / ml / hi
const body=document.body,lbs=document.querySelectorAll('[data-l]');
const setLang=l=>{body.dataset.lang=l;document.documentElement.lang=l;try{localStorage.setItem('lang',l)}catch(e){}lbs.forEach(b=>b.classList.toggle('act',b.dataset.l===l))};
let saved='en';try{saved=localStorage.getItem('lang')||'en'}catch(e){}
if(!['en','ml','hi'].includes(saved))saved='en';
setLang(saved);lbs.forEach(b=>b.onclick=()=>{setLang(b.dataset.l);drawVine()});

// music (starts only after a tap)
const bgm=document.getElementById('bgm'),mb=document.getElementById('musicBtn');
if(mb&&bgm)mb.onclick=()=>{if(bgm.paused){bgm.play().catch(()=>{});mb.textContent='Music: on'}else{bgm.pause();mb.textContent='Music: off'}};

// countdown
const cd=document.getElementById('countdown');
if(cd){const t=new Date(cd.dataset.date).getTime(),b=cd.querySelectorAll('b');
 const tick=()=>{const s=Math.max(0,Math.floor((t-Date.now())/1000));
  [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach((v,i)=>b[i].textContent=String(v).padStart(2,'0'))};
 tick();setInterval(tick,1000)}

// vine timeline
const box=document.querySelector('.vine-wrap');let dots=[],leaves=[],path,L=0;
function drawVine(){
 if(!box)return;
 const svg=box.querySelector('svg'),ms=[...box.querySelectorAll('.moment')];
 svg.innerHTML='<path class="vine"/>';dots.forEach(d=>d.remove());dots=[];leaves=[];
 const W=box.clientWidth,H=box.clientHeight,m=W<700,cx=W/2,amp=m?14:36;
 const pts=[[cx,0]];
 ms.forEach((el,i)=>pts.push([cx+(i%2?-amp:amp),el.offsetTop+el.offsetHeight/2]));
 pts.push([cx,H]);
 let d='M'+pts[0].join(' ');
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],my=(a[1]+b[1])/2;d+=` C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}`}
 path=svg.querySelector('path');path.setAttribute('d',d);L=path.getTotalLength();
 path.style.strokeDasharray=L;
 for(let p=60,k=0;p<L-40;p+=70,k++){const q=path.getPointAtLength(p),s=k%2?1:-1;
  const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
  e.setAttribute('class','leaf');e.setAttribute('rx',9);e.setAttribute('ry',4.5);
  e.setAttribute('transform',`translate(${q.x+s*12} ${q.y}) rotate(${s*-35})`);
  svg.appendChild(e);leaves.push([e,p])}
 pts.slice(1,-1).forEach(p=>{const o=document.createElement('div');o.className='dot';o.style.left=p[0]+'px';o.style.top=p[1]+'px';box.appendChild(o);dots.push(o)});
 grow();
}
function grow(){
 if(!box||!path)return;
 const r=box.getBoundingClientRect(),y=Math.min(Math.max(innerHeight*.65-r.top,0),box.clientHeight);
 const len=L*y/box.clientHeight;path.style.strokeDashoffset=L-len;
 leaves.forEach(([e,p])=>e.classList.toggle('on',p<len));
 const ms=box.querySelectorAll('.moment');
 dots.forEach((o,i)=>{const on=parseFloat(o.style.top)<y;o.classList.toggle('on',on);ms[i].classList.toggle('on',on)});
}
addEventListener('scroll',grow,{passive:true});addEventListener('resize',drawVine);addEventListener('load',drawVine);drawVine();

// gallery lightbox
const lbx=document.getElementById('lightbox');
document.querySelectorAll('.pol .ph').forEach(p=>p.onclick=()=>{const i=p.querySelector('img');if(i&&lbx){lbx.querySelector('img').src=i.src;lbx.classList.add('open')}});
if(lbx)lbx.onclick=()=>lbx.classList.remove('open');

// ---- background effects: falling petals, rising droplets, twinkling sparkles, blossom corners ----
(function(){
 const R=(a,b)=>a+Math.random()*(b-a);
 const hero=document.querySelector('.hero');
 if(hero){
  const fl=(x,y,s,r)=>{let g='<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">';for(let k=0;k<5;k++)g+='<ellipse cx="0" cy="-9" rx="6.5" ry="10" fill="'+(k%2?'#c68ce8':'#d9aef3')+'" transform="rotate('+k*72+')"/>';return g+'<circle r="3.4" fill="#7a2fa8"/><circle cx="1.4" cy="-1.2" r="1" fill="#f6d36b"/></g>'};
  const br='<svg class="blossom %C" viewBox="0 0 200 230" aria-hidden="true"><g fill="none" stroke="#7a5a8a" stroke-width="3" stroke-linecap="round"><path d="M-5 18C45 28 85 62 112 112S160 190 196 222"/><path d="M62 44C70 20 90 8 112 4"/><path d="M96 90C70 100 50 120 40 148"/><path d="M128 140C150 128 170 126 192 130"/></g>'+fl(20,24,1,10)+fl(62,44,1.15,30)+fl(108,12,.9,-10)+fl(96,90,1.25,0)+fl(40,148,.95,20)+fl(128,140,1.1,5)+fl(190,132,.8,0)+fl(150,185,1,15)+fl(196,218,.7,0)+'<g fill="#9d59b8"><circle cx="112" cy="2" r="3"/><circle cx="40" cy="152" r="2.5"/><circle cx="192" cy="128" r="2.5"/></g></svg>';
  hero.insertAdjacentHTML('afterbegin','<svg class="blossom tl" viewBox="0 0 200 200" aria-hidden="true"><path d="M0 0C77 -34 138 -24 172 0C138 24 77 34 0 0Z" fill="#e4d2f0" stroke="#8b43ba" stroke-width="1.5" transform="rotate(0)"/><path d="M0 0C77 -34 138 -24 172 0C138 24 77 34 0 0Z" fill="#e4d2f0" stroke="#8b43ba" stroke-width="1.5" transform="rotate(22.5)"/><path d="M0 0C77 -34 138 -24 172 0C138 24 77 34 0 0Z" fill="#e4d2f0" stroke="#8b43ba" stroke-width="1.5" transform="rotate(45)"/><path d="M0 0C77 -34 138 -24 172 0C138 24 77 34 0 0Z" fill="#e4d2f0" stroke="#8b43ba" stroke-width="1.5" transform="rotate(67.5)"/><path d="M0 0C77 -34 138 -24 172 0C138 24 77 34 0 0Z" fill="#e4d2f0" stroke="#8b43ba" stroke-width="1.5" transform="rotate(90)"/><path d="M0 0C56 -28 100 -20 125 0C100 20 56 28 0 0Z" fill="#d9aef3" stroke="#8b43ba" stroke-width="1.5" transform="rotate(11)"/><path d="M0 0C56 -28 100 -20 125 0C100 20 56 28 0 0Z" fill="#d9aef3" stroke="#8b43ba" stroke-width="1.5" transform="rotate(34)"/><path d="M0 0C56 -28 100 -20 125 0C100 20 56 28 0 0Z" fill="#d9aef3" stroke="#8b43ba" stroke-width="1.5" transform="rotate(56)"/><path d="M0 0C56 -28 100 -20 125 0C100 20 56 28 0 0Z" fill="#d9aef3" stroke="#8b43ba" stroke-width="1.5" transform="rotate(79)"/><path d="M0 0C38 -22 67 -15 84 0C67 15 38 22 0 0Z" fill="#c68ce8" stroke="#8b43ba" stroke-width="1.5" transform="rotate(0)"/><path d="M0 0C38 -22 67 -15 84 0C67 15 38 22 0 0Z" fill="#c68ce8" stroke="#8b43ba" stroke-width="1.5" transform="rotate(30)"/><path d="M0 0C38 -22 67 -15 84 0C67 15 38 22 0 0Z" fill="#c68ce8" stroke="#8b43ba" stroke-width="1.5" transform="rotate(60)"/><path d="M0 0C38 -22 67 -15 84 0C67 15 38 22 0 0Z" fill="#c68ce8" stroke="#8b43ba" stroke-width="1.5" transform="rotate(90)"/><circle r="42" fill="#fbf7fd" stroke="#774152" stroke-width="2"/><circle r="28" fill="#8c44a8"/><circle r="12" fill="#f6d36b"/><circle cx="188" cy="0" r="4" fill="#9d59b8"/><circle cx="185" cy="33" r="4" fill="#9d59b8"/><circle cx="177" cy="64" r="4" fill="#9d59b8"/><circle cx="163" cy="94" r="4" fill="#9d59b8"/><circle cx="144" cy="121" r="4" fill="#9d59b8"/><circle cx="121" cy="144" r="4" fill="#9d59b8"/><circle cx="94" cy="163" r="4" fill="#9d59b8"/><circle cx="64" cy="177" r="4" fill="#9d59b8"/><circle cx="33" cy="185" r="4" fill="#9d59b8"/><circle cx="0" cy="188" r="4" fill="#9d59b8"/></svg>'+br.replace('%C','bl')+br.replace('%C','br'));
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const fx=document.createElement('div');fx.className='fx';fx.setAttribute('aria-hidden','true');
 const add=(cls,n,f)=>{for(let k=0;k<n;k++){const e=document.createElement('i');e.className=cls;f(e.style);fx.appendChild(e)}};
 const cols=['#f6a5cf','#e9a2f0','#f3b8dd','#d9a6f5'];
 add('petal',12,s=>{s.setProperty('--x',R(0,100)+'vw');s.setProperty('--s',R(10,20)+'px');s.setProperty('--c',cols[Math.floor(R(0,cols.length))]);s.setProperty('--t',R(12,22)+'s');s.setProperty('--d',-R(0,22)+'s');s.setProperty('--dx',R(-70,70)+'px')});
 add('orb',9,s=>{s.setProperty('--x',R(0,100)+'vw');s.setProperty('--s',R(14,34)+'px');s.setProperty('--t',R(14,26)+'s');s.setProperty('--d',-R(0,26)+'s');s.setProperty('--dx',R(-40,40)+'px')});
 add('spark',18,s=>{s.setProperty('--x',R(2,98)+'vw');s.setProperty('--y',R(4,96)+'vh');s.setProperty('--s',R(7,16)+'px');s.setProperty('--t',R(2.5,5.5)+'s');s.setProperty('--d',-R(0,6)+'s')});
 document.body.appendChild(fx);
})();

// ---- Dear & Near: wishes go to a Google Form; only the ones you approve in the sheet show on the page ----
(function(){
 const f=document.getElementById('wishForm');if(!f)return;
 const FORM=f.dataset.form||'',SHEET=f.dataset.sheet||'';
 const ok=f.querySelector('.wok'),er=f.querySelector('.werr'),btn=f.querySelector('button');

 // 1) sending a wish to the Google Form
 let action='',eName='',eWish='';
 try{
  const u=new URL(FORM);
  action=u.origin+u.pathname.replace(/\/viewform$/,'')+'/formResponse';
  u.searchParams.forEach((v,k)=>{if(v==='AAA')eName=k;if(v==='BBB')eWish=k});
 }catch(x){}
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  ok.hidden=true;er.hidden=true;
  if(f.elements.botcheck.checked){ok.hidden=false;return}
  if(!action||!eName||!eWish){er.hidden=false;return}
  btn.disabled=true;
  try{
   const body=new URLSearchParams();
   body.set(eName,f.elements.guest.value.trim());body.set(eWish,f.elements.wish.value.trim());
   await fetch(action,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});
   f.reset();ok.hidden=false;
  }catch(x){er.hidden=false}
  btn.disabled=false;
 });

 // 2) showing only the approved wishes (the published "Approved" tab of your sheet)
 if(!SHEET||SHEET.startsWith('PASTE'))return;
 const wrap=document.querySelector('.vine-wrap'),empty=document.querySelector('.wempty');
 const csv=t=>{const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===','){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);rows.push(r);r=[];c=''}else c+=ch}if(c!==''||r.length){r.push(c);rows.push(r)}return rows};
 fetch(SHEET,{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{
  const rows=csv(t).filter(r=>r[2]&&r[2].trim()&&r[2].trim()!=='#N/A');
  rows.reverse(); // sheet is newest-first; add oldest first so the vine grows downward
  rows.forEach(r=>{
   const a=document.createElement('article');a.className='moment wish';
   const p=document.createElement('p');p.className='wtext';p.textContent=r[2].trim();
   const fr=document.createElement('p');fr.className='wfrom';
   const b=document.createElement('b');b.textContent=(r[1]||'').trim();fr.appendChild(b);
   a.appendChild(p);a.appendChild(fr);wrap.appendChild(a);
  });
  if(empty)empty.hidden=wrap.querySelectorAll('.moment').length>0;
  drawVine();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawVine);
 }).catch(()=>{});
})();