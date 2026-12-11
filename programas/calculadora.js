// Aurora 98 · programas/calculadora.js · Calculadora
/* ---------- calculadora ---------- */
function calc(b){
 b.innerHTML=`<div class="calc"><div class="cdisp sk">0</div><div class="ctop"><button class="btn rd" data-k="bk">Retroceso</button><button class="btn rd" data-k="ce">CE</button><button class="btn rd" data-k="c">C</button></div><div class="cgrid">${
  ['7','8','9','/','raiz','4','5','6','*','%','1','2','3','-','1/x','0','+/-','.','+','=']
  .map(k=>`<button class="btn ${/[0-9.]/.test(k)&&k!=='1/x'?'bl':'rd'}" data-k="${k}">${{'/':'÷','*':'×','-':'−','raiz':'√','.':','}[k]||k}</button>`).join('')}</div></div>`;
 const D=$('.cdisp',b);let cur='0',acc=null,op=null,fresh=true,err=false;
 const fmt=r=>!isFinite(r)?'Error':String(parseFloat(r.toPrecision(12)));
 const run=(a,c,o)=>o==='+'?a+c:o==='-'?a-c:o==='*'?a*c:a/c;
 function show(){D.textContent=cur.replace('.',',')}
 function press(k){
  if(err&&k!=='c'&&k!=='ce')return;
  if(/^[0-9]$/.test(k)||k==='.'){
   if(fresh){cur=k==='.'?'0.':k;fresh=false}
   else{if(k==='.'&&cur.includes('.'))return;if(cur.replace(/[-.]/g,'').length>=14)return;cur=cur==='0'&&k!=='.'?k:cur+k}
  }else if('+-*/'.includes(k)){
   if(op&&!fresh)cur=fmt(run(acc,+cur,op));
   acc=+cur;op=k;fresh=true;
  }else if(k==='='){
   if(op){if(op==='/'&&+cur===0){cur='No se puede dividir entre cero';err=true}else cur=fmt(run(acc,+cur,op));op=null;fresh=true}
  }else if(k==='bk'){if(!fresh){cur=cur.slice(0,-1);if(cur===''||cur==='-')cur='0'}}
  else if(k==='ce'){cur='0';fresh=true;err=false}
  else if(k==='c'){cur='0';acc=null;op=null;fresh=true;err=false}
  else if(k==='+/-'){if(cur!=='0')cur=cur[0]==='-'?cur.slice(1):'-'+cur}
  else if(k==='raiz'){if(+cur<0){cur='Entrada no válida';err=true}else cur=fmt(Math.sqrt(+cur));fresh=true}
  else if(k==='%'){cur=fmt((acc||0)*(+cur)/100);fresh=true}
  else if(k==='1/x'){if(+cur===0){cur='No se puede dividir entre cero';err=true}else cur=fmt(1/+cur);fresh=true}
  if(cur==='Error')err=true;
  show();
 }
 b.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k)press(k.dataset.k)});
}


// registro: así se abre este programa (openApp('calc'))
APPS.calc=()=>makeWin({title:'Calculadora',icon:'calc',w:270,body:calc,menu:w=>[{t:'Edición',items:[['Borrar todo',()=>w.el.querySelector('[data-k="c"]').click()]]},{t:'Ayuda',items:[['Acerca de Calculadora',()=>msg('Acerca de Calculadora','Calculadora\nAurora 98')]]}]});SINGLE.calc=1;
