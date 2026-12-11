// Aurora 98 · chip/voz.js · voz de peluche de Chip
// voz de Chip: balbuceo "peluche" (una sílaba suave por letra, según la vocal)
const VOW={a:[800,1200],e:[420,1900],i:[300,2300],o:[480,820],u:[330,700]};
let cvLast='a',cvT=0;
// una sílaba con la voz de peluche: tono f, vocal v, duración d, empieza tras st segundos
function chipSyl(f,v,d,st,pk,gl=1.04){
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(_){return}
 const t=AC.currentTime+st,o=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter(),mix=AC.createGain(),dry=AC.createGain();
 o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*gl,t+d*.8);
 lp.type='lowpass';lp.frequency.value=2600;
 VOW[v].forEach((fr,k)=>{const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fr*1.1;bp.Q.value=k?7:5;o.connect(bp).connect(mix)});
 dry.gain.value=.12;o.connect(dry).connect(mix);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.006);g.gain.setValueAtTime(pk,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);
 mix.connect(lp).connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);
}
// risa: «ji, ji, ji, ja» al ritmo de los botes de la cabeza
function chipGrumble(){chipSyl(215,'u',.12,0,.42,.86);chipSyl(185,'o',.17,.15,.42,.8)}
function chipPurr(){chipSyl(150,'u',.38,0,.13,.97)}
function chipLaugh(){[[.45,470,'i'],[.75,445,'i'],[1.04,420,'i'],[1.34,370,'a']].forEach(([st,f,v],k)=>chipSyl(f,v,k<3?.09:.14,st,.5,k<3?.93:.86))}
function chipVoice(txt,i){
 const c=txt[i].normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();if(!/[a-z0-9]/.test(c))return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(_){return}
 const t=AC.currentTime;if(t-cvT<.05)return;cvT=t;
 const v='aeiou'.includes(c)?c:cvLast;if('aeiou'.includes(c))cvLast=c;
 const ab=txt.lastIndexOf('¿',i),ce=txt.indexOf('?',i),q=ab>-1&&ab>txt.lastIndexOf('?',i-1)&&ce>-1&&ce-i<6;
 let f=330*Math.pow(2,(((c.charCodeAt(0)*5)%5)-2+(q?4:0))/12);
 chipSyl(f,v,.07,0,.5);
}
