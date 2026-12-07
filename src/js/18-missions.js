/* ================= missions ================= */
let M=null;const markers=[{id:'stall',x:LOC.stall.x,y:LOC.stall.y,label:'Som tam deliveries',c:'#8dffaa',cool:0},{id:'island',x:LOC.pier.x,y:LOC.pier.y,label:'Island run',c:'#ffd166',cool:0},{id:'condo',x:LOC.condo.x,y:LOC.condo.y,label:'Condo for sale',c:'#ff9de2',cool:0}];
{const rp=(x,y)=>roadNear(x,y,300,1)||{x,y};markers.push({id:'respray',...rp(3200,3500),label:'Paint & Plates respray',c:'#4fe3ff',any:1},{id:'respray',...rp(beachX(7800)+500,7800),label:'Jomtien Respray',c:'#4fe3ff',any:1},{id:'guns',...rp(3200,4250),label:'Gun shop',c:'#ff9f43',any:1},{id:'race',x:SUK,y:N.D1.y+260,label:'Street race',c:'#f368e0'},{id:'show',...rp(thirdX(3300),3300),label:'Siam Supercars',c:'#c6ff00',any:1},{id:'stash',...rp(beachX(3460)+260,3460),label:'Safe house · Soi 8',c:'#b8f2e6',any:1},{id:'stash',...rp(beachX(800)+240,800),label:'Safe house · Naklua',c:'#b8f2e6',any:1},{id:'stash',...rp(beachX(8400)+650,8400),label:'Safe house · Jomtien',c:'#b8f2e6',any:1},{id:'stash',...rp(3200,4700),label:'Safe house · Soi Buakhao',c:'#b8f2e6',any:1})}
function roadPoint(min,max){let best=null;for(let k=0;k<80;k++){const e=pick(edges);if(!e.main)continue;const i=1+(Math.random()*(e.pts.length-2)|0),p=e.pts[i];const d=dist(p[0],p[1],P.x,P.y);best={x:p[0],y:p[1],name:e.name,e,i};if(d>min&&d<max)return best}return best}
function passengerSpot(){for(let k=0;k<40;k++){const r=roadPoint(500,1400);if(!r)break;const q=r.e.pts[r.i-1];let dx=r.x-q[0],dy=r.y-q[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;for(const sd of[1,-1]){const x=r.x+dy*(r.e.w/2+14)*sd,y=r.y-dx*(r.e.w/2+14)*sd;if(pedOk(tileAt(x,y)))return{x,y,name:r.name}}}return null}
function startFare(){const s=passengerSpot();if(!s)return;const p=spawnPed(s.x,s.y,'wave');p.keep=1;M={type:'fare',stage:0,ped:p,x:s.x,y:s.y,text:`Passenger waving on ${s.name}. Pull up next to them and slow down.`,fares:M&&M.fares||0}}
function endMission(t){if(M&&M.ped&&M.ped.st==='wave'){M.ped.st='walk';M.ped.keep=0}M=null;if(t)toast(t,150)}
function updateMission(){
 if(!M&&P.inV&&(P.inV.type==='bus'||P.duty))startFare();
 for(const m of markers){if(dist(m.x,m.y,P.x,P.y)>44){m.in=0;continue}if(m.in)continue;m.in=1;if(M&&!m.any)continue;
  if(m.id==='respray'){const v=P.inV;if(!v||VT[v.type].boat){toast('Drive a vehicle in here for a respray.',120);continue}if(P.wanted>0&&P.seen){toast('Not with the police right behind you! Break line of sight first.',150);continue}
   const c=Math.max(200,Math.ceil(P.wanted)*300);if(!pay(c))continue;if(!VT[v.type].rare&&v.type!=='police')v.col=pick(CARC.filter(x=>x!==v.col));const mm=vehMesh.get(v);if(mm){scene.remove(mm);vehMesh.delete(v)}v.hp=VT[v.type].hp;const was=P.wanted>0;P.wanted=0;P.ls=null;msg('NEW PAINT',120);toast(was?`Fresh paint, new plates. The police lose track of you. (฿${c})`:`Respray and repair done. (฿${c})`,200);continue}
  if(m.id==='guns'){gunShop();continue}if(m.id==='stash'){stashMenu(m.label);continue}if(m.id==='show'){showroom();continue}
  if(m.id==='race'){if(!P.inV||VT[P.inV.type].boat){toast('Street race: bring a car or bike.',130);continue}const cps=RACE.map(p=>({x:p[0],y:p[1]}));M={type:'race',cps,i:0,x:cps[0].x,y:cps[0].y,t:RACE_T,text:`Street race! Hit checkpoint 1 of ${cps.length}.`};msg('GO!',90);tone(880,.3,'square',.05);continue}
  if(m.id==='stall'){const r=roadPoint(900,2600);M={type:'deliver',x:r.x,y:r.y,t:(dist(r.x,r.y,P.x,P.y)/3.2+500)|0,reward:150+(dist(r.x,r.y,P.x,P.y)/9|0),text:`Deliver this som tam to the flag on ${r.name} before it goes soggy.`}}
  if(m.id==='island'){M={type:'island',x:KLP.x,y:KLP.y,t:80*60,reward:1500,text:'Run a crate of “coconuts” to Na Ban Pier on Koh Larn. Speedboats are moored at the end of Bali Hai Pier. Do not ask about the coconuts.'}}
  if(m.id==='condo'){if(P.condo)stashMenu('Your Jomtien condo');else if(P.money>=25000){addMoney(-25000);P.condo=true;save();msg('YOU MADE IT',260);toast('You bought the Jomtien condo. You live here now.',300)}else toast(`Beachfront condo: ฿25,000. You have ฿${P.money.toLocaleString()}.`,180)}}
 if(!M)return;
 if(M.t!==undefined&&--M.t<=0){endMission(M.type==='deliver'?'Too slow. The som tam went soggy.':M.type==='race'?'Out of time. Race lost.':'Too slow. The buyer left.');return}
 const near=d=>dist(M.x,M.y,P.x,P.y)<d;
 if(M.type==='deliver'&&near(70)){addMoney(M.reward,'Delivery tip');M=null}
 else if(M.type==='island'&&near(110)){addMoney(M.reward,'Coconuts delivered');M=null}
 else if(M.type==='race'&&near(90)){M.i++;tone(990,.12,'square',.04);if(M.i>=M.cps.length){const b=(M.t/60|0)*25;addMoney(1000+b,'Race won'+(b?' + time bonus':''));msg('RACE WON',150);M=null}else{M.x=M.cps[M.i].x;M.y=M.cps[M.i].y;M.text=`Street race! Checkpoint ${M.i+1} of ${M.cps.length}.`}}
 else if(M.type==='fare'){if(!P.inV||(P.inV.type!=='bus'&&!P.duty)){endMission();return}
  if(M.stage===0){if(M.ped.st==='dead'){endMission('Your passenger is… not coming.');return}if(near(90)&&Math.abs(P.inV.sp)<1.6){removePed(M.ped);const r=roadPoint(800,2400);const d=dist(r.x,r.y,P.x,P.y);M.stage=1;M.x=r.x;M.y=r.y;M.t=(d/2.6+600)|0;M.reward=60+(d/14|0);M.text=`Drop them off on ${r.name}.`;tone(700,.1,'triangle',.04)}}
  else if(near(90)&&Math.abs(P.inV.sp)<1.8){const bonus=Math.max(0,(M.t/30)|0);M.fares++;addMoney(Math.round((M.reward+bonus)*fareK()),`Fare ${M.fares}${bonus?' + speed tip':''}`);startFare()}}}
/* ---- GPS: turn-by-turn route over the road tiles ---- */
const GPS={path:null,key:'',cool:0,last:'',warn:-1,el:null,mesh:null};
function gpsRoadTile(x,y){const isR=t=>t===ROAD||t===WALK,x0=x/T|0,y0=y/T|0;for(let r=0;r<10;r++){let best=-1,bd=1e9;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const tx=x0+i,ty=y0+j;if(tx<0||ty<0||tx>=MW||ty>=MH)continue;if(isR(map[ty*MW+tx])){const d=i*i+j*j;if(d<bd){bd=d;best=ty*MW+tx}}}if(best>=0)return best}return -1}
function gpsFind(sx,sy,gx,gy){const s=gpsRoadTile(sx,sy),g=gpsRoadTile(gx,gy);if(s<0||g<0)return null;const n=MW*MH,gs=new Float32Array(n).fill(1e9),came=new Int32Array(n).fill(-1),done=new Uint8Array(n);
 const hi=[],hf=[];const push=(i,f)=>{hi.push(i);hf.push(f);let k=hi.length-1;while(k>0){const p=(k-1)>>1;if(hf[p]<=hf[k])break;[hi[p],hi[k]]=[hi[k],hi[p]];[hf[p],hf[k]]=[hf[k],hf[p]];k=p}};
 const pop=()=>{const top=hi[0],li=hi.pop(),lf=hf.pop();if(hi.length){hi[0]=li;hf[0]=lf;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<hi.length&&hf[l]<hf[m])m=l;if(r<hi.length&&hf[r]<hf[m])m=r;if(m===k)break;[hi[m],hi[k]]=[hi[k],hi[m]];[hf[m],hf[k]]=[hf[k],hf[m]];k=m}}return top};
 const gx0=g%MW,gy0=g/MW|0,H=i=>Math.hypot(i%MW-gx0,(i/MW|0)-gy0);gs[s]=0;push(s,H(s));let it=0;
 while(hi.length&&it++<160000){const c=pop();if(c===g)break;if(done[c])continue;done[c]=1;const cx=c%MW,cy=c/MW|0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const tx=cx+i,ty=cy+j;if(tx<0||ty<0||tx>=MW||ty>=MH)continue;const k=ty*MW+tx,t=map[k];if(t!==ROAD&&t!==WALK)continue;if(i&&j&&(map[cy*MW+tx]!==ROAD||map[ty*MW+cx]!==ROAD))continue;
   const w=(i&&j?1.414:1)*(t===WALK?3:1),ng=gs[c]+w;if(ng<gs[k]){gs[k]=ng;came[k]=c;push(k,ng+H(k))}}}
 if(came[g]<0&&g!==s)return null;const tiles=[];for(let c=g;c>=0;c=came[c]){tiles.push(c);if(c===s)break}tiles.reverse();
 const pts=tiles.map(c=>[(c%MW)*T+16,(c/MW|0)*T+16]);
 // smooth (chaikin-ish average) then simplify
 for(let r=0;r<3;r++)for(let i=1;i<pts.length-1;i++){pts[i]=[(pts[i-1][0]+pts[i][0]*2+pts[i+1][0])/4,(pts[i-1][1]+pts[i][1]*2+pts[i+1][1])/4]}
 const out=[pts[0]];for(let i=1;i<pts.length;i++){const l=out[out.length-1];if(dist(l[0],l[1],pts[i][0],pts[i][1])>=24||i===pts.length-1)out.push(pts[i])}
 out.push([gx,gy]);return out}
