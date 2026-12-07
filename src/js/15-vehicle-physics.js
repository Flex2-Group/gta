/* ================= vehicle physics ================= */
const solidFor=(v,t)=>VT[v.type].boat?t!==SEA:(t===BLD||t===SEA||t===TEMPLE);
function hitsV(v,x,y,a=v.a){const c=Math.cos(a),s=Math.sin(a),hw=v.w/2,hh=v.h/2;for(const[px,py]of[[hw,hh],[hw,-hh],[-hw,hh],[-hw,-hh],[hw,0],[0,hh],[0,-hh]]){if(solidFor(v,tileAt(x+px*c-py*s,y+px*s+py*c)))return true}return false}
function terrainF(v){if(VT[v.type].boat)return 1;const t=tileAt(v.x,v.y);return t===SAND?.5:t===HILL||t===GRASS?.72:t===WALK?.6:t===SIDE||t===GROUND?.85:1}
function damageV(v,n){if(v.wreck)return;v.hp-=n;if(v.hp<=0)explode(v)}
function explode(v){v.wreck=1;v.sp=0;v.vx=v.vy=0;tone(80,.6,'sawtooth',.08);boom=12;
 for(let k=0;k<60;k++)fx.push({x:v.x,y:v.y,h:hAt(v.x,v.y)+10,vx:rnd(-4,4),vy:rnd(-4,4),vh:rnd(.5,4),l:rnd(30,70),c:pick(['#ffb347','#ff6b35','#ffd166','#555555'])});
 for(const p of peds)if(p.st!=='dead'&&dist(p.x,p.y,v.x,v.y)<70)killPed(p,v===P.inV);
 if(P.inV===v){P.inV=null;v.driver=null;P.hp-=55;exitPos(v)}else if(!P.inV&&dist(P.x,P.y,v.x,v.y)<70)P.hp-=40;
 if(v.driver==='ai'&&v.type!=='jetski'&&v.type!=='boat')spawnPed(v.x+20,v.y,'flee');v.driver=null}
function moveV(v,grip){const hx=Math.cos(v.a),hy=Math.sin(v.a);v.vx+=(hx*v.sp-v.vx)*grip;v.vy+=(hy*v.sp-v.vy)*grip;
 const nx=v.x+v.vx,ny=v.y+v.vy;if(!hitsV(v,nx,ny)){v.x=nx;v.y=ny;return false}
 let imp;
 if(!hitsV(v,nx,v.y)){imp=Math.abs(v.vy);v.x=nx;v.vy*=-.12}else if(!hitsV(v,v.x,ny)){imp=Math.abs(v.vx);v.y=ny;v.vx*=-.12}else{imp=Math.hypot(v.vx,v.vy);v.vx*=-.28;v.vy*=-.28}
 v.sp=(v.vx*hx+v.vy*hy)*.92;
 if(Math.hypot(v.vx,v.vy)>.5){const ta=Math.atan2(v.vy,v.vx)+(v.sp<0?Math.PI:0),na=v.a+clamp(angDiff(ta,v.a),-.06,.06);if(!hitsV(v,v.x,v.y,na))v.a=na}
 if(imp>2.6)damageV(v,(imp-2.6)*7);if(imp>2&&v===P.inV){tone(110,.12,'square',.04);if(imp>3)shake=Math.min(8,imp*1.5)}
 if(hitsV(v,v.x,v.y)){for(let k=0;k<8;k++){const a=k*Math.PI/4,x=v.x+Math.cos(a)*5,y=v.y+Math.sin(a)*5;if(!hitsV(v,x,y)){v.x=x;v.y=y;break}}}
 return true}
function vPose(v){const c=Math.cos(v.a),s=Math.sin(v.a),L=v.w*.36,Wd=v.h*.4,bk=v.type==='moto'||v.type==='sbike',hf=hAt(v.x+c*L,v.y+s*L),hb=hAt(v.x-c*L,v.y-s*L),hc=hAt(v.x,v.y);
 let hp=0,hm=0;if(!bk){hp=hAt(v.x-s*Wd,v.y+c*Wd);hm=hAt(v.x+s*Wd,v.y-c*Wd)}const ty=Math.max(bk?(hf+hb)/2:(hf+hb+hp+hm)/4,hc-.5),tp=Math.atan2(hf-hb,2*L),tr=bk?0:Math.atan2(hm-hp,2*Wd);
 if(v._y===undefined||Math.abs(v._y-ty)>14){v._y=ty;v._pt=tp;v._rl=tr;v._vy=0;return}const k=.22;v._pt+=(tp-v._pt)*k;v._rl+=(tr-v._rl)*k;v._vy=(v._vy+(ty-v._y)*.35)*.55;v._y+=v._vy;if(v._y<ty-.4)v._y=ty-.4}
