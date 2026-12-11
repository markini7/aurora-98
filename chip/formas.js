// Aurora 98 · chip/formas.js · Chip: transformarse en otras formas de letras
/* ---------- Chip: transformarse en otras cosas hechas de letras ---------- */
// cada forma es un objeto 3D (distancia con signo) que se dibuja con letras, con la misma luz que la bola
const c3len2=(x,y)=>Math.hypot(x,y),c3cl=(v,a,b)=>Math.max(a,Math.min(b,v)),c3mix=(a,b,t)=>a+(b-a)*t;
function c3smin(a,b,k){const h=c3cl(.5+.5*(b-a)/k,0,1);return c3mix(b,a,h)-k*h*(1-h)}
function c3cyl(x,y,z,cy,h,r){const dx=c3len2(x,z)-r,dy=Math.abs(y-cy)-h;return Math.min(Math.max(dx,dy),0)+c3len2(Math.max(dx,0),Math.max(dy,0))}
function c3cone(x,y,z,ya,ra,yb,rb){const h=ya-yb,py=ya-y,qx=c3len2(x,z),b=(ra-rb)/h,a=Math.sqrt(1-b*b),k=-qx*b+py*a;
 if(k<0)return c3len2(qx,py)-ra;if(k>a*h)return c3len2(qx,py-h)-rb;return qx*a+py*b-ra}
function c3ell(x,y,z,rx,ry,rz){const k0=Math.hypot(x/rx,y/ry,z/rz),k1=Math.hypot(x/(rx*rx),y/(ry*ry),z/(rz*rz));return k0*(k0-1)/k1}
function c3rot(p,P,inv){let [x,y,z]=p,c,s;
 if(!inv){c=Math.cos(P.roll);s=Math.sin(P.roll);[x,y]=[x*c-y*s,x*s+y*c];c=Math.cos(P.pitch);s=Math.sin(P.pitch);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(P.yaw);s=Math.sin(P.yaw);[x,z]=[x*c+z*s,-x*s+z*c]}
 else{c=Math.cos(-P.yaw);s=Math.sin(-P.yaw);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(-P.pitch);s=Math.sin(-P.pitch);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(-P.roll);s=Math.sin(-P.roll);[x,y]=[x*c-y*s,x*s+y*c]}
 return[x,y,z]}
