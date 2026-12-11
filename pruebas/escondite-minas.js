// Aurora 98 · pruebas/escondite-minas.js · rama del Buscaminas: las minas escapan y se esconden
/* ---------- escondite de minas (rama del Buscaminas) ---------- */
const HS={on:false,done:false,found:0,pos:{}};const HSN=10;
const rectL=el=>{const r=el.getBoundingClientRect();return{x:r.left/S,y:r.top/S,w:r.width/S,h:r.height/S}};
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
const deskIc=k=>desk.querySelector(`.ic[data-k="${k}"]`);
// los diez escondites, en el orden de la lista de Marcos
// la mina escondida detrás de Chip se mueve con él (abajo a la derecha de su centro, asomando un poco)
const hmChipPos=()=>{const c=ctr(rectL(cst));return{x:c.x+CR*.95,y:c.y+CR*.25}};
function hmFollowChip(m){
 const step=()=>{if(!m.isConnected)return;
  if(chipOn){const c=hmChipPos();m.style.left=(c.x-MS_CELDA/2)+'px';m.style.top=(c.y-MS_CELDA/2)+'px';m.style.zIndex=(parseInt(chipEl.style.zIndex)||99985)-1}
  requestAnimationFrame(step)};
 requestAnimationFrame(step)}
const SPOTS=[
 {id:'chip',abs(){const c=chipOn?hmChipPos():{x:W-14-75,y:H-44-73};return{x:c.x,y:c.y,z:99984}}},
 {id:'bin',host:1,via:()=>deskIc('bin').querySelector('svg')},
 {id:'bar',abs(){const bt=30+MS_MINA/6-MS_CELDA/2;return{x:W*.46,y:H-bt-MS_CELDA/2,z:99989,bottom:bt}}},
 {id:'clock',host:1,via:()=>$('#clock')},
 {id:'d1',abs(){return{x:W*.54,y:(H-30)*.42,z:5,pct:[.54,.42]}}},
 {id:'d2',abs(){return{x:W*.82,y:(H-30)*.17,z:5,pct:[.82,.17]}}},
 {id:'pc',host:1,via:()=>deskIc('pc').querySelector('svg')},
 {id:'win',abs(w){const c=ctr(rectL(w.el));return{x:c.x,y:c.y,z:5}}},
 {id:'paint',host:1,via:()=>deskIc('paint').querySelector('svg')},
 {id:'start',host:1,via:()=>startB.querySelector('svg')}
];
function hmMake(id,cls){const m=document.createElement('span');m.className='hm'+(cls?' '+cls:'');m.dataset.s=id;m.setAttribute('role','button');m.setAttribute('aria-label','Mina');m.innerHTML=svg('mineb',MS_MINA);
 m.addEventListener('pointerdown',e=>e.stopPropagation());
 m.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();hmFound(id,m)});return m}
const hmLive=id=>HS.on&&HS.pos[id]&&!HS.pos[id].found;
function hmRefresh(){
 if(!HS.on)return;
 const put=(id,host,cls,style)=>{if(!host||!hmLive(id)||!HS.pos[id].landed||host.querySelector(`.hm[data-s="${id}"]`))return;const m=hmMake(id,cls);if(style)m.style.cssText=style;host.appendChild(m)};
 document.querySelectorAll('.xview[data-hk="bin"]').forEach(v=>{if(v.querySelector('.empty'))v.innerHTML='';put('bin',v,'inl')});
 document.querySelectorAll('.xview[data-hk="pc"]').forEach(v=>put('pc',v,'inl'));
 document.querySelectorAll('.tool[data-t="fill"]').forEach(t=>put('paint',t,'','inset:0;width:auto;height:auto'));
 {const bn=$('.banner',smenu);put('start',bn,'ban');if(bn){const m=bn.querySelector('.hm');if(m)bn.insertBefore(m,bn.firstChild)}}
 document.querySelectorAll('.clk').forEach(c=>put('clock',c,'','top:55px;left:calc(50% - var(--mc)/2)'));
}
function hmPlaceAbs(id,p){if(!hmLive(id))return;const m=hmMake(id);m.style.zIndex=p.z;
 if(p.pct){m.style.left=`calc(${p.pct[0]*100}% - var(--mc)/2)`;m.style.top=`calc(${p.pct[1]*100}% - var(--mc)/2 - ${p.pct[1]*30}px)`}
 else{m.style.left=(p.x-MS_CELDA/2)+'px';if(p.bottom!=null)m.style.bottom=p.bottom+'px';else m.style.top=(p.y-MS_CELDA/2)+'px'}
 scr.appendChild(m);if(id==='chip')hmFollowChip(m)}
