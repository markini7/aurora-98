// Aurora 98 · pruebas/memory.js · rama del Dibujo: en la fecha escondida del calendario empieza un memory de parejas
/* ---------- memory (cartas por parejas con iconos del ordenador) ---------- */
const MEM={done:false};
const MEM_ICONOS=['mineb','chip','paint','pc','folder','mail','bin','web'];
const MEM_CARTA=TACTIL?66:58;
function memoryOpen(){
 if(MEM.done)return;
 openApp('memory');
}
function memory(b,w){
 let deck,open,found,tries,lock;
 b.innerHTML=`<div class="mem"><div class="memhead sk"><span>Intentos: <b class="mtries">0</b></span><button class="btn sm mnew">Repartir</button></div><div class="memgrid" style="--mk:${MEM_CARTA}px"></div></div>`;
 const g=$('.memgrid',b),tr=$('.mtries',b);hmRefresh();
 function deal(){
  deck=[...MEM_ICONOS,...MEM_ICONOS].map(k=>({k,up:false,ok:false}));
  for(let i=deck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
  open=[];found=0;tries=0;lock=false;draw();
 }
 function draw(){
  tr.textContent=tries;
  g.innerHTML=deck.map((c,i)=>`<button class="mcard${c.up||c.ok?' up':''}${c.ok?' ok':''}" data-i="${i}" aria-label="Carta ${i+1}">${c.up||c.ok?svg(c.k,Math.round(MEM_CARTA*.6)):''}</button>`).join('');
 }
 g.addEventListener('click',e=>{
  const el=e.target.closest('.mcard');if(!el||lock)return;const c=deck[+el.dataset.i];
  if(c.up||c.ok)return;
  c.up=true;open.push(c);snd('tick');
  if(open.length===2){
   tries++;const [a,z]=open;
   if(a.k===z.k){a.ok=z.ok=true;a.up=z.up=false;open=[];found++;
    if(found===MEM_ICONOS.length){MEM.done=true;draw();snd('chime');setTimeout(()=>{if(wins.includes(w))close(w);fragment('Calendario')},900);return}}
   else{lock=true;setTimeout(()=>{a.up=z.up=false;open=[];lock=false;if(wins.includes(w))draw()},850)}
  }
  draw();
 });
 $('.mnew',b).onclick=deal;
 w.reset=deal;
 if(/[?&]prueba\b/.test(location.search))w.cheat=()=>{deck.forEach(c=>{c.ok=true;c.up=false});found=MEM_ICONOS.length;MEM.done=true;draw();setTimeout(()=>{if(wins.includes(w))close(w);fragment('Calendario')},300)};
 deal();
}


// registro: así se abre este juego (memoryOpen() desde el calendario, en la fecha FECHA_MEMORY)
APPS.memory=()=>makeWin({title:'Memoria',icon:'cards',w:4*MEM_CARTA+3*6+30,center:true,body:memory,
  menu:w=>[{t:'Juego',items:[['Repartir',()=>w.reset()],'-',['Salir',()=>close(w)]]}]});SINGLE.memory=1;
