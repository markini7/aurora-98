// Aurora 98 · sistema/archivos.js · explorador de archivos (Mi PC, carpetas, Papelera)
/* ---------- archivos ---------- */
function openFile(k,v){
 if(v.app==='paint')return openApp('paint',{name:k,img:v.img});
 if(v.app)return openApp(v.app,v.file?{file:v.file}:undefined);
 if(v.t!=null)openApp('notepad',{name:k,text:v.t});
}
function explorer(b,w,start){
 let path=start.slice();const hist=[];
 b.innerHTML=`<div class="xtool"><button class="btn sm bk">Atrás</button><button class="btn sm up">Subir</button><div class="addr sk"></div></div><div class="xview sk"></div><div class="status"></div>`;
 const addr=$('.addr',b),view=$('.xview',b),stat=$('.status',b),bk=$('.bk',b),up=$('.up',b);
 const node=p=>{if(p[0]==='#bin')return{c:BIN};let n={c:FS};for(const k of p)n=n.c[k];return n};
 function render(){
  const n=node(path),bin=path[0]==='#bin';
  const name=bin?'Papelera de reciclaje':!path.length?'Mi PC':path.length===1?NAMES[path[0]]:path[path.length-1];
  w.setTitle(name);
  addr.textContent=bin||!path.length?name:path.join('\\')+(path.length===1?'\\':'');
  const ks=Object.keys(n.c);
  view.innerHTML=ks.length?ks.map(k=>`<button class="ic" data-k="${k}">${svg(n.c[k].k)}<span>${path.length?k:NAMES[k]}</span></button>`).join(''):'<div class="empty">Esta carpeta está vacía.</div>';
  stat.textContent=ks.length+(ks.length===1?' objeto':' objetos');
  bk.disabled=!hist.length;up.disabled=!path.length||bin;
  view.dataset.hk=bin?'bin':!path.length?'pc':'';hmRefresh();
 }
 bindIcons(view,k=>{
  const v=node(path).c[k];
  if(v.err)msg(NAMES[k],v.err,'error');
  else if(v.c){hist.push(path);path=[...path,k];render()}
  else openFile(k,v);
 });
 bk.onclick=()=>{if(hist.length){path=hist.pop();render()}};
 up.onclick=()=>{if(path.length&&path[0]!=='#bin'){hist.push(path);path=path.slice(0,-1);render()}};
 render();
}


// registro: así se abre este programa (openApp('pc'))
APPS.pc=()=>makeWin({title:'Mi PC',icon:'pc',w:470,h:300,resize:true,body:(b,w)=>explorer(b,w,[])});

// registro: así se abre este programa (openApp('docs'))
APPS.docs=()=>makeWin({title:'Mis documentos',icon:'folder',w:470,h:300,resize:true,body:(b,w)=>explorer(b,w,['C:','Mis documentos'])});

// registro: así se abre este programa (openApp('bin'))
APPS.bin=()=>makeWin({title:'Papelera de reciclaje',icon:'bin',w:420,h:260,resize:true,body:(b,w)=>explorer(b,w,['#bin'])});
