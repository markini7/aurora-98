# Aurora 98 · guía para Claude

Escape room de navegador: un ordenador de 1999 con un sistema de ventanas inventado (Aurora 98) y Chip, un compañero
hecho de letras que cobra vida. Web: https://markini7.github.io/aurora-98/ (GitHub Pages publica la raíz de `main`).

Antes de nada, lee **`docs/ESTADO.md`** (qué está hecho, qué falta, qué se descartó). La historia y las ramas del juego
están en `docs/ESTRUCTURA.md`. No leas `docs/historial.md` salvo que haga falta saber por qué se decidió algo.

## Cómo trabajar con Marcos

- El juego se vende sobre todo a gente de habla inglesa: los nombres y referencias no tienen por qué ser españoles.
- Siempre en español. Frases claras; si dice que va en el coche o escuchando, sin listas ni símbolos y una idea por frase.
- Para **diseñar** (historia, acertijos, personalidad de Chip) usa el estilo del tutor socrático: una sola pregunta por
  mensaje, sin halagos, rebate y señala contradicciones con lo ya decidido; da opciones solo si las pide.
- Mientras se está **conversando ideas**, no toques el juego hasta que él lo diga.
- No inventes historia ni contenido de acertijos por tu cuenta: propónlo y espera a que lo apruebe.
- Lo que se decida en el chat de ideas de la app (que no ve el repo) tiene que traerlo él; apúntalo en `docs/ESTADO.md`.
- Al terminar una tarea, actualiza `docs/ESTADO.md` (y `docs/ESTRUCTURA.md` si cambia la historia) en el mismo commit.

## Mapa de archivos

```
index.html            esqueleto del escritorio + listas ESTILOS y CODIGO (qué se carga y en qué orden)
inicio.js             arranca la página (se carga el último)
sistema/              el "sistema operativo"
  sistema.css         aspecto base: escritorio, barra, menú Inicio, ventanas, diálogos, botones
  base.js             $, iconos (ICON, svg), estado de pantalla (S, W, H, wins) y escala (fit)
  ventanas.js         makeWin, close, focus, track (arrastres), menubar, msg, bindIcons
  aplicaciones.js     APPS, SINGLE y openApp
  sonido.js           snd (pitidos), playWav, wavPicker
  archivos.js         explorador (Mi PC, carpetas, Papelera) y openFile
  escritorio.js       iconos del escritorio, menú Inicio, bandeja y reloj
datos/                contenido editable, sin lógica
  config.js           valores provisionales de la historia (OWNER, fecha de apagado, contraseña, pista)
  archivos.js         qué hay en cada carpeta del disco (FS) y en la Papelera
  escritorio.js       iconos del escritorio (DESK), menú Inicio (START) y nombres de Ejecutar (RUNMAP)
  correo.js           correos de cada carpeta (MAIL)
  sonidos.js          sonidos .wav sintetizados (WAVS)
  imagenes.js         imágenes que abre el Dibujo (IMGS), como la captura del Buscaminas
  frases-chip.js      todo lo que dice Chip (FRASES) y azar()
programas/            un .js (y un .css si tiene aspecto propio) por programa; cada uno se registra en APPS
arranque/             encendido, BIOS, ScanDisk, logo, inicio de sesión y aviso de descarga
chip/                 Chip
  chip.css            su aspecto
  voz.js              voz de peluche (chipSyl, chipLaugh...)
  chip.js             cara de letras, animaciones (CA), chipSay, chipPlay, instalarse
  reacciones.js       reacciones a lo que haces: chipEvent, toques, arrastrarlo, caricias, cara según estado
  formas.js           transformarse en otras formas 3D de letras (C_SH, chipMorph)
  movimiento.js       física: rodar, botar, caer, asomarse (CM, cmStep)
  pincel.js           se vuelve pincel y pinta en el Dibujo
  comportamiento.js   qué hace por su cuenta (cmThink, C_IDLE) y bucle de animación (chipLoop)
pruebas/              acertijos y fragmentos de memoria (fragment, escondite de las minas...)
herramientas/         ayudas para probar (?gestos, ?depurar, ?prueba)
docs/                 ESTADO.md, ESTRUCTURA.md, IDEAS-CHIP.md, historial.md (archivo, no se mantiene)
bocetos/              pruebas de diseño de Chip (páginas sueltas)
descartado/           cosas probadas y descartadas, por si se quieren mirar
```

## Cómo está hecho el código

- Sin herramientas de compilación: archivos .js normales que se cargan en el orden de `CODIGO` en `index.html`
  y comparten nombres globales. Así se abre con doble clic y GitHub Pages lo publica tal cual. No uses `import`/módulos.
- Un archivo solo puede **usar al cargar** lo que definen los anteriores en la lista; dentro de funciones (que se
  ejecutan más tarde) puede usar cualquier cosa. Los nombres de nivel superior no se pueden repetir entre archivos.
- Cada carga pide los archivos con `?v=hora`, así nunca se mezclan versiones viejas y nuevas en el navegador.
- Pantalla lógica de 760 de alto que se escala (`S`); `W`×`H` es su tamaño. En el móvil todo se ve igual, más pequeño.
- Los textos y el contenido van en `datos/`; la lógica no lleva frases sueltas. Las frases de Chip, en `FRASES`.

### Añadir un programa

1. `programas/nombre.js`: la función que pinta la ventana y su registro
   `APPS.id=(a)=>makeWin({title,icon,w,h,resize,menu,body});` (y `SINGLE.id=1;` si solo admite una ventana).
2. Si tiene aspecto propio, `programas/nombre.css`.
3. Añadir los dos archivos a `ESTILOS` y `CODIGO` en `index.html` (con los demás programas).
4. Icono en `ICON` (`sistema/base.js`); accesos en `datos/escritorio.js` (START, DESK, RUNMAP) y `datos/archivos.js`.

## Probar

- Al final de la dirección: el arranque (encendido, BIOS, inicio de sesión) está apagado y se abre directo en el
  escritorio; `?arranque` lo enciende (`ARRANQUE` en `datos/config.js`); `?prueba` expone `window.__prueba`; `?gestos` muestra el
  panel de gestos de Chip; `?depurar` muestra los últimos toques (para cazar bloqueos en el móvil).
- No hay batería de pruebas guardada (decisión de Marcos mientras el juego es pequeño): para cada cambio, escribe una
  prueba temporal con Playwright en el directorio temporal (Chromium ya está instalado), en ordenador (1100×700) y en
  móvil apaisado (844×390, `hasTouch`), y mira las capturas.

## Publicar

Commit en la rama de trabajo y súbelo también a `main`. Comprueba que la publicación termina bien:
`gh api "repos/markini7/aurora-98/actions/runs?per_page=1"`. Si sale `startup_failure`, sube un commit nuevo.
