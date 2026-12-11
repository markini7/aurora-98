// Aurora 98 · chip/chip.js · Chip: cara de letras, animaciones, hablar, aparecer e instalarse
/* ---------- Chip (forma normal) ---------- */
const chipEl=$('#chip'),cst=$('.cst',chipEl),cface=$('pre',chipEl),cbal=$('.cbal',chipEl);
const C_ROWS=20,C_COLS=32,C_R0=7.6,C_RAMP=' .:-=+*#%@',C_NOISE='#%@*+=-:.';
const C_L=(()=>{const l=[-.5,.6,.65],m=Math.hypot(...l);return l.map(x=>x/m)})();
let chipOn=false,chipInstalled=false,cpx=0,cpy=0,cLast=performance.now(),cKeyEl=null,cKeyT=0,cAct=null,cYaw=0,cPitch=0,cBlinkT=0,cNextBlink=0,cNextIdle=0,cLook=null,cTyping=null,cRaf=0;
const cEase=x=>x<.5?2*x*x:1-(-2*x+2)**2/2,cBump=x=>Math.sin(Math.PI*Math.min(1,Math.max(0,x)));
function cInput(x,y){cpx=x;cpy=y;cLast=performance.now();if(cAct&&cAct.name==='sleep')chipPlay('wake');else if(cAct&&cAct.soft)cAct=null}
document.addEventListener('pointermove',e=>cInput(e.clientX,e.clientY),true);
document.addEventListener('pointerdown',e=>cInput(e.clientX,e.clientY),true);
document.addEventListener('input',e=>{if(!chipOn)return;if(e.target.matches('textarea,input')){cKeyEl=e.target;cKeyT=cLast=performance.now();if(cAct&&cAct.name==='sleep')chipPlay('wake')}},true);
function cSpark(txt,x,y,dx){const s=document.createElement('span');s.className='cpt';s.textContent=txt;s.style.left=(75+(x*1.5-75)*CK)+'px';s.style.top=(CBY+(y*1.46-73)*CK)+'px';s.style.setProperty('--dx',(dx||0)+'px');chipEl.appendChild(s);setTimeout(()=>s.remove(),1900)}
function cBurst(){
 const L='atchisATCHIS*.:+';
 for(let k=0;k<9;k++){const s=document.createElement('span');s.className='cfly';s.textContent=L[Math.random()*L.length|0];
  const sd=k%2?1:-1,sp=(45+Math.random()*70)*CK;
  s.style.left=(75-4)+'px';s.style.top=(CBY+20*CK)+'px';
  s.style.setProperty('--dx',(sd*sp)+'px');s.style.setProperty('--up',(-(18+Math.random()*34)*CK)+'px');s.style.setProperty('--dy',((25+Math.random()*30)*CK)+'px');
  s.style.setProperty('--r',((Math.random()-.5)*720)+'deg');s.style.setProperty('--d',(.9+Math.random()*.6)+'s');
  chipEl.appendChild(s);setTimeout(()=>s.remove(),1700)}
}
function chipSay(t,ms){clearInterval(cTyping);cbal.classList.add('show');let k=0;cbal.textContent='';cTyping=setInterval(()=>{cbal.textContent=t.slice(0,++k);chipVoice(t,k-1);if(k>=t.length)clearInterval(cTyping)},35);clearTimeout(chipSay.h);chipSay.h=setTimeout(()=>cbal.classList.remove('show'),ms||Math.max(3000,t.length*35+2200));chipPlay('talk');cAct.dur=t.length*35+500}
function cHush(){clearInterval(cTyping);cbal.classList.remove('show')}
const CA={
 lookAround:{dur:7600,soft:1,f(S,p,e){const side=this.side||(this.side=Math.random()<.5?-1:1);let h,dir;
  if(e<3400){h=side*.5;dir=side}else if(e<6900){h=-side*.5;dir=-side}else{h=0;dir=0}
  S.look=[h,.06];S.slow=1;if(dir){const k=e<3400?e:e-3400;S.eyeShift=[dir*.06+.045*Math.sin(k/650),.035*Math.sin(k/900+1)]}}},
 whistle:{dur:4200,soft:1,f(S,p,e){S.mouth='o';S.eye=.55;S.look=[.18*Math.sin(e/500),-.08];if(e%650<17)cSpark('♪',55+Math.random()*10,45,25)}},
 yawn:{dur:2400,f(S,p){const o=cBump(p);S.mouth='yawn';S.open=o;S.eye=1-.92*o;S.look=[0,-.25*o]}},
 sleep:{dur:1e9,f(S,p,e){S.eye=.06;S.blink=0;S.mouth='small';S.look=[.1,.32];if(e%1100<17)cSpark(['z','z','Z'][(e/1100|0)%3],62,35,30)}},
 wake:{dur:900,f(S,p){S.eyeW=1.25;S.mouth='o';S.scale=1+.06*cBump(p*2);S.shake=p<.3?2:0}},
 knock:{dur:2600,f(S,p,e){S.look=[0,0];const k=[.15,.32,.49].some(t=>p>t&&p<t+.06);S.scale=k?1.12:1;S.wobble=k?3:0;if(k&&e%400<17)cSpark('toc',30+Math.random()*30,20,0)}},
 talk:{dur:3000,f(S,p,e){S.mouth='talk';S.open=Math.abs(Math.sin(e/85))*(p<.9?1:0)}},
 surprised:{dur:1000,f(S,p){S.eyeW=1.3;S.mouth='o';S.scale=1+.08*cBump(p*3);S.shake=p<.25?3:0}},
 laugh:{dur:2000,f(S,p,e){const env=Math.min(1,p/.15,(1-p)/.2),ha=Math.abs(Math.sin(e/95));
  S.look=[.08*Math.sin(e/400),-(.42+.1*ha)*env];S.mouth=env>.3?'laugh':'smile';S.open=.45+.55*ha;S.eyeMode=env>.3?'happy':'';S.bob=-2*ha*env}},
 appear:{dur:1700,f(S,p){S.appear=cEase(p);S.scale=.75+.25*cEase(p)}},
 dizzy:{dur:1700,f(S,p,e){const k=1-p*.7;S.look=[.3*Math.cos(e/105)*k,.22*Math.sin(e/105)*k];S.eyeMode='spiral';S.mouth='o';const n=e/420|0;if(n!==this.n&&n<3){this.n=n;cSpark('*',30+Math.random()*40,14,(Math.random()-.5)*30)}}},
 boop:{dur:320,f(S,p){S.eye=.15+.85*p;S.blink=0;S.mouth='o'}},
 angry:{dur:2600,f(S,p,e){S.eyeMode='angry';S.mouth='frown';S.shake=e<260?2:0}},
  // GUIÑO: un ojo se cierra en arco, la cabeza se ladea hacia ese lado y la sonrisa se mantiene
 wink:{dur:950,f(S,p,e){
  const side=this.side||(this.side=Math.random()<.5?-1:1);
  const c=e<110?e/110:e<560?1:e<700?1-(e-560)/140:0;
  S.wink=c;S.winkSide=side;S.blink=0;S.mouth='smile';
  S.tilt=-side*.16*cBump(Math.min(1,e/800));S.look=[side*.08*cBump(Math.min(1,e/800)),-.04];
  if(!this.s&&e>60){this.s=1;chipSyl(600,'i',.07,0,.26,1.22)}}},
 // OJOS EN BLANCO: párpados a media asta, los ojos dan una vuelta por arriba, la cabeza acompaña y resopla
 eyeroll:{dur:2300,f(S,p,e){
  const side=this.side||(this.side=Math.random()<.5?-1:1);
  S.blink=0;S.mouth=e<1850?'flat':'small';S.slow=0;
  const lid=e<250?e/250:e<1900?1:Math.max(0,1-(e-1900)/350);S.eye=1-.42*lid;
  if(e<350)S.eyeShift=[0,0];
  else if(e<1450){const a=(e-350)/1100,th=Math.PI*(1-a);S.eyeShift=[side*.075*Math.cos(th),.1*Math.sin(th)+.02*cBump(a)];S.look=[side*.12*Math.cos(th),-.22*Math.sin(th)]}
  else{const k=Math.max(0,1-(e-1450)/450);S.eyeShift=[-side*.075*k,0];S.look=[-side*.1*k,.08*cBump((e-1450)/850)]}
  if(e>1500&&e<1900)S.tilt=side*.08*cBump((e-1500)/400);
  if(!this.s&&e>1480){this.s=1;chipSyl(300,'u',.5,0,.2,.72)}}},
 // ESTORNUDO: aaa... aaaa... (la cabeza va hacia atrás) ¡CHÍS! (golpe hacia delante, letras volando) y se recompone avergonzado
 sneeze:{dur:3300,f(S,p,e){
  S.blink=0;
  if(e<1250){                       // preparación: dos tomas de aire
   const a1=Math.min(1,e/450),a2=e<550?0:Math.min(1,(e-550)/650),q=.45*a1+.55*a2;
   S.look=[0,-.42*q-.03*Math.sin(e/70)*a2];S.eye=1-.72*q;S.mouth='yawn';S.open=.25+.5*q;S.sy=1+.06*q;S.sx=1-.03*q;
   if(!this.a){this.a=1;chipSyl(330,'a',.3,0,.3,1.12)}
   if(!this.b&&e>550){this.b=1;chipSyl(380,'a',.42,0,.34,1.18)}
   if(e>1050){S.wobble=1.5}
  }else if(e<1520){                 // el golpe
   const k=(e-1250)/270;S.look=[0,.38];S.eye=.06;S.mouth='o';S.sx=1.13-.1*k;S.sy=.86+.1*k;S.shake=3*(1-k);
   if(!this.c){this.c=1;cmS('sneeze');chipSyl(560,'i',.12,.03,.5,.78);cSpark('¡ATCHÍS!',18,6,0);cBurst()}
  }else{                            // recuperación: se sacude, sorbe y sonríe con vergüenza
   const r=e-1520;
   S.look=r<500?[.14*Math.sin(r/55)*(1-r/500),.2*(1-r/500)]:[.18,.22];S.eye=r<500?.55:1;S.mouth=r<900?'small':'smile';
   if(r<500)S.wobble=2*(1-r/500);
   if(r>500&&r<1200){S.blink=1}
   if(!this.d&&r>650){this.d=1;cmS('sniff')}
   if(!this.f&&r>1050){this.f=1;cmS('sniff')}
  }}},
 lookAt:{dur:2600,f(S){if(cLook&&cLook.isConnected){const r=cLook.getBoundingClientRect();S.target=[r.left+r.width/2,r.top+r.height/2]}}}
};
function chipPlay(n,auto){const d=CA[n];cAct={name:n,t0:performance.now(),...d,soft:!!(auto&&d.soft)};if(n!=='talk')cHush();if(n==='laugh')chipLaugh()}
function chipShow(){
 if(chipOn)return;chipOn=chipInstalled=true;chipEl.classList.add('on');cmInit();
 chipPlay('appear');setTimeout(()=>{chipSay(FRASES.saludo);const d=cAct.dur;setTimeout(()=>chipOn&&!cAct&&chipPlay('wink'),d+250)},1800);
 cNextIdle=performance.now()+9000;if(!cRaf)cRaf=requestAnimationFrame(chipLoop);
}
function chipHide(){chipOn=false;chipEl.classList.remove('on');cHush();cmRumble(0);cmScratch(0);cancelAnimationFrame(cRaf);cRaf=0}
function chipInstall(){
 if(chipInstalled){if(!chipOn)chipShow();else chipSay(FRASES.vuelvo);return}
 makeWin({title:'Instalación de Chip',icon:'chip',w:340,dialog:true,center:true,body:(b,w)=>{
  b.innerHTML=`<div class="inst"><div class="mbx" style="padding:4px 0 0">${svg('chip',32)}<div class="mt">Instalando Chip, tu compañero...</div></div><div class="dlp sk"><span></span></div><div class="it" style="color:#404040">Copiando archivos...</div></div>`;
  const bar=$('.dlp span',b),it=$('.it',b),msgs=['Copiando archivos...','Copiando chip.dat...','Registrando compañero...','Casi listo...'];let k=0;
  const iv=setInterval(()=>{k+=4;bar.style.width=Math.min(100,k)+'%';it.textContent=msgs[Math.min(3,k/26|0)];if(k>=100){clearInterval(iv);setTimeout(()=>{close(w);chipShow()},400)}},80);
 }});
}

// registro: así se abre este programa (openApp('chip'))
APPS.chip=()=>{chipInstall();return {}};SINGLE.chip=1;
