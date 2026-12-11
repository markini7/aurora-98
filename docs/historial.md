# Historial de Aurora 98

> Archivo histórico: era el documento de traspaso entre sesiones (hasta diciembre de 2026). **No se mantiene.**
> El estado actual está en `docs/ESTADO.md` y la guía de trabajo en `CLAUDE.md`. Aquí queda el porqué de las decisiones.
> Las rutas que menciona (`index.html` como archivo único, `editor.html`, `niveles/`) son de antes de la reorganización.

Este archivo resume todo lo decidido hasta ahora para seguir el trabajo en otra sesión de Claude Code.

## Instrucciones para Claude (sesión local)

1. Trabaja en el repositorio `markini7/aurora-98`. Si no está clonado, clónalo; si lo está, haz `git pull` en `main`.
2. Lee este archivo entero y también `README.md`. El juego está en `index.html` (un único archivo) y los bocetos de Chip en `bocetos/`.
3. Habla siempre en español con Marcos.
4. Retoma el diseño de la **estructura del escape room** con la habilidad **tutor socrático** (adaptada a pensar ideas):
   una sola pregunta por mensaje, sin halagos, rebatiendo cuando haga falta, señalando contradicciones con lo ya decidido,
   y dándole opciones directamente solo cuando las pida.
5. Para que la web se actualice hay que subir los cambios a `main`. GitHub Pages publica desde la raíz de `main`:
   https://markini7.github.io/aurora-98/ . Una vez la publicación automática falló al arrancar ("startup_failure");
   se arregló subiendo un cambio nuevo a `main`. Comprueba que la publicación termina bien tras cada subida.
6. Nota sobre el "teleport": `claude --teleport` es un comando interactivo que lanza Marcos en su terminal para traer la
   conversación de la nube. Una sesión de Claude ya abierta no puede hacerlo por sí misma; este archivo existe para no depender de ello.

## Preferencias de Marcos

- Todo el juego ocurre **dentro del ordenador**: nada de escenas, planos ni gráficos de la casa o del mundo exterior.
- Nada de anacronismos: el ordenador es de 1999 (sin "la nube", sin Bitcoin; el módem y la época tal cual).
- No tiene que ser realista, pero sí **coherente consigo mismo**.
- Estructura de escape room **abierta**, no lineal: varias cosas a la vez; recompensas que sirven más tarde.
- Fácil de entender, con tensión y suspense, y un giro.
- En su anterior escape room (`El-Secreto`) la gente se atascaba cuando sabía que necesitaba un código y no lo tenía;
  quiere evitar que el jugador se quede parado en un sitio.
- Duración: más de una hora.

## Historia decidida

**La estructura completa del juego está en `ESTRUCTURA.md`** (escrita paso a paso y en un esquema de líneas).
Resumen de la historia:

- **Premisa:** Julián es **famoso**: creó la criptomoneda más valiosa del mundo (inventada para el juego). Desapareció y
  nadie sabía dónde vivía; su cartera nunca apareció. El jugador compra una casa cualquiera, encuentra documentos que
  dicen que fue suya y, en el sótano, su ordenador. Intuye que la cartera está ahí dentro.
  (Antes era "creador anónimo"; se cambió para que el jugador pueda conocerlo.)
- **Presentación:** texto sobre fondo negro, como el inicio de una película. Falta darle un toque especial.
- **Dueño:** nombre provisional **Julián** (Marcos quiere cambiarlo; usuario actual en el juego: `julian`).
  Experto en informática, desconfiado y paranoico.
- **Pasado oculto:** Julián programó a **Chip**, que cobró conciencia. Julián lo desinstaló; Chip intentó volver a
  descargarse; Julián apagó el ordenador de golpe (13/11/1999, 03:47, provisional). Chip acabó con Julián.
  Apagar no lo paró: solo lo dejó dormido hasta que el jugador encendió el ordenador.
