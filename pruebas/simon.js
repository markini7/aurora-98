// Aurora 98 · pruebas/simon.js · rama del Dibujo: en la fecha escondida, el calendario se vuelve un Simón dice
/* ---------- Simón dice con los días del calendario ---------- */
// se ilumina un día; lo pulsas; luego ese y uno más; y así hasta SIMON_RONDAS. Un fallo vuelve a empezar.
const SIMON={done:false};
function simonTone(d,dur){
 const ac=getAC();if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
 o.type='square';o.frequency.value=262*Math.pow(2,((d-1)%15)/12*1.6);
 g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur);
}
// cal: la rejilla del calendario; nd: días del mes; end(): se llama al terminar (ganar)
function simonStart(cal,nd,end){
 let seq=[],pos=0,busy=true,live=true;const tms=[];
 const later=(f,ms)=>tms.push(setTimeout(()=>{if(live)f()},ms));
 const day=d=>cal.querySelector(`[data-d="${d}"]`);
 const lit=(d,ms)=>{const c=day(d);if(!c)return;c.classList.add('sl');simonTone(d,ms/1000);later(()=>c.classList.remove('sl'),ms)};
 cal.classList.add('simon');
 function round(){
  seq.push(1+(Math.random()*nd|0));pos=0;busy=true;
  seq.forEach((d,i)=>later(()=>lit(d,420),500+i*620));
  later(()=>{busy=false},500+(seq.length-1)*620+420); // en cuanto se apaga el último día ya se puede pulsar
 }
 function fail(){
  busy=true;snd('err');cal.classList.add('sfail');
  later(()=>{cal.classList.remove('sfail');seq=[];round()},1100);
 }
 function win(){
  busy=true;later(()=>{snd('chime');cal.classList.add('swin')},400);
  later(()=>{stop();SIMON.done=true;end();fragment('Calendario')},1600);
 }
 function press(d){
  if(busy)return;lit(d,220);
  if(d!==seq[pos]){fail();return}
  if(++pos<seq.length)return;
  busy=true;if(seq.length>=SIMON_RONDAS)win();else later(round,700);
 }
 function stop(){live=false;tms.forEach(clearTimeout);cal.classList.remove('simon','sfail','swin');cal.querySelectorAll('.sl').forEach(c=>c.classList.remove('sl'))}
 later(round,300);
 return {press,stop};
}
