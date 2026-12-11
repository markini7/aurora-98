// Aurora 98 · programas/internet.js · navegador de Internet (sin conexión)
/* ---------- navegador ---------- */
const WEBHOME='http://www.aurora98.com/';
function webwin(b,w){
 b.innerHTML=`<div class="wbt"><button class="btn sm wbk" disabled>◄ Atrás</button><button class="btn sm" disabled>Adelante ►</button><button class="btn sm wst">Detener</button><button class="btn sm wrf">Actualizar</button><button class="btn sm whm">Inicio</button></div>
  <div class="xtool">Dirección <input class="wad sk" spellcheck="false" autocomplete="off" autocapitalize="off"><button class="btn sm wgo">Ir</button></div>
  <div class="wbv sk"></div><div class="status"></div>`;
 const v=$('.wbv',b),ad=$('.wad',b),st=$('.status',b);let tm=0;
 function go(u){
  u=(u||'').trim();if(!u)return;if(!/^[a-z]+:\/\//i.test(u))u='http://'+u;ad.value=u;
  clearTimeout(tm);v.innerHTML='';st.textContent='Buscando '+u.replace(/^[a-z]+:\/\//i,'').split('/')[0]+'...';
  tm=setTimeout(()=>{
   v.innerHTML=`<div class="wbe"><h2>No se puede abrir la página</h2><p>No hay conexión a Internet en este momento, o la dirección no existe.</p><hr><p>Puede probar lo siguiente:</p><ul><li>Compruebe que el módem está encendido y conectado a la línea de teléfono.</li><li>Revise que la dirección está bien escrita.</li><li>Pulse el botón <b>Actualizar</b> o inténtelo más tarde.</li></ul><p class="wbs">Error: el servidor no responde.</p></div>`;
   st.textContent='Listo'},1400);
 }
 ad.addEventListener('keydown',e=>{if(e.key==='Enter')go(ad.value)});
 $('.wgo',b).onclick=()=>go(ad.value);$('.wrf',b).onclick=()=>go(ad.value);$('.whm',b).onclick=()=>go(WEBHOME);
 $('.wst',b).onclick=()=>{clearTimeout(tm);st.textContent='Detenido'};
 w.go=go;w.onclose=()=>clearTimeout(tm);go(WEBHOME);
}


// registro: así se abre este programa (openApp('web'))
APPS.web=()=>makeWin({title:'Internet',icon:'web',w:520,h:340,resize:true,minW:320,minH:220,body:webwin,
  menu:w=>[{t:'Archivo',items:[['Salir',()=>close(w)]]},{t:'Favoritos',items:[['Aurora en Internet',()=>w.go(WEBHOME)],['Buscador',()=>w.go('http://www.buscador.com/')],['Noticias',()=>w.go('http://www.noticias-hoy.com/')]]},{t:'Ayuda',items:[['Acerca de Internet',()=>msg('Acerca de Internet','Navegador de Internet\nAurora 98')]]}]});