const C_SH={
 // pincel: mango largo, anillo de metal con los ojos y pelo en gota; la punta está en (0,-1.2,0)
 brush:{zoom:1.32,tip:[0,-1.17,0],
  sd:(x,y,z)=>Math.min(c3smin(c3cone(x,y,z,1.22,.12,.4,.13),c3cone(x,y,z,.4,.13,-.02,.19),.08),c3cyl(x,y,z,-.15,.13,.2+.012*Math.cos(y*55)),
   c3smin(c3cone(x,y,z,-.26,.2,-1.2,.03),c3ell(x,y+.5,z,.24,.27,.24),.08)),
  eyes:[{p:[-.075,-.14,.19],n:[-.37,0,.93],rx:.06,ry:.1},{p:[.075,-.14,.19],n:[.37,0,.93],rx:.06,ry:.1}]},
 // reloj de arena: tapas, cristal que solo se ve por el borde y arena que cae (T: 0 lleno arriba, 1 vacío)
 hourglass:{zoom:1.55,glass:true,
  sd:(x,y,z,k,T)=>{
   const bulbs=c3smin(c3smin(c3ell(x,y-.44,z,.4,.44,.4),c3ell(x,y+.44,z,.4,.44,.4),.08),c3cyl(x,y,z,0,.1,.06),.05);
   if(k==='g')return bulbs;
   const top=Math.max(c3ell(x,y-.44,z,.34,.38,.34),y-c3mix(.68,.06,T)),ph=c3mix(0,.5,T);
   const bot=Math.max(c3ell(x,y+.44,z,.34,.38,.34),(y+.8-ph)+.525*c3len2(x,z));
   const st=T<.98?c3cyl(x,y,z,-.42+ph*.4,.42-ph*.4,.018):9;
   return Math.min(c3cyl(x,y,z,.95,.06,.5)-.03,c3cyl(x,y,z,-.95,.06,.5)-.03,top,bot,st)}}
};
function c3march(sd,x,y,k){let z=1.3,dm=9;for(let n=0;n<48;n++){const d=sd(x,y,z,k);if(d<.004)return{z,dm:0};if(d<dm)dm=d;z-=Math.max(d,.01);if(z<-1.3)break}return{z:null,dm}}
function c3nrm(sd,x,y,z,k){const e=.008,a=sd(x+e,y,z,k)-sd(x-e,y,z,k),b=sd(x,y+e,z,k)-sd(x,y-e,z,k),c=sd(x,y,z+e,k)-sd(x,y,z-e,k),m=Math.hypot(a,b,c)||1;return[a/m,b/m,c/m]}
function c3depth(sd,x,y,z,k){let m=0;for(let n=1;n<=7;n++)m=Math.min(m,sd(x,y,z-n*.05,k));return Math.max(m,-.3)}
// devuelve las letras de cada casilla y, para el fondo, la distancia de cada casilla al borde de la figura
function c3render(sh){
 const o=C_SH[sh.name],P=sh.pose,Su=o.zoom/(C_ROWS/2),cw=.6*Su,ch=Su,art=new Array(C_ROWS*C_COLS),f=new Float32Array(C_ROWS*C_COLS);
 const sd=(x,y,z,k)=>{const q=c3rot([x,y,z],P,true);return o.sd(q[0],q[1],q[2],k,sh.T||0)};
 const eyes=[];for(const e of o.eyes||[]){const w=c3rot(e.p,P),n=c3rot(e.n,P);if(n[2]>.22)eyes.push({x:w[0],y:w[1],f:n[2],rx:e.rx,ry:e.ry})}
 for(let j=0;j<C_ROWS;j++)for(let i=0;i<C_COLS;i++){
  const x=(i+.5-C_COLS/2)*cw,y=(C_ROWS/2-j-.5)*ch,h=c3march(sd,x,y,'s'),g=o.glass?c3march(sd,x,y,'g'):null;let c=' ';
  if(h.z!=null){const n=c3nrm(sd,x,y,h.z,'s'),br=.62+.38*Math.max(0,n[0]*C_L[0]+n[1]*C_L[1]+n[2]*C_L[2]);c=C_RAMP[Math.max(1,Math.round(br*(C_RAMP.length-1)))];
   for(const e of eyes)if(((x-e.x)/(e.rx*Math.max(.35,e.f)))**2+((y-e.y)/e.ry)**2<1)c=' '}
  else if(g&&g.z!=null){const n=c3nrm(sd,x,y,g.z,'g'),q=1-Math.abs(n[2]);c=q>.7?'+':q>.4?':':'.'}
  art[j*C_COLS+i]=c;
  f[j*C_COLS+i]=Math.min(h.z!=null?c3depth(sd,x,y,h.z,'s'):h.dm,g?(g.z!=null?c3depth(sd,x,y,g.z,'g'):g.dm):9);
 }
 sh.art=art;sh.f=f;sh.Su=Su;
}
// fondo con el mismo degradado que el disco de la bola, pero siguiendo el borde de la figura
const C3ST=[[-5,3,18,3,1],[0,3,18,3,.92],[3,20,90,35,.35],[6,57,255,106,.08],[8,57,255,106,0]];
const cbg=document.querySelector('#chip .cbg'),csl=document.querySelector('#chip .csl');
function c3bg(sh){
 const q=Math.max(1,Math.min(2,Math.round(S*(devicePixelRatio||1)))),W=150*q,H=146*q,pre=document.querySelector('#chip .cst pre');
 for(const c of[cbg,csl])if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const x=cbg.getContext('2d'),y=csl.getContext('2d'),im=x.createImageData(W,H),im2=y.createImageData(W,H),d=im.data,d2=im2.data;
 const cw=pre.offsetWidth/C_COLS,ch=pre.offsetHeight/C_ROWS,ox=pre.offsetLeft,oy=pre.offsetTop,u2px=ch/sh.Su,f=sh.f;
 const F=(i,j)=>{const a=Math.min(C_COLS-1,Math.max(0,i)),b=Math.min(C_ROWS-1,Math.max(0,j));return f[b*C_COLS+a]+Math.abs(i-a)*cw/ch*sh.Su+Math.abs(j-b)*sh.Su};
 for(let py=0;py<H;py++){
  const v=(py/q-oy)/ch-.5,j=Math.floor(v),fy=v-j,line=Math.floor(py/q)%3===0;
  for(let px=0;px<W;px++){
   const u=(px/q-ox)/cw-.5,i=Math.floor(u),fx=u-i;
   const dd=((F(i,j)*(1-fx)+F(i+1,j)*fx)*(1-fy)+(F(i,j+1)*(1-fx)+F(i+1,j+1)*fx)*fy)*u2px;if(dd>=8)continue;
   const k=(py*W+px)*4;let c=C3ST[0];
   if(dd>c[0])for(let n=1;n<C3ST.length;n++)if(dd<=C3ST[n][0]){const a=C3ST[n-1],b=C3ST[n],t=(dd-a[0])/(b[0]-a[0]);c=[0,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t,a[4]+(b[4]-a[4])*t];break}
   d[k]=c[1];d[k+1]=c[2];d[k+2]=c[3];d[k+3]=c[4]*255;
   if(line&&dd<2)d2[k+3]=71;
  }
 }
 x.putImageData(im,0,0);y.putImageData(im2,0,0);
}
// dónde queda la punta de la forma respecto al centro de Chip, en píxeles de la pantalla
function c3tip(){const sh=CM.shp,o=sh&&C_SH[sh.name];if(!o||!o.tip)return[0,66.5*CK];
 const pre=document.querySelector('#chip .cst pre'),cw=pre.offsetWidth/C_COLS,ch=pre.offsetHeight/C_ROWS,Su=o.zoom/(C_ROWS/2),w=c3rot(o.tip,sh.pose);
 return[w[0]/(.6*Su)*cw*CK,-w[1]/Su*ch*CK]}
