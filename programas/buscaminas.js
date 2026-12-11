// Aurora 98 · programas/buscaminas.js · Buscaminas
/* ---------- buscaminas ---------- */
const FACE={
 ok:'<circle cx="16" cy="16" r="12" fill="#ff0" stroke="#000" stroke-width="1.5"/><rect x="11" y="11" width="3" height="3"/><rect x="18" y="11" width="3" height="3"/><path d="M10 19q6 6 12 0" stroke="#000" stroke-width="1.8" fill="none"/>',
 oh:'<circle cx="16" cy="16" r="12" fill="#ff0" stroke="#000" stroke-width="1.5"/><rect x="11" y="10" width="3" height="4"/><rect x="18" y="10" width="3" height="4"/><circle cx="16" cy="21" r="3" fill="none" stroke="#000" stroke-width="1.8"/>',
 chip:'<rect x="2" y="2" width="28" height="28" rx="6" fill="#031203" stroke="#0d2a10"/><circle cx="16" cy="16" r="10" fill="#39ff6a"/><ellipse cx="12.5" cy="13.5" rx="1.6" ry="2.4" fill="#031203"/><ellipse cx="19.5" cy="13.5" rx="1.6" ry="2.4" fill="#031203"/><path d="M10.5 18q5.5 5 11 0" stroke="#031203" stroke-width="1.8" fill="none"/>',
 dead:'<circle cx="16" cy="16" r="12" fill="#ff0" stroke="#000" stroke-width="1.5"/><path d="M10 10l4 4M14 10l-4 4M18 10l4 4M22 10l-4 4" stroke="#000" stroke-width="1.5"/><path d="M10 23q6-6 12 0" stroke="#000" stroke-width="1.8" fill="none"/>',
 win:'<circle cx="16" cy="16" r="12" fill="#ff0" stroke="#000" stroke-width="1.5"/><path d="M7 12h18" stroke="#000" stroke-width="1.5"/><rect x="9" y="11" width="6" height="4" rx="1"/><rect x="17" y="11" width="6" height="4" rx="1"/><path d="M10 19q6 6 12 0" stroke="#000" stroke-width="1.8" fill="none"/>'
};
// lado de cada casilla: más grande en pantallas táctiles para no pisar una mina sin querer
const MS_CELDA=TACTIL?42:26;
// aspectos de la partida especial (en prueba: se elige en el menú Aspecto con ?prueba)
const MS_TEMAS=[['fosforo','Fósforo verde'],['cifrado','Cifrado'],['bug','Bugueado'],['azul','Pantallazo azul'],['negativo','Negativo']];
let msTema=(()=>{try{return localStorage.getItem('a98_tema_minas')||'fosforo'}catch(_){return 'fosforo'}})();
const NUMC=['','#0000ff','#008000','#ff0000','#000080','#800000','#008080','#000','#808080'];
function mines(b,w){
 if(HS.on){hsCounter(b,w);return}
 const R=9,C=9,M=10;let mine,st,over,won,started,flags,t,tm,fm=false,boom=-1,esp=false;
 b.innerHTML=`<div class="ms" style="--cs:${MS_CELDA}px"><div class="mshead sk"><div class="led lm"></div><button class="face rz" aria-label="Nueva partida"></button><div class="led lt"></div></div><div class="msgrid sk"></div><button class="btn fm">${svg('flag',16)}Modo bandera</button></div>`;
 const ms=$('.ms',b),g=$('.msgrid',b),face=$('.face',b),lm=$('.lm',b),lt=$('.lt',b),fmb=$('.fm',b);
 const pad=n=>n<0?'-'+String(Math.min(99,-n)).padStart(2,'0'):String(Math.min(999,n)).padStart(3,'0');
 const setFace=f=>face.innerHTML=svg('x',28).replace('</svg>',FACE[f]+'</svg>');
 const nb=i=>{const r=i/C|0,c=i%C,o=[];for(let dr=-1;dr<2;dr++)for(let dc=-1;dc<2;dc++){if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;if(rr>=0&&rr<R&&cc>=0&&cc<C)o.push(rr*C+cc)}return o};
 const cnt=i=>nb(i).filter(j=>mine[j]).length;
 const idle=()=>setFace(esp?'chip':'ok');
 function reset(){mine=Array(R*C).fill(false);st=Array(R*C).fill(0);over=won=started=false;flags=0;t=0;boom=-1;clearInterval(tm);idle();draw()}
 function plant(s){const safe=[s,...nb(s)];let k=0;while(k<M){const i=Math.random()*R*C|0;if(mine[i]||safe.includes(i))continue;mine[i]=true;k++}}
 function reveal(i){
  if(st[i]!==0)return;
  if(mine[i]){over=true;boom=i;clearInterval(tm);setFace('dead');if(typeof chipEvent==='function')chipEvent('boom');return}
  const s=[i];while(s.length){const j=s.pop();if(st[j]!==0)continue;st[j]=1;if(!cnt(j))nb(j).forEach(k=>{if(st[k]===0&&!mine[k])s.push(k)})}
  if(st.filter(x=>x===1).length===R*C-M){over=won=true;clearInterval(tm);setFace('win');mine.forEach((m,k)=>{if(m&&st[k]!==2){st[k]=2;flags++}});if(esp&&!HS.done)w.winHide=true}
 }
 function draw(){
  lm.textContent=pad(M-flags);lt.textContent=pad(t);
  const cif=esp&&msTema==='cifrado',bug=esp&&msTema==='bug',hex='0123456789ABCDEF',rh=()=>hex[Math.random()*16|0]+hex[Math.random()*16|0];
  const fs=Math.round(MS_CELDA*.67),mz=Math.round(MS_CELDA*.75);
  let h='';
  for(let i=0;i<R*C;i++){
   let cls='cell',inner='';
   if(st[i]===1){cls+=' o';const n=cnt(i);if(n)inner=`<span style="color:${NUMC[n]}">${n}</span>`}
   else if(over&&mine[i]&&st[i]!==2){cls+=' o mina'+(i===boom?' boom':'');inner=svg('mineb',mz)}
   else{cls+=' rz';if(st[i]===2)inner=svg('flag',fs);else if(cif)inner=`<i>${rh()}</i>`}
   // bugueado: algunas casillas descolocadas o con colores rotos
   let sty='';if(bug&&Math.random()<.07)sty=` style="transform:translate(${(Math.random()*6-3)|0}px,${(Math.random()*4-2)|0}px)${Math.random()<.5?';filter:hue-rotate('+(Math.random()*360|0)+'deg) saturate(6)':''}"`;
   h+=`<div class="${cls}" data-i="${i}"${sty}></div>`.replace('></div>','>'+inner+'</div>');
  }
  g.innerHTML=h;
 }
 const flag=i=>{if(st[i]===0){st[i]=2;flags++}else if(st[i]===2){st[i]=0;flags--}checkPattern()};
 // el patrón de la captura: las banderas exactas en un tablero sin tocar convierten la partida en especial
 const patOk=()=>flags===M&&MINAS_PATRON.every(([r,c])=>st[r*C+c]===2);
 const setTema=()=>{ms.className='ms esp t-'+msTema};
 // prueba de aspectos: elegir uno vuelve especial la partida al momento
 w.tema=k=>{msTema=k;try{localStorage.setItem('a98_tema_minas',k)}catch(_){}esp=true;setTema();reset()};
 function checkPattern(){
  if(esp||started||HS.done||HS.on||!patOk())return;
  esp=true;over=true;setFace('chip');snd('chime');
  setTimeout(()=>{if(!wins.includes(w))return;setTema();over=false;reset()},900);
 }
 g.addEventListener('pointerdown',e=>{if(!over&&e.target.closest('.cell'))setFace('oh')});
 const unoh=()=>{if(!over)idle()};
 g.addEventListener('pointerup',unoh);g.addEventListener('pointerleave',unoh);
 g.addEventListener('click',e=>{
  const c=e.target.closest('.cell');if(!c||over)return;const i=+c.dataset.i;
  if(fm)flag(i);
  else{if(st[i]!==0)return;if(!started){started=true;plant(i);tm=setInterval(()=>{t++;lt.textContent=pad(t)},1000)}reveal(i)}
  draw();afterWin();
 });
 g.addEventListener('contextmenu',e=>{e.preventDefault();const c=e.target.closest('.cell');if(!c||over)return;flag(+c.dataset.i);draw()});
 face.onclick=reset;
 fmb.onclick=()=>{fm=!fm;fmb.classList.toggle('on',fm)};
 function afterWin(){if(!w.winHide)return;w.winHide=false;esp=false;const idx=mine.map((m,k)=>m?k:-1).filter(k=>k>=0);setTimeout(()=>{if(wins.includes(w)&&!HS.on)hideMines(w,g,idx)},650)}
 if(/[?&]prueba\b/.test(location.search))w.cheat=()=>{if(over)return;if(!started){started=true;plant(40)}for(let k=0;k<R*C;k++)if(!mine[k])st[k]=1;over=won=true;clearInterval(tm);setFace('win');mine.forEach((m,k)=>{if(m&&st[k]!==2){st[k]=2;flags++}});if(esp&&!HS.done)w.winHide=true;draw();afterWin()};
 w.reset=reset;w.onclose=()=>clearInterval(tm);
 reset();
}


// registro: así se abre este programa (openApp('mines'))
APPS.mines=()=>makeWin({title:'Buscaminas',icon:'mine',w:9*MS_CELDA+26,body:mines,menu:w=>[...(/[?&]prueba\b/.test(location.search)?[{t:'Aspecto',items:MS_TEMAS.map(([k,n])=>[n,()=>w.tema(k)])}]:[]),{t:'Juego',items:[['Nuevo',()=>w.reset()],'-',['Salir',()=>close(w)]]},{t:'Ayuda',items:[['Cómo se juega',()=>msg('Buscaminas','Descubre todas las casillas sin minas.\nCada número dice cuántas minas tiene alrededor.\nMarca las minas con el clic derecho o con el modo bandera.')]]}]});SINGLE.mines=1;
