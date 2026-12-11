// Aurora 98 · programas/bloc-notas.js · Bloc de notas
// registro: así se abre este programa (openApp('notepad'))
APPS.notepad=(a={})=>makeWin({title:(a.name||'Sin título')+' - Bloc de notas',icon:'note',w:430,h:280,resize:true,
  menu:w=>[{t:'Archivo',items:[['Nuevo',()=>{w.ta.value='';w.setTitle('Sin título - Bloc de notas')}],'-',['Salir',()=>close(w)]]},{t:'Edición',items:[['Seleccionar todo',()=>{w.ta.focus();w.ta.select()}]]},{t:'Ayuda',items:[['Acerca de Bloc de notas',()=>msg('Acerca de Bloc de notas','Bloc de notas\nAurora 98')]]}],
  body:(b,w)=>{b.innerHTML='<textarea class="sk" spellcheck="false" aria-label="Texto"></textarea>';w.ta=$('textarea',b);w.ta.value=a.text||''}});
