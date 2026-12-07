/* ================= loop ================= */
let last=performance.now(),acc=0,built=false;
function frameRender(){grassTick();wpTick();if(mapOpen&&(++BM.f%3===0))drawBig();radioTick();gpsTick();syncVenues();syncFree();spotSync();animInside();sync();updateCam();updateSky();if(composer)composer.render();else renderer.render(scene,camera)}
function loop(t){const dt=Math.min(100,t-last);last=t;perfWatch(dt);
 if(built){if(started&&!paused&&!menuOpen){acc+=dt;let n=0;while(acc>=16.67&&n<4){step();acc-=16.67;n++}if(n===4)acc=0}
  frameRender();if(started)hud()}
 requestAnimationFrame(loop)}
function build(){buildGround();buildBuildings();buildProps();buildBuddha();buildMarkers();buildVenues();buildLandmarks();
 for(let k=0;k<45;k++)spawnPedNear(60);for(let k=0;k<26;k++)spawnTraffic(150);for(let k=0;k<8;k++)spawnParked();
 camYaw=-Math.PI/2;built=true;buildSpots();const go=$('go');go.disabled=false;go.textContent='Press Start'}
requestAnimationFrame(loop);
setTimeout(()=>{try{build()}catch(e){console.error(e);$('go').textContent='Could not build the city';}},50);
$('go').addEventListener('click',()=>{if(!built)return;if(!window.__signs){window.__signs=1;buildSigns()}started=true;$('title').style.display='none';tone(523,.1,'triangle',.04);setTimeout(()=>tone(784,.15,'triangle',.04),90);toast(P.condo?'Welcome home to Jomtien.':TOUCH?'Welcome to Pattaya. Drag to look around. Grab a baht bus!':'Welcome to Pattaya. Click to lock the mouse, then grab a baht bus. M for the map.',300)});
async function radioTest(st,bars=8,start=12){const keep={AC,gain:RADIO.gain,mix:RADIO.mix,verb:RADIO.verb,noise:RADIO.noise,song:RADIO.song,step:RADIO.step,duck:RADIO.duck},sr=44100,sp=60/STATIONS[st].bpm/4,oc=new OfflineAudioContext(2,Math.ceil(sr*(bars*16*sp+2)),sr);
 AC=oc;RADIO.gain=oc.createGain();RADIO.gain.connect(oc.destination);RADIO.mix=null;const b=oc.createBuffer(1,sr,sr),d=b.getChannelData(0);for(let i=0;i<sr;i++)d[i]=Math.random()*2-1;RADIO.noise=b;RADIO.song=newSong(st);RADIO.song.bars=start;RADIO.step=0;RADIO.duck=1;
 try{for(let i=0;i<bars*16;i++)radioStep(st,.05+i*sp)}finally{AC=keep.AC;Object.assign(RADIO,{gain:keep.gain,mix:keep.mix,verb:keep.verb,noise:keep.noise,song:keep.song,step:keep.step,duck:keep.duck})}
 const buf=await oc.startRendering(),x=buf.getChannelData(0);let pk=0,ss=0;for(let i=0;i<x.length;i++){const v=Math.abs(x[i]);if(v>pk)pk=v;ss+=v*v}return{peak:+pk.toFixed(3),rms:+Math.sqrt(ss/x.length).toFixed(4),buf}}
window.__pattz={makeVeh,get CG_GLB(){return CG_GLB},vehMesh,hAt,get SQ(){return SQ},GSPOT,makeQuest,startQuest,gainXP,spotMenu,fpvToggle,questTick,GANGS,OUTFITS,wearOutfit,addAcc,WPN,RB,makeReal,realAnim,get playerMesh(){return playerMesh},radioTest,FREE,freeMenu,get cops(){return cops},markers,WPN,giveWeapon,stepFight:()=>P.fight,addWanted,ROOM,tripFx,massageMenu,betMenu,fightMenu,startFight,shopOpen,map,MW,T,beachX,venues,enterVenue,exitVenue,interact,get IN(){return IN},startC4,c4Play,get C4(){return C4},P,K,vehs:()=>vehs,peds:()=>peds,step,frameRender,toggleVeh,get M(){return M},setClock:h=>{clock=h*60},cam:()=>({yaw:camYaw,pitch:camPitch}),setYaw:y=>{camYaw=y},renderer,slotsMenu,slotSpin,roulMenu,bjStart,danceOff,danceKey,clubDJ,vipMenu,cageMenu,get CAS(){return CAS},get DANCE(){return DANCE},cycleGfx,get GFX(){return GFX},radioSet,radioNext,RADIO,sevenMenu,atmMenu,counterMenu,makePerson,district,hAt,hud,NCLIP,nielsClip,GPS,gpsFind,startFare,toggleDuty,get Mis(){return M},edges,get composer(){return composer},scene,camera};
