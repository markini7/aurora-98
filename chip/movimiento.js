// Aurora 98 · chip/movimiento.js · Chip: física y movimiento libre por la pantalla
/* ---------- Chip: movimiento libre por la pantalla ---------- */
// Chip es una bola: rueda por la barra de tareas y por encima de las ventanas, bota, se cae y se asoma detrás de la ventana activa.
// en pantallas bajas (móvil) Chip es más pequeño: CK es su escala y CR su radio
let CK=1,CR=52,CBY=73;const CBX=75,CG=1900,TAU=Math.PI*2,CPK=-3;
function cmSize(){CK=cmClamp(H/600,.62,1);CR=52*CK;CBY=125-52*CK}
const CM={mode:'rest',x:0,y:0,vx:0,vy:0,ang:0,av:0,surf:null,target:null,after:null,hops:0,hopH:[],sq:0,sqv:0,next:0,
 ct:0,launch:null,skipWin:false,toPeek:null,peekW:null,peekT:0,peekDur:0,pwx:0,pwy:0,hiddenFall:false,fellOff:false,bounces:0,
 lastWX:0,lastWY:0,busy:false,dvx:0,dvy:0,lt:0,snoreT:0,rum:null,angRest:0,flip:false,lie:0,shk:0,shDir:0,shLv:0,big:false,
 taps:0,tapT:0,pet:false,petT:0,purrT:0,vmax:118,hold:false,holdT:0,rot:0,shp:null,scr:null,scr2:null,lastDoodle:-1,paints:0};
