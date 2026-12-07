/* ================= v7: radio ================= */
const STATIONS=[
 {f:'91.75 FM',n:'Pattaya People Radio',style:'thaipop',bpm:104,col:'#ff8c1a',songs:['Rak Na Jomtien','Pattaya Moon','Soi Six Heart','Baht Bus Love','Sunset at Bali Hai','Song Thaew Serenade','Khun Ja Rak Chan Mai','Naklua Nights'],artists:['Ploy & The Coconuts','Lek Sabai','Nong Fah','Bird Pattaya','The Tuk Tuk Band','Mai Mai'],
  dj:['Sawasdee krub! You are listening to ninety one point seven five FM, Pattaya People Radio.','Pattaya People Radio, ninety one seven five. The voice of the city.','Traffic update: {street} is busy tonight. Baht bus drivers, take it easy, na.','Weather for Pattaya: hot and sunny, thirty three degrees, maybe a storm after six. Bring an umbrella!','News: the city reminds everyone, no riding motorbikes on the beach. Seriously.','Shout out to all the motorbike taxi drivers on Second Road. You are the real heroes.','Jomtien night market is open tonight. Moo ping, som tam, mango sticky rice. Aroi mak!','Big fights tonight at the Muay Thai stadium. Who is your money on?','This hour on Pattaya People Radio is brought to you by 7-Twelve. Always open, always cold.','Lost dog on Soi Buakhao, answers to Mr Banana. Call the station if you see him!','Pattaya People Radio. Good music for good people. Chok dee!']},
 {f:'90.75 FM',n:'Rotary Club Radio',style:'lounge',bpm:78,col:'#4fa3ff',songs:['Gulf Breeze','Evening on Pratumnak','Slow Boat to Koh Larn','Lanterns','Quiet Harbour','Teak and Rain','Walking Home'],artists:['The Harbour Quartet','Somchai Jazz Trio','Lisa Moon','The Easy Hours','Old Town Strings'],
  dj:['This is ninety point seven five FM, Rotary Radio. The Rotary Club Radio for Pattaya.','Rotary Radio. Service above self.','Community notice: volunteers are needed for the beach clean-up at Jomtien this Sunday morning. Gloves provided.','The blood donation drive continues this week at the hospital on Second Road. Every donation saves lives.','Thank you to everyone who supported the school book appeal. Over two thousand books for local children.','A reminder to drive safely. Wear your helmet, and please, do not drink and drive.','Rotary Radio: easy listening for the whole community.','Coming up after the music, our weekly talk on clean water projects in the region.','You are listening to ninety point seven five, Rotary Club Radio. Stay with us.']},
 {f:'103.5 FM',n:'Beach FM',style:'edm',bpm:124,col:'#ff4fd8',songs:['Walking Street Anthem','Full Moon Drop','Neon Jungle','Bass Temple','6AM Sunrise','Hands Up Pattaya'],artists:['DJ Mango','Kitti K','Lazer Gecko','Sunset Collective','Ronnie Riot'],
  dj:['Beach FM, one oh three point five. Non-stop party!','Beach FM! Pulse nightclub is going off tonight. Get down there!','Turn it up, Pattaya. Beach FM.','Ladies free before midnight at Hangar 9. You heard it here first.']},
 {f:'95.0 FM',n:'Molam Gold',style:'molam',bpm:132,col:'#ffd166',songs:['Isan Hearts','Khaen Fire','Buffalo Boy','Rice Field Rhythm','Rot Mae Kai','Phin Party'],artists:['Mae Noi Molam','Bao Isan','Sao Udon','The Khaen Brothers'],
  dj:['Molam Gold, ninety five FM. Isan music for the whole of Pattaya!','Hello to all the people from Isan working in Pattaya tonight. This one is for you!','Molam Gold. Dance, dance, dance!']}];
