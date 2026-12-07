/* ================= audio ================= */
let AC=null;
function tone(f,d,type='square',vol=.04){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.stop(AC.currentTime+d+.02)}catch(e){}}
function horn(){tone(392,.28,'sawtooth',.03);tone(330,.28,'sawtooth',.03);for(const p of peds)if(dist(p.x,p.y,P.x,P.y)<140&&p.st==='walk')p.a+=Math.PI}
const cash=()=>{tone(988,.08,'triangle',.05);setTimeout(()=>tone(1319,.12,'triangle',.05),70)};

