// Aurora 98 · chip/comportamiento.js · Chip: qué hace por su cuenta y bucle de animación
// --- qué hace por su cuenta ---
function cmThink(t,idle){
 if(!chipOn||CM.flip||CM.lie||CM.pet)return;
 if(CM.busy||CM.mode!=='rest'||t<CM.next)return;
 if(HS.on&&HS.pos.chip&&!HS.pos.chip.found)return; // está sentado encima de una mina
 if(cAct&&['sleep','yawn','appear','wake','surprised','laugh','talk','dizzy','angry','wink','eyeroll','sneeze'].includes(cAct.name))return;
 if(cbal.classList.contains('show'))return;
 const w=cmActive(),onBar=!CM.surf||CM.surf.k==='bar';
 if(idle>36000){if(!onBar)cmStart('down');return}
 const peek=onBar&&w&&cmPeekable(w)&&!(t-(CM.lastPeek||-1e9)<20000),climb=onBar&&w&&cmClimbable(w);
 let o=[];
 if(idle<3000){if(peek)o=[['peek',1]];else return}
 else if(onBar){o=[['roll',3],['hop',1.4]];if(peek)o.push(['peek',2.2]);if(climb)o.push(['climb',1.6])}
 else o=[['roll',2],['down',2],['edge',1.3],['hop',.8]];
 let r=Math.random()*o.reduce((a,b)=>a+b[1],0);for(const [k,p] of o){if((r-=p)<=0){cmStart(k);return}}
}

