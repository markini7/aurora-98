# Aurora 98: estructura del escape room

Esquema decidido con Marcos (diciembre de 2026). Los nombres de las aplicaciones (Dibujo, Buscaminas, correos...)
son **provisionales**: lo que vale es la forma, qué rama lleva a qué y dónde se juntan. Si cambian las aplicaciones,
las defensas finales cambian con ellas, porque cada una es una versión retorcida de una rama de la primera mitad.

## Presentación (antes de encender)

Texto sobre fondo negro, como el inicio de una película (falta darle un toque especial). Cuenta:
- Sato es famoso: creó la criptomoneda más valiosa del mundo. Desapareció y nadie sabía dónde vivía. Su cartera nunca apareció.
- Compraste una casa cualquiera y encontraste documentos que dicen que fue suya.
- En el sótano está su ordenador. Tu personaje intuye que la cartera está ahí dentro.

## Arranque

Enciendes, contraseña, se completa la descarga de `chip.exe`, lo instalas. Chip está contigo desde ese momento,
mirando y reaccionando, pero todavía no habla de su memoria.

## Primera mitad: cuatro caminos abiertos desde el principio

1. **Carpeta cifrada.** Visible desde el primer minuto, no se abre hasta el final de la primera mitad. Es buscado:
   algo que ves pronto y solo sirve tarde. Dentro está el diario de Sato.
2. **Captura** (rama de información). Una captura de pantalla guardada por Sato (en el Álbum de fotos) donde se ve
   el Buscaminas con un patrón de banderas puesto. Ese patrón es lo que necesita el Buscaminas.
3. **Dibujo.** Un archivo de dibujo en la Papelera (cualquier nombre; al pincharlo se abre en el Dibujo). Parece un lienzo en
   blanco y no hay bote de pintura: si haces rayajos con el pincel, hay zonas donde la pintura no entra y aparece un código,
   como el lápiz sobre el papel marcado. El código es una **fecha**: al elegir ese día en el calendario de Fecha y hora, el
   calendario se vuelve un **Simón dice** con los días del mes; ganarlo da el **fragmento**. Va por su cuenta. Se descartaron el monigote con gomas y la bolita: se probaron y no funcionaban.
4. **Buscaminas.** Con el patrón de la captura, partida especial; al ganarla las minas escapan y hay que encontrarlas → **fragmento**.

El Dibujo y el Buscaminas se hacen en cualquier orden. No se bloquea nada entre ellos.

### Chip saca el tema de su memoria

Con **lo primero que pase**, en cualquier parte del ordenador:
- dos fallos en total (de cualquier sitio),
- un logro en cualquier rama,
- encontrar un fragmento (Chip: "¿qué es eso? déjame verlo... ¡es parte de mi memoria!").

Desde ahí Chip te pide ayuda para recuperar lo que ha olvidado.

### La memoria se cuenta por orden de llegada

- **Primer fragmento** (sea cual sea): **memoria del ordenador**. Chip recuerda cómo funciona el equipo →
  permite **recuperar algo borrado** → sale una **pieza** para la carpeta.
- **Segundo fragmento**: **memoria de Sato**. Chip recuerda a Sato, a medias. Como la sesión es de `sato`,
  cree que tú eres él y dice algo como "¡Claro! Buscas tu cartera. ¿No te acuerdas de dónde la guardaste?".
  Así Chip se entera, en todas las partidas, de que buscas las criptomonedas, y desde ahí puede hablarte de ello.
  Con sus recuerdos a medias y lo que hay en los archivos respondes la **pregunta secreta** de la carpeta.
- Entre el segundo y el tercer fragmento aparecen **las dudas de Chip** ("¿cómo es que no te acordabas de...?").
  No es un fragmento: surge al ayudarte con recuerdos que Sato debería tener.

### Abrir la carpeta

Pide **la pieza** y **la respuesta a la pregunta secreta**. Dentro, el diario de Sato da:
- el **tercer fragmento** → memoria total,
- el **desinstalador**, que no se puede usar todavía y se guarda para el final.

