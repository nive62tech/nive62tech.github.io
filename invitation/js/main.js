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
 const W=box.clientWidth,H=box.clientHeight,m=W<700,cx=m?27:W/2,amp=m?8:36;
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