function streetAt(x,y){let best='',bd=60;for(const r of rasters){if(r.t!==ROAD&&r.t!==WALK)continue;for(let i=0;i<r.pts.length;i++){const d=dist(r.pts[i][0],r.pts[i][1],x,y)-r.w/2;if(d<bd){bd=d;best=r.name}}}return best}
function gpsFmt(d){return d<1000?`${Math.round(d/10)*10} m`:`${(d/1000).toFixed(1)} km`}
function gpsUI(){if(GPS.el)return;const e=document.createElement('div');e.id='gps';e.style.cssText='position:fixed;top:74px;left:50%;transform:translateX(-50%);z-index:30;display:none;align-items:center;gap:14px;padding:10px 18px 10px 12px;border-radius:14px;background:rgba(12,16,24,.78);backdrop-filter:blur(6px);color:#fff;font:600 17px system-ui,sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.35);border:1px solid rgba(255,190,60,.45);pointer-events:none;min-width:260px';
 e.innerHTML='<div id="gpsArr" style="width:46px;height:46px;border-radius:10px;background:#ffb000;display:flex;align-items:center;justify-content:center"><svg width="30" height="30" viewBox="0 0 24 24" style="transition:transform .25s"><path d="M12 2 L20 13 H15 V22 H9 V13 H4 Z" fill="#111"/></svg></div><div><div id="gpsMain" style="font-size:19px"></div><div id="gpsSub" style="font:500 13px system-ui;opacity:.75;margin-top:2px"></div></div>';document.body.appendChild(e);GPS.el=e;
 const sh=new THREE.Shape();sh.moveTo(9,0);sh.lineTo(-4,8);sh.lineTo(-1,0);sh.lineTo(-4,-8);sh.closePath();const geo=new THREE.ShapeGeometry(sh);geo.rotateX(-Math.PI/2);
 const m=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:'#ffb000',transparent:true,opacity:.85,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}),28);m.count=0;m.frustumCulled=false;m.renderOrder=3;scene.add(m);GPS.mesh=m}
