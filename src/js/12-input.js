/* ================= input ================= */
const K={},J={x:0,y:0,on:false};
let started=false,paused=false,mapOpen=false,camYaw=-Math.PI/2+.0001,camPitch=.3,lastLook=-999;
addEventListener('keydown',e=>{if(!started)return;if(menuOpen){e.preventDefault();if(e.repeat)return;const d=/^Digit([1-9])$/.exec(e.code);if(d){const i=+d[1]-1;if(C4&&!C4.over)c4Play(i);else pickOpt(i)}else if(e.code==='Space'&&ARM)armHit();else if(e.code==='Space'&&POOL)poolShoot();else if(e.code==='Space'&&TRAIN)trainHit();else if(DANCE&&/^Arrow/.test(e.code))danceKey(e.code);else if(e.code==='Space'&&CAS&&CAS.k==='slots')slotSpin();else if(e.code==='Escape'||e.code==='KeyE'||e.code==='KeyF'){if(C4&&!C4.over)return;closeMenu()}return}K[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.repeat)return;
 if(e.code==='KeyE'||e.code==='KeyF'||e.code==='Enter')toggleVeh();if(e.code==='KeyQ')swapGun();if(e.code==='KeyT')toggleDuty();if(e.code==='KeyM')toggleMap();if(e.code==='KeyV')fpvToggle();if(e.code==='KeyX'&&SQ)questFail('Job abandoned.');if(e.code==='Equal')MM.R=Math.max(500,MM.R/1.35);if(e.code==='Minus')MM.R=Math.min(5000,MM.R*1.35);if(e.code==='KeyH')horn();if(e.code==='KeyG')cycleGfx();if(e.code==='KeyJ'||e.code==='KeyC')jump();if(e.code==='KeyR')radioNext();if(e.code==='KeyP'){paused=!paused;msg(paused?'PAUSED':'',paused?99999:0)}});
addEventListener('keyup',e=>{K[e.code]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false});
let dragging=false;
cv.addEventListener('mousedown',e=>{if(!started)return;if(document.pointerLockElement===cv){if(e.button===0)K.Mouse=true;return}dragging=true;try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(err){}});
addEventListener('mouseup',e=>{K.Mouse=false;dragging=false});
addEventListener('mousemove',e=>{if(!started)return;if(document.pointerLockElement===cv||dragging){camYaw+=e.movementX*.0026;camPitch=clamp(camPitch+e.movementY*.002,.04,1.0);lastLook=frame}});
document.addEventListener('pointerlockchange',()=>{$('xh').style.display=document.pointerLockElement===cv?'block':'none'});
const stick=$('stick'),knob=stick.firstElementChild;let stickId=null,lookId=null,lookX=0,lookY=0;
function stickMove(t){const r=stick.getBoundingClientRect();let dx=t.clientX-(r.left+70),dy=t.clientY-(r.top+70);const l=Math.hypot(dx,dy);if(l>55){dx*=55/l;dy*=55/l}J.x=dx/55;J.y=dy/55;knob.style.transform=`translate(${dx}px,${dy}px)`}
stick.addEventListener('touchstart',e=>{const t=e.changedTouches[0];stickId=t.identifier;J.on=true;stickMove(t);e.preventDefault()},{passive:false});
cv.addEventListener('touchstart',e=>{const t=e.changedTouches[0];if(lookId===null){lookId=t.identifier;lookX=t.clientX;lookY=t.clientY}e.preventDefault()},{passive:false});
addEventListener('touchmove',e=>{for(const t of e.changedTouches){if(t.identifier===stickId)stickMove(t);if(t.identifier===lookId){camYaw+=(t.clientX-lookX)*.006;camPitch=clamp(camPitch+(t.clientY-lookY)*.004,.04,1);lookX=t.clientX;lookY=t.clientY;lastLook=frame}}},{passive:false});
addEventListener('touchend',e=>{for(const t of e.changedTouches){if(t.identifier===stickId){stickId=null;J.on=false;J.x=J.y=0;knob.style.transform=''}if(t.identifier===lookId)lookId=null}});
for(const b of document.querySelectorAll('#btns button')){const k=b.dataset.k;
 b.addEventListener('touchstart',e=>{e.preventDefault();if(k==='act')K.Space=true;if(k==='enter')toggleVeh();if(k==='weap')swapGun();if(k==='map')toggleMap();if(k==='jump')jump()},{passive:false});
 b.addEventListener('touchend',e=>{e.preventDefault();if(k==='act')K.Space=false},{passive:false})}
if(TOUCH){$('touch').style.display='block';document.body.classList.add('touchmode')}
setTimeout(bmInit,0);

