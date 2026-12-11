// Aurora 98 · arranque/arranque.js · encendido, BIOS, ScanDisk, logo, inicio de sesión y aviso de descarga
/* ---------- arranque e inicio de sesión ---------- */
const boot=$('#boot'),bootdlg=$('#bootdlg');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const waitKey=()=>new Promise(r=>{const f=e=>{removeEventListener('keydown',f);boot.removeEventListener('pointerdown',f);r()};addEventListener('keydown',f);boot.addEventListener('pointerdown',f)});
function stage(id){boot.querySelectorAll(':scope>div').forEach(d=>d.classList.toggle('on',d.id===id))}
async function typeLines(el,lines,speed){
 for(const l of lines){
  if(typeof l==='number'){await wait(l);continue}
  if(typeof l==='function'){await l();continue}
  el.insertAdjacentHTML('beforeend',l+'\n');await wait(speed||90);
 }
}
let booting=false;
// encender el ordenador: con el arranque apagado, directo al escritorio
function encender(){if(ARRANQUE)runBoot();else boot.style.display='none'}
async function runBoot(){
 if(booting)return;booting=true;chipHide();
 boot.style.display='block';bootdlg.innerHTML='';
 [...wins].forEach(close);cascade=0;
 // 0. botón de encendido
 stage('pw');const led=$('.pwled');led.classList.remove('on');
 await new Promise(r=>{$('.pwbtn').onclick=r});
 led.classList.add('on');await wait(700);
 // 1. BIOS
 const bios=$('#bios');bios.innerHTML='';stage('bios');await wait(500);snd('post');
 await typeLines(bios,['<b>Aurora BIOS v4.51</b>  Copyright (C) 1984-97','Procesador a 233 MHz','',
  async()=>{bios.insertAdjacentHTML('beforeend','Comprobando memoria: <span id="mem">0</span>K');const m=$('#mem');for(let k=0;k<=65536;k+=2048){m.textContent=k;await wait(28)}bios.insertAdjacentHTML('beforeend',' OK\n\n')},
  300,'Detectando discos IDE...',500,'  Primario maestro ...... Disco duro 4,3 GB','  Secundario maestro .... Unidad de CD-ROM',350,'',
  'Fecha del sistema ..... '+STOP_DATE,'Hora del sistema ...... '+STOP_TIME,'',350,
  '<span class="hi">ADVERTENCIA: pila del reloj agotada.</span>','<span class="hi">La fecha y la hora no se han actualizado desde el último apagado.</span>','',
  'Pulse una tecla para continuar <i class="cursor"></i>'],70);
 snd('post');await waitKey();
 // 2. ScanDisk
 stage('sd');const sd=$('#sd');
 const steps=['Estructura de carpetas','Tabla de asignación de archivos','Sistema de archivos','Superficie del disco'];
 sd.innerHTML=`<div class="term" style="color:#fff">Aurora 98 no se cerró correctamente.\nScanDisk revisará los discos en busca de errores.\n\nPara no volver a ver este mensaje, apague siempre el equipo\ncon la opción «Apagar el sistema» del menú Inicio.</div>
 <div class="sdbox" style="top:66%"><div class="sdin"><div class="sdh">ScanDisk está revisando la unidad C:</div>${steps.map((x,i)=>`<div class="sdrow"><i id="sd${i}"> </i>${x}</div>`).join('')}<div class="sdbar"><span id="sdp"></span></div></div></div>`;
 for(let i=0;i<steps.length;i++){$('#sd'+i).textContent='»';const n=i===3?40:14;for(let k=0;k<n;k++){$('#sdp').style.width=((i+k/n)/steps.length*100)+'%';await wait(i===3?70:60)}$('#sd'+i).textContent='√'}
 $('#sdp').style.width='100%';await wait(700);
 // 3. logo
 stage('lg');$('.lgc').innerHTML=svg('logo',84)+'<div class="lgt">Aurora<small>98</small></div><div class="lgs">Iniciando...</div>';
 await wait(3800);
 // 4. inicio de sesión
 booting=false;showLogin();
}
function showLogin(){
 stage('li');const li=$('#li');
 li.innerHTML=`<div class="win rz lgn"><div class="tb btb"><span class="tt">Bienvenido a Aurora 98</span><button class="tbb cl" aria-label="Cerrar">${GL.cl}</button></div>
 <div class="lgnb"><svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" style="flex:none"><circle cx="13" cy="22" r="9" fill="#e8c840" stroke="#000"/><circle cx="11" cy="22" r="3" fill="#c0c0c0" stroke="#000"/><path d="M21 19h20v5h-3v5h-4v-5h-3v4h-4v-4h-6z" fill="#e8c840" stroke="#000"/></svg>
 <div class="lgnf"><div>Escriba un nombre de usuario y una contraseña para iniciar sesión en Aurora 98.</div>
 <label class="lgnr"><span><u>N</u>ombre de usuario:</span><input class="sk" id="liu" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
 <label class="lgnr"><span><u>C</u>ontraseña:</span><input class="sk" id="lip" type="password" autocomplete="off"></label></div>
 <div class="lgnbt"><button class="btn" id="liok">Aceptar</button><button class="btn" id="lican">Cancelar</button><button class="btn" id="lihint">Pista...</button></div></div></div>`;
 const u=$('#liu'),p=$('#lip');u.value=OWNER;
 if(ptype==='mouse')setTimeout(()=>p.focus(),50);
 const go=()=>tryLogin(u.value,p.value);
 $('#liok').onclick=go;p.onkeydown=u.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
 $('#lihint').onclick=()=>bootMsg('Pista de contraseña','Pista para el usuario '+OWNER+':\n\n«'+PASS_HINT+'»','info',()=>{if(ptype==='mouse')p.focus()});
 $('#lican').onclick=$('#li .tbb').onclick=()=>bootMsg('Aurora 98','Debe escribir la contraseña de este usuario para usar el equipo.','info');
 snd('chime');
 setTimeout(showDownload,700);
}
async function hashStr(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function tryLogin(user,pass){
 let ok=false;
 if(PASS_HASH&&user.trim().toLowerCase()===OWNER){try{ok=(await hashStr(pass.trim().toLowerCase()))===PASS_HASH}catch(_){}}
 if(ok){boot.style.display='none';bootdlg.innerHTML='';return}
 bootMsg('Error al iniciar sesión','La contraseña especificada no es correcta.\n\nPista de contraseña: «'+PASS_HINT+'»','error',()=>{const p=$('#lip');if(p){p.value='';if(ptype==='mouse')p.focus()}});
}
function bootMsg(title,text,icon,cb){
 snd(icon==='error'?'err':'note');
 const d=document.createElement('div');d.className='win rz errdlg';d.style.zIndex=5;
 d.innerHTML=`<div class="tb btb"><span class="tt"></span><button class="tbb cl" aria-label="Cerrar">${GL.cl}</button></div><div class="mbx">${svg(icon||'info',32)}<div class="mt"></div></div><div class="mbtns"><button class="btn">Aceptar</button></div>`;
 $('.tt',d).textContent=title;$('.mt',d).textContent=text;
 const cover=document.createElement('div');cover.style.cssText='position:absolute;inset:0;z-index:4';
 bootdlg.append(cover,d);bootdlg.classList.add('on');
 const k=$('.mbtns .btn',d),x=()=>{d.remove();cover.remove();if(!bootdlg.children.length)bootdlg.classList.remove('on');cb&&cb()};k.onclick=$('.tbb',d).onclick=x;setTimeout(()=>k.focus(),0);
}
async function showDownload(){
 if(boot.style.display==='none'||!$('#li').classList.contains('on'))return;
 const d=document.createElement('div');d.className='win rz dlnote slide';
 d.innerHTML=`<div class="tb btb"><span class="tt">Aurora Descargas</span><button class="tbb cl" aria-label="Cerrar">${GL.cl}</button></div>
 <div class="dlb"><div class="dlr">${svg('run',32)}<div><div id="dlt">Reanudando descarga interrumpida...</div><div style="margin-top:4px"><b>chip.exe</b></div></div></div>
 <div class="dlp sk"><span id="dlbar"></span></div><div id="dls" style="color:#404040">97 % · conectando...</div>
 <div class="dlbt"><button class="btn" id="dlopen" disabled>Abrir</button><button class="btn" id="dlclose">Cerrar</button></div></div>`;
 $('#li').appendChild(d);snd('note');
 const bar=$('#dlbar'),st=$('#dls');bar.style.width='97%';
 $('#dlclose').onclick=$('.tbb',d).onclick=()=>d.remove();
 await wait(1800);
 for(let k=97;k<=100;k++){bar.style.width=k+'%';st.textContent=k+' % · '+(100-k)*12+' KB restantes';snd('tick');await wait(700)}
 $('#dlt').textContent='Descarga completada.';st.textContent='1,44 MB · guardado en C:\\Mis descargas';
 snd('note');
 const op=$('#dlopen');op.disabled=false;
 op.onclick=()=>bootMsg('Aurora Descargas','Inicie sesión para abrir chip.exe.','info');
}
