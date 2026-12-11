// Aurora 98 · sistema/escritorio.js · escritorio, menú Inicio y bandeja
// los fondos con dibujo se quitaron: el escritorio se queda en verde azulado liso
try{localStorage.removeItem('a98_fondo')}catch(_){}

/* ---------- escritorio ---------- */
desk.innerHTML=DESK.map(([k,n,i])=>`<button class="ic" data-k="${k}">${svg(i)}<span>${n}</span></button>`).join('');
bindIcons(desk,k=>k==='readme'?openApp('notepad',{name:'Léame.txt',text:README}):openApp(k));

/* ---------- menú inicio ---------- */
const ACT=[];
const mk=(items,top)=>`<ul class="menu">${items.map(it=>{if(it==='-')return'<li class="sep"></li>';const a=ACT.push(it)-1;return`<li data-a="${a}"${it.sub?' class="sub"':''}>${svg(it.i,top?24:16)}<span>${it.t}</span>${it.sub?mk(it.sub):''}</li>`}).join('')}</ul>`;
smenu.innerHTML='<div class="banner"><span><b>Aurora</b> 98</span></div>'+mk(START,true);
const startB=$('#start');startB.innerHTML=svg('logo',20)+'Inicio';
function closeStart(){smenu.classList.remove('show');startB.classList.remove('on');smenu.querySelectorAll('li.open').forEach(x=>x.classList.remove('open'))}
startB.onclick=()=>{if(smenu.classList.contains('show'))closeStart();else{closeDD();smenu.classList.add('show');startB.classList.add('on')}};
smenu.addEventListener('click',e=>{
 const li=e.target.closest('li');if(!li||li.classList.contains('sep'))return;
 const it=ACT[li.dataset.a];
 if(it.sub){const was=li.classList.contains('open');[...li.parentElement.children].forEach(x=>{x.classList.remove('open');x.querySelectorAll('li.open').forEach(y=>y.classList.remove('open'))});if(!was)li.classList.add('open');return}
 closeStart();if(it.a)openApp(it.a);if(it.fn)it.fn();
});
smenu.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse')return;const li=e.target.closest('li');if(!li)return;
 [...li.parentElement.children].forEach(x=>{if(x!==li){x.classList.remove('open');x.querySelectorAll('li.open').forEach(y=>y.classList.remove('open'))}});
});
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('.dd,.mb'))closeDD();
 if(!e.target.closest('#smenu,#start'))closeStart();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeStart();closeDD()}});
scr.addEventListener('contextmenu',e=>{if(!e.target.closest('textarea,input'))e.preventDefault()});
document.addEventListener('gesturestart',e=>e.preventDefault());

/* ---------- bandeja ---------- */
const clk=$('#clock');
const upClock=()=>{const d=new Date();clk.textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
upClock();setInterval(upClock,5000);
clk.onclick=()=>openApp('date');
$('#fsb').innerHTML=svg('fs',14);
function toggleFS(){
 const d=document,el=d.documentElement;
 try{
  if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}
  else{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}}).catch(()=>{})}
 }catch(_){}
}
$('#fsb').onclick=toggleFS;
