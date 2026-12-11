# Aurora 98

Escape room que ocurre dentro de un ordenador de finales de los noventa con un sistema de ventanas inventado, Aurora 98.

## Historia (en construcción)

Has comprado una casa y en el sótano hay un ordenador viejo. Al encenderlo, una descarga que se cortó hace años termina sola: `chip.exe`.
Chip es un compañero animado que te habla como si fueras su antiguo dueño.

## Estado

Lo hecho, lo pendiente y lo descartado está en [`docs/ESTADO.md`](docs/ESTADO.md); la estructura del juego, en
[`docs/ESTRUCTURA.md`](docs/ESTRUCTURA.md).

## Dónde está

`index.html` es solo el esqueleto: el juego está repartido por carpetas (`sistema/`, `programas/`, `chip/`, `arranque/`,
`pruebas/`) y los textos editables en `datos/`. El mapa completo está en [`CLAUDE.md`](CLAUDE.md).
Se abre directamente en el navegador, sin instalar nada. Mientras se prueba, el arranque está apagado y se entra
directo al escritorio; para verlo entero, añade `?arranque` al final de la dirección.

La carpeta `bocetos/` tiene pruebas del diseño de Chip, con todas sus animaciones y el modo malo.

## Jugar

La web se publica con GitHub Pages desde la raíz de `main`:
https://markini7.github.io/aurora-98/

## Ideas para más adelante

- **Programas de Sato:** consola de comandos, programa de cifrado y chat por canales tipo IRC.

- **Chat con Chip "de guion", al estilo de los chatbots de 1998:** una ventana donde el jugador escribe y Chip responde
  detectando palabras clave, con respuestas que cambian según el punto de la partida. Sirve también como sistema de pistas
  graduadas y, en la segunda parte, para inquietar al jugador. Sin internet y sin modelos de IA reales.