function hsCounter(b,w){b.innerHTML='<div class="ms esp"><div class="mshead sk hsbox"><div class="led hsled" aria-live="polite"></div></div></div>';w.reset=()=>{};hmCount();
 requestAnimationFrame(()=>{w.el.style.height='auto';w.h=w.el.offsetHeight;place(w)})}
function hmCount(){document.querySelectorAll('.hsled').forEach(e=>e.textContent=HS.found+'/'+HSN)}
function hideMines(w,g,idx){
 HS.on=true;HS.found=0;HS.pos={};
 const starts=idx.map(i=>ctr(rectL(g.children[i])));
 const b=w.el.querySelector('.wb');hsCounter(b,w);w.el.style.height='auto';w.h=w.el.offsetHeight;place(w);
 if(chipOn){chipPlay('surprised');setTimeout(()=>chipOn&&chipSay(FRASES.minasEscapan),900)}
 SPOTS.forEach((sp,k)=>{
  const p=sp.abs?sp.abs(w):null;HS.pos[sp.id]={found:false,landed:false};
  const tgt=p?{x:p.x,y:p.y}:ctr(rectL(sp.via()));
  bounce(starts[k]||starts[0],tgt,k*110,sp.host&&!sp.stay,()=>{HS.pos[sp.id].landed=true;if(p)hmPlaceAbs(sp.id,p);hmRefresh()});
 });
}
function bounce(a,b,delay,shrink,done){
 const r=MS_MINA/2;const el=document.createElement('span');el.className='hball';el.innerHTML=svg('mineb',MS_MINA);el.style.transform=`translate(${a.x-r}px,${a.y-r}px)`;scr.appendChild(el);
 const dist=Math.hypot(b.x-a.x,b.y-a.y),H0=Math.min(150,45+dist*.3),wts=[1,.55,.3],tot=wts.reduce((p,c)=>p+c),fr=[];let acc=0;
 wts.forEach((wt,h)=>{const t0=acc/tot,t1=(acc+wt)/tot,hh=H0*wt*wt;
  for(let k=h?1:0;k<=12;k++){const u=k/12,t=t0+(t1-t0)*u,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t-hh*4*u*(1-u),land=k===0||k===12;
   fr.push({offset:Math.min(1,t),transform:`translate(${x-r}px,${y-r}px) scale(${land?1.3:1},${land?.7:1})`})}
  acc+=wt});
 fr[fr.length-1].transform=`translate(${b.x-r}px,${b.y-r}px) scale(1,1)`;
 const an=el.animate(fr,{duration:Math.min(1800,900+dist*1.1),delay,easing:'linear',fill:'forwards'});
 an.onfinish=()=>{if(!shrink){el.remove();done();return}
  const z=el.animate([{transform:`translate(${b.x-r}px,${b.y-r}px) scale(1)`},{transform:`translate(${b.x-r}px,${b.y-r}px) scale(0)`}],{duration:180,fill:'forwards'});z.onfinish=()=>{el.remove();done()}};
}
function hmFound(id,m){
 if(!hmLive(id))return;HS.pos[id].found=true;HS.found++;snd('note');
 document.querySelectorAll(`.hm[data-s="${id}"]`).forEach(x=>{if(x===m){x.classList.add('hpop');setTimeout(()=>x.remove(),400)}else x.remove()});
 hmCount();
 if(HS.found>=HSN){HS.done=true;setTimeout(()=>{HS.on=false;
  fragment('Buscaminas');
 },500)}
}
