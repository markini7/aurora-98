// Aurora 98 · datos/config.js · valores provisionales de la historia
/* ---------- valores provisionales de la historia ---------- */
const OWNER='sato';            // nombre de usuario del dueño: Sato Nakamura (guiño a Satoshi Nakamoto)
const OWNER_NAME='Sato Nakamura';
const STOP_DATE='13/11/1999';  // día en que se apagó el ordenador (provisional)
const STOP_TIME='03:47';
const PASS_HASH='0c9a4577a1c63a51c8d3f37e14dce6c0737026e1445701c80a563c8014385cc0'; // huella SHA-256 de la contraseña (en minúsculas)
const PASS_HINT='Se comprueba al encender y se pierde al olvidar. (7)';
// patrón de banderas del Buscaminas (fila, columna desde 0): Chip guiñando un ojo; sale en la captura de Mis documentos
const MINAS_PATRON=[[1,2],[2,2],[2,5],[2,6],[2,7],[5,2],[5,6],[6,3],[6,4],[6,5]];
// arranque (encendido, BIOS, ScanDisk, inicio de sesión): apagado mientras se prueba el juego; se ve con ?arranque
const ARRANQUE=/[?&]arranque\b/.test(location.search);
// fecha que descubren los rayajos del dibujo de la Papelera: al elegir ese día en el calendario de Fecha y hora,
// el propio calendario se convierte en un Simón dice con los días del mes
const FECHA_SIMON='21/04/1998';
const SIMON_RONDAS=6;            // largo de la secuencia que hay que repetir para ganar
