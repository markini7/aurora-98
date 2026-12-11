// Aurora 98 · programas/mapa-caracteres.js · Mapa de caracteres
/* ---------- mapa de caracteres ---------- */
function charmap(b,w){
 const ch=[];for(let c=33;c<256;c++)if(c<127||c>160)ch.push(String.fromCharCode(c));
 b.innerHTML=`<div class="cmt">Fuente: <select class="cmf"><option>Tahoma</option><option>Times New Roman</option><option>Courier New</option><option>Arial</option></select>
  <span style="margin-left:auto">Caracteres a copiar:</span> <input class="cmi sk" spellcheck="false"><button class="btn sm cms">Seleccionar</button><button class="btn sm cmc">Copiar</button></div>
  <div class="cmg sk">${ch.map(c=>`<button data-c="${c}">${c.replace('&','&amp;').replace('<','&lt;')}</button>`).join('')}</div><div class="cmz sk"></div><div class="status">Pulse un carácter para verlo en grande.</div>`;
 const g=$('.cmg',b),z=$('.cmz',b),inp=$('.cmi',b),st=$('.status',b);let cur=null;
 $('.cmf',b).onchange=e=>{g.style.fontFamily=z.style.fontFamily=e.target.value};
 g.addEventListener('click',e=>{const k=e.target.closest('button');if(!k)return;
  if(cur===k&&ptype!=='mouse'){inp.value+=k.dataset.c;return}
  g.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));k.classList.add('on');cur=k;z.textContent=k.dataset.c;z.style.display='grid';
  st.textContent='Carácter: U+'+k.dataset.c.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0')});
 g.addEventListener('dblclick',e=>{const k=e.target.closest('button');if(k)inp.value+=k.dataset.c});
 $('.cms',b).onclick=()=>{if(cur)inp.value+=cur.dataset.c};
 $('.cmc',b).onclick=()=>{try{navigator.clipboard.writeText(inp.value)}catch(_){}st.textContent='Copiado al Portapapeles.'};
}


// registro: así se abre este programa (openApp('charmap'))
APPS.charmap=()=>makeWin({title:'Mapa de caracteres',icon:'charmap',w:520,h:300,resize:true,minW:420,minH:220,body:charmap});SINGLE.charmap=1;