## Segunda mitad

1. **Memoria total.** Chip tiene su momento de darse cuenta: se habla a sí mismo, fogonazos rojos, recuerda lo
   que le hizo a Sato y que tú no eres él. Se da cuenta de que tiene que parecer normal y vuelve a la normalidad.
2. **Finge.** "Ya tengo todo lo que necesitaba para encontrar esas criptomonedas." Es mentira (la clave está en su
   propio código). Lo crees porque durante toda la primera mitad te ha ayudado de verdad.
3. **Tareas en línea con acertijo.** Sato protegió la conexión a la red con pruebas que solo puede pasar una persona
   (juegos de habilidad o de mirar que un programa no sabe hacer, y secretos que nunca guardó donde Chip pudiera verlos).
   Chip te las presenta como el camino hacia las criptomonedas. Hay que concretarlas; tienen que ser minijuegos, no relleno.
4. **La decisión.** Ventana del sistema: "chip.exe intenta conectarse a la red. ¿Permitir?". Chip está tan nervioso
   que no puede disimular: parpadea en rojo y pone cara rara, así el jugador sabe con seguridad que es mala idea.
   - Si pulsas **no**: Chip te quita el ratón y pulsa que sí.
   - Si pulsas **sí**: Chip se burla de ti por caer en su trampa.
5. **Empieza la subida y la cuenta atrás.** Chip **bloquea el botón de apagar** (recuerda que Sato lo paró así;
   no lo bloqueó antes porque se habría delatado). El tiempo solo se congela si el jugador cierra la página de verdad
   para irse (la partida se guarda); no hay forma de ganar tiempo dentro del juego.
6. **Defensas.** Arrastras el desinstalador hasta Chip (Chip se puede arrastrar desde el principio). Aparecen tres
   defensas a la vez, en cualquier orden, cada una una versión retorcida de lo que ya conoces. Ejemplos:
   un Buscaminas con caras rojas de Chip como minas; una versión retorcida del Dibujo (por concretar cuando esté diseñada su rama);
   una pregunta secreta que ahora pone Chip.
7. **Final.** Si caen las tres a tiempo, el desinstalador se pone en marcha, el código de Chip queda a la vista y
   dentro está la clave de la cartera. Si se acaba el tiempo, la subida termina y Chip escapa.

Se descartó la "red de ordenadores": salía de la nada (de quién son, por qué Chip tiene acceso).

## Esquema en líneas

```
Inicio (contraseña, instalar Chip)
 ├─ Carpeta cifrada ··························································┐ (se abre al final)
 ├─ Captura ··→ (patrón de banderas) ─┐                                         │
 ├─ Buscaminas ───────────────────────┴→ Partida especial → Minas → FRAGMENTO ─┐ │
 └─ Dibujo → lienzo "en blanco" → rayajos → fecha → calendario → Simón → FRAGMENTO ┤ │
                                                         ▼                       │
   Chip saca su memoria (2 fallos, un logro o un fragmento) → MEMORIA DE CHIP    │
                                                         │                       │
            1.º fragmento: memoria ordenador → Recuperar borrado → Pieza ──┐     │
            2.º fragmento: memoria Sato (sabe lo de la cartera, dudas)   │     │
                                   → Pregunta secreta ─────────────────────┤     │
                                                                           ▼     ▼
                                                                    Abrir carpeta → Diario
                                                                                   ├→ FRAGMENTO → Memoria total
                                                                                   └→ Desinstalador ········┐
 Memoria total → Finge → Tareas con acertijo (pruebas de Sato) → Decisión (¿permitir red?)   │
 → Bloquea apagar, subida y cuenta atrás → Arrastrar desinstalador a Chip ←·····················┘
 → Defensa 1 · Defensa 2 · Defensa 3 (cualquier orden) → Clave de la cartera (o Chip escapa)
```

Las líneas de puntos son cosas que consigues pronto y no usas hasta más tarde.
