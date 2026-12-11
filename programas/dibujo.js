// Aurora 98 · programas/dibujo.js · Dibujo y su ventana Abrir
/* ---------- dibujo ---------- */
const COLS=['#000000','#808080','#800000','#808000','#008000','#008080','#000080','#800080','#808040','#004040','#0080ff','#004080','#8000ff','#804000','#ffffff','#c0c0c0','#ff0000','#ffff00','#00ff00','#00ffff','#0000ff','#ff00ff','#ffff80','#00ff80','#80ffff','#8080ff','#ff0080','#ff8040'];
const TOOLS=[['pen','Lápiz'],['brush','Pincel'],['era','Goma'],['fill','Relleno'],['line','Línea'],['rect','Rectángulo']];
function paint(b,w,a={}){
 b.innerHTML=`<div class="pt"><div class="tools">${TOOLS.map(([k,n])=>`<button class="tool rz${k==='pen'?' on':''}" data-t="${k}" aria-label="${n}" title="${n}">${svg('t_'+k,20)}</button>`).join('')}</div><div class="parea sk"><canvas class="pcv"></canvas></div></div><div class="pal"><div class="cur sk"><i class="c2"></i><i class="c1"></i></div><div class="sw">${COLS.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="Color ${c}"></button>`).join('')}</div></div>`;
 let tool='pen',c1='#000000',c2='#ffffff';hmRefresh();
 const cv=$('.pcv',b),x=cv.getContext('2d',{willReadFrequently:true}),area=$('.parea',b);
 const sw1=$('.c1',b),sw2=$('.c2',b);
 const showC=()=>{sw1.style.background=c1;sw2.style.background=c2};showC();
 function size(){
  const nw=Math.max(40,area.clientWidth-8|0),nh=Math.max(40,area.clientHeight-8|0);
  if(nw===cv.width&&nh===cv.height)return;
  const old=cv.dataset.ok?x.getImageData(0,0,cv.width,cv.height):null;cv.dataset.ok=1;
  cv.width=nw;cv.height=nh;x.fillStyle='#fff';x.fillRect(0,0,nw,nh);if(old)x.putImageData(old,0,0);
 }
 const ro=new ResizeObserver(size);ro.observe(area);size();
 w.onclose=()=>ro.disconnect();
 // abre una imagen de IMGS: agranda la ventana para que quepa (si cabe en la pantalla) y la pinta en el lienzo
 function load(k){
  const im=IMGS[k];if(!im)return;
  const gw=im.w+8-area.clientWidth,gh=im.h+8-area.clientHeight;
  if(!w.max&&(gw>0||gh>0)){w.w+=Math.max(0,gw);w.h+=Math.max(0,gh);clampWin(w,true);place(w);size()}
  const p=new Image();p.onload=()=>{if(!wins.includes(w)||w.img!==k)return;x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(p,0,0)};p.src=im.src;
 }
 w.openFile=(f,k)=>{w.setTitle(f.split('\\').pop()+' - Dibujo');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);w.img=k;if(k)load(k)};
w.newFile=()=>{w.img=null;w.setTitle('Sin título - Dibujo');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height)};
 w.clear=()=>{x.fillStyle=c2;x.fillRect(0,0,cv.width,cv.height)};
 w.chipCv=cv;w.chipLine=(x0,y0,x1,y1)=>{line(Math.round(x0),Math.round(y0),Math.round(x1),Math.round(y1),3,'#00a000')};w.chipGame=()=>false;
 const dot=(px,py,s,col)=>{x.fillStyle=col;x.fillRect(px-(s>>1),py-(s>>1),s,s)};
 const line=(x0,y0,x1,y1,s,col)=>{let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy,n=0;for(;n<5000;n++){dot(x0,y0,s,col);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
 const pos=e=>{const r=cv.getBoundingClientRect();return[Math.floor((e.clientX-r.left)*cv.width/r.width),Math.floor((e.clientY-r.top)*cv.height/r.height)]};
 const u32=h=>{const n=parseInt(h.slice(1),16);return((255<<24)|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0};
 function fill(px,py,col){
  const Wc=cv.width,Hc=cv.height;if(px<0||py<0||px>=Wc||py>=Hc)return;
  const im=x.getImageData(0,0,Wc,Hc),d=new Uint32Array(im.data.buffer),t=d[py*Wc+px],nc=u32(col);
  if(t===nc)return;
  const s=[px,py];
  while(s.length){
   const y=s.pop();let X=s.pop(),i=y*Wc+X;
   while(X>=0&&d[i]===t){X--;i--}X++;i++;
   let up=false,dn=false;
   while(X<Wc&&d[i]===t){
    d[i]=nc;
    if(y>0){if(d[i-Wc]===t){if(!up){s.push(X,y-1);up=true}}else up=false}
    if(y<Hc-1){if(d[i+Wc]===t){if(!dn){s.push(X,y+1);dn=true}}else dn=false}
    X++;i++;
   }
  }
  x.putImageData(im,0,0);
 }
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('pointerdown',e=>{
  e.preventDefault();
  const col=e.button===2?c2:c1;let [px,py]=pos(e);
  if(tool==='fill'){fill(px,py,col);return}
  const sz={pen:1,brush:4,era:10}[tool],ink=tool==='era'?c2:col;
  const snap=sz?null:x.getImageData(0,0,cv.width,cv.height),sx0=px,sy0=py;
  if(sz)dot(px,py,sz,ink);
  track(cv,e,()=>{},null);
  const mv=ev=>{
   const [nx,ny]=pos(ev);
   if(sz){line(px,py,nx,ny,sz,ink);px=nx;py=ny}
   else{x.putImageData(snap,0,0);if(tool==='line')line(sx0,sy0,nx,ny,1,col);else{line(sx0,sy0,nx,sy0,1,col);line(nx,sy0,nx,ny,1,col);line(nx,ny,sx0,ny,1,col);line(sx0,ny,sx0,sy0,1,col)}}
  };
  const up=()=>{cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerup',up);cv.removeEventListener('pointercancel',up)};
  cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 });
 $('.tools',b).addEventListener('click',e=>{const t=e.target.closest('.tool');if(!t)return;tool=t.dataset.t;b.querySelectorAll('.tool').forEach(x=>x.classList.toggle('on',x===t))});
 const sw=$('.sw',b);
 sw.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c){c1=c.dataset.c;showC()}});
 sw.addEventListener('contextmenu',e=>{e.preventDefault();const c=e.target.closest('[data-c]');if(c){c2=c.dataset.c;showC()}});
 if(a.img){w.img=a.img;load(a.img)}
}

function openDlg(w){
 // todos los .bmp de Mis documentos y sus carpetas: [ruta, imagen]
 const files=[],walk=(c,pre)=>Object.entries(c).forEach(([k,v])=>{if(v.c)walk(v.c,pre+k+'\\');else if(/\.bmp$/i.test(k))files.push([pre+k,v.img])});
 walk(FS['C:'].c['Mis documentos'].c,'');
 return makeWin({title:'Abrir',dialog:true,w:300,center:true,body:(b,d)=>{
  b.innerHTML=`<div class="odir">Buscar en: Mis documentos</div><div class="olist sk">${files.map(([f],i)=>`<button class="ofile" data-f="${i}">${svg('paint',16)}<span>${f}</span></button>`).join('')}</div><div class="mbtns"><button class="btn ok">Abrir</button><button class="btn cn">Cancelar</button></div>`;
  let sel=null;const go=()=>{if(sel==null)return;close(d);w.openFile(...files[sel])};
  $('.olist',b).addEventListener('click',e=>{const f=e.target.closest('.ofile');if(!f)return;
   if(sel===+f.dataset.f&&ptype!=='mouse'){go();return}
   sel=+f.dataset.f;b.querySelectorAll('.ofile').forEach(x=>x.classList.toggle('on',x===f))});
  $('.olist',b).addEventListener('dblclick',e=>{const f=e.target.closest('.ofile');if(f){sel=+f.dataset.f;go()}});
  $('.ok',b).onclick=go;$('.cn',b).onclick=()=>close(d);
 }});
}


// registro: así se abre este programa (openApp('paint'))
APPS.paint=(a={})=>makeWin({title:(a.name||'Sin título')+' - Dibujo',icon:'paint',w:540,h:380,resize:true,minW:300,minH:220,body:(b,w)=>paint(b,w,a),
  menu:w=>[{t:'Archivo',items:[['Nuevo',()=>w.newFile()],['Abrir...',()=>openDlg(w)],'-',['Salir',()=>close(w)]]},{t:'Imagen',items:[['Borrar imagen',()=>w.clear()]]}]});
