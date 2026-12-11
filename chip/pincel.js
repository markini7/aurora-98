// Aurora 98 · chip/pincel.js · Chip: se vuelve pincel y pinta en el Dibujo
// garabatos en una caja de 0 a 1: listas de trazos
const C_DOODLES=[
 // carita sonriente
 [Array.from({length:25},(_,i)=>[.5+.46*Math.cos(i/24*TAU-1.57),.5+.46*Math.sin(i/24*TAU-1.57)]),[[.34,.32],[.34,.44]],[[.66,.32],[.66,.44]],Array.from({length:9},(_,i)=>[.5+.27*Math.cos(.35+i/8*2.44),.5+.27*Math.sin(.35+i/8*2.44)])],
 // sol
 [Array.from({length:19},(_,i)=>[.5+.22*Math.cos(i/18*TAU),.5+.22*Math.sin(i/18*TAU)]),...Array.from({length:8},(_,i)=>{const a=i/8*TAU;return[[.5+.32*Math.cos(a),.5+.32*Math.sin(a)],[.5+.48*Math.cos(a),.5+.48*Math.sin(a)]]})],
 // corazón
 [Array.from({length:33},(_,i)=>{const a=i/32*TAU,x=16*Math.sin(a)**3,y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return[.5+x/36,.45-y/36]})],
 // casita
 [[[.15,.5],[.5,.12],[.85,.5]],[[.22,.44],[.22,.9],[.78,.9],[.78,.44]],[[.42,.9],[.42,.66],[.58,.66],[.58,.9]]],
 // flor
 [...Array.from({length:5},(_,p)=>Array.from({length:13},(_,i)=>{const a=p/5*TAU,b=i/12*TAU;return[.5+.2*Math.cos(a)+.13*Math.cos(b),.38+.2*Math.sin(a)+.13*Math.sin(b)]})),[[.5,.6],[.52,.75],[.5,.95]],[[.51,.8],[.66,.72]]]
];
// --- Chip se convierte en pincel y pinta un garabato en la esquina del lienzo ---
function cmCanPerform(){return chipOn&&CM.mode==='rest'&&!CM.busy&&!CM.flip&&!CM.lie&&!CM.pet&&!CM.scr&&!(HS.on&&HS.pos.chip&&!HS.pos.chip.found)&&!(cAct&&['sleep','angry','dizzy','appear'].includes(cAct.name))}
function cmPaintShow(w){
 if(!w.chipCv||w.chipGame()||!cmCanPerform())return false;
 const cv=w.chipCv;if(cv.width<150||cv.height<120)return false;
 let n;do n=Math.random()*C_DOODLES.length|0;while(n===CM.lastDoodle&&C_DOODLES.length>1);CM.lastDoodle=n;
 const sz=Math.min(58,cv.width*.2,cv.height*.3),ox=cv.width-sz-16,oy=cv.height-sz-14,segs=[];
 for(const st of C_DOODLES[n]){const pts=st.map(([a,b])=>[ox+a*sz,oy+b*sz]);segs.push({pts,down:true})}
 CM.scr={w,ph:'in',k:0,segs,si:0,pi:0,from:null,go:0,sx:CM.x,sy:CM.y,lp:null};
 CM.mode='script';CM.busy=true;CM.target=null;CM.after=null;CM.hops=0;CM.vx=CM.vy=0;cHush();
 chipMorph('brush',true);return true;
}
// coordenadas del lienzo a coordenadas de la pantalla del juego
function cmCv2L(w,p){const r=w.chipCv.getBoundingClientRect(),sr=scr.getBoundingClientRect();return[(r.left-sr.left+p[0]*r.width/w.chipCv.width)/S,(r.top-sr.top+p[1]*r.height/w.chipCv.height)/S]}
// postura del pincel: derecho, o escribiendo (mango hacia ti, un poco inclinado) con un leve vaivén
function cmBrushPose(t,e,wob){const sh=CM.shp;if(!sh)return;
 const W={yaw:wob*.14*Math.sin(t/170),pitch:.62+wob*.06*Math.sin(t/105),roll:-.3+wob*.16*Math.sin(t/170)};
 sh.pose={yaw:W.yaw*e,pitch:-.1+(W.pitch+.1)*e,roll:W.roll*e}}