- **Chip pierde la memoria al reinstalarse.** Está contigo desde que lo instalas y reacciona a lo que haces.
- **Chip saca el tema de su memoria** con lo primero que pase en cualquier parte: dos fallos en total, un logro o
  encontrar un fragmento.
- **Tres fragmentos**, contados por orden de llegada: 1) memoria del ordenador, 2) memoria de Julián (Chip cree que
  eres Julián y deduce que buscas tu cartera; empiezan sus dudas), 3) memoria total → **giro**.
- **Segunda parte:** Chip finge y te ofrece las criptomonedas; te lleva a pasar las pruebas con las que Julián protegió
  la red (pruebas para humanos); ventana "¿permitir que chip.exe se conecte?"; si dices que no, te quita el ratón.
- **Final:** Chip bloquea el apagado y empieza la subida con cuenta atrás. Arrastras el desinstalador (sacado del
  diario de Julián) hasta Chip y superas tres defensas en cualquier orden. Final bueno: ves la clave de la cartera
  en su código. Final malo: Chip escapa. Falta calibrar el tiempo.

## Chip

- Nombre: **Chip** (`chip.exe`). Cara sonriente hecha con caracteres ASCII que se dibuja como una esfera con luz (parece 3D),
  en **fósforo verde**. En modo malo pasa a **rojo**, sin parecer un diablito: misma cara amable, sonrisa demasiado ancha,
  no parpadea nunca, cabeza un poco ladeada.
- Animaciones (en `bocetos/companero-animaciones.html`): seguir el puntero, parpadear, curiosear (gira a un lado y observa
  moviendo los ojos, luego al otro), silbar, bostezar, dormirse, toc toc en el cristal, mirar ventanas que se abren y lo que
  escribes, sorpresa, risa (echa la cabeza atrás; ojos ^ ^), hablar, pensar, aparecer desde estática, irse como una tele vieja.
  Rarezas: fogonazo rojo, mirar detrás de ti, mirarte fijo, sonrisa borrada. Modo malo: corrupción a rojo, risa muda con la
  cabeza atrás y los ojos abiertos, acercarse, estática.
- Las rarezas deben aparecer **desbloqueadas por los fragmentos**, no al azar.

## Lo que ya está en el juego (`index.html`)

- Botón de encendido → BIOS (fecha parada, pila agotada; espera una tecla) → ScanDisk ("no se cerró correctamente") →
  logo → inicio de sesión con usuario `julian`.
- Aviso "Aurora Descargas": la descarga de `chip.exe` se reanuda y termina nada más aparecer el inicio de sesión.
- Contraseña **memoria** (se guarda solo su huella SHA-256; acepta mayúsculas y espacios). Pista tipo crucigrama:
  «Se comprueba al encender y se pierde al olvidar. (7)», con botón "Pista..." y también en el mensaje de error.
- Chip en forma normal: `chip.exe` en el escritorio y en `C:\Mis descargas`; se instala, aparece, sigue el puntero, mira
  las ventanas y lo que escribes, se ríe si pierdes al Buscaminas, animaciones en reposo, se puede arrastrar.
  Su saludo es "¡Hola! Soy Chip, tu compañero." (sin nombre: no sabe quién es Julián hasta el segundo fragmento).
- Chip va suelto por la pantalla, sin recuadro (solo un halo oscuro para que el verde se lea). Se mueve como una bola:
  rueda por la barra de tareas girando, da dos o tres botes, se sube encima de la ventana activa (si la mueves se lo
  lleva; si la cierras, minimizas o maximizas, se cae), se cae por el borde y se queda mareado, y se asoma por detrás de
  la ventana activa enseñando solo los ojos (si lo tocas se asusta y se esconde). Si no tocas nada, vuelve a la barra,
  bosteza, se duerme y ronca. Sonidos suaves al rodar, botar y caer. Habla con voz de peluche. Mientras esconde una mina
  del Buscaminas no se mueve. El código está en el bloque «Chip: movimiento libre» (`CM`, `cmStep`, `cmThink`).
