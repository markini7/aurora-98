// Aurora 98 · datos/archivos.js · contenido del disco
/* ---------- archivos del disco: qué hay en cada carpeta ---------- */
// cada entrada: k = icono; app = programa que lo abre (y file si es un sonido); t = texto si es un .txt; c = contenido si es carpeta
const README='Esto es una demo de la interfaz.\n\nMueve las ventanas, ábrelas a pantalla completa, prueba el menú Inicio o echa una partida al buscaminas.';
const FS={
 'C:':{k:'hdd',c:{
  'Mis descargas':{k:'folder',c:{'chip.exe':{k:'chip',app:'chip'}}},
  'Mis documentos':{k:'folder',c:{
   'ideas.txt':{k:'note',t:'Cambiar la pila del reloj del ordenador, se atrasa.\nBuscar el manual de la impresora.\nGrabar copia de seguridad en disquetes.'},
   'lista.txt':{k:'note',t:'Pan\nPilas para el mando\nDisquetes (caja de 10)\nCinta de vídeo virgen'},
   'dibujo.bmp':{k:'paint',app:'paint'},
   'Capturas':{k:'folder',c:{'captura.bmp':{k:'paint',app:'paint',img:'captura'}}}
  }},
  'Archivos de programa':{k:'folder',c:{
   'Accesorios':{k:'folder',c:{'Bloc de notas':{k:'note',app:'notepad'},'Calculadora':{k:'calc',app:'calc'},'Dibujo':{k:'paint',app:'paint'},'WordPad':{k:'wordpad',app:'wordpad'},'Mapa de caracteres':{k:'charmap',app:'charmap'},
    'Entretenimiento':{k:'folder',c:{'Reproductor de CD':{k:'cdp',app:'cdplayer'},'Reproductor multimedia':{k:'media',app:'media'},'Grabadora de sonidos':{k:'sound',app:'sndrec'}}},
    'Herramientas del sistema':{k:'folder',c:{'Comprobar disco':{k:'scan',app:'scandisk'},'Desfragmentador de disco':{k:'defrag',app:'defrag'}}}}},
   'Juegos':{k:'folder',c:{'Buscaminas':{k:'mine',app:'mines'},'Solitario':{k:'cards',app:'sol'},'Carta Blanca':{k:'freecell',app:'freecell'}}},
   'Internet':{k:'web',app:'web'},'Correo Aurora':{k:'mail',app:'mail'}
  }},
  'Sistema':{k:'folder',c:{'Medios':{k:'folder',c:Object.fromEntries(['Inicio de Aurora.wav','Salida de Aurora.wav','Campanas.wav','Acorde.wav','Aviso.wav'].map(n=>[n,{k:'wav',app:'media',file:n}]))},'config.ini':{k:'note',t:'[Pantalla]\nResolucion=800x600\nColores=16 bits\n\n[Sonido]\nVolumen=7'}}}
 }},
 'A:':{k:'floppy',err:'No se puede leer la unidad A:.\nNo hay ningún disco en la unidad.'},
 'D:':{k:'cd',err:'La unidad D: no está lista.\nInserte un disco e inténtelo de nuevo.'}
};
const NAMES={'C:':'Disco local (C:)','A:':'Disco de 3½ (A:)','D:':'Unidad de CD (D:)'};
const BIN={'borrador.txt':{k:'note',t:'Esto ya no hace falta.'}};
