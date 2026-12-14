# Estado de Aurora 98

Lista única de lo hecho, lo pendiente y lo descartado. Se actualiza en cada cambio o decisión.
La historia y las ramas están en `ESTRUCTURA.md`; las ideas sueltas para Chip, en `IDEAS-CHIP.md`.

## Hecho (en el juego)

**Arranque** (apagado mientras se prueba: la página abre directa en el escritorio, y también al reiniciar o encender
tras apagar; se ve entero con `?arranque` al final de la dirección)
- Botón de encendido → BIOS (fecha parada, pila agotada) → ScanDisk ("no se cerró correctamente") → logo → inicio de sesión.
- Dueño: **Sato Nakamura** (guiño a Satoshi Nakamoto, el creador anónimo de Bitcoin). Usuario `sato`, contraseña **memoria** (solo se guarda su huella; acepta mayúsculas y espacios). Pista tipo
  crucigrama: «Se comprueba al encender y se pierde al olvidar. (7)».
- Aviso "Aurora Descargas": la descarga de `chip.exe` se reanuda y termina nada más salir el inicio de sesión.

**Escritorio y programas**
- Escritorio verde azulado liso. Iconos: Mi PC, Mis documentos, Internet, Correo Aurora, Papelera, Dibujo,
  Álbum de fotos, Buscaminas y chip.exe (icono: la cara de Chip en verde sobre un cuadrado oscuro). Menú Inicio con Programas, Documentos, Configuración, Ejecutar y Apagar.
- Programas: explorador, Bloc de notas, WordPad, Calculadora, Dibujo, Mapa de caracteres, Fecha y hora, Ejecutar,
  Reproductor de CD (sin disco), Reproductor multimedia y Grabadora (sonidos inventados en `C:\Sistema\Medios`; grabar da
  error de micrófono), Comprobar disco, Desfragmentador, Buscaminas, Solitario, Carta Blanca, Internet (sin conexión) y
  Correo Aurora (solo un correo de bienvenida; lo que envías queda en la Bandeja de salida).
- **El contenido vive en programas, no en carpetas** (decisión de Marcos): cada sitio tiene su forma de funcionar, como las
  aplicaciones de un móvil, para que abrirlo dé curiosidad. Muy pocas carpetas. Disco limpio: Mis documentos y la Papelera
  vacías; quitados los .txt de la demo (ideas, lista, Léame, config.ini, borrador) y dibujo.bmp. Cada vez que haya
  contenido nuevo, Claude propone en qué programa meterlo.
- **Álbum de fotos** (`programas/fotos.js`, álbumes en `ALBUMES` de `datos/imagenes.js`): lista de álbumes a la izquierda,
  una foto por página con su pie y flechas. Tocar la foto la muestra a tamaño real (se mueve arrastrando); otro toque la
  encaja.
- Móvil: pantalla lógica de 620 de alto (ordenador: 760), así que en el móvil las ventanas se ven algo más grandes;
  Chip sigue proporcional a la pantalla. En pantallas táctiles, barra de título y botones de ventana más grandes, con zona
  de toque ampliada (sobre todo cerrar). Arrastres con el dedo sin captura explícita y que siempre se sueltan.
- Bloqueo al tocar mucho a Chip en el iPhone (pantalla medio negra y sin respuesta): se sospecha del zoom por doble toque,
  que cambiaba la medida de la pantalla. Ahora la escala usa la medida de la página (no cambia con el zoom), se bloquea
  el zoom por doble toque y la pantalla no puede desplazarse. **Sin confirmar en un iPhone de verdad**; si vuelve a pasar,
  abrir con `?depurar` (muestra zoom, medidas y si el juego se ha colgado).

**Chip** (fósforo verde; detalles en `historial.md` si hacen falta)
- Se instala desde `chip.exe`, saluda sin decir su nombre y guiña. Sigue el puntero, mira las ventanas y lo que escribes.
- Se mueve como una bola: rueda por la barra, bota, se sube a la ventana activa, se cae por el borde, se asoma por detrás
  de las ventanas, se duerme y ronca si no haces nada. Voz de peluche y sonidos suaves.
- Al tratarlo: arrastrar y lanzar (rebota en paredes y techo sin frenar la caída); agitarlo le marea y, si es mucho, se
  queda tumbado ("Uf…"). Un toque le hace hablar; varios, toquecitos; muchos, cosquillas y risa. Ya no se enfada.
- Caricia: ratón quieto encima (solo con ratón; en el móvil no hay caricia).
- Gestos: guiño, ojos en blanco (pierdes dos veces al Buscaminas o cierras una ventana nada más abrirla), estornudo
  (raro, y a veces al abrir la Papelera). El reposo se sortea con pesos (`C_IDLE`).
- Transformaciones de letras en 3D: al abrir el Dibujo se vuelve pincel y pinta un garabato en una esquina.
  El reloj de arena está hecho pero no se usa todavía.

