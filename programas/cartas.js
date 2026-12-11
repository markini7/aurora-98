// Aurora 98 · programas/cartas.js · motor común de las cartas (dibujo, arrastre, toques)
/* ---------- cartas: Solitario y Carta Blanca ---------- */
const SUITS=['♠','♥','♦','♣'],RANKS=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],CW=50,CH=68;
const red=c=>c.s===1||c.s===2;
function newDeck(seed){
 const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({s,r,up:false});
 let x=seed||((Math.random()*2**31)|0);const rnd=()=>{x=(x*1103515245+12345)&0x7fffffff;return x/0x7fffffff};
 for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d;
}
function cardHTML(c){
 if(!c.up)return'<div class="cd bk"></div>';
 const s=SUITS[c.s],r=RANKS[c.r];
 return`<div class="cd${red(c)?' rd':''}"><span class="ci">${r}<br>${s}</span><span class="cc${c.r>10?' cf':''}">${c.r>10?r+s:s}</span><span class="ci cb">${r}<br>${s}</span></div>`;
}
// motor común: G.piles = [{k:'stock'|'waste'|'found'|'tab'|'cell',x,y,cards,fan}], G.pick(p,i), G.drop(p,i,q), G.tap(p,i)
function cardTable(b,w,G){
 b.innerHTML=`<div class="felt"></div><div class="status"></div>`;
 const felt=$('.felt',b),st=$('.status',b);
 function render(){
  const fh=felt.clientHeight||300;felt.innerHTML='';
  G.piles.forEach((p,pi)=>{
   const slot=document.createElement('div');slot.className='cslot'+(p.k==='found'?' cfnd':'')+(p.k==='stock'?' cstk':'');slot.style.left=p.x+'px';slot.style.top=p.y+'px';slot.dataset.p=pi;felt.appendChild(slot);
   let y=p.y;const n=p.cards.length,ups=p.cards.filter(c=>c.up).length,downs=n-ups;
   let du=5,uu=16;if(p.fan&&n>1){const need=downs*du+(ups-1)*uu,av=fh-p.y-CH-6;if(need>av){const k=av/need;du*=k;uu*=k}}
   p.cards.forEach((c,ci)=>{
    if(!p.fan&&ci<n-2)return;
    const el=document.createElement('div');el.innerHTML=cardHTML(c);const e=el.firstChild;e.style.left=p.x+'px';e.style.top=(p.fan?y:p.y)+'px';e.dataset.p=pi;e.dataset.i=ci;felt.appendChild(e);
    if(p.fan)y+=c.up?uu:du;
   });
  });
  st.textContent=G.status();
 }
 G.render=render;
 const hit=(x,y)=>{let best=-1,bd=1e9;G.piles.forEach((p,pi)=>{const n=p.cards.length,top=p.fan&&n?(()=>{const els=felt.querySelectorAll(`.cd[data-p="${pi}"]`);return els.length?parseFloat(els[els.length-1].style.top):p.y})():p.y;
  const cx=p.x+CW/2,cy=top+CH/2,d=Math.hypot(x-cx,y-cy);if(x>p.x-20&&x<p.x+CW+20&&y>p.y-20&&y<top+CH+30&&d<bd){bd=d;best=pi}});return best};
 felt.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.cd'),sl=e.target.closest('.cslot');
  if(!el){if(sl&&G.piles[sl.dataset.p].k==='stock'){G.tap(+sl.dataset.p,-1);render()}return}
  e.preventDefault();
  const pi=+el.dataset.p,ci=+el.dataset.i;
  if(!G.pick(pi,ci)){G.tap(pi,ci);render();return}
  const grp=[...felt.querySelectorAll(`.cd[data-p="${pi}"]`)].filter(x=>+x.dataset.i>=ci);
  const r=felt.getBoundingClientRect(),ox=+el.style.left.slice(0,-2),oy=parseFloat(el.style.top);
  grp.forEach(x=>x.style.zIndex=50);let moved=false;
  track(felt,e,(dx,dy)=>{if(Math.hypot(dx,dy)>5)moved=true;grp.forEach(x=>x.style.transform=`translate(${dx}px,${dy}px)`)},()=>{});
  const up=ev=>{felt.removeEventListener('pointerup',up);felt.removeEventListener('pointercancel',up);
   if(!moved){G.tap(pi,ci);render();return}
   const x=(ev.clientX-r.left)/S-(e.clientX-r.left)/S+ox+CW/2,y=(ev.clientY-r.top)/S-(e.clientY-r.top)/S+oy+CH/2;
   const q=hit(x,y);if(q>=0&&q!==pi)G.drop(pi,ci,q);render()};
  felt.addEventListener('pointerup',up);felt.addEventListener('pointercancel',up);
 });
 const ro=new ResizeObserver(()=>render());ro.observe(felt);w.onclose=()=>ro.disconnect();
}
function won(w,G){setTimeout(()=>{snd('chime');if(chipOn){chipPlay('laugh')}msg(w.o.title,'¡Enhorabuena, has ganado!\n¿Quiere jugar otra vez?','info',()=>{G.deal();G.render()})},250)}