function driveV(v,thr,steer,hb){const d=VT[v.type],land=!d.boat,aK=land?.33:.8,cap=d.max*terrainF(v)*(land?.82:1);
 v.st=(v.st||0)+(steer-(v.st||0))*(J.on?.3:.13);
 if(thr>0){if(v.sp<-.1)v.sp+=d.acc*2.2*thr;else v.sp+=d.acc*aK*thr*(1-.7*(Math.max(0,v.sp)/cap)**2)}
 else if(thr<0){if(v.sp>.1)v.sp-=d.acc*2.6*-thr;else v.sp-=d.acc*.7*-thr}
 else{v.sp-=v.sp*.012+Math.sign(v.sp)*.012;if(Math.abs(v.sp)<.03)v.sp=0}
 if(hb)v.sp*=.976;
 if(land&&v._pt)v.sp-=Math.sin(v._pt)*.05;
 if(v.sp>cap)v.sp-=(v.sp-cap)*.08;v.sp=Math.max(v.sp,-d.max*.35);
 const r=Math.abs(v.sp)/d.max,oa=v.a;
 v.a+=v.st*d.turn*(hb?1.9:1)*clamp(v.sp/1.6,-1,1)*(1-.5*r);if(hitsV(v,v.x,v.y))v.a=oa;
 let grip=d.grip*(land?1.25:1);if(hb)grip=d.boat?d.grip*.6:.045;else if(r>.8&&Math.abs(v.st)>.7)grip*=.8;
 moveV(v,grip);
 if(!d.boat){const hx=Math.cos(v.a),hy=Math.sin(v.a),lat=Math.abs(-v.vx*hy+v.vy*hx);
  if(lat>1.3){const bx=v.x-hx*(v.w/2-6),by=v.y-hy*(v.w/2-6),ox=-hy*(v.h/2-3),oy=hx*(v.h/2-3);
   if(v.type==='moto')skids.push({x:bx,y:by,a:v.a,l:900});else skids.push({x:bx+ox,y:by+oy,a:v.a,l:900},{x:bx-ox,y:by-oy,a:v.a,l:900});
   if(skids.length>600)skids.splice(0,skids.length-600);if(frame%9===0)tone(900+rnd(-80,80),.07,'sawtooth',.012)}}}
function blocked(v){const c=Math.cos(v.a),s=Math.sin(v.a),reach=v.w/2+30;
 const chk=(x,y,r)=>{const dx=x-v.x,dy=y-v.y,ah=dx*c+dy*s,lat=Math.abs(-dx*s+dy*c);return ah>0&&ah<reach+r&&lat<14+r*.5};
 for(const o of vehs){if(o===v||Math.abs(o.x-v.x)>130||Math.abs(o.y-v.y)>130)continue;if(chk(o.x,o.y,o.w/2))return true}
 if(!P.inV&&chk(P.x,P.y,4))return true;
 for(const p of peds){if(p.st!=='dead'&&Math.abs(p.x-v.x)<70&&Math.abs(p.y-v.y)<70&&chk(p.x,p.y,2))return true}
 return false}
const laneFor=(v,e)=>e.lane?(v.type==='moto'?e.lane*1.75:e.lane):(v.type==='moto'?rnd(-34,-14):rnd(-18,18));
function aiDrive(v){const ai=v.ai;let e=ai.e;
 if(ai.i>=e.pts.length){const outs=N[e.b].out.filter(o=>o!==e.twin);const ch=outs.length?outs:N[e.b].out;ai.e=e=pick(ch);ai.i=1;ai.lane=laneFor(v,e)}
 const p=e.pts[ai.i],q=e.pts[ai.i-1];let dx=p[0]-q[0],dy=p[1]-q[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 const tx=p[0]+dy*ai.lane,ty=p[1]-dx*ai.lane;if(dist(tx,ty,v.x,v.y)<34)ai.i++;
 const df=angDiff(Math.atan2(ty-v.y,tx-v.x),v.a);v.a+=clamp(df,-.09,.09);
 let ts=v.max*ai.slow*(Math.abs(df)>.5?.45:1);
 if(ai.bump>0){ai.bump--;ts=0}
 if(ai.go>0)ai.go--;else if(blocked(v)){ts=0;if(++ai.wait>150){ai.go=50;ai.wait=0}}else ai.wait=0;
 v.sp+=clamp(ts-v.sp,-.35,VT[v.type].acc);v.vx=Math.cos(v.a)*v.sp;v.vy=Math.sin(v.a)*v.sp;v.x+=v.vx;v.y+=v.vy}
function copDrive(v){if(P.wanted<1){v.sp*=.95;moveV(v,.25);return}
 let tx,ty;const chase=P.seen||!P.ls;if(chase){const t=P.inV||P;tx=t.x;ty=t.y;v.pt=null}else{if(!v.pt){v.pt={x:P.ls.x,y:P.ls.y};v.ptt=700}else if(dist(v.x,v.y,v.pt.x,v.pt.y)<70||--v.ptt<=0){v.pt=roadNear(P.ls.x,P.ls.y,zoneR())||{x:P.ls.x,y:P.ls.y};v.ptt=700}tx=v.pt.x;ty=v.pt.y}
 const dx=tx-v.x,dy=ty-v.y,d=Math.hypot(dx,dy);
 if(v.rev>0){v.rev--;v.sp=Math.max(v.sp-.2,-2.5);v.a+=.04;moveV(v,.25);return}
 const df=angDiff(Math.atan2(dy,dx),v.a);v.a+=clamp(df,-VT.police.turn*1.2,VT.police.turn*1.2);
 const ts=chase?(d<90?1:Math.abs(df)>1.2?3:v.max):(Math.abs(df)>1.2?2.2:v.max*.55);v.sp+=clamp(ts-v.sp,-.3,VT.police.acc);
 const ox=v.x,oy=v.y;moveV(v,.26);if(dist(ox,oy,v.x,v.y)<.4){if(++v.stuck>40){v.rev=40;v.stuck=0}}else v.stuck=0;
 if(chase&&d<110&&(++v.drop%140===0)&&cops.length<P.wanted*2+2)spawnCop(v.x,v.y)}