const NIELS=[
 ['This is Pattaya People Radio, owned and run by the original Pattaya media mogul himself, Mister Niels Colov.','Niels Colov here. Pattaya People Radio, ninety one seven five. If it happens in Pattaya, you hear it here first.','Station owner Niels Colov reminds you: Pattaya People Radio is the voice of the city since the very beginning.','Coming up after the music: Niels Colov with his commentary on the week in Pattaya. Do not touch that dial.','Before the newspapers, before the TV, before the internet, there was Niels Colov. The original media mogul of Pattaya.','Niels Colov says: drive safe on Sukhumvit tonight, and keep it locked on Pattaya People Radio.','Our owner Niels Colov just called the studio. He says turn it up!'],
 ['Rotary Club Radio, ninety point seven five, supported by station owner Niels Colov.','And now our commentator, Niels Colov, with a word on community service in Pattaya.','Niels Colov, Pattaya\'s original media man, thanks every Rotarian who helped at the beach clean-up.','Service above self. That is how Niels Colov built Pattaya media from the ground up.'],
 ['Beach FM is part of the Niels Colov media family. Party responsibly, Pattaya!','Niels Colov says this one is his favourite. Turn it up!'],
 ['Molam Gold, brought to you by Niels Colov, the original Pattaya media mogul.','Niels Colov sends love to all the Isan people in Pattaya tonight!']];
const NCLIP={el:null,ok:true,next:60*90,playing:false,files:['niels.m4a']};{const probe=i=>{if(i>9)return;fetch(`niels${i}.m4a`,{method:'HEAD'}).then(r=>{if(r.ok){NCLIP.files.push(`niels${i}.m4a`);probe(i+1)}}).catch(()=>{})};try{probe(2)}catch(e){}}
function nielsClip(){if(!NCLIP.ok||NCLIP.playing||RADIO.st<0)return;try{if(!NCLIP.el){NCLIP.el=new Audio('niels.m4a');NCLIP.el.preload='auto';NCLIP.el.onerror=()=>{NCLIP.ok=false;NCLIP.playing=false;RADIO.duck=1};NCLIP.el.onended=()=>{NCLIP.playing=false;RADIO.duck=1;radioLabel()};NCLIP.el.load();NCLIP.next=frame+60*8;return}
 if(NCLIP.files.length>1){const f=pick(NCLIP.files);if(!NCLIP.el.src.endsWith(f)){NCLIP.el.src=f;NCLIP.el.load()}}if(NCLIP.el.readyState<1){NCLIP.next=frame+60*20;return}
 radioSay(pick(['And now, a word from the man himself. Niels Colov.','Here he is, the original Pattaya media mogul. Niels Colov.','Straight from the owner\'s chair. Niels Colov.']),true);
 setTimeout(()=>{if(RADIO.st<0||P.inside||!NCLIP.ok)return;NCLIP.el.currentTime=0;NCLIP.el.volume=P.inV?1:.55;NCLIP.playing=true;RADIO.duck=.18;radioLabel('🎙 Niels Colov · station owner');const pr=NCLIP.el.play();if(pr&&pr.catch)pr.catch(()=>{NCLIP.playing=false;RADIO.duck=1})},4200)}catch(e){NCLIP.ok=false}}
const RTRK={list:null,el:null,src:null,on:false};try{fetch('music/tracks.json').then(r=>r.ok?r.json():null).then(j=>{if(j)RTRK.list=j}).catch(()=>{})}catch(e){}
function trkPlay(i){const L=RTRK.list,a=L&&(L[STATIONS[i].f]||L[i]);if(!a||!a.length)return false;
 if(!RTRK.el){RTRK.el=new Audio();RTRK.el.crossOrigin='anonymous';try{RTRK.src=AC.createMediaElementSource(RTRK.el);RTRK.src.connect(RADIO.gain)}catch(e){}RTRK.el.onended=()=>{if(RADIO.st>=0&&RTRK.on){trkPlay(RADIO.st);radioSay(`On ${STATIONS[RADIO.st].n}: ${RADIO.song.title}${RADIO.song.artist?', by '+RADIO.song.artist:''}.`,true)}};RTRK.el.onerror=()=>{RTRK.on=false}}
 const f=pick(a),file=f.file||f;RTRK.el.src='music/'+file;RTRK.on=true;RADIO.song.title=f.title||String(file).replace(/\.[a-z0-9]+$/i,'');RADIO.song.artist=f.artist||'';const pr=RTRK.el.play();if(pr&&pr.catch)pr.catch(()=>{});return true}