// cada casilla cambia a su ritmo: primero unas letras sueltas al azar, luego la forma nueva
const C_THR=Array.from({length:C_ROWS*C_COLS},()=>Math.random()*.8);
function chipMorph(name,on){
 const now=performance.now();
 if(on){CM.shp={name,t0:now,dir:1,pose:{yaw:0,pitch:-.1,roll:0},T:0,last:0};chipEl.classList.add('shape');cmS('morph',1)}
 else if(CM.shp&&CM.shp.dir>0){CM.shp.t0=now;CM.shp.dir=-1;cmS('morph',-1)}
}
function chipMorphMix(out,t){
 const sh=CM.shp;if(!sh)return false;let m=Math.min(1,(t-sh.t0)/650);if(sh.dir<0)m=1-m;
 if(sh.dir<0&&m<=0){CM.shp=null;chipEl.classList.remove('shape');cbg.style.opacity=csl.style.opacity=0;return false}
 if(!sh.art||t-sh.last>33){sh.last=t;c3render(sh);c3bg(sh)} // la forma se recalcula a 30 imágenes por segundo
 cbg.style.opacity=csl.style.opacity=c3cl(m*1.4-.2,0,1);
 for(let j=0;j<C_ROWS;j++)for(let i=0;i<C_COLS;i++){
  const k=j*(C_COLS+1)+i,th=C_THR[j*C_COLS+i];
  if(m>=th+.2)out[k]=sh.art[j*C_COLS+i];
  else if(m>=th){const a=out[k],b=sh.art[j*C_COLS+i];out[k]=(a===' '&&b===' ')?' ':C_NOISE[Math.random()*C_NOISE.length|0]}
 }
 return true;
}
