// Aurora 98 · programas/fecha-hora.js · Fecha y hora
/* ---------- fecha y hora ---------- */
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
function datewin(b,w){
 // el ordenador se quedó parado en STOP_DATE: el calendario se abre en ese día
 const [sd,sm,sy]=STOP_DATE.split('/').map(Number);let vy=sy,vm=sm-1,sel={d:sd,m:sm-1,y:sy};
 b.innerHTML=`<div class="dt"><fieldset><legend>Fecha</legend><div class="mnav"><button class="btn sm pv" aria-label="Mes anterior">◄</button><div class="mlab sk"></div><button class="btn sm nx" aria-label="Mes siguiente">►</button></div><div class="mnav"><button class="btn sm ypv" aria-label="Año anterior">◄</button><div class="ylab sk"></div><button class="btn sm ynx" aria-label="Año siguiente">►</button></div><div class="cal sk"></div></fieldset><fieldset class="clk"><legend>Hora</legend><svg class="ana" viewBox="0 0 100 100" width="110" height="110"></svg><div class="dig sk"></div></fieldset></div><div class="mbtns"><button class="btn ok">Aceptar</button><button class="btn cn">Cancelar</button></div>`;
 const cal=$('.cal',b),lab=$('.mlab',b),ylab=$('.ylab',b),ana=$('.ana',b),dig=$('.dig',b);hmRefresh();
 function rc(){
  lab.textContent=MES[vm];ylab.textContent=vy;
  const off=(new Date(vy,vm,1).getDay()+6)%7,nd=new Date(vy,vm+1,0).getDate();
  let h=['L','M','X','J','V','S','D'].map(d=>`<b>${d}</b>`).join('')+'<span></span>'.repeat(off);
  for(let d=1;d<=nd;d++)h+=`<span data-d="${d}"${d===sel.d&&vm===sel.m&&vy===sel.y?' class="td"':''}>${d}</span>`;
  cal.innerHTML=h;
 }
 // Simón dice (pruebas/simon.js): mientras se juega, el calendario no cambia de mes; tocar las flechas lo corta
 let sim=null;
 const nav=f=>()=>{if(sim){sim.stop();sim=null}f();rc()};
 let marks='';for(let i=0;i<12;i++){const a=i*Math.PI/6;marks+=`<rect x="${48+40*Math.sin(a)}" y="${48-40*Math.cos(a)}" width="4" height="4" fill="${i%3?'#008080':'#000080'}"/>`}
 function hand(a,l,wd,c){return `<path d="M50 50L${50+l*Math.sin(a)} ${50-l*Math.cos(a)}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`}
 function tick(){
  const d=new Date(),h=d.getHours(),m=d.getMinutes(),s=d.getSeconds();
  ana.innerHTML=marks+hand((h%12+m/60)*Math.PI/6,22,5,'#008080')+hand((m+s/60)*Math.PI/30,32,3.5,'#008080')+hand(s*Math.PI/30,36,1,'#000')+'<circle cx="50" cy="50" r="2.5"/>';
  dig.textContent=[h,m,s].map(n=>String(n).padStart(2,'0')).join(':');
 }
 // elegir un día; el de FECHA_SIMON convierte el calendario en un Simón dice
 cal.addEventListener('click',e=>{const c=e.target.closest('[data-d]');if(!c)return;
  if(sim){sim.press(+c.dataset.d);return}
  sel={d:+c.dataset.d,m:vm,y:vy};rc();
  const f=[sel.d,sel.m+1,sel.y].map((n,i)=>i<2?String(n).padStart(2,'0'):n).join('/');
  if(f===FECHA_SIMON&&!SIMON.done)sim=simonStart(cal,new Date(vy,vm+1,0).getDate(),()=>{sim=null;rc()})});
 $('.pv',b).onclick=nav(()=>{if(--vm<0){vm=11;vy--}});
 $('.nx',b).onclick=nav(()=>{if(++vm>11){vm=0;vy++}});
 $('.ypv',b).onclick=nav(()=>{vy--});
 $('.ynx',b).onclick=nav(()=>{vy++});
 $('.ok',b).onclick=$('.cn',b).onclick=()=>close(w);
 rc();tick();const iv=setInterval(tick,1000);w.onclose=()=>{clearInterval(iv);if(sim)sim.stop()};
}


// registro: así se abre este programa (openApp('date'))
APPS.date=()=>makeWin({title:'Fecha y hora',icon:'clock',w:410,dialog:true,center:true,body:datewin});SINGLE.date=1;