const RADIO={st:-1,auto:false,last:0,gain:null,filt:null,next:0,step:0,song:null,timer:null,noise:null,talkT:0,wasInV:false,el:null,shown:0,duck:1};
function radioInit(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(RADIO.gain)return;RADIO.gain=AC.createGain();RADIO.gain.gain.value=0;RADIO.filt=AC.createBiquadFilter();RADIO.filt.type='lowpass';RADIO.filt.frequency.value=9000;RADIO.gain.connect(RADIO.filt);RADIO.filt.connect(AC.destination);
 const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;RADIO.noise=b;
 const el=document.createElement('div');el.id='radio';el.style.cssText='position:fixed;top:14px;left:50%;transform:translateX(-50%);background:rgba(8,10,16,.72);color:#fff;font:700 15px Anuphan,Arial,sans-serif;padding:8px 16px;border-radius:12px;text-align:center;pointer-events:auto;cursor:pointer;display:none;z-index:6;max-width:80vw;transition:opacity .4s';el.onclick=()=>radioNext();document.body.appendChild(el);RADIO.el=el}
function rOsc(type,f,t,dur,vol,o={}){const os=AC.createOscillator(),g=AC.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+(o.toT||dur));if(o.det)os.detune.value=o.det;const a=o.a||.005,r=o.r||dur;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0005,t+Math.max(a+.01,r));
 let n=os;if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;os.connect(fl);n=fl}n.connect(g);g.connect(RADIO.gain);os.start(t);os.stop(t+r+.05)}
function rNoise(t,dur,vol,type='highpass',f=7000){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=RADIO.noise;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(fl);fl.connect(g);g.connect(RADIO.gain);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
const rKick=(t,v=.5)=>rOsc('sine',150,t,.28,v,{to:42,toT:.12}),mtof=m=>440*Math.pow(2,(m-69)/12);
/* ---- v10 radio: a synth band (drums, bass, e-piano, plucked strings, pads, leads) through a mix bus with reverb ---- */
function rBus(){if(RADIO.mix)return;const c=AC.createDynamicsCompressor();c.threshold.value=-18;c.knee.value=8;c.ratio.value=3.5;c.attack.value=.005;c.release.value=.18;const mg=AC.createGain();mg.gain.value=.62;c.connect(mg);mg.connect(RADIO.gain);
 const rv=AC.createConvolver(),L=AC.sampleRate*2.4|0,ir=AC.createBuffer(2,L,AC.sampleRate),e=AC.sampleRate*.012;for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.5)*(i<e?i/e:1)}
 rv.buffer=ir;const rg=AC.createGain();rg.gain.value=.3;rv.connect(rg);rg.connect(c);RADIO.mix=c;RADIO.verb=rv}