**Ramas del juego**
- Buscaminas: en el Álbum de fotos, álbum «Capturas» (nombre provisional), hay una captura del escritorio con el
  Buscaminas y las banderas puestas en forma de Chip guiñando (sacada del propio juego, a tamaño de pantalla). Poner esas
  10 banderas en un tablero sin tocar suena una campanilla y la partida se vuelve especial, con otro aspecto y la cara
  de Chip. Aspecto elegido: **pantallazo azul** (azul de error, letras y minas en blanco). Se probaron fósforo verde,
  cifrado, bugueado y negativo y se descartaron. El contador de minas encontradas (0/10) sigue en azul; las minas que escapan
  vuelven a ser negras (cuesta más encontrarlas) y miden lo mismo que en el tablero (`MS_MINA`). La de detrás de Chip
  se queda donde él estaba al esconderse (si Chip se mueve, se ve); la de la barra asoma un tercio por encima; la del menú Inicio está justo
  encima del texto vertical «Aurora 98». En azul, el modo bandera encendido se ve en blanco. Si pierdes o empiezas otra, sigue especial hasta cerrar la ventana. Solo al ganar
  la partida especial las 10 minas escapan botando y se esconden por el escritorio; encontrarlas da un fragmento
  (aviso provisional). Una victoria normal no hace nada. El patrón está en `MINAS_PATRON` (`datos/config.js`).
- Casillas del Buscaminas más grandes: 42 en pantallas táctiles (antes 24) y 26 en ordenador (`MS_CELDA`).
- El Dibujo sabe abrir imágenes de `IMGS` y agranda su ventana para que quepan; su ventana Abrir lista los .bmp de Mis
  documentos y sus carpetas (ahora no hay ninguno).

## Decidido, sin hacer

- **Acertijo del Dibujo:** un archivo en la **Papelera** (cualquier nombre) que se abre en el Dibujo como un lienzo en
  blanco. Sin bote de pintura; al hacer rayajos hay zonas donde no se pinta y aparece un código (como el lápiz sobre
  papel marcado). Casi nadie debería notarlo a la primera. Con ese archivo, Chip no debe pintar su garabato.
  El código es una **fecha** (una cualquiera de 1998: ahora el 21/04/1998, `FECHA_SIMON` en `datos/config.js`). Al
  elegir ese día en el calendario de **Fecha y hora** (el del reloj de la barra), el propio calendario se vuelve un
  **Simón dice** con los días del mes (`pruebas/simon.js`): se ilumina un día en amarillo con un pitido, lo pulsas; luego
  ese y uno más; y así hasta 6 (`SIMON_RONDAS`). Un fallo pone el mes en rojo y vuelve a empezar desde uno. Cambiar de mes
  lo corta. Al ganar, fragmento; ganado una vez, la fecha ya no lo arranca. Se probó antes un memory en ventana aparte
  y Marcos lo descartó: tiene que estar dentro del calendario. Hecho también: el calendario cambia de año (fila de año
  bajo la del mes), se abre en el día en que se paró el ordenador (13/11/1999) y los días se pueden elegir.
  **Falta el dibujo de la Papelera** que esconde la fecha.
- **Programas de Sato:** consola de comandos, programa de cifrado y chat por canales tipo IRC (su contenido, por diseñar).
- **Caricia nueva** (ratón): pasar por encima solo hace que te mire; la caricia es parar sobre su cara y mover el ratón de
  un lado a otro varias veces → cara de gusto, como un gato.
- **Travesuras de Chip:** cerrar una ventana y reírse (en la segunda mitad, serio y repetido); saltar sobre una ventana
  hasta bajarla; esconderse, quizá en carpetas.
- **Rincón cómodo de Chip:** abajo a la derecha, metido bajo la barra de tareas junto a la hora, como bajo una sábana.
  Va allí cansado o tras ayudar. Sin explicar por qué.
- **Rarezas de Chip** (fogonazo rojo, mirar detrás de ti...): aparecen desbloqueadas por los fragmentos, no al azar.
- **Modo malo de Chip:** rojo, misma cara amable con la sonrisa demasiado ancha, no parpadea, cabeza ladeada.
- Guardar la partida.

## Por decidir

- Qué esconde cada programa de Sato.
- Qué pasa si se encuentra un fragmento antes de instalar a Chip.
- Tareas con acertijo de la segunda mitad (las pruebas de Sato para proteger la red).
- Tiempo de la cuenta atrás del final.
- Toque especial de la presentación inicial.
- Aplicaciones reales de cada rama (las del esquema son provisionales).
- Frases de Chip: Marcos marca cuáles quiere de `IDEAS-CHIP.md` (sección 3); se meten en `datos/frases-chip.js` por tandas,
  sin repetir y filtradas por fase.
- Cuándo sale el reloj de arena; aplaudir al ganar al Buscaminas; malabares con sus letras.
- En el móvil, la ventana del Buscaminas puede tapar el icono de chip.exe.
- Puntero falso para "te quita el ratón" en el móvil.
- Chat con Chip "de guion" al estilo de los chatbots de 1998 (palabras clave, pistas graduadas; sin IA real): idea para más adelante.

## Descartado

- Monigote con gomas de borrar y juego de la bolita en el Dibujo (probados, no funcionaban). Herramientas en `descartado/bolita/`.
- Fondos de escritorio dibujados (se notaban artificiales). Quizá una imagen real en el futuro.
- Que Chip se enfade; caricia en el móvil; marearse o quedarse del revés al caer desde muy alto.
- Red de ordenadores en la segunda mitad (salía de la nada).
- Memory de cartas para la fecha del Dibujo (tenía que ir dentro del calendario: ahora es un Simón dice).
- Batería de pruebas automáticas guardada (por ahora; el juego cambia demasiado).
