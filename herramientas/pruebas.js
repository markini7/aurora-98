// Aurora 98 · herramientas/pruebas.js · ayudas para probar: ?gestos, ?depurar y ?prueba
if(/[?&](prueba|gestos)\b/.test(location.search)){const g=document.createElement('div');g.id='gpanel';
 g.innerHTML='<button data-g="wink">Guiño</button><button data-g="eyeroll">Ojos en blanco</button><button data-g="sneeze">Estornudo</button>';
 g.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(!chipOn)chipInstall();else{cHush();chipPlay(b.dataset.g)}};document.body.appendChild(g)}
// ?depurar: un recuadro que muestra lo último que ha recibido cada toque, para cazar bloqueos en el móvil
if(/[?&]depurar\b/.test(location.search)){
 const box=document.createElement('div');box.style.cssText='position:fixed;left:4px;top:4px;z-index:2147483647;background:rgba(0,0,0,.75);color:#0f0;font:11px/1.3 monospace;padding:4px 6px;pointer-events:none;white-space:pre;max-width:60vw';
 document.body.appendChild(box);const log=[];
 const nm=e=>{const t=e.target;if(!t||!t.tagName)return'?';return t.tagName.toLowerCase()+(t.id?'#'+t.id:'')+(typeof t.className==='string'&&t.className?'.'+t.className.trim().split(/\s+/).join('.'):'')};
 const add=(k,e)=>{log.unshift(k+' '+(e.pointerType||'')+' '+nm(e));log.length=8;
  const sr=scr.getBoundingClientRect();box.textContent=log.join('\n')+'\narrastres abiertos: '+TRACKS.size+'  ventanas: '+wins.length+'\nzoom: '+(window.visualViewport?visualViewport.scale.toFixed(2)+' desplaz. '+(visualViewport.offsetTop|0):'?')+'  medida: '+innerWidth+'×'+innerHeight+' / '+document.documentElement.clientWidth+'×'+document.documentElement.clientHeight+'  escala '+S.toFixed(2)+'\nencima del centro: '+nm({target:document.elementFromPoint(innerWidth/2,innerHeight/2)})};
 ['pointerdown','pointerup','pointercancel','click'].forEach(t=>addEventListener(t,e=>add(t.replace('pointer',''),e),true));
 setInterval(()=>add('·',{}),1000); // si esta línea deja de cambiar, el juego se ha colgado
}
if(/[?&]prueba\b/.test(location.search))window.__prueba={wins,HS,openApp,C_DOODLES,C_SH,c3tip,chipMorph,cmPaintShow,idle:ms=>{cLast=performance.now()-ms},CM,cmStart,cmPeekable,cmClimbable,chipPlay};
