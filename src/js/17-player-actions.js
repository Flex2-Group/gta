/* ================= player actions ================= */
function exitPos(v){const s=Math.sin(v.a),c=Math.cos(v.a);for(const k of[1,-1]){const x=v.x+s*(v.h/2+12)*k,y=v.y-c*(v.h/2+12)*k;if(tileAt(x,y)!==BLD){P.x=x;P.y=y;return}}P.x=v.x;P.y=v.y}
function toggleVeh(){if(!started||P.dead)return;if(P.inside){interact();return}if(!P.inV&&P.wanted>0&&Math.ceil(P.wanted)<=2&&cops.some(c=>dist(c.x,c.y,P.x,P.y)<50)){bribeMenu();return}if(!P.inV){const sp=nearSpot();if(sp){spotMenu(sp);return}const vn=nearVendor();if(vn){vendorMenu(vn);return}const fr=nearFree();if(fr){freeMenu(fr);return}const vd=nearVenue();if(vd){enterVenue(vd);return}}
 if(P.inV){const v=P.inV;if(Math.abs(v.sp)>2.6&&!VT[v.type].boat){toast('Slow down to bail out',90);return}v.driver=null;exitPos(v);P.inV=null;if(M&&M.type==='fare')endMission('You left the vehicle. Fares over.');P.duty=false;return}
 let best=null,bd=46;for(const v of vehs){if(v.wreck)continue;const d=dist(v.x,v.y,P.x,P.y)-v.w/3;if(d<bd){bd=d;best=v}}
 if(!best){toast('No vehicle close enough',70);return}
 if(best.driver==='ai'){const p=spawnPed(best.x+Math.sin(best.a)*20,best.y-Math.cos(best.a)*20,'flee');p.fx=P.x;p.fy=P.y;if(nearCop(500))addWanted(1)}
 if(best.driver==='cop'){addWanted(2);best.driver=null}
 if(best.type==='police'&&P.wanted<2)addWanted(2-P.wanted);
 best.driver='player';best.ai=null;P.inV=best;camYaw=best.a;toast(VT[best.type].name+(best.type==='bus'?': pick up fares!':['tuk','moto','car'].includes(best.type)?' · T for taxi duty':''),100);if(VT[best.type].rare&&!P.found.includes(best.type)){P.found.push(best.type);save();msg('RARE RIDE',160);setTimeout(()=>toast(`${VT[best.type].name}! Rare rides found: ${P.found.length}/4`,260),10)}}
function swapGun(){const have=WPN.filter(w=>P.own[w.id]);if(have.length<2){toast('No weapons yet. Find them around town, or visit the gun shop on Soi Buakhao.',170);return}const i=have.indexOf(WPN[P.wp]);P.wp=WPN.indexOf(have[(i+1)%have.length]);P.gun=WPN[P.wp].cd?1:0;const w=WPN[P.wp];toast(w.name+(w.cd?` · ${P.am[w.id]||0} rounds`:''),70)}
const nearCop=r=>cops.some(c=>dist(c.x,c.y,P.x,P.y)<r)||vehs.some(v=>v.driver==='cop'&&dist(v.x,v.y,P.x,P.y)<r);
const peaceZone=()=>dist(P.x,P.y,BUDDHA.x,BUDDHA.y)<270;
function attack(){if(P.cd>0)return;P.a=camYaw;const w=WPN[P.wp]||WPN[0];
 if(w.cd){const am=P.am[w.id]||0;if(am<=0){toast('Out of ammo. Q to switch.',90);P.cd=40;return}
  if(peaceZone()){toast('Big Buddha is a peace zone. Weapons stay holstered.',120);P.cd=60;return}
  P.cd=w.cd;P.am[w.id]=am-1;tone(w.id==='shotgun'?90:w.id==='rifle'||w.id==='minigun'?150:180,.08,'square',.06);flash=3;if(w.id==='shotgun')shake=Math.max(shake,4);
  for(let i=0;i<w.n;i++){const a=P.a+rnd(-w.spread,w.spread),c=Math.cos(a),s=Math.sin(a);bullets.push({x:P.x+c*10,y:P.y+s*10,vx:c*w.sp,vy:s*w.sp,l:w.l,from:'p',dmg:w.dmg})}
  scare(P.x,P.y,380);if(nearCop(600)&&P.wanted<1)addWanted(1);return}
 const bat=w.id==='bat'||!!w.melee;P.ph=!P.ph;const dm=(bat?(w.md||2):1)+(P.str||0)*.25+(P.fx.ice>0?1:0);P.cd=bat?30:22;P.punch=10;const c=Math.cos(P.a),s=Math.sin(P.a),hx=P.x+c*(bat?20:16),hy=P.y+s*(bat?20:16);tone(bat?110:140,.05,'triangle',.05);
 for(const p of peds)if(p.st!=='dead'&&dist(p.x,p.y,hx,hy)<16){if(peaceZone()){toast('Not here. Peace zone.',90);return}if(p.gang)gangHit(p);if((p.hp-=dm)<=0)killPed(p,true);else if(p.gang)p.st='hostile';else{p.st='flee';p.t=200;p.fx=P.x;p.fy=P.y;if(nearCop(400))addWanted(.5)}return}
 for(const o of cops)if(dist(o.x,o.y,hx,hy)<16){o.hp-=dm;addWanted(P.wanted<2?2-P.wanted:.3);if(o.hp<=0){cops.splice(cops.indexOf(o),1);killFx(o.x,o.y);addWanted(1)}return}}
function killFx(x,y){decals.push({x,y,r:10,l:2400});for(let k=0;k<10;k++)fx.push({x,y,h:hAt(x,y)+8,vx:rnd(-2,2),vy:rnd(-2,2),vh:rnd(0,1.5),l:20,c:'#a3121b'})}

