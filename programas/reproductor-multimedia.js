// Aurora 98 · programas/reproductor-multimedia.js · Reproductor multimedia
/* ---------- reproductor multimedia ---------- */
function media(b,w,a){
 b.innerHTML=`<div class="mpv sk"><canvas class="mpc" width="300" height="90"></canvas><div class="mpn">(ningún archivo)</div></div>
 <div class="mpbar sk"><i></i></div><div class="mpc2"><button class="btn sm pl" aria-label="Reproducir">►</button><button class="btn sm pa" aria-label="Pausa">❚❚</button><button class="btn sm st" aria-label="Detener">■</button><span class="mpt">00:00 / 00:00</span></div>`;
 const cv=$('.mpc',b),x=cv.getContext('2d'),bar=$('.mpbar i',b),tl=$('.mpt',b),nm=$('.mpn',b);
 let file=null,p=null,t0=0,raf=0;
 function draw(){
  x.fillStyle='#000';x.fillRect(0,0,300,90);
  const el=p?(getAC().currentTime-t0):0,d=file?WAVS[file].d:0;
  if(p){const buf=new Uint8Array(p.an.fftSize);p.an.getByteTimeDomainData(buf);x.strokeStyle='#0f0';x.beginPath();for(let i=0;i<buf.length;i++){const px=i/buf.length*300,py=45+(buf[i]-128)*.6;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  else{x.strokeStyle='#060';x.beginPath();x.moveTo(0,45);x.lineTo(300,45);x.stroke()}
  bar.style.width=(d?Math.min(1,el/d)*100:0)+'%';tl.textContent=mmss(Math.min(el,d))+' / '+mmss(d);
  if(p&&el>=d){p.stop();p=null}
  raf=requestAnimationFrame(draw);
 }
 const stop=()=>{if(p){p.stop();p=null}};
 w.load=f=>{stop();file=f;nm.textContent=f;w.setTitle(f+' - Reproductor multimedia')};
 w.play=()=>{if(!file){wavPicker('Abrir',f=>{w.load(f);w.play()});return}stop();p=playWav(file);t0=getAC()?getAC().currentTime+.05:0};
 $('.pl',b).onclick=()=>w.play();$('.pa',b).onclick=stop;$('.st',b).onclick=stop;
 w.onclose=()=>{stop();cancelAnimationFrame(raf)};
 draw();if(a&&a.file){w.load(a.file);w.play()}
}


// registro: así se abre este programa (openApp('media'))
APPS.media=(a)=>makeWin({title:'Reproductor multimedia',icon:'media',w:330,body:(b,w)=>media(b,w,a),
  menu:w=>[{t:'Archivo',items:[['Abrir...',()=>wavPicker('Abrir',f=>{w.load(f);w.play()})],'-',['Salir',()=>close(w)]]}]});
