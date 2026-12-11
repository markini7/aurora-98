// Aurora 98 · sistema/sonido.js · sonidos .wav, selector de sonidos y pitidos del sistema
/* ---------- programas de serie: sonidos (.wav sintetizados) ---------- */
function getAC(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(_){return null}}
// suena un .wav; devuelve {an: analizador para dibujar la onda, d: duración, stop()}
function playWav(name){
 const ac=getAC(),s=WAVS[name];if(!ac||!s)return null;
 const t=ac.currentTime+.05,out=ac.createGain(),an=ac.createAnalyser();an.fftSize=512;out.gain.value=.5;out.connect(an);an.connect(ac.destination);
 const os=[];
 s.n.forEach(([f,st,d])=>{[1,2].forEach((h,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=k?'sine':'triangle';o.frequency.value=f*h;
  g.gain.setValueAtTime(.0001,t+st);g.gain.exponentialRampToValueAtTime(k?.04:.12,t+st+.02);g.gain.exponentialRampToValueAtTime(.0001,t+st+d);
  o.connect(g).connect(out);o.start(t+st);o.stop(t+st+d+.05);os.push(o)})});
 return {an,d:s.d,stop:()=>{os.forEach(o=>{try{o.stop()}catch(_){}});out.disconnect()}};
}
function wavPicker(title,cb){
 return makeWin({title,dialog:true,w:300,center:true,body:(b,d)=>{
  const fs=Object.keys(WAVS);
  b.innerHTML=`<div class="odir">Buscar en: Medios</div><div class="olist sk">${fs.map(f=>`<button class="ofile" data-f="${f}">${svg('wav',16)}<span>${f}</span></button>`).join('')}</div><div class="mbtns"><button class="btn ok">Abrir</button><button class="btn cn">Cancelar</button></div>`;
  let sel=null;const go=()=>{if(!sel)return;close(d);cb(sel)};
  $('.olist',b).addEventListener('click',e=>{const f=e.target.closest('.ofile');if(!f)return;if(sel===f.dataset.f&&ptype!=='mouse'){go();return}sel=f.dataset.f;b.querySelectorAll('.ofile').forEach(x=>x.classList.toggle('on',x===f))});
  $('.olist',b).addEventListener('dblclick',e=>{const f=e.target.closest('.ofile');if(f){sel=f.dataset.f;go()}});
  $('.ok',b).onclick=go;$('.cn',b).onclick=()=>close(d);
 }});
}
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');


/* ---------- pitidos del sistema ---------- */
let AC=null;
function snd(type){
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(_){return}
 const t=AC.currentTime,tone=(f,d,st,v,w)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=w||'square';o.frequency.value=f;g.gain.setValueAtTime(v||.05,t+st);g.gain.exponentialRampToValueAtTime(.0001,t+st+d);o.connect(g).connect(AC.destination);o.start(t+st);o.stop(t+st+d+.02)};
 if(type==='post')tone(1000,.18,0,.04);
 else if(type==='err'){tone(660,.18,0,.06,'triangle');tone(440,.3,.12,.06,'triangle')}
 else if(type==='note'){tone(880,.09,0,.04,'sine');tone(1320,.14,.09,.04,'sine')}
 else if(type==='tick'){tone(1046,.07,0,.018,'sine');tone(1568,.09,.05,.012,'sine')}
 else if(type==='chime'){[523,659,784,1047].forEach((f,i)=>tone(f,1.1-i*.15,i*.13,.035,'sine'))}
}
