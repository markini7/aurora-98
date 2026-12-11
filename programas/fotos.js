// Aurora 98 · programas/fotos.js · Álbum de fotos: las fotos se ven por álbumes, página a página
/* ---------- álbum de fotos ---------- */
function photos(b,w){
 let al=0,pg=0;
 b.innerHTML=`<div class="alb"><div class="alist sk"></div><div class="apage"><div class="afoto"></div><div class="apie"></div></div></div><div class="anav"><button class="btn sm pv" aria-label="Foto anterior">◄</button><div class="anum"></div><button class="btn sm nx" aria-label="Foto siguiente">►</button></div>`;
 const list=$('.alist',b),foto=$('.afoto',b),pie=$('.apie',b),num=$('.anum',b),pv=$('.pv',b),nx=$('.nx',b);hmRefresh();
 list.innerHTML=ALBUMES.map((a,i)=>`<button class="aitem" data-i="${i}">${svg('photo',16)}<span>${a.t}</span></button>`).join('');
 function show(){
  const a=ALBUMES[al],f=a.fotos[pg],im=f&&IMGS[f.img];
  list.querySelectorAll('.aitem').forEach((x,i)=>x.classList.toggle('on',i===al));
  foto.classList.remove('real');foto.innerHTML=im?`<img src="${im.src}" alt="${f.t}" draggable="false">`:'';
  pie.textContent=f?f.t:'Este álbum está vacío.';
  num.textContent=a.fotos.length?`Foto ${pg+1} de ${a.fotos.length}`:'';
  pv.disabled=pg<=0;nx.disabled=pg>=a.fotos.length-1;
  w.setTitle(a.t+' - Álbum de fotos');
 }
 // tocar la foto la muestra a tamaño real (con barras para moverse); otro toque la vuelve a encajar
 foto.addEventListener('click',()=>{if(!foto.querySelector('img'))return;foto.classList.toggle('real');foto.scrollLeft=(foto.scrollWidth-foto.clientWidth)/2;foto.scrollTop=(foto.scrollHeight-foto.clientHeight)/2});
 list.addEventListener('click',e=>{const x=e.target.closest('.aitem');if(!x)return;al=+x.dataset.i;pg=0;show()});
 pv.onclick=()=>{if(pg>0){pg--;show()}};
 nx.onclick=()=>{if(pg<ALBUMES[al].fotos.length-1){pg++;show()}};
 show();
}


// registro: así se abre este programa (openApp('photos'))
APPS.photos=()=>makeWin({title:'Álbum de fotos',icon:'photo',w:600,h:460,resize:true,minW:360,minH:260,body:photos,
  menu:w=>[{t:'Archivo',items:[['Salir',()=>close(w)]]},{t:'Ayuda',items:[['Acerca de',()=>msg('Álbum de fotos','Álbum de fotos para Aurora 98.\nElige un álbum a la izquierda y pasa las fotos con las flechas.')]]}]});SINGLE.photos=1;
