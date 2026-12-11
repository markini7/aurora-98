// Aurora 98 · chip/reacciones.js · Chip: cómo reacciona a lo que haces (programas, toques, arrastres, caricias)
function chipEvent(type,w){
 if(!chipOn)return;
 if(type==='open'&&w.el&&w.app==='paint'&&(CM.paints===0||Math.random()<.45)){setTimeout(()=>{if(cmPaintShow(w))CM.paints++},650);return}
 if(type==='open'&&w.el){cLook=w.el;chipPlay('lookAt');
  const t=FRASES.abrir[w.app];
  if(t&&Math.random()<.5)setTimeout(()=>{if(chipOn&&(!cAct||cAct.name==='lookAt'))chipSay(t)},900)}
 if(type==='boom'){
  const t=performance.now(),again=t-(CM.lastBoom||-1e9)<45000;CM.lastBoom=t;
  if(again&&t-(CM.lastRoll||-1e9)>25000){CM.lastRoll=t;chipPlay('eyeroll');setTimeout(()=>chipOn&&chipSay(FRASES.bumOtraVez),2300);return}
  chipPlay('laugh');setTimeout(()=>{if(!chipOn)return;chipSay(FRASES.bum);const d=cAct.dur;setTimeout(()=>chipOn&&!cAct&&chipPlay('wink'),d+200)},1900)}
 // cerrar una ventana nada más abrirla
 if(type==='quickclose'){const t=performance.now();if(t-(CM.lastRoll||-1e9)>25000&&(!cAct||cAct.soft||cAct.name==='lookAt')){CM.lastRoll=t;chipPlay('eyeroll')}}
 // la Papelera tiene polvo: a veces estornuda
 if(type==='open'&&w.app==='bin'&&Math.random()<.35&&performance.now()-(cIdleLast.sneeze||-1e9)>60000){cIdleLast.sneeze=performance.now();setTimeout(()=>chipOn&&chipPlay('sneeze'),700);return}
}
// arrastrar a Chip: al soltarlo cae (o sale lanzado si lo sueltas en marcha); un toque sin arrastrar le hace hablar
cst.addEventListener('mousedown',()=>{}); // así el móvil no desvía a otro sitio los toques que caen sobre Chip
cst.addEventListener('pointerdown',e=>{
 e.preventDefault();const sr=scr.getBoundingClientRect(),px=(e.clientX-sr.left)/S,py=(e.clientY-sr.top)/S,ox=CM.x-px,oy=CM.y-py;let moved=false,lx=px,ly=py;CM.lt=performance.now();
 CM.holdT=performance.now();CM.hold=true;
 track(cst,e,(dx,dy)=>{if(!moved&&Math.hypot(dx,dy)>4){moved=true;CM.hold=false;CM.pet=false;cmGrab()}if(!moved)return;
  const nx=px+dx,ny=py+dy,now=performance.now(),k=Math.max(.008,(now-CM.lt)/1000);
  const ivx=(nx-lx)/k,ivy=(ny-ly)/k;CM.dvx=CM.dvx*.55+ivx*.45;CM.dvy=CM.dvy*.55+ivy*.45;lx=nx;ly=ny;CM.lt=now;
  if(Math.hypot(ivx,ivy)>260){const d=Math.abs(ivx)>Math.abs(ivy)?(ivx>0?1:2):(ivy>0?3:4);if(CM.shDir&&d!==CM.shDir&&((d<3)===(CM.shDir<3)))CM.shk+=1;CM.shDir=d}
  CM.x=cmClamp(nx+ox,CR,W-CR);CM.y=cmClamp(ny+oy,CR,cmGround())},
 ()=>{CM.hold=false;if(moved){cmRelease();return}
  if(CM.pet){CM.pet=false;return}
  if(CM.mode==='peek'){chipPlay('surprised');cmDuck()}
  else if(cAct&&cAct.name==='sleep')chipPlay('wake');
  else if(CM.flip){CM.flip=false;CM.angRest=0;CM.sqv-=3.5;cmS('pop');CM.busy=true}
  else if(CM.lie){CM.sqv+=2}
  else cmTap()});
});
// --- toques: el primero habla, los siguientes son toquecitos y al quinto se enfada y se aparta ---
function cmTap(){
 const now=performance.now();if(now-CM.tapT>2500)CM.taps=0;CM.taps++;CM.tapT=now;const n=CM.taps;
 if(n===1){chipSay(azar(FRASES.charla));return}
 if(n<5){chipPlay('boop');CM.sqv+=3.5;chipSyl(300+n*45,'i',.06,0,.38,1.08);return}
 CM.taps=1;chipPlay('laugh');chipLaugh();CM.sqv+=3; // muchos toques: le hacen cosquillas (ya no se enfada)
}
function cmFlee(){
 if(CM.mode!=='rest'||CM.flip||CM.lie)return;const sr=scr.getBoundingClientRect(),px=(cpx-sr.left)/S,[a,b]=cmRollRange(CM.surf);
 let d=Math.sign(CM.x-px)||1,tx=cmClamp(CM.x+d*230,a,b);if(Math.abs(tx-CM.x)<90){d=-d;tx=cmClamp(CM.x+d*230,a,b)}
 CM.after=null;CM.hops=0;CM.busy=true;CM.vmax=210;CM.target=tx;CM.next=performance.now()+9000;
}
// --- la cara según lo que le pasa (encima de la animación que toque) ---
function cmFace(St,t){
 // acariciar: ratón quieto encima (solo con ratón)
 const sr=scr.getBoundingClientRect(),bx=sr.left+CM.x*S,by=sr.top+CM.y*S,over=Math.hypot(cpx-bx,cpy-by)<CR*S*.85;
 const can=CM.mode==='rest'&&Math.abs(CM.vx)<5&&!CM.flip&&!CM.lie&&!(cAct&&['sleep','angry','talk','dizzy','appear'].includes(cAct.name));
 const want=can&&cMouse&&over&&t-cMouseT>700; // en el móvil no hay caricia: dedo apoyado = cogerlo
 if(want&&!CM.pet){CM.pet=true;CM.petT=t;CM.purrT=t+250;cSpark('♥',58,22,8);if(CM.target!=null)CM.target=null}
 else if(!want&&CM.pet&&!CM.hold)CM.pet=false;
 if(CM.pet){St.eyeMode='happy';St.mouth='smile';St.blink=0;St.look=[.07*Math.sin((t-CM.petT)/480),.04];St.slow=1;if(t>CM.purrT){CM.purrT=t+1500;chipPurr()}}
 if(CM.mode==='drag'&&CM.shk>3){St.eyeMode='spiral';St.mouth='o';St.look=[.25*Math.cos(t/110),.2*Math.sin(t/110)]}
 if(CM.flip||CM.lie||CM.pet||CM.scr||CM.shp)cNextIdle=Math.max(cNextIdle,t+5000);
 if(CM.flip){St.eye=.85;St.mouth='o';St.look=[0,0]}
 if(CM.lie){St.eye=.22;St.blink=0;St.mouth='small';St.look=[0,.1];St.eyeMode='';
  if(t>CM.lie&&CM.mode==='rest'){CM.lie=0;CM.angRest=0;CM.sqv-=3;cmS('pop');setTimeout(()=>chipEl.classList.remove('sick'),400);CM.next=t+4000}}
}
