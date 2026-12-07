/* ================= simulation step ================= */
function step(){frame++;clock+=.04;{const hr=clock/60|0;if(P.lastHr===undefined)P.lastHr=hr;if(hr>P.lastHr){const inc=income()*(hr-P.lastHr);P.lastHr=hr;if(inc>0)addMoney(inc,'Business income')}}stepFx();
 if(toastT>0&&--toastT===0)$('toast').style.display='none';if(msgT>0&&--msgT===0&&!paused)$('msg').style.display='none';
 if(P.dead){if(--P.deadT<=0)respawn();return}
 if(P.inside){stepInside();return}
 if(CINE)cineStep();
 P.drunk=Math.max(0,(P.drunk||0)-.0006);
 const up=K.KeyW||K.ArrowUp,dn=K.KeyS||K.ArrowDown,lf=K.KeyA||K.ArrowLeft,rt=K.KeyD||K.ArrowRight;
 if(P.cd>0)P.cd--;if(P.punch>0)P.punch--;
 if(P.inV){const v=P.inV;let thr=(up?1:0)-(dn?1:0),st=(rt?1:0)-(lf?1:0);if(J.on){thr=-J.y;st=J.x}{const dk=drunkK();if(dk){st=clamp(st+Math.sin(frame*.035)*dk*.55,-1,1);if(dk>.3&&frame%150===0&&nearCop(320)&&Math.random()<.4&&P.wanted<1){addWanted(1);toast('Drunk driving! The police spotted you.',150)}}}driveV(v,thr,st,K.Space);P.x=v.x;P.y=v.y;P.a=v.a;
  for(const p of peds)if(p.st!=='dead'&&Math.abs(v.sp)>1.4&&dist(p.x,p.y,v.x,v.y)<v.w/2){if(p===(M&&M.ped))continue;killPed(p,true)}
  for(const o of cops)if(Math.abs(v.sp)>2&&dist(o.x,o.y,v.x,v.y)<v.w/2){cops.splice(cops.indexOf(o),1);killFx(o.x,o.y);addWanted(1);break}}
 else{let fw=(up?1:0)-(dn?1:0),sd=(rt?1:0)-(lf?1:0);if(J.on){fw=-J.y;sd=J.x;if(Math.hypot(fw,sd)<.2)fw=sd=0}
  if(CINE){fw=sd=0}const cy=Math.cos(camYaw),sy=Math.sin(camYaw);let mx=cy*fw-sy*sd,my=sy*fw+cy*sd;if(CINE&&CINE.walk){mx=Math.cos(CINE.d.a)*.55;my=Math.sin(CINE.d.a)*.55}const l=Math.hypot(mx,my);
  P.swim=tileAt(P.x,P.y)===SEA&&!P.jz;if(P.jz||P.jv){P.jv-=.12;P.jz+=P.jv;if(P.jz<=0){P.jz=0;P.jv=0;if(tileAt(P.x,P.y)===SEA){P.splash=12;for(let k=0;k<14;k++)fx.push({x:P.x,y:P.y,h:0,vx:rnd(-1.2,1.2),vy:rnd(-1.2,1.2),vh:rnd(.8,2.2),l:24,c:'#e8f6ff'})}}}P.moving=l>0;if(l>0){mx/=l;my/=l;{const dk=drunkK();if(dk){const w=Math.sin(frame*.045)*dk*.7,ox=mx;mx-=my*w;my+=ox*w}}const run=!CINE&&(K.ShiftLeft||K.ShiftRight||(J.on&&l>.95));const sp=CINE?.55:(P.swim?1.1:run?3.2:2.1)*spdK();P.a+=angDiff(Math.atan2(my,mx),P.a)*.3;moveFoot(P,mx*sp,my*sp,true);P.step+=sp*.16}
  if(K.Space||K.Mouse)attack()}
 if(P.hp<=0){down('wasted');return}
 const near=v=>dist(v.x,v.y,P.x,P.y);
 vehs=vehs.filter(v=>v===P.inV||v.keep||v.driver==='cop'||near(v)<1900||(v.wreck&&near(v)<1200));
 peds=peds.filter(p=>p.keep||dist(p.x,p.y,P.x,P.y)<1400);
 const traffic=vehs.filter(v=>v.driver==='ai').length,parked=vehs.filter(v=>!v.driver&&!v.keep).length;
 if(traffic<(LOW?20:30)&&frame%4===0)spawnTraffic();if(parked<10&&frame%20===0)spawnParked();
 const nightBoost=darkness()>.3&&dist(P.x,P.y,beachX(5150),5150)<900?30:0;if(peds.length<(LOW?40:60)+nightBoost&&frame%3===0)spawnPedNear();
 for(const v of vehs){if(v===P.inV)continue;if(v.wreck){if(frame%5===0&&near(v)<1200)fx.push({x:v.x+rnd(-6,6),y:v.y,h:hAt(v.x,v.y)+14,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vh:.9,l:70,c:'#4a4a4a'});continue}
  if(v.driver==='ai')aiDrive(v);else if(v.driver==='cop')copDrive(v);else{v.sp*=.92;if(Math.abs(v.sp)>.05)moveV(v,.2)}}
 const vs=vehs.filter(v=>near(v)<900);
 for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++){const a=vs[i],b=vs[j];if(VT[a.type].boat!==VT[b.type].boat)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,ra=Math.max(a.w,a.h)*.42,rb=Math.max(b.w,b.h)*.42;if(d>=ra+rb)continue;
  const nx=dx/d,ny=dy/d,push=(ra+rb-d)/2,ox=[a.x,a.y,b.x,b.y];a.x-=nx*push;a.y-=ny*push;b.x+=nx*push;b.y+=ny*push;
  if((a.driver==='player'||a.driver==='cop')&&hitsV(a,a.x,a.y)){a.x=ox[0];a.y=ox[1]}if((b.driver==='player'||b.driver==='cop')&&hitsV(b,b.x,b.y)){b.x=ox[2];b.y=ox[3]}
  const rv=Math.hypot(a.vx-b.vx,a.vy-b.vy);if(rv>2.2&&!(a.hc>frame||b.hc>frame)){a.hc=b.hc=frame+25;damageV(a,rv*3.5);damageV(b,rv*3.5);if(a===P.inV||b===P.inV){tone(90,.15,'square',.05);shake=Math.min(9,rv*1.6)}}
  const pl=a===P.inV?a:b===P.inV?b:null,ot=pl===a?b:a;if(pl){if(ot.ai)ot.ai.bump=70;if(ot.type==='police'&&rv>2&&P.wanted<1)addWanted(1)}
  a.sp*=.7;b.sp*=.7}
 if(!P.inV)for(const v of vs){if(Math.abs(v.sp)>2&&dist(v.x,v.y,P.x,P.y)<v.w/2+4){P.hp-=Math.abs(v.sp)*4;const a=Math.atan2(P.y-v.y,P.x-v.x);moveFoot(P,Math.cos(a)*14,Math.sin(a)*14,true);v.sp*=.3}}
 for(const p of peds){if(p.st==='dead'){if(++p.t>2400)p.gone=1;continue}if(p.gang){gangStep(p);continue}if(p.st==='wave'){p.a=Math.atan2(P.y-p.y,P.x-p.x);continue}
  if(p.st==='flee'){const a=Math.atan2(p.y-p.fy,p.x-p.fx)+Math.sin(frame*.05+p.step)*.4;p.a=a;if(!moveFoot(p,Math.cos(a)*2.3,Math.sin(a)*2.3,false))p.a+=1;p.step+=.36;if(--p.t<=0)p.st='walk';continue}
  const nx=p.x+Math.cos(p.a)*(p.sp+6),ny=p.y+Math.sin(p.a)*(p.sp+6);if(!pedOk(tileAt(nx,ny))){p.a+=(Math.random()<.5?1:-1)*Math.PI/2*(1+Math.random()*.5)}else{p.x+=Math.cos(p.a)*p.sp;p.y+=Math.sin(p.a)*p.sp;p.step+=p.sp*.16}if(Math.random()<.005)p.a+=rnd(-.9,.9)}
 peds=peds.filter(p=>!p.gone);
 if(P.wanted>0){const wl=Math.ceil(P.wanted),pr=P.inV?420:300,zr=zoneR();
  if(frame%3===0){let sn=false;for(const c of cops)if(dist(c.x,c.y,P.x,P.y)<pr&&los(c.x,c.y,P.x,P.y)){sn=true;break}
   if(!sn)for(const v of vehs)if(v.driver==='cop'&&dist(v.x,v.y,P.x,P.y)<pr+60&&los(v.x,v.y,P.x,P.y)){sn=true;break}
   if(sn&&!P.seen&&P.cool>90)toast('Spotted! The police are back on you.',90);P.seen=sn}
  if(P.seen){P.ls={x:P.x,y:P.y};P.cool=0}
  else{if(!P.ls)P.ls={x:P.x,y:P.y};const out=dist(P.x,P.y,P.ls.x,P.ls.y)>zr;P.cool+=out?1:.35;
   if(P.cool>240+wl*60){P.wanted=wl-1;P.cool=0;tone(440,.2,'triangle',.03);if(!P.wanted){P.ls=null;toast('You lost the cops.',140)}else toast('The heat is dying down.',90)}}}
 if(P.wanted>0){const wl=Math.ceil(P.wanted),c0=P.ls||P,zr=zoneR();
  if(cops.length<(P.seen?Math.min(8,wl*2):Math.min(5,wl+1))&&frame%80===0){for(let k=0;k<20;k++){const a=rnd(0,7),r=P.seen?rnd(450,700):rnd(60,zr),x=c0.x+Math.cos(a)*r,y=c0.y+Math.sin(a)*r;if(pedOk(tileAt(x,y))&&(P.seen||dist(x,y,P.x,P.y)>340)){cops.push({x,y,a:0,hp:3,cd:rnd(40,90),step:0});break}}}
  const pc=vehs.filter(v=>v.driver==='cop').length;if(pc<Math.min(5,wl)&&frame%150===0){const r=P.seen?roadPoint(650,1100):roadNear(c0.x,c0.y,zr);if(r&&(P.seen||dist(r.x,r.y,P.x,P.y)>450)){const v=makeVeh('police',r.x,r.y,Math.atan2(P.y-r.y,P.x-r.x));if(!hitsV(v,v.x,v.y)){v.driver='cop';v.drop=0;vehs.push(v)}}}
  if(!P.seen&&frame%60===0){cops=cops.filter(c=>dist(c.x,c.y,P.x,P.y)<500||dist(c.x,c.y,c0.x,c0.y)<zr+400);vehs=vehs.filter(v=>v.driver!=='cop'||near(v)<600||dist(v.x,v.y,c0.x,c0.y)<zr+600)}}
 else{P.seen=false;cops=cops.filter(c=>dist(c.x,c.y,P.x,P.y)<700);vehs=vehs.filter(v=>v.driver!=='cop'||near(v)<700)}
 let busting=false;const hot=P.wanted>0&&P.seen;
 for(const o of cops){const d=dist(o.x,o.y,P.x,P.y);
  if(hot){const a=Math.atan2(P.y-o.y,P.x-o.x);o.a=a;o.tx=null;if(d>24){moveFoot(o,Math.cos(a)*2.55,Math.sin(a)*2.55,false);o.step+=.4}if(d<26&&(!P.inV||Math.abs(P.inV.sp)<.5))busting=true;
   if(P.wanted>=3&&d<380&&--o.cd<=0){o.cd=rnd(70,110);bullets.push({x:o.x,y:o.y,vx:Math.cos(a+rnd(-.12,.12))*11,vy:Math.sin(a+rnd(-.12,.12))*11,l:40,from:'c'});tone(220,.06,'square',.03)}}
  else if(P.wanted>0&&P.ls){if(o.tx==null){o.tx=P.ls.x;o.ty=P.ls.y;o.tt=420}else if(dist(o.x,o.y,o.tx,o.ty)<20||--o.tt<=0){const a=rnd(0,7),r=rnd(0,zoneR()*.8);o.tx=P.ls.x+Math.cos(a)*r;o.ty=P.ls.y+Math.sin(a)*r;o.tt=360}
   const a=Math.atan2(o.ty-o.y,o.tx-o.x);o.a=a;if(!moveFoot(o,Math.cos(a)*1.7,Math.sin(a)*1.7,false))o.tt=0;o.step+=.3}
  else o.a=Math.atan2(P.y-o.y,P.x-o.x)}
 if(hot&&P.inV&&Math.abs(P.inV.sp)<.4&&vehs.some(v=>v.driver==='cop'&&dist(v.x,v.y,P.x,P.y)<50))busting=true;
 if(busting){if(++P.bust>180){down('busted');return}}else P.bust=Math.max(0,P.bust-3);
 for(const b of bullets){b.x+=b.vx;b.y+=b.vy;b.l--;if(tileAt(b.x,b.y)===BLD){b.l=0;continue}
  if(b.from==='p'){for(const p of peds)if(p.st!=='dead'&&dist(p.x,p.y,b.x,b.y)<9){if(p.gang){gangHit(p);if((p.hp-=(b.dmg||2)*1.5)>0){b.l=0;break}}killPed(p,true);b.l=0;break}
   for(const o of cops)if(b.l&&dist(o.x,o.y,b.x,b.y)<10){o.hp-=(b.dmg||2);b.l=0;addWanted(P.wanted<2?2-P.wanted:.3);if(o.hp<=0){cops.splice(cops.indexOf(o),1);killFx(o.x,o.y);addWanted(1)}break}
   for(const v of vs)if(b.l&&v!==P.inV&&dist(v.x,v.y,b.x,b.y)<v.w/2){damageV(v,4.5*(b.dmg||2));b.l=0;if(v.type==='police')addWanted(.5)}}
  else if(dist(P.x,P.y,b.x,b.y)<(P.inV?16:10)){if(P.inV)damageV(P.inV,8);else P.hp-=7;b.l=0}}
 bullets=bullets.filter(b=>b.l>0);
 for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.h+=f.vh;f.vx*=.94;f.vy*=.94;f.vh*=.97;f.l--}fx=fx.filter(f=>f.l>0);if(fx.length>500)fx.splice(0,fx.length-500);
 for(const d of decals)d.l--;decals=decals.filter(d=>d.l>0);
 for(const s of skids)s.l--;if(frame%30===0)skids=skids.filter(s=>s.l>0);
 for(const k of picks){if(k.gone||dist(k.x,k.y,P.x,P.y)>(P.inV?30:20))continue;if(k.k==='health'){if(P.hp>=100)continue;P.hp=100;toast('Health topped up',80);tone(880,.15,'triangle',.04)}
  else if(k.k==='cash')addMoney(k.v,'Cash');else if(k.k==='ammo'){const w=WPN[P.wp].cd?WPN[P.wp]:WPN.find(x=>x.cd&&P.own[x.id]);if(!w)continue;P.am[w.id]=(P.am[w.id]||0)+w.pick;toast(`+${w.pick} ${w.name} ammo`,80);tone(660,.1,'triangle',.04);save()}else if(k.k==='gun'||k.k==='wpn'){giveWeapon(k.w||'pistol');tone(660,.1,'triangle',.04)}
  k.gone=1;if(k.keep)k.respawn=1800}
 for(const k of picks)if(k.respawn&&--k.respawn<=0){k.gone=0;k.respawn=0}
 picks=picks.filter(k=>!k.gone||k.respawn);
 updateMission();questTick();
 if(frame%20===0)findStreet();if(frame%600===0)save();
}