function rOut(n,pan=0,send=0){let o=n;if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;n.connect(p);o=p}o.connect(RADIO.mix);if(send>0){const s=AC.createGain();s.gain.value=send;o.connect(s);s.connect(RADIO.verb)}}
function rEnv(t,vol,a,d,sus=0,rel=.05,len=0){const g=AC.createGain(),G=g.gain;G.setValueAtTime(0,t);G.linearRampToValueAtTime(vol,t+a);if(sus>0){G.setTargetAtTime(vol*sus,t+a,d/3);G.setValueAtTime(vol*sus,t+a+Math.max(len-a,.01));G.linearRampToValueAtTime(0,t+a+Math.max(len-a,.01)+rel)}else G.setTargetAtTime(0,t+a,d/4);return g}
const hum=v=>v*(.85+Math.random()*.3);
function rNz(t,dur,vol,type,f,pan=0,send=0,q=.7){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=rEnv(t,vol,.001,dur);s.buffer=RADIO.noise;fl.type=type;fl.frequency.value=f;fl.Q.value=q;s.connect(fl);fl.connect(g);rOut(g,pan,send);s.start(t,Math.random()*.5);s.stop(t+dur*1.5+.05)}
function iKick(t,v){const o=AC.createOscillator();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(44,t+.1);const g=rEnv(t,v,.002,.45);o.connect(g);rOut(g);o.start(t);o.stop(t+.6);rNz(t,.012,v*.25,'lowpass',3500)}
function iSnare(t,v){rNz(t,.2,v*.7,'bandpass',1900,0,.35,.6);rNz(t,.09,v*.4,'highpass',5000,0,.2);const o=AC.createOscillator();o.type='triangle';o.frequency.setValueAtTime(200,t);o.frequency.exponentialRampToValueAtTime(150,t+.08);const g=rEnv(t,v*.5,.001,.1);o.connect(g);rOut(g,0,.2);o.start(t);o.stop(t+.2)}
function iClap(t,v){for(let i=0;i<3;i++)rNz(t+i*.011,.03,v*.5,'bandpass',1300,0,.3,1.2);rNz(t+.033,.22,v*.55,'bandpass',1200,0,.45,1)}
function iHat(t,v,open,pan=.15){rNz(t,open?.28:.045,v,'highpass',open?7500:8500,pan,.08,.5)}
function iShaker(t,v){rNz(t,.06,v,'bandpass',6500,-.25,.05,1.4)}
function iCym(t,v){for(const f of[2630,3520,4870]){const o=AC.createOscillator(),fl=AC.createBiquadFilter();o.type='square';o.frequency.value=f*(1+Math.random()*.01);fl.type='bandpass';fl.frequency.value=f*1.6;fl.Q.value=6;const g=rEnv(t,v*.08,.001,.7);o.connect(fl);fl.connect(g);rOut(g,.3,.25);o.start(t);o.stop(t+1)}}
function iBass(t,f,dur,v,tone=900){const o=AC.createOscillator(),s=AC.createOscillator(),fl=AC.createBiquadFilter(),gs=AC.createGain();o.type='sawtooth';o.frequency.value=f;s.frequency.value=f;fl.type='lowpass';fl.Q.value=2;fl.frequency.setValueAtTime(tone*1.8,t);fl.frequency.exponentialRampToValueAtTime(tone*.35,t+Math.min(dur,.3));
 const g=rEnv(t,v,.004,dur*1.3,.6,.05,dur);gs.gain.value=.7;o.connect(fl);fl.connect(g);s.connect(gs);gs.connect(g);rOut(g);for(const x of[o,s]){x.start(t);x.stop(t+dur+.2)}}
function iEP(t,f,dur,v,pan=0){const c=AC.createOscillator(),m=AC.createOscillator(),mg=AC.createGain(),tn=AC.createOscillator();c.frequency.value=f;m.frequency.value=f;tn.frequency.value=f*14;mg.gain.setValueAtTime(f*2,t);mg.gain.setTargetAtTime(f*.2,t,.12);m.connect(mg);mg.connect(c.frequency);
 const g=rEnv(t,v,.003,dur+.8),tg=rEnv(t,v*.12,.001,.08);c.connect(g);tn.connect(tg);rOut(g,pan,.25);rOut(tg,pan,.1);for(const x of[c,m]){x.start(t);x.stop(t+dur+1.2)}tn.start(t);tn.stop(t+.2)}
const KS={};function ksBuf(m,br){const key=m+'_'+br;if(KS[key])return KS[key];const sr=AC.sampleRate,N=Math.max(2,Math.round(sr/mtof(m))),L=sr*1.6|0,b=AC.createBuffer(1,L,sr),d=b.getChannelData(0),ring=new Float32Array(N);let lp=0;
 for(let i=0;i<N;i++){lp+=(Math.random()*2-1-lp)*br;ring[i]=lp}const dc=.996-Math.max(0,m-60)*.0004;for(let i=0;i<L;i++){const j=i%N,y=ring[j];d[i]=y;ring[j]=(y+ring[(j+1)%N])*.5*dc}return KS[key]=b}
