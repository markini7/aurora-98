// Aurora 98 · sistema/aplicaciones.js · registro de programas y openApp
/* ---------- aplicaciones ---------- */
// cada programa se registra en su propio archivo: APPS.id=()=>makeWin({...}); SINGLE.id=1 si solo puede haber una ventana
const APPS={},SINGLE={};
function openApp(id,a){
 if(SINGLE[id]){const ex=wins.find(x=>x.app===id);if(ex){restore(ex);if(a&&a.file&&ex.load){ex.load(a.file);ex.play&&ex.play()}return ex}}
 const w=APPS[id](a);w.app=id;if(w.el&&typeof chipEvent==='function')chipEvent('open',w);return w;
}
