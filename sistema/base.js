// Aurora 98 · sistema/base.js · utilidades, iconos, estado de la pantalla y escala
const $=(s,r=document)=>r.querySelector(s);
const scr=$('#screen'),desk=$('#desk'),tasks=$('#tasks'),smenu=$('#smenu');
let cb='';for(let r=0;r<4;r++)for(let c=0;c<3;c++)cb+=`<rect x="${9+c*5}" y="${14+r*4}" width="3" height="2" fill="#000"/>`;
const ICON={
 pc:'<rect x="3" y="2" width="26" height="20" fill="#d4d0c8" stroke="#000"/><rect x="6" y="5" width="20" height="13" fill="#000080"/><rect x="7" y="6" width="18" height="11" fill="#2a8ad8"/><rect x="12" y="22" width="8" height="3" fill="#a0a0a0" stroke="#000"/><rect x="5" y="25" width="22" height="4" fill="#d4d0c8" stroke="#000"/>',
 bin:'<path d="M8 9h16l-2 20H10z" fill="#d0d0d0" stroke="#000"/><rect x="6" y="5" width="20" height="4" fill="#e8e8e8" stroke="#000"/><path d="M12 12v14M16 12v14M20 12v14" stroke="#707070"/>',
 folder:'<path d="M2 7h10l2 3h16v18H2z" fill="#d8b040" stroke="#000"/><path d="M2 12h28v16H2z" fill="#ffe17a" stroke="#000"/>',
 note:'<path d="M6 3h15l5 5v21H6z" fill="#fff" stroke="#000"/><path d="M21 3v5h5" fill="#ddd" stroke="#000"/><path d="M9 12h13M9 16h13M9 20h13M9 24h9" stroke="#3060c0"/>',
 calc:'<rect x="6" y="2" width="20" height="28" fill="#c0c0c0" stroke="#000"/><rect x="9" y="5" width="14" height="6" fill="#d8f0d0" stroke="#000"/>'+cb,
 mine:'<rect x="2" y="2" width="28" height="28" fill="#c0c0c0" stroke="#808080"/><path d="M16 5v22M5 16h22M8.5 8.5l15 15M23.5 8.5l-15 15" stroke="#000" stroke-width="2"/><circle cx="16" cy="16" r="7" fill="#000"/><rect x="12" y="12" width="3" height="3" fill="#fff"/>',
 mineb:'<path d="M16 4v24M4 16h24M7.5 7.5l17 17M24.5 7.5l-17 17" stroke="#000" stroke-width="2.5"/><circle cx="16" cy="16" r="8" fill="#000"/><rect x="11" y="11" width="4" height="4" fill="#fff"/>',
 flag:'<path d="M17 6v18" stroke="#000" stroke-width="2.5"/><path d="M17 5L6 10.5 17 16z" fill="#f00"/><rect x="9" y="23" width="15" height="4" fill="#000"/>',
 chip:'<rect x="2" y="2" width="28" height="28" rx="6" fill="#031203" stroke="#0d2a10"/><circle cx="16" cy="16" r="10" fill="#39ff6a"/><ellipse cx="12.5" cy="13.5" rx="1.6" ry="2.4" fill="#031203"/><ellipse cx="19.5" cy="13.5" rx="1.6" ry="2.4" fill="#031203"/><path d="M10.5 18q5.5 5 11 0" stroke="#031203" stroke-width="1.8" fill="none"/>',
 photo:'<rect x="3" y="6" width="26" height="21" fill="#fff" stroke="#000"/><rect x="6" y="9" width="20" height="14" fill="#7ec8f0"/><circle cx="21" cy="13" r="2.5" fill="#ffd000"/><path d="M6 23l6-8 4 5 3-3 7 6z" fill="#2a8a2a"/><rect x="10" y="4" width="12" height="4" fill="#d8b040" stroke="#000" opacity=".85"/>',
 paint:'<path d="M4 18c0-9 8-14 15-13s10 6 9 10-5 3-7 5 1 6-4 7S4 26 4 18z" fill="#ead9b0" stroke="#000"/><circle cx="10" cy="15" r="2.5" fill="#e00"/><circle cx="15" cy="10" r="2.5" fill="#00a000"/><circle cx="21" cy="10" r="2.5" fill="#0040ff"/><circle cx="11" cy="22" r="2.5" fill="#ffcc00"/><path d="M30 2L19 19" stroke="#804000" stroke-width="3"/>',
 clock:'<circle cx="16" cy="16" r="13" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M16 7v9h6" stroke="#000" stroke-width="2" fill="none"/>',
 hdd:'<rect x="3" y="10" width="26" height="13" fill="#c0c0c0" stroke="#000"/><rect x="3" y="20" width="26" height="3" fill="#808080"/><rect x="22" y="15" width="4" height="2" fill="#0c0"/>',
 floppy:'<rect x="5" y="4" width="22" height="24" fill="#33335a" stroke="#000"/><rect x="10" y="4" width="12" height="9" fill="#c0c0c0"/><rect x="17" y="6" width="3" height="5" fill="#33335a"/><rect x="9" y="17" width="14" height="11" fill="#fff"/>',
 cd:'<circle cx="16" cy="16" r="12" fill="#e0e0f0" stroke="#000"/><path d="M8 12a9 9 0 0 1 7-5" stroke="#ff60c0" stroke-width="2" fill="none"/><path d="M24 20a9 9 0 0 1-7 5" stroke="#60c0ff" stroke-width="2" fill="none"/><circle cx="16" cy="16" r="3" fill="#fff" stroke="#000"/>',
 gear:'<circle cx="16" cy="16" r="9" fill="none" stroke="#606060" stroke-width="6" stroke-dasharray="4 3"/><circle cx="16" cy="16" r="8" fill="#a0a0a0" stroke="#000"/><circle cx="16" cy="16" r="3" fill="#fff" stroke="#000"/>',
 run:'<rect x="3" y="6" width="26" height="20" fill="#c0c0c0" stroke="#000"/><rect x="3" y="6" width="26" height="4" fill="#000080"/><rect x="6" y="15" width="20" height="5" fill="#fff" stroke="#000"/>',
 power:'<circle cx="16" cy="17" r="10" fill="none" stroke="#c00000" stroke-width="3"/><rect x="13" y="3" width="6" height="12" fill="#c0c0c0"/><path d="M16 4v12" stroke="#c00000" stroke-width="3"/>',
 info:'<circle cx="16" cy="16" r="14" fill="#fff" stroke="#000080" stroke-width="2"/><rect x="14" y="13" width="4" height="11" fill="#000080"/><rect x="14" y="7" width="4" height="4" fill="#000080"/>',
 error:'<circle cx="16" cy="16" r="14" fill="#e00000" stroke="#600" stroke-width="1"/><path d="M10 10l12 12M22 10L10 22" stroke="#fff" stroke-width="3.5"/>',
 fs:'<path d="M4 12V4h8M20 4h8v8M28 20v8h-8M12 28H4v-8" stroke="#000" stroke-width="3" fill="none"/>',
 logo:'<circle cx="16" cy="13" r="9" fill="#ffc400" stroke="#000"/><path d="M2 20q7-5 14 0t14 0v9H2z" fill="#0060c0" stroke="#000"/>',
 t_pen:'<path d="M24 4l4 4-15 15-6 2 2-6z" fill="#ffd040" stroke="#000"/><path d="M7 19l6 4" stroke="#000"/>',
 t_brush:'<path d="M27 3L15 17" stroke="#804000" stroke-width="4"/><path d="M14 16c-6 0-7 6-10 10 6 0 12-2 12-8z" fill="#2050e0" stroke="#000"/>',
 t_era:'<path d="M14 26L4 18 16 6l12 10-10 10z" fill="#ff9ac0" stroke="#000"/><path d="M9 14l10 8" stroke="#000"/><path d="M8 28h18" stroke="#000"/>',
 t_fill:'<path d="M6 14L16 4l10 10-10 10z" fill="#e0e0e0" stroke="#000"/><path d="M26 14c3 4 3 8 0 9s-3-5 0-9z" fill="#2050e0"/>',
 t_line:'<path d="M5 27L27 5" stroke="#000" stroke-width="2.5"/>',
 t_rect:'<rect x="5" y="8" width="22" height="16" fill="none" stroke="#000" stroke-width="2.5"/>',
 wordpad:'<path d="M6 3h15l5 5v21H6z" fill="#fff" stroke="#000"/><path d="M21 3v5h5" fill="#ddd" stroke="#000"/><path d="M9 21l4-11 4 11M10.5 17h5" stroke="#0000c0" stroke-width="2" fill="none"/><path d="M19 13h4M19 17h4M9 25h14" stroke="#808080"/>',
 cards:'<rect x="4" y="6" width="15" height="21" rx="2" fill="#1040b0" stroke="#000"/><rect x="12" y="4" width="16" height="22" rx="2" fill="#fff" stroke="#000"/><path d="M20 10c-2-3-6 0-3 4l3 3 3-3c3-4-1-7-3-4z" fill="#d00000"/>',
 freecell:'<rect x="3" y="4" width="16" height="22" rx="2" fill="#fff" stroke="#000"/><rect x="13" y="8" width="16" height="22" rx="2" fill="#fff" stroke="#000"/><path d="M21 13l-4 5h3v3h2v-3h3z" fill="#000"/><path d="M8 9l-3 4 3 4 3-4z" fill="#d00000"/>',
 cdp:'<rect x="2" y="9" width="28" height="15" fill="#c0c0c0" stroke="#000"/><rect x="5" y="12" width="12" height="6" fill="#000"/><path d="M7 15h8" stroke="#ff0"/><path d="M20 13l5 3-5 3z" fill="#000"/><circle cx="24" cy="8" r="6" fill="#e0e0f0" stroke="#000"/><circle cx="24" cy="8" r="1.5" fill="#fff" stroke="#000"/>',
 media:'<rect x="3" y="5" width="26" height="22" fill="#000" stroke="#000"/><path d="M3 9h26M3 23h26" stroke="#fff" stroke-dasharray="2 2"/><path d="M13 11l8 5-8 5z" fill="#20c020"/>',
 sound:'<rect x="12" y="3" width="8" height="15" rx="4" fill="#808080" stroke="#000"/><path d="M8 13a8 8 0 0 0 16 0M16 21v6M11 28h10" stroke="#000" stroke-width="2" fill="none"/>',
 charmap:'<rect x="3" y="4" width="26" height="24" fill="#fff" stroke="#000"/><path d="M3 12h26M3 20h26M11 4v24M20 4v24" stroke="#808080"/><text x="5" y="11" font-size="7" font-family="Arial">A</text><text x="13" y="19" font-size="7" font-family="Arial">ß</text><text x="22" y="27" font-size="7" font-family="Arial">¿</text>',
 web:'<circle cx="16" cy="16" r="13" fill="#2a70d8" stroke="#000"/><path d="M9 8c4 1 5 4 3 7s1 5-2 8M20 5c-2 3 1 5 4 5s3 4 1 6-1 5 1 7" fill="none" stroke="#30b030" stroke-width="4" stroke-linecap="round"/><ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="#fff" stroke-opacity=".5"/>',
 mail:'<rect x="3" y="8" width="26" height="17" fill="#fff" stroke="#000"/><path d="M3 8l13 10 13-10" fill="none" stroke="#000"/><path d="M3 25l10-8M29 25l-10-8" stroke="#808080"/>',
 scan:'<rect x="3" y="14" width="22" height="11" fill="#c0c0c0" stroke="#000"/><rect x="18" y="19" width="4" height="2" fill="#0c0"/><circle cx="19" cy="9" r="6" fill="#e0f0ff" stroke="#000" stroke-width="2"/><path d="M23 13l6 6" stroke="#000" stroke-width="3"/>',
 defrag:'<rect x="3" y="5" width="26" height="22" fill="#fff" stroke="#000"/><path d="M5 8h6v4H5zM13 8h6v4h-6zM21 14h6v4h-6zM5 20h6v4H5z" fill="#2050d0"/><path d="M21 8h6v4h-6zM5 14h6v4H5zM13 14h6v4h-6z" fill="#00c0c0"/><path d="M13 20h6v4h-6z" fill="#e02020"/>',
 wav:'<path d="M6 3h15l5 5v21H6z" fill="#fff" stroke="#000"/><path d="M10 16h3l4-4v12l-4-4h-3z" fill="#000080"/><path d="M19 14a4 4 0 0 1 0 6" stroke="#000080" fill="none" stroke-width="1.5"/>'
};
const svg=(n,s=32)=>`<svg viewBox="0 0 32 32" width="${s}" height="${s}" aria-hidden="true">${ICON[n]||''}</svg>`;
const GL={
 min:'<svg width="8" height="8" viewBox="0 0 8 8"><rect x="0" y="6" width="6" height="2"/></svg>',
 max:'<svg width="9" height="9" viewBox="0 0 9 9"><rect x=".5" y=".5" width="8" height="8" fill="none" stroke="#000"/><rect width="9" height="2"/></svg>',
 res:'<svg width="9" height="9" viewBox="0 0 9 9"><path d="M2.5 2.5V.5h6v6h-2" fill="none" stroke="#000"/><rect x="2" width="7" height="1.6"/><rect x=".5" y="3.5" width="5" height="5" fill="#c0c0c0" stroke="#000"/><rect y="3" width="6" height="1.6"/></svg>',
 cl:'<svg width="9" height="8" viewBox="0 0 9 8"><path d="M1 0l7 8M8 0L1 8" stroke="#000" stroke-width="1.7"/></svg>'
};
let S=1,W=800,H=480,ptype='mouse';
document.addEventListener('pointerdown',e=>{ptype=e.pointerType||'mouse'},true);
const wins=[];let zTop=10,cascade=0;

/* ---------- escala ---------- */
// Alto de la pantalla lógica: 760 en ordenador; en pantallas táctiles algo menos, para que todo se vea un poco más grande.
const TACTIL=matchMedia('(pointer:coarse)').matches,ALTO=TACTIL?620:760;
// Se mide la página (clientWidth/Height) y no innerWidth/innerHeight: en el iPhone estos cambian con el zoom
// y el juego se reescalaba mal (quedaba una franja negra y los toques no caían donde se ve).
function fit(){
 const de=document.documentElement,vw=de.clientWidth||innerWidth,vh=de.clientHeight||innerHeight;
 let s=vh/ALTO;
 if(vw/s<640)s=vw/640;
 S=s;W=vw/s;H=vh/s;
 scr.style.width=W+'px';scr.style.height=H+'px';scr.style.transform=`scale(${s})`;
 for(const w of wins){clampWin(w);place(w);w.onresize&&w.onresize()}
 scr.scrollTop=scr.scrollLeft=0;
}