// el bocadillo siempre dentro de la pantalla; si no cabe encima, va debajo
function cmBalloon(){
 cbal.style.bottom=cbal.classList.contains('dn')?'':(146-(CBY-52*CK)+15)+'px';
 const bw=230,bl=CM.x-CBX,L=cmClamp(-80,4-bl,W-4-bw-bl);cbal.style.left=L+'px';cbal.style.setProperty('--tl',cmClamp(CBX-L-9,10,bw-28)+'px');
 cbal.classList.toggle('dn',CM.y-CR-cbal.offsetHeight-14<0);
}
// sorteo en reposo: [gesto, peso, descanso mínimo en ms antes de poder repetirse]
const C_IDLE=[['lookAround',2,0],['whistle',1,0],['knock',1,0],['talk',1,0],['wink',.5,60000],['sneeze',.3,180000]];
const cIdleLast={};
function chipIdlePick(){
 const t=performance.now(),o=C_IDLE.filter(([n,,cd])=>!(t-(cIdleLast[n]||-1e9)<cd));
 let r=Math.random()*o.reduce((a,b)=>a+b[1],0);
 for(const [n,w] of o){if((r-=w)<=0){cIdleLast[n]=t;return n}}
 return 'lookAround';
}
let cT0=0;
function chipLoop(t){
 cRaf=requestAnimationFrame(chipLoop);if(!chipOn)return;
 const dt=Math.min(.05,Math.max(0,(t-(cT0||t))/1000));cT0=t;cmSize();const mv=cmStep(dt,t);
 const St={look:null,target:null,eye:1,eyeW:1,eyeShift:[0,0],slow:0,eyeMode:'',blink:1,tilt:0,wink:0,winkSide:1,mouth:'smile',open:0,sx:1,sy:1,scale:1,shake:0,wobble:0,bob:0,appear:1};
 if(cAct){const e=t-cAct.t0,p=Math.min(1,e/cAct.dur);cAct.f(St,p,e);if(p>=1){const en=cAct.end;cAct=null;en&&en()}}
 const idle=t-cLast;
 cmFace(St,t);
 cmThink(t,idle);
 if(cAct&&cAct.name==='sleep'&&t>CM.snoreT){CM.snoreT=t+3800;cmS('snore')}
 if(!cAct&&idle>4000&&t>cNextIdle&&!cbal.classList.contains('show')&&!(idle>40000&&(CM.busy||CM.mode!=='rest'||(CM.surf&&CM.surf.k!=='bar')))){
  const n=idle>40000?'yawn':chipIdlePick();
  if(n==='talk')chipSay(azar(FRASES.charla));else chipPlay(n,true);
  CA.yawn.end=n==='yawn'?()=>{if(performance.now()-cLast>40000)chipPlay('sleep')}:null;
  cNextIdle=t+6000+Math.random()*7000;
 }
 if(idle<4000)cNextIdle=Math.max(cNextIdle,t+2500);
 const r=cst.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,D=220*S;
 let ta,tb;
 if(!St.look&&!St.target&&mv.gaze)St.look=mv.gaze;
 if(St.look){[ta,tb]=St.look}
 else{let q=St.target;if(!q&&cKeyEl&&t-cKeyT<1500&&cKeyEl.isConnected){const k=cKeyEl.getBoundingClientRect();q=[k.left+k.width/2,k.top+k.height/2]}
  if(!q)q=idle>5000?[cx,cy]:[cpx,cpy];
  ta=Math.max(-.5,Math.min(.5,Math.atan((q[0]-cx)/D)));tb=Math.max(-.5,Math.min(.5,Math.atan((q[1]-cy)/D)))}
 const kk=St.slow?.05:.12;cYaw+=(ta-cYaw)*kk;cPitch+=(tb-cPitch)*kk;
 if(t>cNextBlink){cBlinkT=t;cNextBlink=t+2000+Math.random()*4000}
 const bt=(t-cBlinkT)/160,bl=St.blink&&bt<1?Math.abs(1-2*bt)*.9+.1:1,eyeR=Math.max(.06,St.eye*bl);
 const c1=Math.cos(cYaw),s1=Math.sin(cYaw),c2=Math.cos(cPitch),s2=Math.sin(cPitch),R=C_R0*St.scale,ra=Math.cos(CM.ang+St.tilt),rb=Math.sin(CM.ang+St.tilt);
 const out=[],sp=[[9,-1],[9,-1]];
 for(let j=0;j<C_ROWS;j++){
  for(let i=0;i<C_COLS;i++){
   const x=(i+.5-C_COLS/2)*.6/(R*St.sx),y=(C_ROWS/2-j-.5)/(R*St.sy),d2=x*x+y*y;
   if(d2>1){out.push(' ');continue}
   const z=Math.sqrt(1-d2),br=.62+.38*Math.max(0,x*C_L[0]+y*C_L[1]+z*C_L[2]);
   const xf=x*ra-y*rb,yf=x*rb+y*ra,u=xf*c1-z*s1,z1=xf*s1+z*c1,w=yf*c2+z1*s2,z2=-yf*s2+z1*c2;
   let f=false;
   if(z2>.15){
    for(const ex of[-.34,.34]){const eu=ex+St.eyeShift[0],ev=.26+St.eyeShift[1],wk=(ex<0?-1:1)===St.winkSide?St.wink:0;
     if(wk>.62){const rr=Math.hypot(u-eu,w-ev+.07);if(rr>.065&&rr<.17&&w>ev-.07)f=true}
     else if(wk>0&&!St.eyeMode){const r2=Math.max(.06,eyeR*(1-wk*1.25));if((u-eu)**2/.0144+(w-ev)**2/(.04*r2*r2)<1)f=true}
     else if(St.eyeMode==='happy'){const rr=Math.hypot(u-eu,w-ev+.06);if(rr>.08&&rr<.18&&w>ev-.05)f=true}
     else if(St.eyeMode==='spiral'){const q=(u-eu)**2/.026+(w-ev)**2/.06;if(q<1){f=true;const e=ex<0?0:1,dq=(u-eu-.07*Math.cos(t/140))**2/.026+(w-ev-.12*Math.sin(t/140))**2/.06;if(dq<sp[e][0])sp[e]=[dq,out.length]}}
     else if(St.eyeMode==='angry'){const sg=ex<0?1:-1;if((u-eu)**2/.0144+(w-ev)**2/(.034*eyeR*eyeR)<1&&(w-ev)<.06-.9*sg*(u-eu))f=true}
     else if((u-eu)**2/(.0144*St.eyeW*St.eyeW)+(w-ev)**2/(.04*eyeR*eyeR*St.eyeW*St.eyeW)<1)f=true}
    const m=St.mouth;
    if(m==='smile'){const rr=Math.hypot(u,w-.12);if(rr>.44&&rr<.6&&w<.02&&Math.abs(u)<.5)f=true}
    else if(m==='small'){if(Math.abs(w+.36)<.06&&Math.abs(u)<.2)f=true}
    else if(m==='o'){if(u*u/.012+(w+.36)**2/.016<1)f=true}
    else if(m==='yawn'){if(u*u/.05+(w+.33)**2/(.004+.1*St.open*St.open)<1)f=true}
    else if(m==='laugh'){if(w<-.06&&u*u/.15+(w+.06)**2/(.03+.13*St.open)<1)f=true}
    else if(m==='talk'){if(u*u/.11+(w+.3)**2/(.004+.035*St.open)<1)f=true}
    else if(m==='flat'){if(Math.abs(w+.36)<.055&&Math.abs(u)<.3)f=true}
    else if(m==='frown'){const rr=Math.hypot(u,w+.92);if(rr>.47&&rr<.61&&w>-.6&&Math.abs(u)<.45)f=true}
   }
   let c=f?' ':C_RAMP[Math.max(1,Math.round(br*(C_RAMP.length-1)))];
   if(St.appear<1&&Math.random()>St.appear)c=Math.random()<.5?C_NOISE[Math.random()*C_NOISE.length|0]:' ';
   out.push(c);
  }
  out.push('\n');
 }
 const morph=chipMorphMix(out,t);
 if(!morph&&(sp[0][1]>=0||sp[1][1]>=0)){for(const [q,k] of sp)if(k>=0)out[k]='\x01';cface.innerHTML=out.join('').replace(/\x01/g,'<b class="csp">@</b>')}else cface.textContent=out.join('');
 const sh=St.shake?[(Math.random()-.5)*St.shake*2,(Math.random()-.5)*St.shake*2]:[0,0];
 cface.style.transform=`translate(${sh[0]}px,${sh[1]+St.bob}px)`;
 cst.style.transform=`translate(${St.wobble?(Math.random()-.5)*St.wobble:0}px,0) rotate(${CM.rot}rad) scale(${mv.sx*CK},${mv.sy*CK})`;
 if(cbal.classList.contains('show'))cmBalloon();
}