function iPluck(t,m,v,pan=0,br=.5,dur=1.4){const s=AC.createBufferSource();s.buffer=ksBuf(m|0,br);const g=rEnv(t,v,.001,dur);s.connect(g);rOut(g,pan,.2);s.start(t);s.stop(t+dur*1.2)}
function iPad(t,f,dur,v,cut=1600){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;fl.Q.value=.5;const g=rEnv(t,v,Math.min(.6,dur*.3),dur,.85,.6,dur);fl.connect(g);rOut(g,0,.5);for(const d of[-9,0,9]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(fl);o.start(t);o.stop(t+dur+.8)}}
function iStab(t,f,dur,v){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=3200;const g=rEnv(t,v,.005,dur);fl.connect(g);rOut(g,0,.3);for(const d of[-12,12]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(fl);o.start(t);o.stop(t+dur+.3)}}
function iLead(t,f,dur,v,kind){const vibe=kind==='vibe',kh=kind==='khaen',g=rEnv(t,v,vibe?.002:kind==='flute'?.05:.02,vibe?1.4:dur,vibe?0:.8,.12,dur),lfo=AC.createOscillator(),lg=AC.createGain(),fl=AC.createBiquadFilter();
 lfo.frequency.value=kh?6.5:5.3;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(vibe?0:f*.012,t+Math.min(.35,dur*.6));lfo.connect(lg);
 fl.type=kh?'bandpass':'lowpass';fl.frequency.value=kind==='flute'?2600:kind==='saw'?3800:kind==='sax'?1700:kh?1300:5000;fl.Q.value=kh?1.2:kind==='sax'?3:.7;if(kind==='sax'){fl.frequency.setValueAtTime(900,t);fl.frequency.linearRampToValueAtTime(2200,t+.08)}
 fl.connect(g);rOut(g,vibe?.2:-.05,kind==='flute'||vibe?.4:.25);
 const ty=kind==='flute'?['sine','triangle']:kind==='saw'?['sawtooth','sawtooth']:kind==='sax'?['sawtooth','square']:kh?['square','sawtooth']:['sine','sine'];
 ty.forEach((tp,i)=>{const o=AC.createOscillator(),og=AC.createGain();o.type=tp;o.frequency.value=f*(i?(vibe?4:kh?2:kind==='saw'?1.004:1):1);lg.connect(o.frequency);og.gain.value=i?(vibe?.12:.5):1;o.connect(og);og.connect(fl);o.start(t);o.stop(t+dur+1.5)});lfo.start(t);lfo.stop(t+dur+1.5);
 if(kind==='flute')rNz(t,dur*.8,v*.06,'bandpass',f*2,-.05,.3,2)}
const RHY=[[[0,3],[3,1],[4,4],[10,2],[12,4],[16,2],[18,2],[20,6],[28,4]],[[0,2],[2,2],[4,2],[6,4],[12,2],[14,2],[16,6],[24,2],[26,2],[28,4]],[[2,2],[4,4],[8,2],[10,6],[18,2],[20,2],[22,2],[24,8]],[[0,6],[6,2],[8,4],[12,4],[16,3],[19,3],[22,2],[24,8]]];
function mkMel(prog,minor,hi){const sc=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],out=new Array(64).fill(null),rh=pick(RHY),lo=hi?5:-2,top=hi?21:16;let prev=hi?12:7;
 for(let half=0;half<2;half++)rh.forEach(([pos,d],ix)=>{const P=half*32+pos,ch=prog[(P>>4)%4];let n;
  if(half===1&&ix===rh.length-1){n=[0,12,24].filter(x=>x>=lo&&x<=top).sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev))[0]}
  else if(pos%8===0||d>=4){const c=[];for(const x of ch)for(const o of[-12,0,12,24]){const y=x%12+o;if(y>=lo&&y<=top)c.push(y)}c.sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev));n=c[Math.random()<.7?0:Math.min(1,c.length-1)]}
  else{const st=pick([-2,-1,1,2,2,-3]),c=[];for(const x of sc)for(const o of[-12,0,12,24]){const y=x+o;if(y>=lo&&y<=top)c.push(y)}c.sort((a,b)=>Math.abs(a-prev-st)-Math.abs(b-prev-st));n=c[0]}
  out[P]={n,d};prev=n});return out}
