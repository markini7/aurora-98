// Aurora 98 · datos/frases-chip.js · frases de Chip
/* ---------- lo que dice Chip ----------
   Todas sus frases están aquí, por situación. Para añadir una, mete otra cadena en la lista que toque.
   \n es un salto de línea dentro del bocadillo. */
const FRASES={
 saludo:'¡Hola! Soy Chip, tu compañero.\n¿En qué te ayudo hoy?',   // al instalarse
 vuelvo:'¡Ya estoy aquí!',                                        // al volver a abrir chip.exe
 charla:['Parece que estás buscando algo.\n¿Quieres ayuda?','Puedo enseñarte dónde está todo.','¿Sabías que puedes mover las ventanas arrastrando la barra azul?','Si me necesitas, aquí estoy.','¿Echamos una partida al Buscaminas?'],   // al tocarlo una vez y cuando habla en reposo
 abrir:{notepad:'Parece que vas a escribir algo.',mines:'¡Buscaminas! Ten cuidado dónde pinchas.',calc:'¿Hacemos cuentas?',paint:'¡Me encanta dibujar!'}, // al abrir un programa (la mitad de las veces)
 bum:'¡Bum! Je, je. Otra vez será.',                              // pierdes al Buscaminas
 bumOtraVez:'¿Otra vez? Empieza por una esquina...',               // pierdes dos veces seguidas
 agitado:'Uf…',                                                    // tras agitarlo mucho
 fragmento:'¿Qué es eso? Déjame verlo...\n¡Es parte de mi memoria!', // al encontrar un fragmento
 minasEscapan:'¡Eh! ¿Adónde vais?'                                 // las minas del Buscaminas se escapan
};
const azar=a=>a[Math.random()*a.length|0];
