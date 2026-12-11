// Aurora 98 · inicio.js · arranque de la página (se carga el último)
addEventListener('resize',fit);
if(window.visualViewport)visualViewport.addEventListener('resize',fit);
fit();
if(/[?&]saltar\b/.test(location.search)){boot.style.display='none'}else runBoot();
