// Aurora 98 · programas/ejecutar-apagar.js · Ejecutar y Apagar el sistema
/* ---------- ejecutar y apagar ---------- */
function runwin(b,w){
 b.innerHTML=`<div class="mbx run">${svg('run',32)}<div style="flex:1">Escriba el nombre de un programa o una carpeta y se abrirá.<br><input class="sk" aria-label="Abrir" autocomplete="off" autocapitalize="off"></div></div><div class="mbtns"><button class="btn ok">Aceptar</button><button class="btn cn">Cancelar</button></div>`;
 const inp=$('input',b);
 const go=()=>{const v=inp.value.trim();if(!v)return;const a=RUNMAP[v.toLowerCase()];close(w);if(a)openApp(a);else msg(v,`No se encuentra «${v}». Compruebe que el nombre es correcto e inténtelo de nuevo.`,'error')};
 $('.ok',b).onclick=go;$('.cn',b).onclick=()=>close(w);
 inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
 if(ptype==='mouse')setTimeout(()=>inp.focus(),0);
}
function shutwin(b,w){
 b.innerHTML=`<div class="mbx">${svg('power',32)}<div><div style="margin-bottom:6px">¿Qué desea hacer?</div><label class="opt"><input type="radio" name="sh" value="off" checked> Apagar el equipo</label><label class="opt"><input type="radio" name="sh" value="re"> Reiniciar el equipo</label></div></div><div class="mbtns"><button class="btn ok">Aceptar</button><button class="btn cn">Cancelar</button></div>`;
 $('.ok',b).onclick=()=>{const v=$('input:checked',b).value;[...wins].forEach(close);cascade=0;if(v==='off')$('#off').style.display='grid';else encender()};
 $('.cn',b).onclick=()=>close(w);
}
$('#off').onclick=()=>{$('#off').style.display='none';encender()};


// registro: así se abre este programa (openApp('run'))
APPS.run=()=>makeWin({title:'Ejecutar',icon:'run',w:360,dialog:true,center:true,body:runwin});SINGLE.run=1;

// registro: así se abre este programa (openApp('shut'))
APPS.shut=()=>makeWin({title:'Apagar el sistema',icon:'power',w:320,dialog:true,center:true,body:shutwin});SINGLE.shut=1;
