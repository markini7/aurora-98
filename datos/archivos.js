// Aurora 98 · datos/archivos.js · contenido del disco
/* ---------- archivos del disco: qué hay en cada carpeta ---------- */
// cada entrada: k = icono; app = programa que lo abre (y file si es un sonido); t = texto si es un .txt; c = contenido si es carpeta
const FS={
 'C:':{k:'hdd',c:{
  'Mis descargas':{k:'folder',c:{'chip.exe':{k:'chip',app:'chip'}}},
  // pocas carpetas: el contenido vive en los programas (fotos en el Álbum, etc.)
  'Mis documentos':{k:'folder',c:{}},
  'Archivos de programa':{k:'folder',c:{
   'Accesorios':{k:'folder',c:{'Bloc de notas':{k:'note',app:'notepad'},'Calculadora':{k:'calc',app:'calc'},'Dibujo':{k:'paint',app:'paint'},'Álbum de fotos':{k:'photo',app:'photos'},'WordPad':{k:'wordpad',app:'wordpad'},'Mapa de caracteres':{k:'charmap',app:'charmap'},
    'Entretenimiento':{k:'folder',c:{'Reproductor de CD':{k:'cdp',app:'cdplayer'},'Reproductor multimedia':{k:'media',app:'media'},'Grabadora de sonidos':{k:'sound',app:'sndrec'}}},
    'Herramientas del sistema':{k:'folder',c:{'Comprobar disco':{k:'scan',app:'scandisk'},'Desfragmentador de disco':{k:'defrag',app:'defrag'}}}}},
   'Juegos':{k:'folder',c:{'Buscaminas':{k:'mine',app:'mines'},'Solitario':{k:'cards',app:'sol'},'Carta Blanca':{k:'freecell',app:'freecell'}}},
   'Internet':{k:'web',app:'web'},'Correo Aurora':{k:'mail',app:'mail'}
  }},
  'Sistema':{k:'folder',c:{'Medios':{k:'folder',c:Object.fromEntries(['Inicio de Aurora.wav','Salida de Aurora.wav','Campanas.wav','Acorde.wav','Aviso.wav'].map(n=>[n,{k:'wav',app:'media',file:n}]))}}}
 }},
 'A:':{k:'floppy',err:'No se puede leer la unidad A:.\nNo hay ningún disco en la unidad.'},
 'D:':{k:'cd',err:'La unidad D: no está lista.\nInserte un disco e inténtelo de nuevo.'}
};
const NAMES={'C:':'Disco local (C:)','A:':'Disco de 3½ (A:)','D:':'Unidad de CD (D:)'};
const BIN={};
