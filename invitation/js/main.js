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
  hero.insertAdjacentHTML('afterbegin','<svg class="blossom tl" viewBox="0 0 200 200" aria-hidden="true"><path d="M0 0Q48 -7 95 0Q48 5 0 0Z" fill="#9db59a" opacity=".85" transform="translate(4 6) rotate(66)"/><path d="M0 0Q50 -7 100 0Q50 5 0 0Z" fill="#9db59a" opacity=".85" transform="translate(10 2) rotate(18)"/><path d="M0 0Q35 -7 70 0Q35 5 0 0Z" fill="#9db59a" opacity=".85" transform="translate(2 4) rotate(82)"/><path d="M0 0Q38 -7 75 0Q38 5 0 0Z" fill="#9db59a" opacity=".85" transform="translate(12 10) rotate(40)"/><path d="M-6 -6Q95 35 188 62" fill="none" stroke="#7f9a7c" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="9.2" cy="0" rx="9.8" ry="5.3" fill="#a58ad6" transform="translate(77 26) rotate(-19)"/><ellipse cx="9.2" cy="0" rx="9.8" ry="5.3" fill="#bda6e6" transform="translate(77 26) rotate(63)"/><ellipse cx="8.7" cy="0" rx="9.3" ry="5.0" fill="#8c6fc4" transform="translate(88 30) rotate(-14)"/><ellipse cx="8.7" cy="0" rx="9.3" ry="5.0" fill="#bda6e6" transform="translate(88 30) rotate(64)"/><ellipse cx="8.2" cy="0" rx="8.8" ry="4.7" fill="#7d5bb5" transform="translate(99 34) rotate(-31)"/><ellipse cx="8.2" cy="0" rx="8.8" ry="4.7" fill="#8c6fc4" transform="translate(99 34) rotate(56)"/><ellipse cx="7.8" cy="0" rx="8.2" ry="4.5" fill="#7d5bb5" transform="translate(110 37) rotate(-20)"/><ellipse cx="7.8" cy="0" rx="8.2" ry="4.5" fill="#a58ad6" transform="translate(110 37) rotate(70)"/><ellipse cx="7.3" cy="0" rx="7.7" ry="4.2" fill="#7d5bb5" transform="translate(121 41) rotate(-18)"/><ellipse cx="7.3" cy="0" rx="7.7" ry="4.2" fill="#8c6fc4" transform="translate(121 41) rotate(70)"/><ellipse cx="6.8" cy="0" rx="7.2" ry="3.9" fill="#7d5bb5" transform="translate(131 45) rotate(-32)"/><ellipse cx="6.8" cy="0" rx="7.2" ry="3.9" fill="#a58ad6" transform="translate(131 45) rotate(54)"/><ellipse cx="6.3" cy="0" rx="6.7" ry="3.6" fill="#7d5bb5" transform="translate(142 48) rotate(-29)"/><ellipse cx="6.3" cy="0" rx="6.7" ry="3.6" fill="#7d5bb5" transform="translate(142 48) rotate(52)"/><ellipse cx="5.8" cy="0" rx="6.2" ry="3.4" fill="#7d5bb5" transform="translate(153 51) rotate(-30)"/><ellipse cx="5.8" cy="0" rx="6.2" ry="3.4" fill="#a58ad6" transform="translate(153 51) rotate(53)"/><ellipse cx="5.4" cy="0" rx="5.7" ry="3.1" fill="#bda6e6" transform="translate(163 55) rotate(-21)"/><ellipse cx="5.4" cy="0" rx="5.7" ry="3.1" fill="#7d5bb5" transform="translate(163 55) rotate(49)"/><ellipse cx="4.9" cy="0" rx="5.2" ry="2.8" fill="#7d5bb5" transform="translate(174 58) rotate(-28)"/><ellipse cx="4.9" cy="0" rx="5.2" ry="2.8" fill="#7d5bb5" transform="translate(174 58) rotate(68)"/><ellipse cx="4.4" cy="0" rx="4.7" ry="2.5" fill="#a58ad6" transform="translate(184 61) rotate(-25)"/><ellipse cx="4.4" cy="0" rx="4.7" ry="2.5" fill="#7d5bb5" transform="translate(184 61) rotate(58)"/><ellipse cx="4" cy="0" rx="6" ry="3" fill="#7d5bb5" transform="translate(188 62) rotate(16)"/><path d="M-6 -6Q70 70 148 152" fill="none" stroke="#7f9a7c" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="9.2" cy="0" rx="9.8" ry="5.3" fill="#a58ad6" transform="translate(58 59) rotate(8)"/><ellipse cx="9.2" cy="0" rx="9.8" ry="5.3" fill="#7d5bb5" transform="translate(58 59) rotate(96)"/><ellipse cx="8.7" cy="0" rx="9.3" ry="5.0" fill="#8c6fc4" transform="translate(67 68) rotate(12)"/><ellipse cx="8.7" cy="0" rx="9.3" ry="5.0" fill="#bda6e6" transform="translate(67 68) rotate(92)"/><ellipse cx="8.2" cy="0" rx="8.8" ry="4.7" fill="#7d5bb5" transform="translate(75 77) rotate(2)"/><ellipse cx="8.2" cy="0" rx="8.8" ry="4.7" fill="#bda6e6" transform="translate(75 77) rotate(94)"/><ellipse cx="7.8" cy="0" rx="8.2" ry="4.5" fill="#a58ad6" transform="translate(84 85) rotate(-9)"/><ellipse cx="7.8" cy="0" rx="8.2" ry="4.5" fill="#a58ad6" transform="translate(84 85) rotate(79)"/><ellipse cx="7.3" cy="0" rx="7.7" ry="4.2" fill="#a58ad6" transform="translate(93 94) rotate(-1)"/><ellipse cx="7.3" cy="0" rx="7.7" ry="4.2" fill="#bda6e6" transform="translate(93 94) rotate(84)"/><ellipse cx="6.8" cy="0" rx="7.2" ry="3.9" fill="#7d5bb5" transform="translate(101 103) rotate(4)"/><ellipse cx="6.8" cy="0" rx="7.2" ry="3.9" fill="#7d5bb5" transform="translate(101 103) rotate(93)"/><ellipse cx="6.3" cy="0" rx="6.7" ry="3.6" fill="#a58ad6" transform="translate(110 112) rotate(-7)"/><ellipse cx="6.3" cy="0" rx="6.7" ry="3.6" fill="#8c6fc4" transform="translate(110 112) rotate(97)"/><ellipse cx="5.8" cy="0" rx="6.2" ry="3.4" fill="#a58ad6" transform="translate(119 121) rotate(8)"/><ellipse cx="5.8" cy="0" rx="6.2" ry="3.4" fill="#a58ad6" transform="translate(119 121) rotate(81)"/><ellipse cx="5.4" cy="0" rx="5.7" ry="3.1" fill="#a58ad6" transform="translate(127 130) rotate(8)"/><ellipse cx="5.4" cy="0" rx="5.7" ry="3.1" fill="#8c6fc4" transform="translate(127 130) rotate(79)"/><ellipse cx="4.9" cy="0" rx="5.2" ry="2.8" fill="#8c6fc4" transform="translate(136 140) rotate(-6)"/><ellipse cx="4.9" cy="0" rx="5.2" ry="2.8" fill="#7d5bb5" transform="translate(136 140) rotate(95)"/><ellipse cx="4.4" cy="0" rx="4.7" ry="2.5" fill="#7d5bb5" transform="translate(145 149) rotate(14)"/><ellipse cx="4.4" cy="0" rx="4.7" ry="2.5" fill="#7d5bb5" transform="translate(145 149) rotate(86)"/><ellipse cx="4" cy="0" rx="6" ry="3" fill="#7d5bb5" transform="translate(148 152) rotate(46)"/><path d="M-6 -6Q20 95 56 190" fill="none" stroke="#7f9a7c" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="9.2" cy="0" rx="9.8" ry="5.3" fill="#a58ad6" transform="translate(18 78) rotate(23)"/><ellipse cx="9.2" cy="0" rx="9.8" ry="5.3" fill="#bda6e6" transform="translate(18 78) rotate(125)"/><ellipse cx="8.7" cy="0" rx="9.3" ry="5.0" fill="#8c6fc4" transform="translate(21 89) rotate(34)"/><ellipse cx="8.7" cy="0" rx="9.3" ry="5.0" fill="#a58ad6" transform="translate(21 89) rotate(125)"/><ellipse cx="8.2" cy="0" rx="8.8" ry="4.7" fill="#7d5bb5" transform="translate(24 100) rotate(37)"/><ellipse cx="8.2" cy="0" rx="8.8" ry="4.7" fill="#bda6e6" transform="translate(24 100) rotate(118)"/><ellipse cx="7.8" cy="0" rx="8.2" ry="4.5" fill="#a58ad6" transform="translate(28 111) rotate(32)"/><ellipse cx="7.8" cy="0" rx="8.2" ry="4.5" fill="#8c6fc4" transform="translate(28 111) rotate(112)"/><ellipse cx="7.3" cy="0" rx="7.7" ry="4.2" fill="#bda6e6" transform="translate(32 122) rotate(36)"/><ellipse cx="7.3" cy="0" rx="7.7" ry="4.2" fill="#7d5bb5" transform="translate(32 122) rotate(126)"/><ellipse cx="6.8" cy="0" rx="7.2" ry="3.9" fill="#8c6fc4" transform="translate(35 132) rotate(29)"/><ellipse cx="6.8" cy="0" rx="7.2" ry="3.9" fill="#a58ad6" transform="translate(35 132) rotate(113)"/><ellipse cx="6.3" cy="0" rx="6.7" ry="3.6" fill="#a58ad6" transform="translate(39 143) rotate(36)"/><ellipse cx="6.3" cy="0" rx="6.7" ry="3.6" fill="#8c6fc4" transform="translate(39 143) rotate(104)"/><ellipse cx="5.8" cy="0" rx="6.2" ry="3.4" fill="#a58ad6" transform="translate(43 154) rotate(25)"/><ellipse cx="5.8" cy="0" rx="6.2" ry="3.4" fill="#a58ad6" transform="translate(43 154) rotate(116)"/><ellipse cx="5.4" cy="0" rx="5.7" ry="3.1" fill="#bda6e6" transform="translate(47 165) rotate(25)"/><ellipse cx="5.4" cy="0" rx="5.7" ry="3.1" fill="#7d5bb5" transform="translate(47 165) rotate(125)"/><ellipse cx="4.9" cy="0" rx="5.2" ry="2.8" fill="#8c6fc4" transform="translate(51 176) rotate(19)"/><ellipse cx="4.9" cy="0" rx="5.2" ry="2.8" fill="#7d5bb5" transform="translate(51 176) rotate(120)"/><ellipse cx="4.4" cy="0" rx="4.7" ry="2.5" fill="#bda6e6" transform="translate(55 186) rotate(22)"/><ellipse cx="4.4" cy="0" rx="4.7" ry="2.5" fill="#a58ad6" transform="translate(55 186) rotate(112)"/><ellipse cx="4" cy="0" rx="6" ry="3" fill="#7d5bb5" transform="translate(56 190) rotate(69)"/></svg>'+br.replace('%C','bl')+br.replace('%C','br'));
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