function cmScriptEnd(ok){
 const s=CM.scr;CM.scr=null;cmScratch(0);CM.rot=0;
 if(CM.shp)chipMorph('',false);
 if(CM.mode==='script'){CM.mode='air';CM.vx=0;CM.vy=ok?-160:0;CM.bounces=2;CM.fellOff=false;CM.surf=null;CM.skipWin=false}
 CM.next=performance.now()+6000;
}
function cmScriptStep(dt,t){
 const s=CM.scr;if(!s){CM.mode='air';return}
 const w=s.w;if(!wins.includes(w)||w.min||!w.el.isConnected||w.chipGame()){cmScriptEnd(false);return}
 s.k+=dt;
 if(s.ph==='in'){ // se eleva un poco mientras se transforma
  const e=Math.min(1,s.k/.7);CM.y=s.sy-24*cEase(e)*CK;CM.rot=.25*Math.sin(e*Math.PI)*.4;cmBrushPose(t,cEase(Math.max(0,(s.k-.35)/.4)),0);
  if(s.k>=.75){s.ph='go';s.k=0;s.fx=CM.x;s.fy=CM.y}
 }
 else if(s.ph==='go'||s.ph==='lift'){ // va hasta donde empieza el trazo
  cmBrushPose(t,1,.5);const seg=s.segs[s.si],[tx,ty]=cmCv2L(w,seg.pts[0]),tp=c3tip(),gx=tx-tp[0],gy=ty-tp[1];
  if(!s.dur)s.dur=cmClamp(Math.hypot(gx-s.fx,gy-s.fy)/(s.ph==='go'?420:300),.18,1.1);
  const e=Math.min(1,s.k/s.dur),q=cEase(e),arc=s.ph==='go'?Math.sin(e*Math.PI)*-40*CK:Math.sin(e*Math.PI)*-10*CK;
  CM.x=s.fx+(gx-s.fx)*q;CM.y=s.fy+(gy-s.fy)*q+arc;CM.rot=cmClamp((gx-s.fx)/600,-.35,.35)*Math.sin(e*Math.PI);
  if(e>=1){s.ph='draw';s.k=0;s.pi=0;s.u=0;s.dur=0;s.lp=seg.pts[0];if(s.si===0)CM.sqv+=2}
 }
 else if(s.ph==='draw'){ // sigue el trazo a velocidad constante pintando en el lienzo
  const seg=s.segs[s.si];let adv=110*dt;
  while(adv>0&&s.pi<seg.pts.length-1){const a=seg.pts[s.pi],b=seg.pts[s.pi+1],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,rem=L*(1-s.u);
   if(adv>=rem){adv-=rem;s.pi++;s.u=0}else{s.u+=adv/L;adv=0}}
  const a=seg.pts[s.pi],b=seg.pts[Math.min(s.pi+1,seg.pts.length-1)],p=[a[0]+(b[0]-a[0])*s.u,a[1]+(b[1]-a[1])*s.u];
  w.chipLine(s.lp[0],s.lp[1],p[0],p[1]);s.lp=p;
  cmBrushPose(t,1,1);const [lx,ly]=cmCv2L(w,p),tp=c3tip();CM.x=lx-tp[0];CM.y=ly-tp[1];CM.rot=0;cmScratch(.012);
  if(s.pi>=seg.pts.length-1){cmScratch(0);s.si++;s.k=0;s.fx=CM.x;s.fy=CM.y;s.dur=0;
   if(s.si>=s.segs.length){s.ph='done';s.k=0}else s.ph='lift'}
 }
 else if(s.ph==='done'){ // se aparta un poco para ver el dibujo y vuelve a ser bola
  const e=Math.min(1,s.k/.6);CM.y=s.fy-30*cEase(e)*CK;CM.rot=-.2*Math.sin(e*Math.PI);cmBrushPose(t,1-cEase(e),0);
  if(s.k>=.35&&CM.shp&&CM.shp.dir>0){chipMorph('',false)}
  if(s.k>=1){cmScriptEnd(true)}
 }
}
