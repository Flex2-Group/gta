/* ================= spawning ================= */
const TW=[['moto',.42],['car',.26],['bus',.16],['pickup',.09],['tuk',.07]];
function wtype(){let r=Math.random();for(const[t,w]of TW){if((r-=w)<0)return t}return 'car'}
function spawnTraffic(r0=700){for(let k=0;k<40;k++){const e=pick(edges),i=1+(Math.random()*(e.pts.length-1)|0),p=e.pts[i],q=e.pts[i-1];const d=dist(p[0],p[1],P.x,P.y);if(d<r0||d>1600)continue;
 const type=Math.random()<.003?pick(['super','sbike']):wtype(),a=Math.atan2(p[1]-q[1],p[0]-q[0]),v=makeVeh(type,0,0,a);const lane=laneFor(v,e);v.x=p[0]+Math.sin(a)*lane;v.y=p[1]-Math.cos(a)*lane;v.driver='ai';v.ai={e,i,lane,slow:rnd(.5,.78),bump:0,wait:0,go:0};v.sp=v.max*.5;vehs.push(v);return}}
function spawnParked(){for(let k=0;k<20;k++){const r=pick(rasters);if(r.t!==ROAD||r.w>60)continue;const p=pick(r.pts);const d=dist(p[0],p[1],P.x,P.y);if(d<500||d>1400)continue;const t=pick(['moto','moto','car','tuk','pickup']);const v=makeVeh(t,p[0]+rnd(-14,14),p[1]+rnd(-10,10),pick([0,Math.PI/2,Math.PI,-Math.PI/2]));if(hitsV(v,v.x,v.y))continue;vehs.push(v);return}}
function spawnPedNear(r0=380){if(darkness()>.3&&dist(P.x,P.y,beachX(5170),5170)<1000&&Math.random()<.65){for(let k=0;k<10;k++){const y=rnd(5000,5340),x=beachX(y)+rnd(-40,40);if(dist(x,y,P.x,P.y)>(r0<200?40:260)&&tileAt(x,y)===WALK){spawnPed(x,y);return}}}
 for(let k=0;k<20;k++){const a=rnd(0,7),r=rnd(r0,1100),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(pedOk(tileAt(x,y))){spawnPed(x,y);return}}}

