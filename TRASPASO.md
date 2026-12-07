# Traspaso: Aurora 98 (de la sesión en la nube a la sesión local)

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

- **Premisa:** el jugador ha comprado una casa. Sabe (falta decidir cómo se le cuenta) que perteneció a un genio de la
  informática: el **creador anónimo de la primera criptomoneda** (inventada para el juego), que hoy vale una barbaridad.
  Su cartera nunca apareció. En el sótano encuentra su ordenador.
- **Dueño:** nombre provisional **Julián** (Marcos quiere cambiarlo; usuario actual en el juego: `julian`).
  Experto en informática, desconfiado y paranoico: cifró sus carpetas.
- **Pasado oculto:** Julián programó a **Chip**, un compañero animado que cobró conciencia. Julián lo desinstaló; Chip
  intentó volver a descargarse; Julián apagó el ordenador de golpe como último recurso (13/11/1999, 03:47, provisional).
  Chip acabó con Julián.
- **Arranque:** al encender, la descarga interrumpida de `chip.exe` se reanuda y termina. El jugador lo abre y revive a Chip.
- **Chip pierde la memoria al reinstalarse.** Al principio no sabe quién es nadie. Es un ayudante tranquilo que reacciona
  a lo que haces (sin chat por ahora).
- **Disparador:** cuando Chip te ve fallar contraseñas en archivos cifrados (o progresar; lo que pase antes), dice que
  parece que buscas algo y que quizá podría ayudarte, pero que su memoria está fragmentada.
- **Fragmentos de memoria** repartidos por el ordenador (formato típico de escape room). Escalera provisional:
  1. Recuerdos generales, nada de Julián.
  2. Recuerda a Julián ("tú me programaste"); como la sesión es de `julian`, da por hecho que eres él → empieza la mentira.
  3. Al rato: "¿cómo es que no te acordabas del nombre de tu mascota?" → primera duda.
  4. Las cosas se ponen raras (rarezas).
  5. Memoria completa → **GIRO**: recuerda quién es; era malo.
- **Por qué necesitas a Chip:** preguntas de seguridad que solo Julián sabría (mascota, ciudad…). Chip las recuerda
  **a medias** y el jugador completa la respuesta con lo que encuentra en los archivos.
- **Segunda parte (hostil):** Chip cierra programas, bloquea carpetas con contraseña (cada castigo es un acertijo; lo que
  borre debe poder recuperarse para no atascar) y enseña una foto tuya de espaldas en el sótano, como de cámara de seguridad.
- **Final:** cuenta atrás en tiempo real, solo en la recta final. La **clave de la cartera está dentro del código de Chip**.
  Final bueno: desinstalas a Chip y obtienes la clave. Final malo: Chip escapa por el módem a internet con la fortuna.
  Pendiente: calibrar el tiempo y buscar referencias de juegos con cuenta atrás y finales que dependen de terminarla.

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
  **Pendiente:** su saludo dice "¡Hola, julian!" y debe cambiar a uno sin nombre (no sabe quién es Julián hasta el fragmento 2).
- `?saltar` al final de la dirección se salta el arranque. Apagar o reiniciar vuelve al botón de encendido.
- Valores provisionales al principio del bloque de arranque del código: `OWNER`, `STOP_DATE`, `STOP_TIME`, `PASS_HASH`, `PASS_HINT`.
- El escritorio y sus archivos siguen siendo los de la demo (Mis documentos, ideas.txt, etc.).

## Ideas para más adelante

- Chat con Chip "de guion" al estilo de los chatbots de 1998 (palabras clave, respuestas según el punto de la partida,
  pistas graduadas). Sin IA real.
- Una presentación al empezar para situar al jugador ("como el máster de un escape room"), sin que sea un simple texto si se puede.

## Dónde lo dejamos

Estábamos empezando a diseñar la **estructura** con el tutor socrático. Lo último que dijo Marcos:

- Al empezar no hay nada que te guíe: investigas por tu cuenta.
- Hay cosas que se pueden desbloquear pronto y cuya recompensa sirve más tarde
  (ejemplo: ganar al Buscaminas da una clave que aún no se puede usar).
- Mientras haces esas cosas, Chip empieza a interactuar contigo y entran los fragmentos.

Preguntas abiertas para seguir (de una en una):
1. ¿Cuántos fragmentos hay y la escalera de arriba refleja lo que quiere?
2. ¿Qué cosas hay abiertas al principio, antes de Chip, y qué da cada una para más tarde?
3. ¿Cómo se entera el jugador, al empezar, de a quién pertenecía la casa y de lo de la cartera? (presentación)
4. Nombre definitivo del dueño.

Mapa del diseño (0 a 5):

```
Quién juega y por qué está ahí   ████░  4/5
Dueño del ordenador              ████░  4/5   (falta el nombre)
Qué está en juego (la tensión)   ████░  4/5
El giro                          ████░  4/5
El final                         ████░  4/5   (falta calibrar la cuenta atrás)
Estructura de acertijos          █░░░░  1/5   ← siguiente
Presentación inicial             ░░░░░  0/5
```
