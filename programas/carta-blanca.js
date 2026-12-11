// Aurora 98 · programas/carta-blanca.js · Carta Blanca
// Carta Blanca
function freecell(b,w){
 const P=[];const col=i=>8+i*(CW+6);let game=1;
 for(let i=0;i<4;i++)P.push({k:'cell',x:col(i),y:8,cards:[]});
 for(let i=0;i<4;i++)P.push({k:'found',x:col(4+i),y:8,cards:[]});
 for(let i=0;i<8;i++)P.push({k:'tab',x:col(i),y:8+CH+12,cards:[],fan:true});
 const G={piles:P,moves:0};
 const tabs=()=>P.filter(p=>p.k==='tab'),fnds=()=>P.filter(p=>p.k==='found'),cells=()=>P.filter(p=>p.k==='cell');
 G.deal=n=>{game=n||1+Math.floor(Math.random()*32000);const d=newDeck(game);d.forEach(c=>c.up=true);P.forEach(p=>p.cards=[]);d.forEach((c,i)=>tabs()[i%8].cards.push(c));G.moves=0;w.setTitle&&w.setTitle('Carta Blanca - Partida n.º '+game)};
 const seq=(p,ci)=>{for(let i=ci;i<p.cards.length-1;i++){const a=p.cards[i],b2=p.cards[i+1];if(red(a)===red(b2)||b2.r!==a.r-1)return false}return true};
 const maxRun=q=>(cells().filter(p=>!p.cards.length).length+1)*2**tabs().filter(p=>!p.cards.length&&p!==q).length;
 const fits=(c,q)=>{const t=q.cards[q.cards.length-1];if(q.k==='cell')return!t;if(q.k==='found')return t?t.s===c.s&&c.r===t.r+1:c.r===1;return t?red(t)!==red(c)&&c.r===t.r-1:true};
 G.pick=(pi,ci)=>{const p=P[pi];if(p.k==='tab')return seq(p,ci)&&p.cards.length-ci<=maxRun(null);return p.k==='cell'&&p.cards.length>0};
 G.drop=(pi,ci,qi)=>{const p=P[pi],q=P[qi],n=p.cards.length-ci,c=p.cards[ci];
  if((q.k==='cell'||q.k==='found')&&n!==1)return false;if(q.k==='tab'&&n>maxRun(q))return false;if(!fits(c,q))return false;
  q.cards.push(...p.cards.splice(ci));G.moves++;if(fnds().every(f=>f.cards.length===13))won(w,G);return true};
 G.tap=(pi,ci)=>{const p=P[pi],c=p.cards[ci];if(!c||p.k==='found')return;const top=ci===p.cards.length-1;
  if(top){const f=fnds().find(q=>fits(c,q));if(f){G.drop(pi,ci,P.indexOf(f));return}}
  if(!G.pick(pi,ci))return;
  const t=tabs().find(q=>q!==p&&q.cards.length&&fits(c,q)&&p.cards.length-ci<=maxRun(q));if(t){G.drop(pi,ci,P.indexOf(t));return}
  if(top&&p.k==='tab'){const e=cells().find(q=>!q.cards.length);if(e)G.drop(pi,ci,P.indexOf(e))}};
 G.status=()=>'Movimientos: '+G.moves+'   ·   Celdas libres: '+cells().filter(p=>!p.cards.length).length;
 w.newGame=()=>{G.deal();G.render()};
 w.pickGame=()=>makeWin({title:'Elegir partida',dialog:true,w:280,center:true,body:(bb,d)=>{
  bb.innerHTML=`<div class="mbx run"><div style="flex:1">Número de partida (1 a 32000):<br><input class="sk" inputmode="numeric" autocomplete="off"></div></div><div class="mbtns"><button class="btn ok">Aceptar</button><button class="btn cn">Cancelar</button></div>`;
  const i=$('input',bb);i.value=game;const go=()=>{const n=parseInt(i.value,10);if(n>=1&&n<=32000){close(d);G.deal(n);G.render()}};
  $('.ok',bb).onclick=go;$('.cn',bb).onclick=()=>close(d);i.addEventListener('keydown',e=>{if(e.key==='Enter')go()})}});
 G.deal();cardTable(b,w,G);w.G=G;
}


// registro: así se abre este programa (openApp('freecell'))
APPS.freecell=()=>makeWin({title:'Carta Blanca',icon:'freecell',w:470,h:390,resize:true,minW:470,minH:300,body:freecell,
  menu:w=>[{t:'Juego',items:[['Nueva partida',()=>w.newGame()],['Elegir partida...',()=>w.pickGame()],'-',['Salir',()=>close(w)]]},{t:'Ayuda',items:[['Cómo se juega',()=>msg('Carta Blanca','Lleva todas las cartas a las cuatro pilas de la derecha, de la A a la K y del mismo palo.\nLas cuatro celdas de la izquierda guardan una carta cada una.\nEn las columnas se ordenan de mayor a menor, alternando rojo y negro.\nToca una carta para moverla sola, o arrástrala.')]]}]});SINGLE.freecell=1;
