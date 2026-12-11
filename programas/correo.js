// Aurora 98 · programas/correo.js · Correo Aurora y Libreta de direcciones
/* ---------- correo ---------- */
function mailwin(b,w){
 b.innerHTML=`<div class="wbt"><button class="btn sm mnew">Nuevo mensaje</button><button class="btn sm mrep">Responder</button><button class="btn sm mdel">Eliminar</button><button class="btn sm msr">Enviar y recibir</button><button class="btn sm mdir">Direcciones</button></div>
  <div class="mlay"><div class="mfol sk"></div><div class="mright"><div class="mlist sk"></div><div class="mprev sk"></div></div></div><div class="status"></div>`;
 const fol=$('.mfol',b),list=$('.mlist',b),prev=$('.mprev',b),st=$('.status',b);let cf='Bandeja de entrada',cm=null;
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 function render(){
  fol.innerHTML=Object.keys(MAIL).map(f=>{const n=MAIL[f].filter(m=>!m.leido).length;return`<button class="mf${f===cf?' on':''}" data-f="${f}">${svg('folder',16)}<span>${f}${n?` <b>(${n})</b>`:''}</span></button>`}).join('');
  const ms=MAIL[cf];
  list.innerHTML=`<div class="mrow mh"><span>De</span><span>Asunto</span><span>Recibido</span></div>`+(ms.length?ms.map((m,i)=>`<button class="mrow${m.leido?'':' nl'}${m===cm?' on':''}" data-i="${i}"><span>${esc(cf==='Bandeja de entrada'?m.de:m.a)}</span><span>${esc(m.asunto)}</span><span>${m.fecha}</span></button>`).join(''):'<div class="empty">No hay mensajes en esta vista.</div>');
  prev.innerHTML=cm?`<div class="mph"><b>De:</b> ${esc(cm.de)} &nbsp; <b>Para:</b> ${esc(cm.a)}<br><b>Asunto:</b> ${esc(cm.asunto)}</div><div class="mbody"></div>`:'';
  if(cm)$(".mbody",prev).textContent=cm.t;
  st.textContent=ms.length+(ms.length===1?' mensaje':' mensajes')+', '+ms.filter(m=>!m.leido).length+' sin leer';
 }
 fol.addEventListener('click',e=>{const f=e.target.closest('.mf');if(f){cf=f.dataset.f;cm=null;render()}});
 list.addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(r){cm=MAIL[cf][r.dataset.i];cm.leido=true;render()}});
 $('.mnew',b).onclick=()=>compose();
 $('.mrep',b).onclick=()=>{if(cm)compose(cm.de,'RE: '+cm.asunto)};
 $('.mdel',b).onclick=()=>{if(!cm)return;const a=MAIL[cf];a.splice(a.indexOf(cm),1);if(cf!=='Elementos eliminados')MAIL['Elementos eliminados'].push(cm);cm=null;render()};
 $('.msr',b).onclick=()=>{st.textContent='Conectando...';setTimeout(()=>{st.textContent='';snd('err');msg('Correo Aurora','No se puede conectar con el servidor de correo.\nCompruebe la conexión a Internet.','error')},1200)};
 $('.mdir',b).onclick=()=>makeWin({title:'Libreta de direcciones',icon:'mail',w:340,h:200,resize:true,body:bb=>{bb.innerHTML='<div class="xview sk"><div class="empty">No hay contactos en la libreta.</div></div><div class="status">0 contactos</div>'}});
 function compose(to,subj){
  makeWin({title:'Nuevo mensaje',icon:'mail',w:400,h:290,resize:true,body:(bb,ww)=>{
   bb.innerHTML=`<div class="wbt"><button class="btn sm snd">Enviar</button></div><div class="mcf">Para: <input class="sk mto" spellcheck="false"></div><div class="mcf">Asunto: <input class="sk msu"></div><textarea class="sk mtx"></textarea>`;
   $('.mto',bb).value=to||'';$('.msu',bb).value=subj||'';
   $('.snd',bb).onclick=()=>{const a=$('.mto',bb).value.trim();if(!a){msg('Nuevo mensaje','Escriba al menos una dirección en el campo Para.','error');return}
    MAIL['Bandeja de salida'].push({de:OWNER,a,asunto:$('.msu',bb).value.trim()||'(sin asunto)',fecha:STOP_DATE+' '+STOP_TIME,leido:true,t:$('.mtx',bb).value});
    close(ww);render();msg('Correo Aurora','No hay conexión. El mensaje se ha guardado en la Bandeja de salida y se enviará al conectarse.','info')};
  }});
 }
 w.refresh=render;render();
}


// registro: así se abre este programa (openApp('mail'))
APPS.mail=()=>makeWin({title:'Correo Aurora',icon:'mail',w:540,h:340,resize:true,minW:380,minH:240,body:mailwin});SINGLE.mail=1;
