// Aurora 98 · programas/comprobar-disco.js · Comprobar disco
/* ---------- comprobar disco ---------- */
function scandisk(b,w){
 b.innerHTML=`<div class="mbx">${svg('scan',32)}<div style="flex:1">Seleccione la unidad que desea comprobar:<div class="olist sk" style="margin:6px 0;height:auto"><button class="ofile on">${svg('hdd',16)}<span>Disco local (C:)</span></button></div>
  <label class="opt"><input type="radio" name="sk" checked> Estándar (comprueba archivos y carpetas)</label><label class="opt"><input type="radio" name="sk"> Completa (también comprueba la superficie)</label>
  <div class="sks"></div><div class="dlp sk"><span></span></div></div></div><div class="mbtns"><button class="btn ok">Iniciar</button><button class="btn cn">Cerrar</button></div>`;
 const sp=$('.dlp span',b),ss=$('.sks',b);let iv=0;
 $('.ok',b).onclick=()=>{
  if(iv)return;const full=b.querySelectorAll('input')[1].checked,ph=['Comprobando la tabla de asignación de archivos...','Comprobando las carpetas...','Comprobando los archivos...'].concat(full?['Comprobando la superficie del disco...']:[]);
  let k=0;const n=full?220:90;$('.ok',b).disabled=true;
  iv=setInterval(()=>{k++;sp.style.width=(k/n*100)+'%';ss.textContent=ph[Math.min(ph.length-1,Math.floor(k/n*ph.length))];
   if(k>=n){clearInterval(iv);iv=0;$('.ok',b).disabled=false;ss.textContent='';sp.style.width='0';snd('chime');
    msg('Resultados de Comprobar disco','No se encontraron errores en el disco local (C:).\n\n2.111.731.712 bytes de espacio total en disco\n1.204.322.304 bytes en 3.871 archivos\n907.409.408 bytes disponibles','info')}},60);
 };
 $('.cn',b).onclick=()=>close(w);w.onclose=()=>clearInterval(iv);
}


// registro: así se abre este programa (openApp('scandisk'))
APPS.scandisk=()=>makeWin({title:'Comprobar disco',icon:'scan',w:380,body:scandisk});SINGLE.scandisk=1;