function newSong(st){const S=STATIONS[st],key=pick([0,2,5,7,-3,-5]),minor=S.style==='molam'||(S.style==='edm'&&Math.random()<.6)||(S.style==='thaipop'&&Math.random()<.35);
 const prog=S.style==='lounge'?pick([[[0,4,7,11],[9,12,16,19],[2,5,9,12],[7,11,14,17]],[[2,5,9,12],[7,11,14,17],[0,4,7,11],[0,4,7,11]],[[5,9,12,16],[4,7,11,14],[2,5,9,12],[7,11,14,17]]]):minor?pick([[[0,3,7],[8,12,15],[3,7,10],[10,14,17]],[[0,3,7],[5,8,12],[7,10,14],[0,3,7]],[[0,3,7],[10,14,17],[8,12,15],[7,11,14]]]):pick([[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],[[0,4,7],[5,9,12],[7,11,14],[5,9,12]],[[9,12,16],[5,9,12],[0,4,7],[7,11,14]],[[0,4,7],[9,12,16],[5,9,12],[7,11,14]]]);
 const pent=[0,3,5,7,10,12,15],riff=[];for(let i=0;i<8;i++)riff.push(i%4===3&&Math.random()<.5?null:pick(pent));
 return{key:key+(S.style==='edm'?57:60),prog,minor,melV:mkMel(prog,minor,false),melC:mkMel(prog,minor,true),riff:[...riff,...riff],title:pick(S.songs),artist:pick(S.artists),bars:0}}
