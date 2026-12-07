/* ================= sky, light and camera ================= */
const cA=new THREE.Color(),cB=new THREE.Color();
const SK={dayTop:new THREE.Color('#2f86d8'),dayHor:new THREE.Color('#c8e6f2'),nightTop:new THREE.Color('#03061a'),nightHor:new THREE.Color('#121c3a'),setHor:new THREE.Color('#ff8e55'),setTop:new THREE.Color('#41559a'),setCloud:new THREE.Color('#ffae7a'),nightCloud:new THREE.Color('#262c40')};
let litCache=[];
function updateSky(){const h=clock/60%24,dk=darkness()/.64,day=1-dk,set=Math.max(0,1-Math.abs(h-18.2)/1.4)+Math.max(0,1-Math.abs(h-6)/1.1);
 cA.copy(SK.nightTop).lerp(SK.dayTop,day).lerp(SK.setTop,set*.6);cB.copy(SK.nightHor).lerp(SK.dayHor,day).lerp(SK.setHor,set*.85);skyU.top.value.copy(cA);skyU.hor.value.copy(cB);scene.fog.color.copy(cB);
 const ang=(h-6)/12*Math.PI,el=Math.sin(ang),sd=new THREE.Vector3(-Math.cos(ang)*.9,Math.max(.08,el),.35).normalize();const moon=el<0;const ld=moon?new THREE.Vector3(.3,.8,.4).normalize():sd;
 skyU.sunDir.value.copy(sd);skyU.sunCol.value.set(moon?'#000000':set>.3?'#ffb070':'#fff2d0');skyU.moonDir.value.set(Math.cos(ang)*.7,Math.max(.25,-el*.9+.2),-.45).normalize();skyU.night.value=dk;skyU.time.value=frame/60;
 skyU.cloudCol.value.set('#ffffff').lerp(SK.setCloud,set*.8).lerp(SK.nightCloud,dk);if(grade)grade.uniforms.uTime.value=frame%997;
 if(!P.inside&&frame-envFrame>900){envFrame=frame;refreshEnv()}
 sun.intensity=moon?.25:2.6*Math.min(1,el*2.2+.15);sun.color.set(moon?'#9db4ff':set>.3?'#ffb27a':'#fff0d6');hemi.intensity=.18+.8*day;hemi.color.copy(cA).lerp(new THREE.Color('#ffffff'),.4);
 const tg=P.inV||P;sun.target.position.set(tg.x,0,tg.y);sun.position.set(tg.x+ld.x*1600,ld.y*1600,tg.y+ld.z*1600);
 scene.fog.near=day>.5?1100:500;scene.fog.far=day>.5?5600:3400;
 U.night.value=clamp((dk-.25)/.6,0,1);const nf=U.night.value;
 lampBulbMat.color.setRGB(.35+2.6*nf,.33+2.2*nf,.3+1.4*nf);strMat.color.setScalar(.6+1.8*nf);
 headMat.emissiveIntensity=.2+2.4*nf;tailMat.emissiveIntensity=.4+1.6*nf;
 for(const m of signMats){if(m.isLetters){m.emissiveIntensity=nf*1.6}else m.color.setScalar(1+1.4*nf)}
 waterMat.envMapIntensity=.25+.55*day;renderer.toneMappingExposure=1.0+nf*.2;
 if(bloom){bloom.strength=.2+.45*nf;bloom.threshold=.92-.1*nf}
 // pooled lights near the player at night
 if(frame%15===0){litCache=nf>.05?[...lamps.map(l=>({x:l.hx||l.x,y:l.hy||l.y,c:0xffc98a})),...signs.map(s=>({x:s.x,y:s.y,c:new THREE.Color(s.c).getHex()}))].map(o=>(o.d=dist(o.x,o.y,tg.x,tg.y),o)).sort((a,b)=>a.d-b.d).slice(0,lightPool.length):[]}
 lightPool.forEach((l,i)=>{const o=litCache[i];if(!o||nf<.05){l.intensity=0;return}l.position.set(o.x,hAt(o.x,o.y)+40,o.y);l.color.setHex(o.c);l.intensity=1.2*nf});
 if(P.inV&&!VT[P.inV.type].boat&&nf>.05){const v=P.inV,c=Math.cos(v.a),s=Math.sin(v.a),g=hAt(v.x,v.y);headSpot.position.set(v.x+c*v.w/2,g+12,v.y+s*v.w/2);headSpot.target.position.set(v.x+c*300,g,v.y+s*300);headSpot.intensity=4*nf}else headSpot.intensity=0;
 sky.visible=!P.inside;
 if(P.inside){const R=ROOM[P.inside.type],club=P.inside.type==='club',gogo=P.inside.type==='gogo'||club;scene.fog.near=3000;scene.fog.far=9000;hemi.intensity=gogo?.35:.75;hemi.color.set(gogo?'#b58cff':'#fff1d6');hemi.groundColor.set(gogo?'#3a1030':'#6a5a40');sun.intensity=0;renderer.toneMappingExposure=gogo?1.15:1.05;if(P.inside.type==='seven'){hemi.intensity=.5;hemi.color.set('#f2f8ff');hemi.groundColor.set('#9aa0a6');renderer.toneMappingExposure=.78}
  if(bloom){bloom.strength=gogo?.55:.3;bloom.threshold=gogo?.82:.9}
  lightPool.forEach((l,i)=>{const o=R.lights[i];if(!o){l.intensity=0;return}l.position.set(R.ox+o[0],o[1],R.oz+o[2]);l.color.set(o[3]);l.distance=gogo?190:170;l.intensity=gogo?(1.5+Math.sin(frame*.08+i*1.7)*.7):1.5;if(gogo&&i<3)l.color.setHSL(((frame*.002)+i*.33)%1,.85,.6)});
  if(gogo){headSpot.position.set(R.ox+15,R.h-4,R.oz);headSpot.target.position.set(R.ox+15+Math.sin(frame*.01)*60,8,R.oz);headSpot.color.set('#ffd6f5');headSpot.intensity=3.5;headSpot.angle=.45;const ph=frame%(club?300:420),strobe=(ph<(club?100:70)||(club&&IN&&IN.drop>0&&(frame>>5)%2))&&(frame>>1)%3===0;if(strobe){hemi.intensity=2.4;hemi.color.set('#ffffff');headSpot.intensity=9;headSpot.color.set('#ffffff')}}else if(P.inside.type==='muay'){headSpot.position.set(R.ox+20,R.h-4,R.oz);headSpot.target.position.set(R.ox+20,10,R.oz);headSpot.color.set('#ffffff');headSpot.intensity=2.4;headSpot.angle=.5}else headSpot.intensity=0}
 else{hemi.groundColor.set('#5b5040');headSpot.color.set('#fff1cf');headSpot.angle=.55;lightPool.forEach(l=>l.distance=200)}
}
const camPos=new THREE.Vector3(P.x,60,P.y+120),look=new THREE.Vector3();
function updateCam(){if(fpvCam())return;if(CINE&&cineCam())return;const tg=P.inV||P,g=P.inside?0:(P.inV&&P.inV._y!==undefined?P.inV._y:hAt(tg.x,tg.y)),boat=P.inV&&VT[P.inV.type].boat,sp=P.inV?Math.abs(P.inV.sp):0;
 if(P.inV&&frame-lastLook>80){camYaw+=angDiff(P.inV.a,camYaw)*(.035+sp*.008);camPitch+=(.26-camPitch)*.03}
 let d=(P.inV?(boat?125:P.inV.type==='bus'?118:96)+sp*7:62)*CAMZ;const hgt=P.inV?(P.inV.type==='bus'?30:22):17,base=(boat?-1:g)+hgt;
 const ox=-Math.cos(camYaw)*Math.cos(camPitch),oz=-Math.sin(camYaw)*Math.cos(camPitch),oy=Math.sin(camPitch);
 let lim=1;for(let k=1;k<=14;k++){const f=k/14,x=tg.x+ox*d*f,z=tg.y+oz*d*f,y=base+oy*d*f;if(x<0||z<0||x>=W||z>=H)break;const ti=(z/T|0)*MW+(x/T|0);if(map[ti]===BLD&&bTop[ti]>y){lim=Math.max(.18,(k-1.4)/14);break}}
 d*=lim;if(P.inside)d=44;const want=V3.set(tg.x+ox*d,base+oy*d,tg.y+oz*d);want.y=Math.max(want.y,P.inside?6:hAt(want.x,want.z)+6,2);if(P.inside){const R=ROOM[P.inside.type];want.x=clamp(want.x,R.ox-R.hw+6,R.ox+R.hw-6);want.z=clamp(want.z,R.oz-R.hd+6,R.oz+R.hd-6);want.y=Math.min(want.y,R.h-6)}
 camPos.lerp(want,lim<1?.35:.16);camera.position.copy(camPos);
 if(shake>0){camera.position.x+=rnd(-shake,shake)*.5;camera.position.y+=rnd(-shake,shake)*.5;shake*=.88;if(shake<.2)shake=0}
 look.set(tg.x,base,tg.y);camera.lookAt(look);{const dk=drunkK();if(dk)camera.rotateZ(Math.sin(frame*.025)*dk*.14)}
 const fov=62+sp*1.6+(P.fx.shroom>0?Math.sin(frame*.03)*9:0);if(P.fx.ice>0){camera.position.x+=rnd(-.35,.35);camera.position.y+=rnd(-.35,.35)}camera.fov+=(fov-camera.fov)*.06;camera.updateProjectionMatrix();
 sky.position.copy(camera.position);
 wn.offset.x=frame*.00035;wn.offset.y=frame*.0002;wn2.offset.x=-frame*.00022;wn2.offset.y=frame*.00031}