let cMouseT=0,cMouse=false;
document.addEventListener('pointermove',e=>{cMouse=e.pointerType==='mouse';if(cMouse)cMouseT=performance.now()},true);
const cmGround=()=>H-30-CR;
const cmClamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function cmWinOK(w){return !!w&&wins.includes(w)&&!w.min&&!w.max&&!w.o.dialog&&w.el.isConnected}
function cmActive(){const w=topWin();return cmWinOK(w)?w:null}
const cmX0=w=>Math.max(0,w.x),cmX1=w=>Math.min(W,w.x+w.w);
function cmSurfaces(){
 const s=[{k:'bar',y:H-30,x0:-1e4,x1:1e4}];
 const w=cmActive();if(w&&!CM.skipWin&&w.y>=2*CR+4)s.push({k:'win',w,y:w.y,x0:cmX0(w),x1:cmX1(w)});
 return s;
}
function cmPeekable(w){return w.y>=30&&cmX1(w)-cmX0(w)>=2*CR+40&&w.h>=CR+40&&cmGround()-(w.y+CPK)>=40}
function cmClimbable(w){return w.y>=2*CR+6&&cmX1(w)-cmX0(w)>=2*CR}
function cmZ(w){chipEl.style.zIndex=w?w.z:''}
function cmPlace(){chipEl.style.left=(CM.x-CBX)+'px';chipEl.style.top=(CM.y-CBY)+'px'}
function cmInit(){
 cmSize();
 Object.assign(CM,{mode:'rest',x:W-14-CBX,y:cmGround(),vx:0,vy:0,ang:0,av:0,surf:{k:'bar',y:H-30,x0:-1e4,x1:1e4},target:null,after:null,hops:0,
  sq:0,sqv:0,toPeek:null,peekW:null,hiddenFall:false,fellOff:false,skipWin:false,busy:false,next:performance.now()+9000,
  angRest:0,flip:false,lie:0,shk:0,shLv:0,big:false,taps:0,pet:false,vmax:118,rot:0,shp:null,scr:null});
 cmZ(null);cmPlace();chipEl.classList.remove('sick','shape');
}
// --- sonidos de movimiento (suaves y bajitos) ---
function cmAC(){return AC&&AC.state==='running'?AC:null}
function cmS(type,k){
 const a=cmAC();if(!a)return;const t=a.currentTime;
 const tone=(w,f0,f1,d,v,st=0)=>{const o=a.createOscillator(),g=a.createGain();o.type=w;o.frequency.setValueAtTime(f0,t+st);o.frequency.exponentialRampToValueAtTime(f1,t+st+d*.8);
  g.gain.setValueAtTime(0,t+st);g.gain.linearRampToValueAtTime(v,t+st+.008);g.gain.exponentialRampToValueAtTime(.0001,t+st+d);o.connect(g).connect(a.destination);o.start(t+st);o.stop(t+st+d+.02)};
 const noise=(d,f,v,st=0,att=.004)=>{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;
  const s=a.createBufferSource(),lp=a.createBiquadFilter(),g=a.createGain();s.buffer=b;lp.type='lowpass';lp.frequency.value=f;
  g.gain.setValueAtTime(0,t+st);g.gain.linearRampToValueAtTime(v,t+st+att);g.gain.linearRampToValueAtTime(0,t+st+d);s.connect(lp).connect(g).connect(a.destination);s.start(t+st)};
 if(type==='boing'){const f=230+k*90;tone('sine',f,f*2.2,.2,.045);tone('triangle',f/2,f*1.1,.16,.018)}
 else if(type==='thud'){const v=Math.min(.085,k/9500);if(v<.008)return;tone('sine',150,48,.16,v);noise(.04,900,v*.5)}
 else if(type==='pop'){tone('sine',520,820,.09,.03)}
 else if(type==='sneeze'){noise(.22,6500,.07,0,.004);noise(.12,1800,.05,.02,.01)}
 else if(type==='sniff'){noise(.16,2600,.025,0,.12)}
 else if(type==='morph'){(k>0?[660,880,1320]:[1320,880,660]).forEach((f,i)=>tone('sine',f,f*1.01,.12,.022,i*.07))}
 else if(type==='snore'){noise(1.1,420,.02,0,.7);
  const o=a.createOscillator(),g=a.createGain(),m=a.createGain();o.type='triangle';o.frequency.setValueAtTime(96,t+1.25);o.frequency.linearRampToValueAtTime(82,t+2.05);
  [[480,4],[820,6]].forEach(([fr,q])=>{const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fr;bp.Q.value=q;o.connect(bp).connect(m)});
  g.gain.setValueAtTime(0,t+1.25);g.gain.linearRampToValueAtTime(.09,t+1.45);g.gain.linearRampToValueAtTime(0,t+2.1);m.connect(g).connect(a.destination);o.start(t+1.25);o.stop(t+2.15)}
}
function cmScratch(v){
 const a=cmAC();if(!a)return;
 if(!CM.scr2){const n=a.sampleRate,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;
  const s=a.createBufferSource(),bp=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;bp.type='bandpass';bp.frequency.value=2200;bp.Q.value=.8;g.gain.value=0;
  s.connect(bp).connect(g).connect(a.destination);s.start();CM.scr2={g}}
 CM.scr2.g.gain.setTargetAtTime(v,a.currentTime,.03);
}
function cmRumble(v){
 const a=cmAC();if(!a){return}
 if(!CM.rum){const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.96+(Math.random()*2-1)*.04;c[i]=l*6}
  const s=a.createBufferSource(),lp=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;lp.type='lowpass';lp.frequency.value=240;g.gain.value=0;
  s.connect(lp).connect(g).connect(a.destination);s.start();CM.rum={g}}
 CM.rum.g.gain.setTargetAtTime(v,a.currentTime,.06);
}
// --- arranques de movimiento ---
function cmCrouch(vx,vy){CM.mode='crouch';CM.ct=0;CM.launch={vx,vy};CM.target=null}
function cmAimV(tx,ty,up){
 const ya=Math.max(CR,Math.min(CM.y,ty)-up),vy=-Math.sqrt(2*CG*Math.max(1,CM.y-ya)),t1=-vy/CG,t2=Math.sqrt(2*Math.max(1,ty-ya)/CG);
 return{vx:cmClamp((tx-CM.x)/(t1+t2),-650,650),vy};
}
function cmJumpTo(tx,ty,up){const v=cmAimV(tx,ty,up);cmCrouch(v.vx,v.vy)}
function cmHop(n){CM.hops=n;CM.hopH=[58,38,22].slice(3-n);cmCrouch(0,-Math.sqrt(2*CG*CM.hopH.shift()));CM.hops--}
function cmRollRange(s){return s.k==='bar'?[CR+6,W-CR-6]:[s.x0+CR*.55,s.x1-CR*.55]}
function cmStart(k){
 const s=CM.surf,w=cmActive();CM.busy=true;CM.skipWin=false;
 if(k==='roll'){const [a,b]=cmRollRange(s);if(b-a<20){CM.busy=false;return}let tx;for(let i=0;i<8;i++){tx=a+Math.random()*(b-a);if(Math.abs(tx-CM.x)>90)break}CM.target=tx}
 else if(k==='hop')cmHop(Math.random()<.5?2:3);
 else if(k==='climb'){const a=cmX0(w)+CR*.7,b=cmX1(w)-CR*.7,tx=cmClamp(cmClamp(CM.x,a,b)+(Math.random()-.5)*40,a,b);cmJumpTo(tx,w.y-CR,42)}
 else if(k==='down'){CM.skipWin=true;const d=Math.random()<.5?-1:1;cmJumpTo(cmClamp(CM.x+d*(70+Math.random()*90),CR,W-CR),cmGround(),34)}
 else if(k==='edge'){CM.target=Math.random()<.5?s.x0-CR:s.x1+CR}
 else if(k==='peek'){const a=cmX0(w)+CR+8,b=cmX1(w)-CR-8;CM.target=cmClamp(w.x+w.w/2+(Math.random()-.5)*w.w*.4,a,b);CM.after={k:'peek',w}}
}
function cmLaunch(){
 const L=CM.launch;CM.vx=L.vx;CM.vy=L.vy;CM.mode='air';CM.bounces=0;CM.av=CM.vx/CR;CM.surf=null;
 cmS('boing',Math.min(1,-L.vy/900));CM.sqv-=Math.min(5,-L.vy/170);
 if(CM.toPeek){cmZ(CM.toPeek);CM.skipWin=true}
}
function cmLand(s){
 const imp=CM.vy;CM.y=s.y-CR;cmS('thud',imp);CM.sqv+=Math.min(6,imp/75);
 if(imp>560&&CM.bounces<2&&!CM.hops){CM.vy=-imp*.36;CM.vx*=.85;CM.bounces++;return}
 CM.vy=0;CM.vx*=.35;CM.mode='rest';CM.surf=s;CM.skipWin=false;if(s.w){CM.lastWX=s.w.x;CM.lastWY=s.w.y}
 if(CM.hiddenFall){CM.hiddenFall=false;cmZ(null)}
 if(CM.shLv===2){CM.lie=performance.now()+5500;CM.angRest=(Math.random()<.5?-1:1)*Math.PI/2;CM.busy=true;setTimeout(()=>chipOn&&CM.lie&&chipSay(FRASES.agitado,2200),500)}
 else if(CM.shLv===1){setTimeout(()=>{if(!chipOn)return;chipPlay('dizzy');cAct.dur=2800},120)}
 CM.shLv=0;CM.fellOff=false;
 if(CM.hops>0){CM.hops--;const h=CM.hopH.shift()||20;setTimeout(()=>{if(CM.mode==='rest'&&chipOn)cmCrouch(0,-Math.sqrt(2*CG*h))},70)}
}
function cmFall(off){CM.mode='air';CM.vy=Math.max(CM.vy,0);CM.surf=null;CM.target=null;CM.after=null;CM.fellOff=!!off;CM.skipWin=false}
function cmDuck(){if(CM.mode!=='peek')return;CM.lastPeek=performance.now();CM.mode='duck';CM.ct=0}
function cmAbortPeek(){CM.toPeek=null;CM.peekW=null;CM.hiddenFall=false;cmZ(null);cmFall(false)}
function cmGrab(){if(CM.scr)cmScriptEnd(false);cmZ(null);CM.flip=false;CM.lie=0;CM.angRest=0;CM.shk=0;CM.shDir=0;CM.pet=false;chipEl.classList.remove('sick');CM.mode='drag';CM.target=null;CM.after=null;CM.hops=0;CM.toPeek=null;CM.peekW=null;CM.hiddenFall=false;CM.busy=true;CM.dvx=CM.dvy=0;
 if(cAct&&cAct.name==='sleep')chipPlay('wake')}
