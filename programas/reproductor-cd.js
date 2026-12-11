// Aurora 98 · programas/reproductor-cd.js · Reproductor de CD
/* ---------- reproductor de CD ---------- */
function cdplayer(b,w){
 b.innerHTML=`<div class="cdp"><div class="cdl sk">[--] --:--</div><div class="cdb"><button class="btn sm pl" aria-label="Reproducir">►</button><button class="btn sm" aria-label="Pausa">❚❚</button><button class="btn sm" aria-label="Detener">■</button><br><button class="btn sm" aria-label="Pista anterior">|◄◄</button><button class="btn sm" aria-label="Retroceder">◄◄</button><button class="btn sm" aria-label="Avanzar">►►</button><button class="btn sm" aria-label="Pista siguiente">►►|</button><button class="btn sm ej" aria-label="Expulsar">⏏</button></div></div>
 <div class="cdi">Artista: <span class="sk">Unidad D:</span></div><div class="cdi">Título: <span class="sk">Inserte un disco compacto de audio</span></div><div class="cdi">Pista: <span class="sk">&nbsp;</span></div><div class="status">Pista total: --:--</div>`;
 b.querySelectorAll('.cdb .btn').forEach(k=>k.onclick=()=>{
  if(k.classList.contains('ej')){snd('post');return}
  msg('Reproductor de CD','La unidad D: no contiene un disco de audio.\nInserte un disco compacto e inténtelo de nuevo.','info')});
}


// registro: así se abre este programa (openApp('cdplayer'))
APPS.cdplayer=()=>makeWin({title:'Reproductor de CD',icon:'cdp',w:340,body:cdplayer});SINGLE.cdplayer=1;