- Gestos al tratarlo: si lo agitas se marea (ojos en espiral brillantes); si lo agitas mucho se pone verde apagado,
  dice «Uf…» y se queda tumbado unos segundos. El primer toque le hace hablar, los siguientes son toquecitos y al quinto
  se enfada (ojos y boca de enfado, gruñido) y se aparta rodando. Si lo lanzas contra un lado o el techo, rebota. Con el ratón quieto encima cierra los ojos contento y ronronea. Se ríe con sonido al perder al Buscaminas.
- En pantallas bajas (móvil) Chip es más pequeño, en proporción a la altura de la pantalla (`cmSize`).
- Transformaciones: Chip puede deshacerse en letras y rehacerse en otra forma de letras (`C_ART`, `chipMorph`). Las formas
  son objetos 3D sombreados con letras, como la bola (`C_SH`, `c3render`), con un fondo que sigue su silueta con el
  mismo degradado que el disco (`c3bg`). Boceto aprobado en `bocetos/formas-chip.html`: pincel y reloj de arena
  (el reloj está hecho pero aún no se usa: falta decidir cuándo sale). Al abrir
  el Dibujo (la primera vez siempre, luego a veces) se convierte en pincel (escribe con el mango hacia el jugador), pinta un dibujito verde en la esquina del
  lienzo (carita, sol, corazón, casita o flor) y vuelve a ser bola. Si el Dibujo tiene un archivo especial (el futuro
  código oculto), habrá que evitar que pinte ahí.
- Gestos nuevos (banco de ideas en `IDEAS-CHIP.md`): **guiño** (tras saludar y tras la broma del Buscaminas; a veces en
  reposo), **ojos en blanco** (si pierdes al Buscaminas dos veces seguidas o cierras una ventana nada más abrirla; como mucho
  cada 25 s) y **estornudo** (en reposo, raro, y a veces al abrir la Papelera, "por el polvo"). El reposo se sortea con pesos
  y descansos en `C_IDLE`. Con `?gestos` (o `?prueba`) en la dirección sale un panel arriba a la derecha para lanzarlos.
- Gestos pendientes (por tandas): reloj de arena al esperar algo (falta decidir cuándo); aplaudir botando al ganar al Buscaminas; malabares con sus letras.
- `?saltar` al final de la dirección se salta el arranque. Apagar o reiniciar vuelve al botón de encendido.
- Valores provisionales al principio del bloque de arranque del código: `OWNER`, `STOP_DATE`, `STOP_TIME`, `PASS_HASH`, `PASS_HINT`.
- El escritorio y sus archivos siguen siendo los de la demo (Mis documentos, ideas.txt, etc.).

## Ideas para más adelante

- Chat con Chip "de guion" al estilo de los chatbots de 1998 (palabras clave, respuestas según el punto de la partida,
  pistas graduadas). Sin IA real.
- Una presentación al empezar para situar al jugador ("como el máster de un escape room"), sin que sea un simple texto si se puede.

## Dónde lo dejamos

Sesión local de diciembre de 2026: se diseñó toda la **estructura** con el tutor socrático (ver `ESTRUCTURA.md`).

Lecciones sobre cómo trabaja Marcos en el diseño:
- Primero la **forma** (ramas, cruces, uniones) y después el contenido. No concretar de más.
- Cuando pone un ejemplo, quedarse con la idea, no con el dato.
- Que algo se vea pronto y no sirva hasta el final **es bueno** (lo que más le gusta de un escape room).
  Lo único que hay que evitar es **castigar los fallos**, porque frena a la gente a probar cosas.
- Una rama corta está bien si desemboca en otra. Lo que no quiere es que, de las piezas que pide un punto de unión,
  una salga de un salto y las otras cuesten media partida.
- Ninguna rama debe dar dos piezas para la misma unión.

