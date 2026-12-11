// Aurora 98 · datos/escritorio.js · iconos del escritorio, menú Inicio y nombres de Ejecutar
/* ---------- Ejecutar: nombres que se pueden escribir y programa que abren ---------- */
const RUNMAP={'bloc de notas':'notepad','bloc':'notepad','notas':'notepad','calculadora':'calc','calc':'calc','dibujo':'paint','buscaminas':'mines','explorador':'pc','mi pc':'pc','wordpad':'wordpad','write':'wordpad','solitario':'sol','sol':'sol','carta blanca':'freecell','freecell':'freecell','cdplayer':'cdplayer','reproductor de cd':'cdplayer','mplayer':'media','reproductor multimedia':'media','sndrec32':'sndrec','grabadora':'sndrec','grabadora de sonidos':'sndrec','charmap':'charmap','mapa de caracteres':'charmap','internet':'web','navegador':'web','correo':'mail','scandisk':'scandisk','comprobar disco':'scandisk','defrag':'defrag','desfragmentador':'defrag'};

/* ---------- iconos del escritorio: [programa, nombre, icono] ---------- */
const DESK=[['pc','Mi PC','pc'],['docs','Mis documentos','folder'],['web','Internet','web'],['mail','Correo Aurora','mail'],['bin','Papelera de reciclaje','bin'],['paint','Dibujo','paint'],['mines','Buscaminas','mine'],['readme','Léame.txt','note'],['chip','chip.exe','chip']];

/* ---------- menú Inicio: t = texto, i = icono, a = programa, fn = acción, sub = submenú ---------- */
const START=[
 {t:'Programas',i:'folder',sub:[
  {t:'Accesorios',i:'folder',sub:[
   {t:'Entretenimiento',i:'folder',sub:[{t:'Grabadora de sonidos',i:'sound',a:'sndrec'},{t:'Reproductor de CD',i:'cdp',a:'cdplayer'},{t:'Reproductor multimedia',i:'media',a:'media'}]},
   {t:'Herramientas del sistema',i:'folder',sub:[{t:'Comprobar disco',i:'scan',a:'scandisk'},{t:'Desfragmentador de disco',i:'defrag',a:'defrag'}]},
   {t:'Bloc de notas',i:'note',a:'notepad'},{t:'Calculadora',i:'calc',a:'calc'},{t:'Dibujo',i:'paint',a:'paint'},{t:'Mapa de caracteres',i:'charmap',a:'charmap'},{t:'WordPad',i:'wordpad',a:'wordpad'}]},
  {t:'Juegos',i:'folder',sub:[{t:'Buscaminas',i:'mine',a:'mines'},{t:'Carta Blanca',i:'freecell',a:'freecell'},{t:'Solitario',i:'cards',a:'sol'}]},
  {t:'Correo Aurora',i:'mail',a:'mail'},
  {t:'Explorador',i:'pc',a:'pc'},
  {t:'Internet',i:'web',a:'web'}]},
 {t:'Documentos',i:'folder',sub:[
  {t:'ideas.txt',i:'note',fn:()=>openFile('ideas.txt',FS['C:'].c['Mis documentos'].c['ideas.txt'])},
  {t:'lista.txt',i:'note',fn:()=>openFile('lista.txt',FS['C:'].c['Mis documentos'].c['lista.txt'])},
  {t:'Mis documentos',i:'folder',a:'docs'}]},
 {t:'Configuración',i:'gear',sub:[{t:'Fecha y hora',i:'clock',a:'date'},{t:'Pantalla completa',i:'fs',fn:()=>toggleFS()}]},
 {t:'Ejecutar...',i:'run',a:'run'},
 '-',
 {t:'Apagar el sistema...',i:'power',a:'shut'}
];
