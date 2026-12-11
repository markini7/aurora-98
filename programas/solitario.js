// Aurora 98 · programas/solitario.js · Solitario
// Solitario (una carta cada vez)
function solitaire(b,w){
 const P=[];const col=i=>8+i*(CW+8);
 P.push({k:'stock',x:col(0),y:8,cards:[]},{k:'waste',x:col(1),y:8,cards:[]});
 for(let i=0;i<4;i++)P.push({k:'found',x:col(3+i),y:8,cards:[]});
 for(let i=0;i<7;i++)P.push({k:'tab',x:col(i),y:8+CH+12,cards:[],fan:true});
 const G={piles:P,moves:0};
 const tabs=()=>P.filter(p=>p.k==='tab'),fnds=()=>P.filter(p=>p.k==='found');
 G.deal=()=>{const d=newDeck();P.forEach(p=>p.cards=[]);tabs().forEach((p,i)=>{for(let k=0;k<=i;k++){const c=d.pop();c.up=k===i;p.cards.push(c)}});P[0].cards=d;G.moves=0};
 const fits=(c,p)=>{const t=p.cards[p.cards.length-1];
  if(p.k==='found')return t?t.s===c.s&&c.r===t.r+1:c.r===1;
  if(p.k==='tab')return t?t.up&&red(t)!==red(c)&&c.r===t.r-1:c.r===13;return false};
 G.pick=(pi,ci)=>{const p=P[pi],c=p.cards[ci];if(!c||!c.up)return false;if(p.k==='waste'||p.k==='found')return ci===p.cards.length-1;return p.k==='tab'};
 const flip=()=>tabs().forEach(p=>{const t=p.cards[p.cards.length-1];if(t&&!t.up)t.up=true});
 const check=()=>{flip();if(fnds().every(p=>p.cards.length===13))won(w,G)};
 G.drop=(pi,ci,qi)=>{const p=P[pi],q=P[qi],c=p.cards[ci];if(q.k==='found'&&ci!==p.cards.length-1)return false;if(!fits(c,q))return false;q.cards.push(...p.cards.splice(ci));G.moves++;check();return true};
 G.tap=(pi,ci)=>{const p=P[pi];
  if(p.k==='stock'){if(p.cards.length){const c=p.cards.pop();c.up=true;P[1].cards.push(c)}else{P[0].cards=P[1].cards.reverse().map(c=>(c.up=false,c));P[1].cards=[]}return}
  const c=p.cards[ci];if(!c||!c.up)return;
  if(ci===p.cards.length-1){const f=fnds().find(q=>fits(c,q));if(f){G.drop(pi,ci,P.indexOf(f));return}}
  if(p.k!=='found'){const t=tabs().find(q=>q!==p&&q.cards.length&&fits(c,q))||tabs().find(q=>q!==p&&fits(c,q)&&!(c.r===13&&ci===0));if(t)G.drop(pi,ci,P.indexOf(t))}};
 G.status=()=>'Movimientos: '+G.moves+'   ·   Cartas en las pilas de arriba: '+fnds().reduce((a,p)=>a+p.cards.length,0)+' de 52';
 G.deal();cardTable(b,w,G);w.G=G;
}

// registro: así se abre este programa (openApp('sol'))
APPS.sol=()=>makeWin({title:'Solitario',icon:'cards',w:430,h:390,resize:true,minW:430,minH:300,body:solitaire,
  menu:w=>[{t:'Juego',items:[['Repartir',()=>{w.G.deal();w.G.render()}],'-',['Salir',()=>close(w)]]},{t:'Ayuda',items:[['Cómo se juega',()=>msg('Solitario','Lleva todas las cartas a las cuatro pilas de arriba, de la A a la K y del mismo palo.\nAbajo se ordenan de mayor a menor, alternando rojo y negro.\nSolo una K puede ocupar una columna vacía.\nToca el mazo para sacar cartas. Toca una carta para moverla sola, o arrástrala.')]]}]});SINGLE.sol=1;
