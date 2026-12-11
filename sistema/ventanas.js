// Aurora 98 · sistema/ventanas.js · ventanas, arrastres, menús de ventana, mensajes e iconos clicables
/* ---------- ventanas ---------- */
function clampWin(w,init){
 const dh=H-30;
 w.w=Math.min(w.w,W-4);w.h=Math.min(w.h,dh-2);
 if(init){w.x=Math.max(0,Math.min(w.x,W-w.w));w.y=Math.max(0,Math.min(w.y,dh-w.h))}
 else{w.x=Math.min(Math.max(w.x,-w.w+80),W-80);w.y=Math.min(Math.max(w.y,0),dh-24)}
}
function place(w){
 const st=w.el.style;
 if(w.max){st.left='0';st.top='0';st.width=W+'px';st.height=(H-30)+'px'}
 else{st.left=w.x+'px';st.top=w.y+'px';st.width=w.w+'px';st.height=w.h+'px'}
}
function focus(w){
 w.z=++zTop;w.el.style.zIndex=w.z;
 for(const x of wins){x.el.classList.toggle('act',x===w);x.btn&&x.btn.classList.toggle('on',x===w)}
}
function topWin(ex){return wins.filter(x=>!x.min&&x!==ex).sort((a,b)=>b.z-a.z)[0]}
function refocus(ex){const t=topWin(ex);if(t)focus(t);else for(const x of wins){x.el.classList.remove('act');x.btn&&x.btn.classList.remove('on')}}
function minimize(w){w.min=true;w.el.style.display='none';refocus(w)}
function restore(w){w.min=false;w.el.style.display='';focus(w)}
function toggleMax(w){
 w.max=!w.max;w.el.classList.toggle('max',w.max);
 const b=w.el.querySelector('.mx');if(b)b.innerHTML=w.max?GL.res:GL.max;
 place(w);w.onresize&&w.onresize();
}
function close(w){
 if(!w.o.dialog&&performance.now()-w.t0<1500&&typeof chipEvent==='function')chipEvent('quickclose',w);
 w.onclose&&w.onclose();w.el.remove();w.btn&&w.btn.remove();
 wins.splice(wins.indexOf(w),1);refocus();
}
// arrastrar: con el dedo no se usa captura explícita (en algunos móviles se queda pegada y bloquea los toques);
// se escucha en toda la ventana y el final se ejecuta una sola vez pase lo que pase
function track(t,e,move,end){
 const id=e.pointerId,touch=e.pointerType!=='mouse';
 if(!touch)try{t.setPointerCapture(id)}catch(_){}
 const sx=e.clientX,sy=e.clientY;let done=false;
 const mv=ev=>{if(ev.pointerId===id)move((ev.clientX-sx)/S,(ev.clientY-sy)/S)};
 const up=ev=>{if(done||(ev&&ev.pointerId!==undefined&&ev.pointerId!==id))return;done=true;
  removeEventListener('pointermove',mv,true);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true);t.removeEventListener('lostpointercapture',up);
  try{if(t.hasPointerCapture&&t.hasPointerCapture(id))t.releasePointerCapture(id)}catch(_){}
  TRACKS.delete(up);end&&end()};
 addEventListener('pointermove',mv,true);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);t.addEventListener('lostpointercapture',up);
 TRACKS.add(up);
}
const TRACKS=new Set();
// si la página pierde el foco o se oculta en mitad de un arrastre, se da por terminado
const endTracks=()=>{TRACKS.forEach(f=>f({}));TRACKS.clear()};
addEventListener('blur',endTracks);document.addEventListener('visibilitychange',()=>{if(document.hidden)endTracks()});
function makeWin(o){
 const el=document.createElement('div');el.className='win rz';
 el.innerHTML=`<div class="tb">${o.icon?svg(o.icon,16):''}<span class="tt"></span>${o.dialog?'':`<button class="tbb mn rz" aria-label="Minimizar">${GL.min}</button><button class="tbb mx rz" aria-label="Maximizar">${GL.max}</button>`}<button class="tbb cl rz" aria-label="Cerrar">${GL.cl}</button></div>${o.menu?'<div class="mb"></div>':''}<div class="wb"></div>${o.resize?'<div class="grip"></div>':''}`;
 scr.appendChild(el);
 const w={el,o,min:false,max:false,x:0,y:0,w:o.w,h:o.h||0,z:0,t0:performance.now()};
 w.setTitle=t=>{el.querySelector('.tt').textContent=t;if(w.btn)w.btn.querySelector('span').textContent=t};
 if(!o.dialog){
  const b=document.createElement('button');b.className='tbtn rz';b.innerHTML=(o.icon?svg(o.icon,16):'')+'<span></span>';
  b.onclick=()=>{if(!w.min&&el.classList.contains('act'))minimize(w);else restore(w)};
  tasks.appendChild(b);w.btn=b;
 }
 w.setTitle(o.title);wins.push(w);
 const n=cascade++%7;w.x=110+n*24;w.y=16+n*22;
 if(o.h){clampWin(w,true);if(o.center){w.x=(W-w.w)/2;w.y=(H-30-w.h)/2}place(w)}
 if(o.menu)menubar(el.querySelector('.mb'),o.menu(w),w);
 o.body(el.querySelector('.wb'),w);
 if(!o.h){el.style.width=Math.min(w.w,W-4)+'px';w.h=el.offsetHeight;clampWin(w,true);if(o.center){w.x=(W-w.w)/2;w.y=Math.max(0,(H-30-w.h)/2)}place(w)}
 focus(w);
 el.addEventListener('pointerdown',()=>{if(!el.classList.contains('act'))focus(w)},true);
 const tb=el.querySelector('.tb');let lastT=0;
 // un oyente de ratón vacío hace que el móvil trate la barra como tocable y no desvíe el toque al botón más cercano
 tb.addEventListener('mousedown',()=>{});
 tb.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  const now=Date.now();
  if(now-lastT<350&&o.resize){lastT=0;toggleMax(w);return}
  lastT=now;if(w.max)return;
  const ox=w.x,oy=w.y;
  track(tb,e,(dx,dy)=>{w.x=ox+dx;w.y=oy+dy;clampWin(w);place(w)});
 });
 el.querySelector('.cl').onclick=()=>close(w);
 const mn=el.querySelector('.mn');if(mn)mn.onclick=()=>minimize(w);
 const mx=el.querySelector('.mx');if(mx){if(o.resize)mx.onclick=()=>toggleMax(w);else mx.disabled=true}
 const g=el.querySelector('.grip');
 if(g)g.addEventListener('pointerdown',e=>{
  e.stopPropagation();const ow=w.w,oh=w.h;
  track(g,e,(dx,dy)=>{w.w=Math.min(W-w.x,Math.max(o.minW||220,ow+dx));w.h=Math.min(H-30-w.y,Math.max(o.minH||140,oh+dy));place(w);w.onresize&&w.onresize()});
 });
 return w;
}
function menubar(mb,defs,w){
 defs.forEach(d=>{
  const b=document.createElement('button');b.textContent=d.t;mb.appendChild(b);
  b.onclick=e=>{
   e.stopPropagation();const was=b.classList.contains('open');closeDD();if(was)return;
   b.classList.add('open');
   const dd=document.createElement('div');dd.className='dd rz';
   dd.style.left=b.offsetLeft+'px';dd.style.top=(mb.offsetTop+mb.offsetHeight)+'px';
   d.items.forEach(it=>{
    if(it==='-'){dd.appendChild(document.createElement('hr'));return}
    const ib=document.createElement('button');ib.textContent=it[0];
    ib.onclick=ev=>{ev.stopPropagation();closeDD();it[1]()};dd.appendChild(ib);
   });
   w.el.appendChild(dd);
  };
 });
}
function closeDD(){document.querySelectorAll('.dd').forEach(x=>x.remove());document.querySelectorAll('.mb>button.open').forEach(x=>x.classList.remove('open'))}
function msg(title,text,icon,cb){
 return makeWin({title,dialog:true,w:340,center:true,body:(b,w)=>{
  b.innerHTML=`<div class="mbx">${svg(icon||'info',32)}<div class="mt"></div></div><div class="mbtns"><button class="btn">Aceptar</button></div>`;
  b.querySelector('.mt').textContent=text;
  const k=b.querySelector('.btn');k.onclick=()=>{close(w);cb&&cb()};setTimeout(()=>k.focus(),0);
 }});
}
function bindIcons(box,open){
 let last=null,lt=0;
 box.addEventListener('click',e=>{
  const ic=e.target.closest('.ic');
  box.querySelectorAll('.ic.sel').forEach(x=>x.classList.remove('sel'));
  if(!ic)return;ic.classList.add('sel');
  const now=Date.now();
  if(ptype!=='mouse'||(last===ic&&now-lt<500)){last=null;open(ic.dataset.k);return}
  last=ic;lt=now;
 });
 box.addEventListener('keydown',e=>{const ic=e.target.closest('.ic');if(e.key==='Enter'&&ic){e.preventDefault();open(ic.dataset.k)}});
}
