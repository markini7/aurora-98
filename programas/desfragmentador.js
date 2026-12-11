// Aurora 98 · programas/desfragmentador.js · Desfragmentador de disco
/* ---------- desfragmentador ---------- */
function defrag(b,w){
 const N=26*14;
 b.innerHTML=`<div class="dfg sk"></div><div class="dfi"><span class="dfs">Desfragmentando la unidad C:</span><span class="dfp">0 % completado</span></div><div class="dlp sk"><span></span></div>
  <div class="mbtns"><button class="btn ps">Pausa</button><button class="btn cn">Detener</button></div>
  <div class="dfl"><i style="background:#2050d0"></i>Datos sin optimizar <i style="background:#00c0c0"></i>Datos optimizados <i style="background:#20c020"></i>Leyendo <i style="background:#e02020"></i>Escribiendo <i style="background:#fff"></i>Espacio libre</div>`;
 const g=$('.dfg',b),cells=[],sp=$('.dlp span',b),pc=$('.dfp',b);
 const st=[];for(let i=0;i<N;i++)st.push(Math.random()<.62?1:0);
 g.innerHTML='<i></i>'.repeat(N);g.querySelectorAll('i').forEach(c=>cells.push(c));
 const col=['#fff','#2050d0','#00c0c0'];const paint=i=>cells[i].style.background=col[st[i]];
 for(let i=0;i<N;i++)paint(i);
 const total=st.filter(Boolean).length;let done=0,pos=0,paused=false,step=0,from=-1,to=-1;
 const iv=setInterval(()=>{
  if(paused)return;
  if(step===0){while(pos<N&&st[pos]===2)pos++;
   if(pos>=total||pos>=N){clearInterval(iv);for(let i=0;i<N;i++)paint(i);sp.style.width='100%';pc.textContent='100 % completado';snd('chime');msg('Desfragmentador de disco','La desfragmentación de la unidad C: ha terminado.','info');return}
   if(st[pos]===1){st[pos]=2;paint(pos);done++;pos++;return}
   from=st.indexOf(1,pos+1);if(from<0){pos=N;return}
   cells[from].style.background='#20c020';step=1}
  else if(step===1){cells[pos].style.background='#e02020';step=2}
  else{st[pos]=2;st[from]=0;paint(pos);paint(from);done++;pos++;step=0}
  const p=Math.floor(done/total*100);sp.style.width=p+'%';pc.textContent=p+' % completado';
 },70);
 $('.ps',b).onclick=e=>{paused=!paused;e.target.textContent=paused?'Reanudar':'Pausa'};
 $('.cn',b).onclick=()=>close(w);w.onclose=()=>clearInterval(iv);
}


// registro: así se abre este programa (openApp('defrag'))
APPS.defrag=()=>makeWin({title:'Desfragmentador de disco',icon:'defrag',w:420,body:defrag});SINGLE.defrag=1;