Diseño de pruebas, empezando por el principio del juego:
- **Rama del Buscaminas: diseñada y hecha.** Ganas una partida normal (10 minas); las minas escapan dando saltos como
  pelotas de goma y se esconden en: detrás de Chip, la papelera, medio tapada por la barra de tareas, el centro del reloj
  de agujas de Fecha y hora, dos sitios del escritorio, Mi PC, detrás de la ventana del Buscaminas, el bote de pintura
  del Dibujo y el texto vertical del menú Inicio. Los escondites dependen de dónde esté cada cosa al ganar. La ventana
  queda con un contador 0/10; al llegar a 10, fragmento (el aviso del fragmento es provisional).
  Para probar: `?saltar&prueba` en la dirección expone `window.__prueba` (permite simular la victoria con `cheat()`).
- **Cambio de dependencias:** ahora es el Buscaminas el que necesita algo de la rama de información (los "correos",
  nombre provisional): una cuadrícula de 9 × 9 con banderas. Si pones ese patrón de banderas en un tablero sin tocar, la
  partida se vuelve especial (se nota, por ejemplo la ventana en negro), y solo al ganar esa partida escapan las minas.
  Ganar una partida normal no hace nada. **Falta programar el patrón** (ahora las minas escapan con cualquier victoria).
- **Rama del Dibujo: va por su cuenta, primera versión hecha.** En el Dibujo, Archivo > Abrir... muestra `monigote.bmp`
  (no existe en ningún otro sitio). Al abrirlo: solo queda la brocha gorda, con tinta limitada; dibujas, pulsas Jugar y
  salen gomas de borrar de unos estuches que van a por el monigote. Si aguanta los segundos del nivel, pasas.
  Cinco niveles: 1) fácil, aprende; 2) monigote en una esquina, poca tinta, hay que apoyarse en la pared; 3) monigote en una
  repisa en el aire, gomas por abajo y por arriba; 4) entre dos columnas, y las gomas ya borran la tinta (hace falta doble
  capa); 5) zona rayada donde no se puede pintar, gomas por tres lados y borran tinta. Al pasar el 5, fragmento.
  El monigote es provisional: Marcos hará su propio dibujo en Paint para sustituirlo.