function radioStep(st,t){rBus();const S=STATIONS[st],s=RADIO.step,b16=s%16,sg=RADIO.song,sb=sg.bars%40,ch=sg.prog[sb%4],k=sg.key,sp=60/S.bpm/4,vM=RADIO.duck,M=n=>mtof(k+n);
 const sec=sb<4?'intro':sb<12?'verse':sb<20?'chorus':sb<28?'verse':sb<36?'chorus':'outro',full=sec==='chorus',fill=sb%8===7&&sec!=='intro',tt=t+Math.random()*.005,body=sec!=='intro'&&sec!=='outro';
 const mel=(full?sg.melC:sg.melV)[(sb%4)*16+b16],nr=sg.prog[(sb+1)%4][0];
 if(S.style==='thaipop'){
  if(sec!=='intro'||sb>=2){if(b16===0||b16===8||(full&&b16===10))iKick(tt,hum(.5)*vM);if(b16===4||b16===12)iSnare(tt,hum(.3)*vM)}
  if(b16%2===0)iHat(tt,hum(b16%4===2?.09:.05)*vM,b16===14&&full);if(full)iShaker(tt,hum(.03)*vM);
  if(fill&&b16>=12)iSnare(tt,(.1+.05*(b16-12))*vM);
  const bp={0:0,3:0,6:7,8:0,11:12,14:'a'}[b16];if(sec!=='intro'&&bp!==undefined)iBass(tt,M((bp==='a'?nr-1:ch[0]+bp)-24),sp*(bp==='a'?1.8:2.6),hum(.3)*vM);
  if(b16%4===2&&(sec!=='intro'||sb>=2))for(const n of ch)iEP(tt,M(n),sp*1.4,hum(.045)*vM,.25);
  if(!full&&b16%2===0)iPluck(tt,k+12+ch[[0,1,2,1,2,1,0,2][(b16>>1)%8]%ch.length],hum(.16)*vM,-.3,.55,1.2);
  if(full&&b16===0)for(const n of ch)iPad(tt,M(n),sp*16,.026*vM,1800);
  if(mel&&body)iLead(tt,M(mel.n+12),sp*mel.d*.92,(full?.065:.06)*vM,full?'saw':'flute')}
 else if(S.style==='lounge'){
  if(b16===0||b16===10)iKick(tt,hum(.22)*vM);if(([0,3,6,10,13].includes(b16)&&sb%2===0)||([2,6,10,12].includes(b16)&&sb%2===1))rNz(tt,.03,.12*vM,'bandpass',1700,.2,.15,3);
  if(b16%2===0)rNz(tt,.12,hum(.03)*vM,'highpass',4000,-.2,.15);
  const bq={0:0,6:-5,8:-5,14:'a'}[b16];if(sec!=='intro'&&bq!==undefined)iBass(tt,M((bq==='a'?nr+1:ch[0]+bq)-24),sp*3,hum(.32)*vM,420);
  if([0,3,6,10,13].includes(b16)&&(sec!=='intro'||b16===0))for(const n of ch)iEP(tt,M(n),sp*(b16===0?5:2),hum(.04)*vM,.15);
  if(mel&&body)iLead(tt,M(mel.n+(full?12:0)),sp*mel.d,(full?.07:.055)*vM,full?'vibe':'sax')}
 else if(S.style==='edm'){
  const build=sec==='verse'&&sb%8===7;
  if(b16%4===0&&sec!=='outro'&&!build)iKick(tt,.6*vM);
  if(build){if(b16%(b16<8?2:1)===0)iSnare(tt,(.06+.018*b16)*vM);if(b16===0)rNz(tt,sp*16,.05*vM,'bandpass',2500,0,.4,.8)}
  if(b16===4||b16===12)iClap(tt,.34*vM);if(b16%4===2)iHat(tt,.12*vM,true);if(b16%2===1)iHat(tt,.035*vM,false);
  if(body&&b16%4!==0)iBass(tt,M(ch[0]-24),sp*.8,.22*vM,1200);
  if(full&&b16%4!==0)for(const n of ch)iStab(tt,M(n+12),sp*.85,[0,.35,.7,.55][b16%4]*.035*vM);
  if(sec==='verse'&&!build)iPluck(tt,k+12+ch[b16%ch.length]+(b16%8>=4?12:0),.12*vM,b16%2?.3:-.3,.7,.5);
  if(full&&mel)iLead(tt,M(mel.n+12),sp*mel.d*.9,.05*vM,'saw');
  if((sec==='outro'||sec==='intro')&&b16===0)for(const n of ch)iPad(tt,M(n),sp*16,.03*vM,1200)}
 else{
  if(b16%4===0)iKick(tt,hum(.45)*vM);if(b16%4===2)iCym(tt,hum(.6)*vM);if(b16%8===4)rNz(tt,.1,.16*vM,'bandpass',900,0,.2,1.5);if(b16%2===1)iShaker(tt,.03*vM);
  if(b16===0&&sb%2===0){iLead(tt,M(-12),sp*32,.03*vM,'khaen');iLead(tt,M(-5),sp*32,.022*vM,'khaen')}
  if(sec!=='intro'||sb>=2){const r=sg.riff[b16];if(r!==null)iPluck(tt,k+r,hum(.2)*vM,.25,.75,.7)}
  if(b16===0||b16===8)iBass(tt,M(ch[0]-24),sp*3,.26*vM,700);if(b16===6||b16===14)iBass(tt,M(ch[0]-17),sp*1.5,.2*vM,700);
  if(mel&&full)iLead(tt,M(mel.n+12),sp*mel.d,.05*vM,'khaen')}
 RADIO.step++;if(RADIO.step%16===0){sg.bars++;if(sg.bars>=40){RADIO.song=newSong(st);radioSay(pick([`That was ${sg.title} by ${sg.artist}. `,'']) +`Up next: ${RADIO.song.title}, by ${RADIO.song.artist}.`,true)}}}