function cmRelease(){const fresh=performance.now()-CM.lt<90;CM.vx=fresh?cmClamp(CM.dvx,-700,700):0;CM.vy=fresh?cmClamp(CM.dvy,-700,700):0;
 CM.mode='air';CM.bounces=0;CM.surf=null;CM.skipWin=false;CM.fellOff=true;CM.av=CM.vx/CR;
 CM.shLv=CM.shk>=13?2:CM.shk>=5?1:0;if(CM.shLv===2)chipEl.classList.add('sick')}
// --- paso de física; devuelve hacia dónde mira al moverse ---
function cmStep(dt,t){
 let gaze=null;
 // muelle de aplastamiento (positivo: aplastado; negativo: estirado)
 CM.sqv+=(-900*CM.sq-24*CM.sqv)*dt;CM.sq+=CM.sqv*dt;CM.sq=cmClamp(CM.sq,-.25,.32);
 if(CM.lie&&CM.mode==='rest')CM.sq+=(.1-CM.sq)*Math.min(1,dt*4);
 const m=CM.mode;
 if(m==='crouch'){CM.ct+=dt;CM.sq+=(.2-CM.sq)*Math.min(1,dt*22);CM.sqv=0;if(CM.ct>=.13)cmLaunch()}
 else if(m==='air'){
  const pb=CM.y+CR;CM.vy+=CG*dt;CM.x+=CM.vx*dt;CM.y+=CM.vy*dt;CM.ang+=CM.av*dt;
  if(CM.x<CR){CM.x=CR;CM.vx=Math.abs(CM.vx)*.7;CM.av=CM.vx/CR;cmS('thud',Math.abs(CM.vx)*.6)}
  if(CM.x>W-CR){CM.x=W-CR;CM.vx=-Math.abs(CM.vx)*.7;CM.av=CM.vx/CR;cmS('thud',Math.abs(CM.vx)*.6)}
  if(CM.y<CR&&CM.vy<0){CM.y=CR;CM.vy=Math.abs(CM.vy)*.4;cmS('thud',CM.vy*.6)}
  if(CM.toPeek){const w=CM.toPeek;if(!cmWinOK(w)){cmAbortPeek()}else if(CM.vy>=0&&!(CM.x>cmX0(w)+CR*.6&&CM.x<cmX1(w)-CR*.6&&Math.abs(CM.y-(w.y+CPK))<22)){CM.toPeek=null;CM.hiddenFall=true;CM.bounces=2}else if(CM.vy>=0){CM.mode='peek';CM.peekW=w;CM.toPeek=null;CM.y=w.y+CPK;CM.vy=0;CM.vx=0;CM.peekT=0;
   CM.peekDur=4600+Math.random()*2600;CM.pwx=w.x;CM.pwy=w.y;CM.sqv-=2.2;cmS('pop')}}
  else{for(const s of cmSurfaces()){if(CM.vy>0&&CM.x>=s.x0&&CM.x<=s.x1&&pb<=s.y+2&&CM.y+CR>=s.y){cmLand(s);break}}}
  if(CM.mode==='air'&&CM.y>H+CR*3){CM.y=cmGround();CM.x=cmClamp(CM.x,CR,W-CR);cmLand({k:'bar',y:H-30,x0:-1e4,x1:1e4})}
  gaze=[cmClamp(CM.vx/700,-.35,.35),cmClamp(CM.vy/1400,-.3,.35)];
 }
 else if(m==='rest'){
  const s=CM.surf||(CM.surf={k:'bar',y:H-30,x0:-1e4,x1:1e4});
  if(s.k==='win'){const w=s.w;if(!cmWinOK(w)){cmFall(true)}else{CM.x+=w.x-CM.lastWX;CM.lastWX=w.x;CM.lastWY=w.y;s.y=w.y;s.x0=cmX0(w);s.x1=cmX1(w);
   if(w.y<2*CR)cmFall(true)}}
  else s.y=H-30;
  if(CM.mode==='rest'){
   CM.y=s.y-CR;
   if(CM.target!=null){const d=CM.target-CM.x,dir=Math.sign(d),ac=CM.vmax>150?520:240,vmax=Math.min(CM.vmax,Math.sqrt(2*ac*Math.abs(d)));
    CM.vx+=cmClamp(dir*vmax-CM.vx,-(ac+20)*dt,(ac+20)*dt);
    if(Math.abs(d)<1.2&&Math.abs(CM.vx)<14){CM.x=CM.target;CM.vx=0;CM.target=null}}
   else CM.vx*=Math.exp(-3*dt);
   CM.x+=CM.vx*dt;
   if(s.k==='bar'){if(CM.x<CR){CM.x=CR;CM.vx=0;CM.target=null}if(CM.x>W-CR){CM.x=W-CR;CM.vx=0;CM.target=null}}
   else if(CM.x<s.x0-CR*.12||CM.x>s.x1+CR*.12){CM.target=null;cmFall(true)}
   if(Math.abs(CM.vx)>3){CM.av=CM.vx/CR;CM.ang+=CM.av*dt;gaze=[cmClamp(CM.vx/260,-.42,.42),.06]}
   else{CM.vmax=118;const nr=Math.round((CM.ang-CM.angRest)/TAU)*TAU+CM.angRest;CM.av+=((nr-CM.ang)*55-CM.av*6.5)*dt;CM.ang+=CM.av*dt;
    const up=Math.abs(CM.ang-nr)<.05&&Math.abs(CM.av)<.4;
    if(up&&CM.target==null&&CM.after){const a=CM.after;CM.after=null;
     if(a.k==='peek'&&cmWinOK(a.w)&&cmPeekable(a.w)&&CM.surf.k==='bar'){CM.toPeek=a.w;CM.skipWin=true;cmCrouch(0,-Math.sqrt(2*CG*(CM.y-(a.w.y+CPK))))}}
    if(CM.mode==='rest'&&up&&CM.target==null&&!CM.after&&!CM.hops&&CM.busy){CM.busy=false;CM.next=t+3500+Math.random()*6500}}
  }
 }
 else if(m==='peek'){
  const w=CM.peekW;
  if(!cmWinOK(w)||!cmPeekable(w)||CM.x<cmX0(w)+CR*.4||CM.x>cmX1(w)-CR*.4){cmAbortPeek()}
  else{CM.x+=w.x-CM.pwx;CM.pwx=w.x;CM.pwy=w.y;CM.peekT+=dt;
   CM.y=w.y+CPK+1.5*Math.sin(CM.peekT*2.2);
   const nr=Math.round(CM.ang/TAU)*TAU;CM.av+=((nr-CM.ang)*55-CM.av*6.5)*dt;CM.ang+=CM.av*dt;
   const p=CM.peekT;gaze=p<1.1?null:p<2.4?[-.42,.12]:p<3.7?[.42,.12]:null;
   if(p>CM.peekDur/1000)cmDuck()}
 }
 else if(m==='script'){cmScriptStep(dt,t)}
 else if(m==='duck'){
  const w=CM.peekW;CM.ct+=dt;if(cmWinOK(w)){CM.x+=w.x-CM.pwx;CM.pwx=w.x}
  CM.y+=150*dt;if(CM.ct>.32){CM.mode='air';CM.vy=80;CM.vx=0;CM.av=0;CM.hiddenFall=true;CM.skipWin=true;CM.peekW=null;CM.bounces=2}
  gaze=[0,.2];
 }
 if(m==='drag'){CM.shk=Math.max(0,CM.shk-1.3*dt);CM.ang+=(Math.round(CM.ang/TAU)*TAU-CM.ang)*Math.min(1,dt*6);gaze=[cmClamp(CM.dvx/900,-.4,.4),cmClamp(CM.dvy/900,-.3,.4)]}
 if(CM.mode!=='air'&&CM.mode!=='drag'&&CM.mode!=='peek'&&CM.mode!=='duck'&&CM.mode!=='script'){CM.x=cmClamp(CM.x,CM.surf&&CM.surf.k==='win'?-1e4:CR,CM.surf&&CM.surf.k==='win'?1e4:W-CR)}
 if(CM.y>cmGround()&&CM.mode!=='air'&&CM.mode!=='duck'&&CM.mode!=='script'){CM.y=cmGround()}
 // estirarse en el aire según la velocidad
 const air=CM.mode==='air'?-Math.min(.12,Math.abs(CM.vy)/5200):0;
 cmRumble(CM.mode==='rest'&&Math.abs(CM.vx)>4?Math.min(.05,Math.abs(CM.vx)/118*.045)*(.85+.15*Math.sin(CM.ang*2)):0);
 cmPlace();
 const q=CM.sq+air;return{gaze,sx:1+q*.62,sy:1-q};
}