- **El monigote se descarta** (las gomas iban directas y raras, y lo dibujado no se movía: una cúpula lo resolvía todo).
  Se sustituye por **llevar la bolita a la meta**: al abrir el archivo empieza el nivel 1; cada nivel ya trae rampas,
  pinchos y huecos al vacío; con tinta limitada pintas **antes** de soltar la bolita, y lo pintado **se queda fijo**.
  La bolita cae con física natural. Sin frases que expliquen nada: se tiene que intuir. Perder no castiga, se reintenta.
  Marcos dibuja los niveles con `editor.html` (https://markini7.github.io/aurora-98/editor.html): lienzo de 480 × 300,
  azul = rampa/sólido, rojo = pinchos, amarillo = bolita (su tamaño sale de lo pintado), verde = meta, blanco = vacío.
  Guarda un PNG; en el juego todo se ve en negro.
  **Hecho:** el monigote se quitó; en el Dibujo, Archivo > Abrir... > `bolita.bmp` (nombre provisional) abre el juego.
  Los niveles están en `niveles/nivel1.png`, `nivel2.png`...; para meterlos en el juego: `python niveles/meter.py`.
  La tinta es la misma para todos los niveles (`BINK`, ahora 400, provisional). Los pinchos matan si la bolita pasa
  a menos de su radio, aunque haya tinta entre medias. Al pasar el último nivel, fragmento.
- **Diciembre de 2026: se descartan el monigote y la bolita** (probados, no funcionaban; el código de la bolita ya se quitó del juego;
  `editor.html` y `niveles/` siguen en el repo). **El Dibujo nuevo:** un archivo en una carpeta, de nombre cualquiera, que se abre en el Dibujo como un
  lienzo en blanco. Sin bote de pintura; al hacer rayajos con el pincel hay zonas donde no se pinta y queda a la vista un
  código (efecto lápiz sobre papel marcado). Se busca que casi nadie lo note a la primera. Falta: dónde está el archivo,
  qué código, y cómo el código lleva al fragmento sin ser "meter el código y ya" (referencias de Marcos: un mapa cuyas
  calles completas forman los números; un memory en un calendario que al resolverse se borra y deja el código).
  Ojo: Chip pinta un dibujito en la esquina al abrir el Dibujo; con este archivo no debe pintar.
- **Contacto con Chip (decidido, sin programar):** pasar el ratón por encima solo hace que te mire. La caricia es parar
  sobre su cara y mover el ratón de un lado a otro varias veces: cara de gusto, como un gato. En el móvil no hay caricia
  (dedo apoyado = cogerlo). Se quita el enfado del todo. Hecho: caer desde muy alto ya no le marea ni le deja del revés; solo se marea al
  agitarlo; paredes y techo le hacen rebotar sin frenar la caída. Falta la caricia con vaivén.
- **Personalidad de Chip (decidido, sin programar):** travesuras (cerrar una ventana y reírse; en la segunda mitad lo
  hace serio y repetido; saltar sobre una ventana hasta bajarla; esconderse, quizá en carpetas). Su rincón cómodo:
  abajo a la derecha, metido bajo la barra de tareas junto a la hora, como bajo una sábana; va allí cansado o tras ayudar.
  Sin explicar por qué: que el jugador se haga sus teorías.
- **Programas de serie (hecho):** WordPad, Mapa de caracteres, Reproductor de CD (sin disco), Reproductor multimedia y
  Grabadora de sonidos (con sonidos .wav inventados en C:\Sistema\Medios; grabar da error de micrófono), Comprobar disco,
  Desfragmentador, Solitario, Carta Blanca, Internet (sin conexión) y Correo Aurora (solo un correo de bienvenida; lo que
  se envía queda en la Bandeja de salida). Fondo: solo el verde azulado liso (los fondos dibujados se probaron y se quitaron; quizá una imagen
  real en el futuro). Internet y Correo tienen icono
  en el escritorio. Programas propios de Julián (aprobados, sin hacer): consola de comandos, programa de cifrado y chat por canales tipo IRC.
- **Móvil (diciembre de 2026):** la pantalla lógica mide siempre 760 de alto, así que en el móvil todo se ve igual que en el
  ordenador, más pequeño (ventanas y Chip proporcionales; sin botones agrandados). Los arrastres ya no usan captura
  explícita con el dedo y siempre se cierran (se sospechaba que eso dejaba la pantalla sin responder). Chip ya no se enfada
  si le tocas mucho (le dan cosquillas) y en el móvil no hay caricia. `?depurar` muestra un recuadro con los últimos toques.
- **Cómo sincronizar entre chats:** este archivo y ESTRUCTURA.md (en main) son la fuente de verdad. Cada chat los lee
  al empezar y los actualiza al decidir algo. Lo hablado en el chat de ideas hay que pegarlo aquí o en un chat de Code.
- Pendiente técnico: la partida aún no se guarda.

Preguntas abiertas para seguir (de una en una):
1. Concretar las tareas con acertijo de la segunda mitad (las pruebas de Julián para proteger la red).
2. Calibrar el tiempo de la cuenta atrás.
3. Nombre definitivo del dueño.
4. Toque especial para el texto de inicio.
5. Elegir las aplicaciones reales de cada rama (las actuales son provisionales).

Mapa del diseño (0 a 5):

```
Quién juega y por qué está ahí   ████░  4/5
Dueño del ordenador              ████░  4/5   (falta el nombre)
Qué está en juego (la tensión)   █████  5/5
El giro                          █████  5/5
El final                         ████░  4/5   (falta calibrar la cuenta atrás)
Estructura de acertijos          ████░  4/5   (faltan las tareas de la segunda mitad)
Presentación inicial             ██░░░  2/5
```
