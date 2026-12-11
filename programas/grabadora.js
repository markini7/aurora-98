// Aurora 98 · programas/grabadora.js · Grabadora de sonidos
/* ---------- grabadora de sonidos ---------- */
function sndrec(b,w){
 b.innerHTML=`<div class="srt"><div>Posición:<br><b class="sp">0,00 s</b></div><canvas class="src sk" width="150" height="44"></canvas><div style="text-align:right">Longitud:<br><b class="sl">0,00 s</b></div></div>
 <input type="range" class="srr" min="0" max="100" value="0" disabled><div class="src2"><button class="btn sm bw" aria-label="Al principio">«</button><button class="btn sm ff" aria-label="Al final">»</button><button class="btn sm pl" aria-label="Reproducir">►</button><button class="btn sm st" aria-label="Detener">■</button><button class="btn sm rec" aria-label="Grabar"><span style="color:#c00000">●</span></button></div>`;
 const cv=$('.src',b),x=cv.getContext('2d'),sp=$('.sp',b),sl=$('.sl',b),rr=$('.srr',b);
 let file=null,p=null,t0=0,raf=0;const f2=v=>v.toFixed(2).replace('.',',')+' s';
 function draw(){
  x.fillStyle='#000';x.fillRect(0,0,150,44);x.strokeStyle='#0f0';x.beginPath();
  if(p){const buf=new Uint8Array(p.an.fftSize);p.an.getByteTimeDomainData(buf);for(let i=0;i<buf.length;i+=2){const px=i/buf.length*150,py=22+(buf[i]-128)*.35;i?x.lineTo(px,py):x.moveTo(px,py)}}else{x.moveTo(0,22);x.lineTo(150,22)}
  x.stroke();
  const d=file?WAVS[file].d:0,el=p?Math.min(d,getAC().currentTime-t0):+rr.value/100*d;
  sp.textContent=f2(Math.max(0,el));sl.textContent=f2(d);if(p)rr.value=d?el/d*100:0;
  if(p&&el>=d){p.stop();p=null;rr.value=100}
  raf=requestAnimationFrame(draw);
 }
 const stop=()=>{if(p){p.stop();p=null}};
 w.load=f=>{stop();file=f;rr.disabled=false;rr.value=0;w.setTitle(f+' - Grabadora de sonidos')};
 $('.pl',b).onclick=()=>{if(!file)return;stop();p=playWav(file);t0=getAC()?getAC().currentTime+.05:0};
 $('.st',b).onclick=stop;$('.bw',b).onclick=()=>{stop();rr.value=0};$('.ff',b).onclick=()=>{stop();rr.value=100};
 $('.rec',b).onclick=()=>{snd('err');msg('Grabadora de sonidos','No se encuentra ningún dispositivo de grabación.\nCompruebe que hay un micrófono conectado.','error')};
 w.onclose=()=>{stop();cancelAnimationFrame(raf)};draw();
}


// registro: así se abre este programa (openApp('sndrec'))
APPS.sndrec=()=>makeWin({title:'Grabadora de sonidos',icon:'sound',w:300,body:sndrec,
  menu:w=>[{t:'Archivo',items:[['Abrir...',()=>wavPicker('Abrir',f=>w.load(f))],'-',['Salir',()=>close(w)]]}]});SINGLE.sndrec=1;
