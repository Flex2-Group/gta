/* ================= 3D sync ================= */
const vehMesh=new Map(),pedMesh=new Map(),pickMesh=new Map();
let playerMesh=null;
const particles=(()=>{const n=500,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));const p=new THREE.Points(g,new THREE.PointsMaterial({size:7,vertexColors:true,transparent:true,opacity:.9,depthWrite:false}));p.frustumCulled=false;scene.add(p);return p})();
const bloodPool=[],bloodGeo=new THREE.CircleGeometry(1,12).rotateX(-Math.PI/2),bloodMat=new THREE.MeshBasicMaterial({color:'#6e0b12',transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
for(let i=0;i<80;i++){const m=new THREE.Mesh(bloodGeo,bloodMat);m.visible=false;scene.add(m);bloodPool.push(m)}
const skidMesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(6,3).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#161616',transparent:true,opacity:.35,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),600);skidMesh.count=0;skidMesh.frustumCulled=false;scene.add(skidMesh);
const bulletPool=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1.4,6,4),new THREE.MeshBasicMaterial({color:'#ffe9a0',toneMapped:false}));m.visible=false;scene.add(m);bulletPool.push(m)}
const markerMeshes=[];let beam,beamRing;
const lightPool=[];for(let i=0;i<(LOW?3:6);i++){const l=new THREE.PointLight(0xffc98a,0,200,0);scene.add(l);lightPool.push(l)}
const headSpot=new THREE.SpotLight(0xfff1cf,0,520,.55,.6,0);scene.add(headSpot,headSpot.target);
const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E3=new THREE.Euler(),V3=new THREE.Vector3(),S1=new THREE.Vector3(1,1,1);
function buildMarkers(){
 for(const m of markers){const g=hAt(m.x,m.y),c=new THREE.Mesh(new THREE.CylinderGeometry(24,24,26,24,1,true),new THREE.MeshBasicMaterial({color:m.c,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending}));c.position.set(m.x,g+13,m.y);scene.add(c);
  const l=label(m.label,'#08181c',m.c);l.position.set(m.x,g+48,m.y);scene.add(l);markerMeshes.push(c)}
 beam=new THREE.Mesh(new THREE.CylinderGeometry(12,12,700,16,1,true),new THREE.MeshBasicMaterial({color:'#ff7a5c',transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending}));beam.visible=false;scene.add(beam);
 beamRing=new THREE.Mesh(new THREE.TorusGeometry(46,2.5,8,40).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#ff7a5c',toneMapped:false}));beamRing.visible=false;scene.add(beamRing);
 for(const[n,x,y]of[['Bali Hai Pier',BH.x+200,BH.y-46],['Na Ban Pier',KLP.x-90,KLP.y-40],['Police',LOC.police.x,LOC.police.y],['Hospital',LOC.hospital.x,LOC.hospital.y],['Big Buddha · peace zone',BUDDHA.x,BUDDHA.y+110],['Viewpoint',VIEW.x,VIEW.y]]){const l=label(n,'#10262a','rgba(255,255,255,.85)',.26);l.position.set(x,hAt(x,y)+56,y);scene.add(l)}
}
function animPerson(m,step,moving,st){const u=m.userData;if(u.real){realAnim(m,SDT,st==='dead'?'dead':st==='wave'?'wave':'idle');return}if(st==='dead'){m.rotation.z=Math.PI/2;return}m.rotation.z=0;
 const sn=moving?Math.sin(step):0,a=moving?.6:0;u.lL.rotation.z=sn*a;u.lR.rotation.z=-sn*a;
 u.kL.rotation.z=moving?-Math.max(0,Math.sin(step+1.7))*1.15:0;u.kR.rotation.z=moving?-Math.max(0,Math.sin(step+1.7+Math.PI))*1.15:0;
 u.aL.rotation.z=-sn*a*.75;u.aR.rotation.z=sn*a*.75;u.eL.rotation.z=.25+(moving?Math.max(0,-sn)*.5:0);u.eR.rotation.z=.25+(moving?Math.max(0,sn)*.5:0);
 u.aL.rotation.x=.07;u.aR.rotation.x=st==='wave'?-2.6+Math.sin(frame*.25)*.3:-.07;if(st==='wave')u.eR.rotation.z=.6;
 if(moving)m.position.y+=Math.abs(Math.cos(step))*.45}
let SDT=.016,SDl=performance.now();
function sync(){const _n=performance.now();SDT=Math.min(.1,(_n-SDl)/1000);SDl=_n;
 if(!RB.ld&&started)rbLoad();
 const cx=camera.position.x,cz=camera.position.z,live=new Set(vehs);
 for(const v of vehs){let m=vehMesh.get(v);const far=Math.abs(v.x-cx)>3200||Math.abs(v.y-cz)>3200;if(!m){if(far)continue;m=buildVeh(v);vehMesh.set(v,m);scene.add(m)}
  m.visible=!far;if(far)continue;const boat=VT[v.type].boat;m.rotation.order='YZX';if(boat){m.position.set(v.x,-1+Math.sin(frame*.06+v.x)*1.2,v.y);m.rotation.set(Math.sin(frame*.05+v.y)*.04,-v.a,Math.min(.12,Math.abs(v.sp)*.02))}else{vPose(v);const bk=v.type==='moto'||v.type==='sbike';m.position.set(v.x,v._y,v.y);m.rotation.set(v._rl+(bk&&v.st?v.st*Math.min(.45,Math.abs(v.sp)*.08):0),-v.a,v._pt)}
  if(m.userData.rider)m.userData.rider.visible=!!v.driver;
  if(m.userData.wh){const ud=m.userData,d=-(v.sp||0)/ud.wr,ax=ud.wax||'z';for(const w of ud.wh)w.rotation[ax]+=ax==='x'?-d:d;if(ud.fw)for(const f of ud.fw)f.rotation.y=-(v.st||0)*.5;const nr=Math.abs(v.x-cx)+Math.abs(v.y-cz)<900;if(ud.lod&&ud.nr!==nr){ud.nr=nr;for(const o of ud.lod)o.visible=nr}}
  if(m.userData.lr){const on=(v.driver==='cop'||(v===P.inV&&P.wanted>0)||v.driver==='cop')&&(frame>>3)%2;m.userData.lr.material=on||v.driver!=='cop'?redMat:offMat;m.userData.lb.material=!on||v.driver!=='cop'?blueMat:offMat}
  if(v.wreck&&!m.userData.wrecked){m.userData.wrecked=1;m.traverse(o=>{if(o.isMesh)o.material=charMat})}}
 for(const[v,m]of vehMesh)if(!live.has(v)){scene.remove(m);vehMesh.delete(v)}
 const ppl=[...peds,...cops],liveP=new Set(ppl);
 for(const p of ppl){let m=pedMesh.get(p);const far=Math.abs(p.x-cx)>1800||Math.abs(p.y-cz)>1800;if(!m){if(far)continue;const cop=cops.includes(p);m=cop?makePerson('#6b4a2e','#c69472','#3b2e22',false,true):RB.ok?(p.gang?gangMesh(p):pedReal(p)):makePerson(p.c,p.s,p.pa,p.hat,false);pedMesh.set(p,m);scene.add(m)}
  m.visible=!far;if(far)continue;const g=hAt(p.x,p.y);m.position.set(p.x,p.st==='dead'?g+2:g,p.y);m.rotation.y=-p.a;if(m.userData.real){const d2=(p.x-cx)**2+(p.y-cz)**2;realAnim(m,SDT,p.st,d2>1e6&&(frame+(p.step*7|0))%3);if(p.punch>0)realPose(m,'punch',p.punch,0)}else animPerson(m,p.step,p.st!=='wave',p.st)}
 for(const[p,m]of pedMesh)if(!liveP.has(p)){scene.remove(m);disposePerson(m);pedMesh.delete(p)}
 if(RB.ok&&playerMesh&&!playerMesh.userData.real){scene.remove(playerMesh);disposePerson(playerMesh);playerMesh=null}
 if(!playerMesh){const rl=RB.ok;playerMesh=rl?makeReal({n:RB.av.some(a=>a.n===P.look)?P.look:'Male_Adult_01'}):makePerson('#ff7a5c','#d9a37a','#22324a',false,false,{shorts:true,hair:0,noDress:1});const gun=new THREE.Mesh(box(5,1.6,1),mat('#151515'));if(rl){const h=playerMesh.userData.hand,ws=h.getWorldScale(new THREE.Vector3()).x;gun.scale.setScalar(1/ws);gun.userData.k=1/ws;gun.position.set(6,0,0);h.add(gun)}else{gun.position.set(.6,-3.9,0);gun.rotation.z=-Math.PI/2;playerMesh.userData.eR.add(gun)}playerMesh.userData.gun=gun;if(rl)addAcc(playerMesh,P.acc);scene.add(playerMesh)}
 playerMesh.visible=!P.inV&&!P.dead&&!(CINE&&(CINE.hold||CINE.t<125));if(playerMesh.visible){const g=P.inside?(P.fy||0):hAt(P.x,P.y);playerMesh.position.set(P.x,P.swim?(playerMesh.userData.real?-4.2+Math.sin(frame*.1)*.3:-9):g+(P.jz||0),P.y);playerMesh.rotation.y=-P.a;const PU=playerMesh.userData;if(PU.real){realAnim(playerMesh,SDT,P.swim?'swimA':'walk');playerMesh.rotation.z=P.swim?-1.38:0;if(P.swim){PU.sw=(PU.sw||0)+(P.moving?1:.35)*SDT*60;realPose(playerMesh,'swim',PU.sw)}else if(P.jz>0)realPose(playerMesh,'jump',0,Math.min(1,P.jz/4));if(!P.swim&&(P.punch>0||P.fight)&&!WPN[P.wp].cd)realPose(playerMesh,'punch',P.punch>0?P.punch:10,P.ph?1:0)}else animPerson(playerMesh,P.step,P.moving,'walk');PU.gun.visible=P.wp>0;PU.gun.scale.x=({bat:1.9,knife:.7,machete:1.7,pistol:1,revolver:1.15,smg:1.3,shotgun:1.7,rifle:2,sniper:2.5,lmg:2.2,minigun:2.2}[(WPN[P.wp]||{}).id]||1)*(PU.gun.userData.k||1);if(!PU.real&&P.gun&&(K.Mouse||K.Space||P.cd>0)){playerMesh.userData.aR.rotation.z=1.5;playerMesh.userData.eR.rotation.z=0}else if(!PU.real&&P.punch>0){playerMesh.userData.aR.rotation.z=1.6*(P.punch/10);playerMesh.userData.eR.rotation.z=0}if(P.fight&&!PU.real)guard(playerMesh,frame,P.punch>0?1:0)}
 // pickups
 const liveK=new Set(picks);for(const k of picks){let m=pickMesh.get(k);if(!m){const c=k.k==='cash'?'#3fd46a':k.k==='health'?'#ff4d4d':k.k==='gun'||k.k==='wpn'?(k.w==='minigun'?'#ffd700':'#2a2a2a'):'#c28b2c';m=new THREE.Mesh(k.k==='cash'?box(7,3.4,4.6):box(6,6,6),new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.6,toneMapped:false}));pickMesh.set(k,m);scene.add(m)}
  m.visible=!k.gone;m.position.set(k.x,hAt(k.x,k.y)+7+Math.sin(frame*.08+k.x)*1.5,k.y);m.rotation.y=frame*.04}
 for(const[k,m]of pickMesh)if(!liveK.has(k)){scene.remove(m);pickMesh.delete(k)}
 // particles
 const pp=particles.geometry.attributes.position.array,pc=particles.geometry.attributes.color.array,cc=new THREE.Color();let n=0;
 for(const f of fx){if(n>=500)break;pp[n*3]=f.x;pp[n*3+1]=f.h;pp[n*3+2]=f.y;cc.set(f.c);pc[n*3]=cc.r;pc[n*3+1]=cc.g;pc[n*3+2]=cc.b;n++}
 particles.geometry.setDrawRange(0,n);particles.geometry.attributes.position.needsUpdate=true;particles.geometry.attributes.color.needsUpdate=true;
 for(let i=0;i<bloodPool.length;i++){const d=decals[decals.length-1-i],m=bloodPool[i];if(!d){m.visible=false;continue}m.visible=true;m.position.set(d.x,hAt(d.x,d.y)+.5,d.y);m.scale.setScalar(d.r)}
 let sk=0;for(const s of skids){if(s.l<=0)continue;Q.setFromEuler(E3.set(0,-s.a,0));M4.compose(V3.set(s.x,hAt(s.x,s.y)+.35,s.y),Q,S1);skidMesh.setMatrixAt(sk++,M4)}skidMesh.count=sk;skidMesh.instanceMatrix.needsUpdate=true;
 for(let i=0;i<bulletPool.length;i++){const b=bullets[i],m=bulletPool[i];if(!b){m.visible=false;continue}m.visible=true;m.position.set(b.x,hAt(b.x,b.y)+12,b.y)}
 // mission beam
 if(M&&!(M.type==='fare'&&M.stage===0)){beam.visible=beamRing.visible=true;const g=hAt(M.x,M.y);beam.position.set(M.x,g+350,M.y);beamRing.position.set(M.x,g+3,M.y);beamRing.scale.setScalar(1+Math.sin(frame*.1)*.1)}else beam.visible=beamRing.visible=false;
 for(const c of markerMeshes)c.scale.y=1+Math.sin(frame*.08)*.15;
}