const _gd=new THREE.Object3D();
function gpsTick(){gpsUI();const v=P.inV,on=v&&M&&!P.inside&&!VT[v.type].boat&&M.type!=='island';if(!on){GPS.el.style.display='none';GPS.mesh.count=0;GPS.path=null;GPS.key='';return}
 const px=v.x,py=v.y,key=`${M.type}|${M.stage}|${M.x|0}|${M.y|0}`;GPS.cool--;
 let near=1e9,ni=0;if(GPS.path)for(let i=0;i<GPS.path.length;i++){const d=dist(GPS.path[i][0],GPS.path[i][1],px,py);if(d<near){near=d;ni=i}}
 if(key!==GPS.key||(near>110&&GPS.cool<=0)){GPS.path=gpsFind(px,py,M.x,M.y);GPS.key=key;GPS.cool=40;GPS.warn=-1;ni=0}
 const pth=GPS.path,left=dist(px,py,M.x,M.y);GPS.el.style.display='flex';
 const main=$('gpsMain'),sub=$('gpsSub'),arr=$('gpsArr');
 const goal=M.type==='fare'?(M.stage===0?'Pick up passenger':'Drop-off'):M.type==='deliver'?'Delivery':M.type==='race'?'Checkpoint':'Destination';
 if(!pth){main.textContent=`${goal} · ${gpsFmt(left)}`;sub.textContent='Head for the marker';const a=Math.atan2(M.y-py,M.x-px)-v.a;arr.firstChild.style.transform=`rotate(${a*180/Math.PI+90}deg)`;GPS.mesh.count=0;return}
 // remaining length and next turn
 let rem=0;for(let i=ni+1;i<pth.length;i++)rem+=dist(pth[i-1][0],pth[i-1][1],pth[i][0],pth[i][1]);
 let turn=null,acc=dist(px,py,pth[ni][0],pth[ni][1]);
 for(let i=ni+1;i<pth.length-2;i++){acc+=dist(pth[i-1][0],pth[i-1][1],pth[i][0],pth[i][1]);const a0=Math.atan2(pth[i][1]-pth[Math.max(ni,i-3)][1],pth[i][0]-pth[Math.max(ni,i-3)][0]),j=Math.min(pth.length-1,i+3),a1=Math.atan2(pth[j][1]-pth[i][1],pth[j][0]-pth[i][0]);let da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
  if(Math.abs(da)>.6){turn={d:acc,da,x:pth[j][0],y:pth[j][1]};break}if(acc>1600)break}
 if(left<160){main.textContent=M.type==='fare'&&M.stage===0?'Passenger here: pull up and stop':'Arriving: pull over and stop';sub.textContent=goal;arr.firstChild.style.transform='rotate(0deg)';arr.style.background='#4cd964'}
 else if(turn&&turn.d<1500){let st=streetAt(turn.x,turn.y);if(st==='Side soi')st='the side soi';else if(/^(Jomtien|Na Jomtien) soi$/.test(st))st='the '+st;const dir=turn.da>0?'right':'left',sharp=Math.abs(turn.da)>2.2?'U-turn':Math.abs(turn.da)>1.15?`Turn ${dir}`:`Bear ${dir}`;main.textContent=`${sharp}${st&&st!==streetName?' onto '+st:''}`;sub.textContent=`in ${gpsFmt(turn.d)} · ${goal} ${gpsFmt(rem)}`;arr.firstChild.style.transform=`rotate(${Math.max(-150,Math.min(150,turn.da*180/Math.PI))}deg)`;arr.style.background=turn.d<120?'#ffd84f':'#ffb000';
  const id=(turn.x|0)+'_'+(turn.y|0);if(turn.d<130&&GPS.warn!==id){GPS.warn=id;if(typeof tone==='function')tone(880,.09,'sine',.035)}}
 else{main.textContent=`Continue${streetName?' on '+streetName:''}`;sub.textContent=`${goal} ${gpsFmt(rem)}`;arr.firstChild.style.transform='rotate(0deg)';arr.style.background='#ffb000'}
 // 3D chevrons along the road ahead
 let c=0,carry=30,pulse=.75+.25*Math.sin(frame*.15);GPS.mesh.material.opacity=pulse;
 for(let i=Math.max(1,ni);i<pth.length&&c<28;i++){const[ax,ay]=pth[i-1],[bx,by]=pth[i],l=dist(ax,ay,bx,by);let s0=carry;while(s0<l&&c<28){const t=s0/l,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;if(dist(x,y,px,py)>26){_gd.position.set(x,hAt(x,y)+1.4,y);_gd.rotation.set(0,-Math.atan2(by-ay,bx-ax),0);_gd.scale.setScalar(1.7);_gd.updateMatrix();GPS.mesh.setMatrixAt(c++,_gd.matrix)}s0+=38}carry=s0-l}
 GPS.mesh.count=c;GPS.mesh.instanceMatrix.needsUpdate=true}
function removePed(p){const i=peds.indexOf(p);if(i>=0)peds.splice(i,1)}

