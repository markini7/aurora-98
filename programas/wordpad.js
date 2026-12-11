// Aurora 98 · programas/wordpad.js · WordPad
/* ---------- WordPad ---------- */
function wordpad(b,w){
 b.innerHTML=`<div class="wpt"><select class="wpf" aria-label="Fuente"><option>Times New Roman</option><option>Arial</option><option>Courier New</option><option>Tahoma</option></select><select class="wps" aria-label="Tamaño">${[8,10,12,14,18,24,36].map(s=>`<option${s===12?' selected':''}>${s}</option>`).join('')}</select>
  <button class="btn sm" data-c="bold" aria-label="Negrita"><b>N</b></button><button class="btn sm" data-c="italic" aria-label="Cursiva"><i>K</i></button><button class="btn sm" data-c="underline" aria-label="Subrayado"><u>S</u></button>
  <span class="wpsep"></span><button class="btn sm" data-c="justifyLeft" aria-label="Alinear a la izquierda">≡</button><button class="btn sm" data-c="justifyCenter" aria-label="Centrar">☰</button><button class="btn sm" data-c="insertUnorderedList" aria-label="Viñetas">•</button></div>
  <div class="wpr"></div><div class="wpd sk"><div class="wpp" contenteditable="true" spellcheck="false"></div></div><div class="status">Para obtener Ayuda, presione F1</div>`;
 const pg=$('.wpp',b);w.pg=pg;
 const sizes={8:1,10:2,12:3,14:4,18:5,24:6,36:7};
 $('.wpt',b).addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
 $('.wpt',b).addEventListener('click',e=>{const k=e.target.closest('[data-c]');if(k){pg.focus();document.execCommand(k.dataset.c)}});
 $('.wpf',b).onchange=e=>{pg.focus();document.execCommand('fontName',false,e.target.value)};
 $('.wps',b).onchange=e=>{pg.focus();document.execCommand('fontSize',false,sizes[e.target.value])};
 if(ptype==='mouse')setTimeout(()=>pg.focus(),0);
}


// registro: así se abre este programa (openApp('wordpad'))
APPS.wordpad=()=>makeWin({title:'Documento - WordPad',icon:'wordpad',w:500,h:340,resize:true,minW:300,minH:200,body:wordpad,
  menu:w=>[{t:'Archivo',items:[['Nuevo',()=>{w.pg.innerHTML='';w.setTitle('Documento - WordPad')}],'-',['Salir',()=>close(w)]]},{t:'Edición',items:[['Seleccionar todo',()=>{w.pg.focus();document.execCommand('selectAll')}]]},{t:'Ayuda',items:[['Acerca de WordPad',()=>msg('Acerca de WordPad','WordPad\nAurora 98')]]}]});