function radioTick(){const want=RADIO.st>=0&&started&&!paused&&!P.inside&&!P.dead;
 if(P.inV&&!RADIO.wasInV&&RADIO.st<0&&!RADIO.off){radioSet(RADIO.last||0,true)}if(!P.inV&&RADIO.wasInV&&RADIO.auto){radioSet(-1)}RADIO.wasInV=!!P.inV;
 if(!RADIO.gain)return;RADIO.gain.gain.setTargetAtTime(want?(P.inV?.55:.32):0,AC.currentTime,.15);RADIO.filt.frequency.setTargetAtTime(P.inV?9000:3800,AC.currentTime,.2);
 if(RADIO.el){const vis=RADIO.st>=0&&!P.inside&&started;RADIO.el.style.display=vis?'block':'none';RADIO.el.style.opacity=frame<RADIO.shown?1:.55}
 if(NCLIP.el&&NCLIP.playing){if(!want){NCLIP.el.pause();NCLIP.playing=false;RADIO.duck=1}else{NCLIP.el.volume=P.inV?1:.55;RADIO.duck=.18}}
 if(want&&!NCLIP.playing&&frame>NCLIP.next){NCLIP.next=frame+60*(200+Math.random()*160);RADIO.talkT=Math.max(RADIO.talkT,frame+60*30);nielsClip()}
 if(want&&!NCLIP.playing&&frame>RADIO.talkT){RADIO.talkT=frame+60*(35+Math.random()*35);const S=STATIONS[RADIO.st];radioSay((Math.random()<.45?pick(NIELS[RADIO.st]):pick(S.dj)).replace('{street}',streetName||'Second Road'))}}
function radioSched(){if(!RADIO.gain||RADIO.st<0)return;if(RTRK.on&&RTRK.el){const on=started&&!paused&&!P.inside&&!P.dead;RTRK.el.volume=on?Math.min(1,RADIO.duck):0;return}if(AC.state==='suspended')AC.resume();const st=RADIO.st,sp=60/STATIONS[st].bpm/4;if(RADIO.next<AC.currentTime)RADIO.next=AC.currentTime+.05;
 const on=started&&!paused&&!P.inside&&!P.dead;while(RADIO.next<AC.currentTime+.3){if(on)radioStep(st,RADIO.next);else RADIO.step++;RADIO.next+=sp}}
function radioLabel(extra){if(!RADIO.el)return;const S=STATIONS[RADIO.st];if(!S)return;RADIO.el.innerHTML=`<span style="color:${S.col}">📻 ${S.f}</span> · ${S.n}<div style="font:500 12px Anuphan,Arial,sans-serif;opacity:.85;margin-top:2px">${extra||`♪ ${RADIO.song.title} · ${RADIO.song.artist}`}</div>`;RADIO.shown=frame+300}
function radioSay(text,keepLabel){if(RADIO.st<0)return;radioLabel(`🎙 ${text}`);setTimeout(()=>{if(RADIO.st>=0&&RADIO.song)radioLabel()},7000);
 try{if(!window.speechSynthesis||P.inside)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=1.04;u.pitch=RADIO.st===1?.9:1.1;u.volume=P.inV?.9:.6;const v=speechSynthesis.getVoices().find(v=>/en-(GB|AU|US)/.test(v.lang));if(v)u.voice=v;
  RADIO.duck=.45;u.onend=u.onerror=()=>{RADIO.duck=1};speechSynthesis.speak(u)}catch(e){RADIO.duck=1}}
function radioSet(i,auto){radioInit();RADIO.auto=!!auto;if(i<0){RADIO.st=-1;RTRK.on=false;if(RTRK.el)RTRK.el.pause();if(NCLIP.el){NCLIP.el.pause();NCLIP.playing=false}try{speechSynthesis.cancel()}catch(e){}RADIO.duck=1;return}
 RADIO.st=i;RADIO.last=i;RADIO.step=0;RADIO.next=0;RADIO.song=newSong(i);RTRK.on=false;if(RTRK.el)RTRK.el.pause();trkPlay(i);if(!RADIO.timer)RADIO.timer=setInterval(radioSched,50);RADIO.talkT=frame+60*25;if(NCLIP.next<frame+60*40)NCLIP.next=frame+60*40;radioSay(STATIONS[i].dj[0]+(Math.random()<.6?' '+NIELS[i][0]:''))}
function radioNext(){if(P.inside){toast('No radio in here. Enjoy the venue music!',90);return}radioInit();const n=RADIO.st+1;if(n>=STATIONS.length){radioSet(-1);RADIO.off=true;toast('Radio off. Press R to turn it back on.',100)}else{RADIO.off=false;radioSet(n)}}

