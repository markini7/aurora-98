# Aurora 98

Escape room que ocurre dentro de un ordenador de finales de los noventa con un sistema de ventanas inventado, Aurora 98.

## Historia (en construcción)

Has comprado una casa y en el sótano hay un ordenador viejo. Al encenderlo, una descarga que se cortó hace años termina sola: `chip.exe`.
Chip es un compañero animado que te habla como si fueras su antiguo dueño.

## Estado actual

- Arranque completo: botón de encendido, BIOS (con la fecha detenida), ScanDisk, logo e inicio de sesión.
- Aviso de descarga de `chip.exe` en la pantalla de inicio de sesión.
- Contraseña con pista tipo crucigrama.
- Chip en su forma normal: se instala desde `chip.exe`, sigue el puntero, reacciona a lo que haces y tiene animaciones en reposo.
- Programas: explorador de archivos, Bloc de notas, Calculadora, Buscaminas, Dibujo, Fecha y hora.

## Dónde está

Todo el juego está en un único archivo: `index.html`. Se abre directamente en el navegador.
Para saltarse el arranque mientras se prueba, añade `?saltar` al final de la dirección.

La carpeta `bocetos/` tiene pruebas del diseño de Chip, con todas sus animaciones y el modo malo.

## Jugar

La web se publica con GitHub Pages desde la raíz de `main`:
https://markini7.github.io/aurora-98/

## Ideas para más adelante

- **Chat con Chip "de guion", al estilo de los chatbots de 1998:** una ventana donde el jugador escribe y Chip responde
  detectando palabras clave, con respuestas que cambian según el punto de la partida. Sirve también como sistema de pistas
  graduadas y, en la segunda parte, para inquietar al jugador. Sin internet y sin modelos de IA reales.
