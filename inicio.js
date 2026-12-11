// Aurora 98 · inicio.js · arranque de la página (se carga el último)
addEventListener('resize',fit);
fit();
// la pantalla nunca debe desplazarse (un foco o un zoom podían moverla y dejar zonas negras)
scr.addEventListener('scroll',()=>{if(scr.scrollTop||scr.scrollLeft){scr.scrollTop=0;scr.scrollLeft=0}});
addEventListener('scroll',()=>{if(scrollX||scrollY)scrollTo(0,0)});
// sin zoom por doble toque: touch-action:manipulation en el CSS (aquí, por si acaso, el doble clic no hace nada)
document.addEventListener('dblclick',e=>{if(!e.target.closest('input,textarea,[contenteditable]'))e.preventDefault()});
if(/[?&]saltar\b/.test(location.search)){boot.style.display='none'}else runBoot();
