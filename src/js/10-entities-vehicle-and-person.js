/* ================= entities: vehicle and person models ================= */
const GEO={},MAT={};
const box=(w,h,d)=>{const k=w+'|'+h+'|'+d;return GEO[k]||(GEO[k]=new THREE.BoxGeometry(w,h,d))};
const mat=(c,o={})=>{const k=c+JSON.stringify(o);return MAT[k]||(MAT[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.1},o)))};
const headMat=new THREE.MeshStandardMaterial({color:'#fff6d0',emissive:'#fff2c0',emissiveIntensity:.2,toneMapped:false}),tailMat=new THREE.MeshStandardMaterial({color:'#8a1010',emissive:'#ff2020',emissiveIntensity:.4,toneMapped:false});
const redMat=new THREE.MeshBasicMaterial({color:'#ff2a2a',toneMapped:false}),blueMat=new THREE.MeshBasicMaterial({color:'#2a5bff',toneMapped:false}),offMat=new THREE.MeshStandardMaterial({color:'#333'});
const charMat=new THREE.MeshStandardMaterial({color:'#1d1b1a',roughness:1});
function part(g,m,x,y,z,parent,cast=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;parent.add(o);return o}
const VM={glass:new THREE.MeshPhysicalMaterial({color:'#0a1420',metalness:.15,roughness:.02,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.4,transparent:true,opacity:.72,specularIntensity:1}),
 rubber:new THREE.MeshPhysicalMaterial({color:'#121212',roughness:.88,sheen:.4,sheenColor:new THREE.Color('#333'),sheenRoughness:.6}),chrome:new THREE.MeshStandardMaterial({color:'#e6e9ee',metalness:1,roughness:.07,envMapIntensity:1.8}),
 trim:new THREE.MeshPhysicalMaterial({color:'#17181b',roughness:.45,metalness:.25,clearcoat:.4,clearcoatRoughness:.3}),white:new THREE.MeshStandardMaterial({color:'#f1f1ee',roughness:.45}),
 seat:new THREE.MeshStandardMaterial({color:'#4a3326',roughness:.8}),wood:new THREE.MeshStandardMaterial({color:'#b88a5a',roughness:.75}),
 stripe:new THREE.MeshStandardMaterial({color:'#2348a8',roughness:.4}),canopy:new THREE.MeshStandardMaterial({color:'#1f5f6b',roughness:.6}),
 amber:new THREE.MeshStandardMaterial({color:'#ffb347',emissive:'#ff9a1f',emissiveIntensity:.8,toneMapped:false}),head:headMat,tail:tailMat};
const paintMats={};const PAINT_SH=(sh,stripe,grime)=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;float ph(vec3 p){return fract(sin(dot(floor(p),vec3(127.1,311.7,74.7)))*43758.5453);}')
 .replace('#include <color_fragment>',`#include <color_fragment>
 float fl=ph(vOP*9.);diffuseColor.rgb*=.93+.14*fl;
 ${stripe?'float sz=abs(vOP.z);if(sz>.7&&sz<2.3&&vOP.y>7.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.9,.86),.9);':''}
 float gr=1.-smoothstep(1.2,${grime?'7.':'5.'},vOP.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.14,.12),gr*${grime?'.55':'.32'});`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.85,gr)*(.85+.3*fl);')
 .replace('#include <clearcoat_normal_fragment_begin>','#include <clearcoat_normal_fragment_begin>')};
const paint=(c,stripe,grime)=>{const k=c+(stripe?'s':'')+(grime?'g':'');return paintMats[k]||(paintMats[k]=(()=>{const m=new THREE.MeshPhysicalMaterial({color:c,metalness:.62,roughness:.3,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.55,iridescence:stripe?.15:0,iridescenceIOR:1.4});m.onBeforeCompile=sh=>PAINT_SH(sh,stripe,grime);m.customProgramCacheKey=()=>'pnt'+(stripe?1:0)+(grime?1:0);return m})())};
function poly(pts){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);s.closePath();return s}
function profShape(top,axles,yb,r){const s=new THREE.Shape(),R=r+.9;s.moveTo(top[0][0],top[0][1]);for(let i=1;i<top.length;i++)s.lineTo(top[i][0],top[i][1]);for(const ax of axles){s.lineTo(ax+R,yb);s.absarc(ax,r,R,0,Math.PI,false);s.lineTo(ax-R,yb)}s.closePath();return s}
function ext(shape,depth,bev=.9){const d=Math.max(.2,depth-bev*2);return new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev*.8,bevelSegments:2,curveSegments:10}).translate(0,0,-d/2)}
function pillar(k,key,x0,y0,x1,y1,z,w){const len=Math.hypot(x1-x0,y1-y0);k.add(key,new THREE.BoxGeometry(w,len,.9),(x0+x1)/2,(y0+y1)/2,z,0,0,Math.atan2(-(x1-x0),y1-y0))}
function wheelK(k,x,z,r,w,side,spokes=true){k.add('rubber',new THREE.CylinderGeometry(r,r,w,20),x,r,z,Math.PI/2);
 const sides=side?[side]:[-1,1];for(const sd of sides){const oz=z+sd*(w/2-.15);k.add('chrome',new THREE.CylinderGeometry(r*.62,r*.62,.5,16),x,r,oz,Math.PI/2);k.add('trim',new THREE.CylinderGeometry(r*.2,r*.2,.7,8),x,r,oz+sd*.15,Math.PI/2);
  if(spokes)for(let i=0;i<5;i++)k.add('trim',new THREE.BoxGeometry(r*.9,.35,.3),x,r,oz+sd*.3,0,0,i/5*Math.PI)}}
function carKit(k,L,Wd,kind){const s=L/40,r=4.4,ax=[12.6*s,-12.6*s],X=a=>a.map(p=>[p[0]*s,p[1]]);
 k.add('paint',ext(profShape(X([[-19.8,3.2],[-20.6,6],[-20.3,9.6],[-19,11.6],[-11,12.2],[9,12.2],[18.6,10.6],[20.4,9],[20.6,5.5],[19.8,3.2]]),ax,3.2,r),Wd,1));
 k.add('glass',ext(poly(X([[-12,12],[-7,18.6],[3.5,18.8],[9.5,12]])),Wd*.84,.5));
 k.add('paint',ext(poly(X([[-7.6,18.3],[-6.8,19.5],[3.4,19.7],[4.4,18.3]])),Wd*.88,.5));
 for(const z of[-1,1]){const zz=z*Wd*.42;pillar(k,'paint',9.6*s,12,3.8*s,18.9,zz,1.3);pillar(k,'paint',-12.2*s,12,-7*s,18.9,zz,2.6);k.add('paint',new THREE.BoxGeometry(1.3,6.8,.8),-1.6*s,15.5,zz);
  k.add('paint',new THREE.BoxGeometry(1.8,1.3,2.2),8*s,13.1,z*(Wd/2+.9));k.add('trim',new THREE.BoxGeometry(.6,.6,1.2),8*s,12.4,z*(Wd/2+.2));
  k.add('trim',new THREE.BoxGeometry(.25,7.4,.2),-1.6*s,7.8,z*(Wd/2+.03));k.add('trim',new THREE.BoxGeometry(.25,7,.2),5.8*s,7.8,z*(Wd/2+.03));
  k.add('chrome',new THREE.BoxGeometry(1.6,.45,.3),-4.2*s,10.5,z*(Wd/2+.12));k.add('chrome',new THREE.BoxGeometry(1.6,.45,.3),3.4*s,10.5,z*(Wd/2+.12));
  k.add('trim',new THREE.BoxGeometry(L*.32,1.1,.4),0,3.9,z*(Wd/2+.05));
  k.add('head',new THREE.BoxGeometry(.8,1.7,3.6),L/2+.15,9.1,z*Wd*.32);k.add('amber',new THREE.BoxGeometry(.7,.8,1.4),L/2+.2,7.6,z*Wd*.4);k.add('tail',new THREE.BoxGeometry(.8,1.9,4),-L/2-.25,9.5,z*Wd*.33);
  for(const x of ax)wheelK(k,x,z*(Wd/2-1.7),r,3.2,z)}
 k.add('trim',new THREE.BoxGeometry(1.8,2.6,Wd*.98),L/2+.3,4.8,0);k.add('trim',new THREE.BoxGeometry(1.8,2.6,Wd*.98),-L/2-.3,4.8,0);
 k.add('trim',new THREE.BoxGeometry(.6,2.2,Wd*.46),L/2+.55,8.3,0);for(let i=0;i<3;i++)k.add('chrome',new THREE.BoxGeometry(.3,.3,Wd*.44),L/2+.9,7.6+i*.7,0);
 k.add('white',new THREE.BoxGeometry(.3,1.6,4.4),L/2+1.25,5,0);k.add('white',new THREE.BoxGeometry(.3,1.6,4.4),-L/2-1.25,5.4,0);k.add('chrome',new THREE.CylinderGeometry(.5,.5,2,8),-L/2-.6,3.4,Wd*.3,0,0,Math.PI/2);
 if(kind==='police'){k.add('trim',new THREE.BoxGeometry(3,1,Wd*.74),-1.6*s,20.2,0);k.add('stripe',new THREE.BoxGeometry(L*.8,1.3,Wd+.3),0,10.6,0);k.add('trim',new THREE.BoxGeometry(1.2,4,Wd*1.02),L/2+1.4,5.2,0)}}
function pickupKit(k,L,Wd,cabOnly){const s=L/42,r=4.6,ax=[13.6*s,-13.2*s],X=a=>a.map(p=>[p[0]*s,p[1]]);
 k.add('paint',ext(profShape(X([[-20.8,3.6],[-21,10.8],[-6.8,10.8],[-6.8,12.6],[7,12.6],[19,11.2],[20.8,9.4],[21,5.8],[20.2,3.6]]),ax,3.6,r),Wd,1));
 k.add('glass',ext(poly(X([[-6.6,12.4],[-6,19],[2.5,19.2],[7.4,12.4]])),Wd*.84,.5));
 k.add('paint',ext(poly(X([[-6.8,18.6],[-6.3,19.8],[2.4,20],[3.4,18.6]])),Wd*.88,.5));
 for(const z of[-1,1]){const zz=z*Wd*.42;pillar(k,'paint',7.6*s,12.4,2.8*s,19.2,zz,1.3);k.add('paint',new THREE.BoxGeometry(1.8,7,.8),-6.2*s,15.8,zz);
  k.add('paint',new THREE.BoxGeometry(14.2*s,3,1),-13.9*s,12.3,z*(Wd/2-.5));k.add('chrome',new THREE.BoxGeometry(14.2*s,.4,1.1),-13.9*s,13.9,z*(Wd/2-.5));
  k.add('paint',new THREE.BoxGeometry(1.8,1.3,2.2),6.6*s,13.4,z*(Wd/2+.9));k.add('trim',new THREE.BoxGeometry(.25,7.4,.2),-.6*s,8.2,z*(Wd/2+.03));
  k.add('head',new THREE.BoxGeometry(.8,1.9,3.6),L/2+.15,9.4,z*Wd*.32);k.add('tail',new THREE.BoxGeometry(.8,3.4,1.8),-L/2-.25,12,z*(Wd/2-1.2));
  for(const x of ax)wheelK(k,x,z*(Wd/2-1.7),r,3.4,z)}
 k.add('paint',new THREE.BoxGeometry(1,3,Wd),-20.5*s,12.3,0);k.add('trim',new THREE.BoxGeometry(13.6*s,.3,Wd-2),-13.9*s,11,0);
 k.add('chrome',new THREE.BoxGeometry(1.8,2.6,Wd),L/2+.3,5,0);k.add('trim',new THREE.BoxGeometry(1.8,2.6,Wd),-L/2-.3,5,0);k.add('chrome',new THREE.BoxGeometry(.6,3,Wd*.5),L/2+.55,8.6,0);
 k.add('white',new THREE.BoxGeometry(.3,1.6,4.4),L/2+1.25,5.2,0);k.add('white',new THREE.BoxGeometry(.3,1.6,4.4),-L/2-1.25,5.2,0)}
function busKit(k,L,Wd){const r=4.6,ax=[15,-13];
 k.add('paint',ext(profShape([[-22.6,3.8],[-23,10.8],[3,10.8],[3,12.6],[10,12.6],[20.8,11.2],[22.8,9.4],[23,5.8],[22.2,3.8]],ax,3.8,r),Wd,1));
 k.add('glass',ext(poly([[3.4,12.4],[4,20],[9.4,20.2],[12.6,12.4]]),Wd*.84,.5));k.add('paint',ext(poly([[3.2,19.6],[3.6,20.8],[9.4,21],[10.4,19.6]]),Wd*.88,.5));
 k.add('paint',new THREE.BoxGeometry(33,1.6,Wd+1.2),-6.5,26.6,0);k.add('white',new THREE.BoxGeometry(33.4,1,Wd+1.6),-6.5,25.6,0);k.add('white',new THREE.BoxGeometry(6,4,1),-6.5,29.4,0);
 k.add('wood',new THREE.BoxGeometry(25,.4,Wd-2),-10,11.1,0);k.add('trim',new THREE.BoxGeometry(2.6,1,Wd*.8),-24.2,6,0);
 for(const z of[-1,1]){const zz=z*(Wd/2-.5);k.add('paint',new THREE.BoxGeometry(25.4,4.6,1),-10,13.1,zz);k.add('chrome',new THREE.BoxGeometry(25.4,.4,1.1),-10,15.5,zz);
  for(const x of[-22.5,-10,2.4])k.add('chrome',new THREE.CylinderGeometry(.45,.45,15,8),x,18.3,z*(Wd/2-.6));
  for(const y of[18.4,21.4])k.add('chrome',new THREE.CylinderGeometry(.32,.32,25,6),-10,y,z*(Wd/2-.4),0,0,Math.PI/2);
  k.add('seat',new THREE.BoxGeometry(23,1.4,3.6),-10,14,z*(Wd/2-3));k.add('seat',new THREE.BoxGeometry(23,3.4,.8),-10,16.6,z*(Wd/2-1.4));
  pillar(k,'paint',12.8,12.4,9.2,20.2,z*Wd*.42,1.3);k.add('paint',new THREE.BoxGeometry(1.8,1.3,2.2),11,13.6,z*(Wd/2+.9));
  k.add('head',new THREE.BoxGeometry(.8,1.9,3.6),L/2+.15,9.4,z*Wd*.32);k.add('tail',new THREE.BoxGeometry(.8,2.6,1.8),-L/2-.3,9.4,z*(Wd/2-1.4));k.add('amber',new THREE.BoxGeometry(1,1,1),-22.6,26.6,z*(Wd/2+.2));k.add('amber',new THREE.BoxGeometry(1,1,1),9.6,26.6,z*(Wd/2+.2));
  for(const x of ax)wheelK(k,x,z*(Wd/2-1.8),r,3.4,z)}
 k.add('chrome',new THREE.CylinderGeometry(.35,.35,Wd*.7,6),-23,19,0,Math.PI/2);
 k.add('chrome',new THREE.BoxGeometry(1.8,2.6,Wd),L/2+.3,5,0);k.add('trim',new THREE.BoxGeometry(.6,3,Wd*.5),L/2+.55,8.6,0);k.add('white',new THREE.BoxGeometry(.3,1.6,4.4),L/2+1.25,5.2,0)}
function tukKit(k,L,Wd){
 k.add('paint',ext(poly([[-14.6,4.4],[-15.2,11],[-13.8,12.4],[1.6,12.4],[3.6,9],[3.4,4.4]]),Wd*.7,.8));
 k.add('paint',ext(poly([[3,4.4],[3,11.4],[8.6,13.6],[13.6,12.4],[14.6,7.4],[13.6,4.4]]),Wd*.5,.8));
 k.add('canopy',ext(poly([[-15.6,23],[-15.6,24.8],[-8,25.8],[6,25.8],[12.8,24.2],[12.8,22.8],[6,23.8],[-8,24]]),Wd*1.04,.6));
 for(const z of[-1,1]){for(const x of[-14.6,3.2])k.add('chrome',new THREE.CylinderGeometry(.4,.4,11.6,6),x,18.2,z*Wd*.46);k.add('chrome',new THREE.CylinderGeometry(.4,.4,10,6),11.6,18,z*Wd*.24,0,0,.25);
  k.add('chrome',new THREE.BoxGeometry(16,.6,.3),-6,10.2,z*(Wd*.35+.1));k.add('amber',new THREE.BoxGeometry(.8,.8,.8),12.8,23.4,z*Wd*.4);k.add('tail',new THREE.BoxGeometry(.6,1.6,1.6),-15.4,9,z*Wd*.28);
  wheelK(k,-8,z*(Wd/2-1.2),3.8,2.4,z,false)}
 wheelK(k,12,0,3.6,2.2,0,false);
 k.add('seat',new THREE.BoxGeometry(7.4,2,Wd*.66),-8.6,13.4,0);k.add('seat',new THREE.BoxGeometry(1.8,7,Wd*.66),-13,16.6,0);k.add('seat',new THREE.BoxGeometry(4,1.6,Wd*.4),5,13.6,0);
 k.add('glass',new THREE.BoxGeometry(.4,7,Wd*.46),11.6,17.6,0,0,0,.25);k.add('chrome',new THREE.CylinderGeometry(.35,.35,Wd*.5,6),9.6,15.6,0,Math.PI/2);k.add('head',new THREE.BoxGeometry(.8,2.4,3),14.8,10,0)}
function motoKit(k,L,Wd){
 for(const x of[7.8,-7.6]){k.add('rubber',new THREE.TorusGeometry(3,.85,8,20),x,3.8,0);k.add('chrome',new THREE.CylinderGeometry(2.2,2.2,1.2,14),x,3.8,0,Math.PI/2);k.add('trim',new THREE.CylinderGeometry(.7,.7,1.6,8),x,3.8,0,Math.PI/2)}
 k.add('paint',ext(poly([[-9.6,6.2],[-8.8,10],[-2,10.8],[.4,8.2],[.4,5.6],[-6,5.2]]),4.6,.8));
 k.add('paint',ext(poly([[2.4,5],[3.4,13],[5.4,14.2],[6.4,12.4],[5.2,5]]),3.8,.7));
 k.add('trim',new THREE.BoxGeometry(5.6,.9,4.2),2,5.2,0);k.add('trim',ext(poly([[-8.4,10.4],[-8,12.2],[-1.4,12.2],[-.6,10.6]]),3.6,.6));
 k.add('paint',new THREE.BoxGeometry(2.8,1.7,3.2),5.6,14.9,0);k.add('chrome',new THREE.CylinderGeometry(.3,.3,7.4,6),5.3,15.4,0,Math.PI/2);
 for(const z of[-1,1]){k.add('rubber',new THREE.CylinderGeometry(.45,.45,1.6,6),5.3,15.4,z*3.4,Math.PI/2);k.add('chrome',new THREE.CylinderGeometry(.15,.15,3.6,4),5.1,17.4,z*2.6,0,0,.2);k.add('trim',new THREE.BoxGeometry(.4,1,1.6),4.8,19.2,z*2.8)}
 pillar(k,'chrome',7.8,3.8,5.8,13.4,1.1,.5);pillar(k,'chrome',7.8,3.8,5.8,13.4,-1.1,.5);
 k.add('paint',new THREE.BoxGeometry(4.6,.6,2.2),7.4,7.8,0,0,0,-.2);k.add('head',new THREE.BoxGeometry(.8,1.4,2.4),6.6,13.3,0);k.add('tail',new THREE.BoxGeometry(.6,1,2.2),-9.8,9.4,0);
 k.add('chrome',new THREE.CylinderGeometry(.6,.7,6,8),-5,4.6,2.4,0,0,Math.PI/2+.08);k.add('trim',new THREE.BoxGeometry(5,3,1.4),-5.4,5.4,-1.6);k.add('white',new THREE.BoxGeometry(.2,1.4,2.4),-10,7.8,0)}
function hullK(k,L,Wd,depth){const s=new THREE.Shape(),hl=L/2,hw=Wd/2;s.moveTo(hl,0);s.quadraticCurveTo(hl*.4,hw,-hl*.2,hw);s.lineTo(-hl,hw*.92);s.lineTo(-hl,-hw*.92);s.lineTo(-hl*.2,-hw);s.quadraticCurveTo(hl*.4,-hw,hl,0);
 const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.6,bevelSize:.6,bevelSegments:2,curveSegments:12}).rotateX(-Math.PI/2);k.add('paint',g,0,-1,0);
 const g2=new THREE.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:12}).rotateX(-Math.PI/2);k.add('stripe',g2,0,depth*.5-1,0,0,0,0,1.02,1,1.02)}
function boatKit(k,L,Wd){hullK(k,L,Wd,7);
 k.add('wood',new THREE.BoxGeometry(L*.62,.5,Wd*.8),-L*.08,6.4,0);k.add('white',new THREE.BoxGeometry(5,6,Wd*.42),L*.08,9.4,0);k.add('glass',new THREE.BoxGeometry(.4,4.2,Wd*.5),L*.08+3,13.8,0,0,0,-.55);
 k.add('trim',new THREE.CylinderGeometry(1.5,1.5,.4,12),L*.08-2.6,12.8,0,0,0,Math.PI/2-.4);
 for(const x of[-L*.25,-L*.05])k.add('seat',new THREE.BoxGeometry(4,2.4,Wd*.66),x,7.8,0);
 k.add('trim',new THREE.BoxGeometry(3,10,3.4),-L/2-1.4,6,0);k.add('white',new THREE.BoxGeometry(4.4,4,4.2),-L/2-1.8,11.6,0);k.add('trim',new THREE.BoxGeometry(4,4,3),-L/2-3,11.6,8);
 k.add('white',new THREE.BoxGeometry(L*.34,.4,Wd*.86),-L*.16,21,0);for(const x of[-L*.31,-L*.01])for(const z of[-1,1])k.add('chrome',new THREE.CylinderGeometry(.3,.3,14.6,6),x,13.8,z*Wd*.4);
 for(const z of[-1,1])k.add('chrome',new THREE.CylinderGeometry(.25,.25,L*.6,6),-L*.06,9.4,z*(Wd/2-1.2),0,0,Math.PI/2)}
function jetKit(k,L,Wd){hullK(k,L,Wd,4.6);k.add('seat',ext(poly([[-10,5],[-10,7.6],[-1,8.4],[1,5]]),Wd*.46,.6));k.add('paint',ext(poly([[1,4.6],[2,9],[6,8.6],[10,5]]),Wd*.6,.6));
 k.add('chrome',new THREE.CylinderGeometry(.35,.35,Wd*.95,6),2.6,10.4,0,Math.PI/2);k.add('trim',new THREE.BoxGeometry(2,2.2,2.2),-L/2+.4,3.6,0)}
const VGEO={};
function vehGeo(type){if(VGEO[type])return VGEO[type];const d=VT[type],k=new Kit();
 ({car:()=>carKit(k,d.w,d.h,'car'),police:()=>carKit(k,d.w,d.h,'police'),pickup:()=>pickupKit(k,d.w,d.h),bus:()=>busKit(k,d.w,d.h),tuk:()=>tukKit(k,d.w,d.h),moto:()=>motoKit(k,d.w,d.h),boat:()=>boatKit(k,d.w,d.h),jetski:()=>jetKit(k,d.w,d.h),super:()=>{carKit(k,d.w,d.h,'car');k.add('trim',new THREE.BoxGeometry(4,.8,d.h*1.02),-d.w/2+2.5,15.5,0);for(const z of[-1,1])k.add('trim',new THREE.BoxGeometry(1.4,4,.8),-d.w/2+3,13,z*d.h*.3);k.add('trim',new THREE.BoxGeometry(2,1.2,d.h*.98),d.w/2+.8,2.6,0)},sbike:()=>motoKit(k,d.w,d.h),gtuk:()=>tukKit(k,d.w,d.h),cboat:()=>boatKit(k,d.w,d.h)})[type]();
 const out=k.out();if(type==='super')for(const key in out)out[key].scale(1,.86,1);return VGEO[type]=out}
function buildVeh(v){if(v.type==='tuk'||v.type==='gtuk')return tukBuild(v);if(v.type==='side')return sideBuild(v);if(v.type==='car'||v.type==='police'||v.type==='pickup'||v.type==='super')return cgBuild(v);const g=new THREE.Group(),geo=vehGeo(v.type);
 for(const key in geo){const m=new THREE.Mesh(geo[key],key==='paint'?paint(v.col,v.type==='super'||v.type==='sbike',v.type==='pickup'||v.type==='tuk'||v.type==='bus'):VM[key]);m.castShadow=true;m.receiveShadow=key==='paint';g.add(m)}
 g.userData.body=paint(v.col,v.type==='super'||v.type==='sbike',v.type==='pickup'||v.type==='tuk'||v.type==='bus');
 if(v.type==='police'){const s=v.w/40;g.userData.lr=part(box(2.8,1.6,v.h*.32),redMat,-1.6*s,21.4,v.h*.18,g,false);g.userData.lb=part(box(2.8,1.6,v.h*.32),blueMat,-1.6*s,21.4,-v.h*.18,g,false)}
 if(v.type==='moto'||v.type==='sbike')g.userData.rider=rider(g,-4.2,4.4,v.rider,{helmet:Math.random()<.6,foot:1});
 if(v.type==='jetski')g.userData.rider=rider(g,-4.6,-1.4,'#ff7a5c',{});
 if(v.type==='boat'||v.type==='cboat')g.userData.rider=rider(g,-6,-.4,'#ff7a5c',{});
 return g}
const L_boat=v=>v.w*.02;
/* people: merged, vertex-coloured body parts with hip, knee and shoulder joints */
const personMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72});
const bodyMat=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.62,sheen:.55,sheenRoughness:.55,sheenColor:new THREE.Color('#d8b4a4')});
const FAB=[phTex('cotton_jersey','chan'),phTex('denim_fabric','chan')];bodyMat.onBeforeCompile=sh=>{sh.uniforms.tCot={value:FAB[0][0]};sh.uniforms.tDen={value:FAB[1][0]};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float skn;varying float vSkn;varying vec3 vOP;varying vec3 vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSkn=skn;vOP=position;vON=objectNormal;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vSkn;varying vec3 vOP;varying vec3 vON;uniform sampler2D tCot,tDen;float clL=0.;\nvec3 tri(sampler2D t,vec3 p,vec3 n,float s){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z+1e-4;return texture2D(t,p.zy*s).rgb*w.x+texture2D(t,p.xz*s).rgb*w.y+texture2D(t,p.xy*s).rgb*w.z;}\nfloat bh(vec3 p){p=mod(p,289.);return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}\nfloat bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+1.),f.x),f.y),f.z);}')
 .replace('#include <color_fragment>','#include <color_fragment>\nif(vSkn<.5){vec3 ct=vSkn<-.5?tri(tDen,vOP,normalize(vON),.3):tri(tCot,vOP,normalize(vON),.42);ct*=4.6;clL=dot(ct,vec3(.333));diffuseColor.rgb*=mix(vec3(1.),ct,.7);}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.88,.48,max(vSkn,0.));')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float bH=vSkn>.5?bn(vOP*9.)*.02+bn(vOP*29.)*.01:bn(vOP*vec3(1.4,2.8,1.4))*.035+clL*.03;vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);float hx=dFdx(bH),hy=dFdy(bH);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);vec3 grd=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*normal-grd);}')};
const HAIRC=['#1b1310','#2a1c14','#3b2a1e','#0f0c0a','#5a3c22'],PANTS=['#2b3a55','#3a3a3a','#5a4a3a','#1f2a3a','#6b6b6b','#c9b38a','#7a8a99','#24324a'];
function pmesh(k,parent,x=0,y=0,z=0){const m=new THREE.Mesh(k.out().m,personMat);m.position.set(x,y,z);m.castShadow=true;m.userData.own=1;parent.add(m);return m}
/* ---- v9: shared sculpted heads + painted face textures + strand hair ---- */
const HEADGEO={},FACEMAT={},HAIRGEO={},HAIRMAT={};let HAIRTEX=null;
function headGeo(female){if(HEADGEO[female])return HEADGEO[female];const g=new THREE.SphereGeometry(1,112,92),p=g.attributes.position,n=p.count,G=(a,b,d,e)=>Math.exp(-(a*a)/b-(d*d)/e),ss=THREE.MathUtils.smoothstep;
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),fm=ss(x,.15,.85),az=Math.abs(z);let X=x,Y=y*1.22,Z=z*.9;
  if(x<0)X*=1+.08*Math.min(1,-x*2)*(y>-.3?1:.4);if(y<0){const k=Math.pow(-y,1.4);Z*=1-(female?.3:.26)*k;if(x<0)X*=1-.1*k}
  let d=-.085*G(y-.13,.011,az-.33,.015)*fm+.05*G(y-.27,.0035,az-.3,.05)*fm*(female?.6:1)-.02*G(y-.3,.02,az-.72,.01)*ss(x,-.2,.4)-.028*G(y-.19,.004,az,.004)*fm;
  const ny=y+.05;if(ny<.18&&ny>-.24)d+=fm*Math.exp(-(z*z)/(.0055+.007*Math.max(0,-ny)))*(.035+.25*Math.pow((.18-ny)/.4,1.6))*(ny<-.17?Math.max(0,1-(-.17-ny)/.07):1);
  d+=.034*G(y+.17,.0025,az-.115,.002)*fm+.055*G(y+.03,.012,az-.47,.02)*fm-.02*G(y+.25,.01,az-.36,.004)*fm-.016*G(y+.33,.006,az-.3,.003)*fm
   -.012*G(y+.29,.0015,z,.0012)*fm+.048*G(y+.35,.0012,z,.028)*fm-.022*G(y+.39,.0004,z,.03)*fm+.058*G(y+.43,.0016,z,.022)*fm*(female?1.1:1)
   -.02*G(y+.39,.001,az-.25,.002)*fm-.02*G(y+.51,.002,z,.03)*fm+.075*G(y+.62,.008,z,.045)*fm+(female?.012:.035)*G(y+.48,.02,az-.6,.02)*ss(x,-.3,.3);
  p.setXYZ(i,X+d,Y,Z)}
 g.computeVertexNormals();HEADGEO[female]=g;return g}
// sphere (y,z on the front) -> face-texture pixel. Texture covers u .3-.7, v .167-.75
const FTX=(y,z,S=256)=>{const th=Math.acos(Math.max(-1,Math.min(1,y))),st=Math.sin(th)||1e-3,u=(Math.PI+Math.asin(Math.max(-1,Math.min(1,-z/st))))/(2*Math.PI),v=1-th/Math.PI;return[(u-.3)/.4*S,(1-(v-.167)/.583)*S]};
function faceMat(o){const key=[o.skin,o.lip,o.brow,o.beard?1:0,o.mous?1:0,o.stub?1:0,o.female?1:0].join('|');if(FACEMAT[key])return FACEMAT[key];
 const S=512,cv=document.createElement('canvas');cv.width=cv.height=S;let x=cv.getContext('2d'),r=Math.random,T=(y,z)=>FTX(y,z,S),sc=S/256;
 const rg=(y,z,rad,col,a)=>{const[cx,cy]=T(y,z),R=rad*S*1.1,gr=x.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,col.replace('A',a));gr.addColorStop(1,col.replace('A',0));x.fillStyle=gr;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()};
 const sk=new THREE.Color(o.skin),rgb=(c,k=1)=>`rgba(${Math.min(255,c.r*255*k)|0},${Math.min(255,c.g*255*k)|0},${Math.min(255,c.b*255*k)|0},A)`;
 x.fillStyle=o.skin;x.fillRect(0,0,S,S);
 for(let i=0;i<5000;i++){const k=.93+r()*.14;x.fillStyle=rgb(sk,k).replace('A',.035);x.fillRect(r()*S,r()*S,1+r()*2.5,1+r()*2.5)}
 for(const s of[-1,1]){rg(.13,.33*s,.11,'rgba(60,30,25,A)',.28);rg(.17,.34*s,.08,'rgba(90,50,40,A)',o.female?.18:.08);
  rg(-.06,.45*s,.13,'rgba(215,90,85,A)',o.female?.2:.08);rg(-.3,.27*s,.05,'rgba(80,40,35,A)',.12)}
 rg(-.17,0,.06,'rgba(205,85,80,A)',.12);rg(.2,0,.05,'rgba(255,240,230,A)',.08);rg(-.6,0,.12,'rgba(255,240,230,A)',.06);
 // lips: upper with cupid's bow, fuller lower lip, dark parting line
 const L=new THREE.Color(o.lip),lip=(pts,col)=>{x.beginPath();pts.forEach(([y,z],i)=>{const[cx,cy]=T(y,z);i?x.lineTo(cx,cy):x.moveTo(cx,cy)});x.closePath();x.fillStyle=col;x.fill()};
 const W=o.female?.23:.25,up=[],lo=[],ml=[];for(let k=0;k<=20;k++){const z=-W+2*W*k/20,t=Math.abs(z)/W;up.push([-.392+.06*Math.pow(1-t,.7)-.012*Math.exp(-(z*z)/.0008)+.006*Math.exp(-((Math.abs(z)-.06)**2)/.0006),z]);lo.push([-.388-(o.female?.072:.06)*Math.pow(1-t*t,.8),z]);ml.push([-.39+.006*(1-t*t),z])}
 x.filter=`blur(${.8*sc}px)`;const la=o.female?.62:.4;lip([...up,...ml.slice().reverse()],rgb(L,.82).replace('A',la));lip([...ml,...lo.slice().reverse()],rgb(L).replace('A',la));
 x.strokeStyle=rgb(L,.42).replace('A',.85);x.lineWidth=1.3*sc;x.beginPath();ml.forEach(([y,z],i)=>{const[cx,cy]=T(y,z);i?x.lineTo(cx,cy):x.moveTo(cx,cy)});x.stroke();
 {const[cx,cy]=T(-.425,0);x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(cx,cy,9*sc,2.2*sc,0,0,7);x.fill()}x.filter='none';
 // facial hair
 const hc=new THREE.Color(o.brow),hair=(n,ok,len,a,w=1)=>{for(let i=0;i<n;i++){const y=-.05-r()*.75,z=(r()-.5)*1.3;if(!ok(y,z))continue;const[cx,cy]=T(y,z),an=Math.PI/2+(r()-.5)*.8+z*.8;x.strokeStyle=rgb(hc,.8+r()*.4).replace('A',a*(.6+r()*.4));x.lineWidth=w*sc;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(an)*len*sc,cy+Math.sin(an)*len*sc);x.stroke()}};
 const notLip=(y,z)=>!(y<-.32&&y>-.47&&Math.abs(z)<.25),jaw=(y,z)=>y<-.14-Math.abs(z)*.15&&Math.abs(z)<.62&&notLip(y,z)&&!(y>-.3&&Math.abs(z)<.16);
 if(o.stub){const c2=document.createElement('canvas');c2.width=c2.height=S;const x0=x;x=c2.getContext('2d');hair(9000,jaw,1.4,.16,.8);x=x0;x.filter=`blur(${.6*sc}px)`;x.drawImage(c2,0,0);x.filter='none'}if(o.beard)hair(9000,jaw,3.5,.75,1.1);if(o.mous)hair(2200,(y,z)=>y<-.25&&y>-.345&&Math.abs(z)<.25-(-.25-y)*.6,3,.85,1.1);
 // eyebrows: individual hairs along an arch
 for(const s of[-1,1])for(let i=0;i<(o.female?260:420);i++){const t=r(),z=s*(.13+t*.42),y=.285+.06*Math.sin(Math.min(1,t*1.25)*Math.PI*.85)-t*.015+(r()-.5)*(o.female?.022:.04)*(1-t*.5),[cx,cy]=T(y,z),an=(s<0?Math.PI:0)+(s<0?.35:-.35)+(r()-.5)*.5;
  x.strokeStyle=rgb(hc,.85+r()*.4).replace('A',.3+r()*.4);x.lineWidth=(o.female?.7:.9)*sc;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(an)*4*sc,cy+Math.sin(an)*2.2*sc);x.stroke()}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.repeat.set(1/.4,1/.583);tex.offset.set(-.3/.4,-.167/.583);tex.anisotropy=4;
 const m=new THREE.MeshPhysicalMaterial({map:tex,roughness:.52,sheen:.45,sheenRoughness:.45,sheenColor:new THREE.Color('#ff8f7a'),clearcoat:.05,clearcoatRoughness:.5});FACEMAT[key]=m;return m}
function hairTex(){if(HAIRTEX)return HAIRTEX;const S=512,mk=()=>{const c=document.createElement('canvas');c.width=c.height=S;return c},a=mk(),b=mk(),x=a.getContext('2d'),y=b.getContext('2d'),r=Math.random;
 x.fillStyle='#9a9a9a';x.fillRect(0,0,S,S);for(let i=0;i<3200;i++){const l=r(),sx=r()*S;x.strokeStyle=l>.5?`rgba(255,255,255,${.08+r()*.2})`:`rgba(0,0,0,${.1+r()*.25})`;x.lineWidth=.5+r()*1.5;x.beginPath();let px=sx;x.moveTo(px,-4);for(let yy=0;yy<=S+32;yy+=32){px+=(r()-.5)*2.5;x.lineTo(px,yy)}x.stroke()}
 const gr=x.createLinearGradient(0,0,0,S);gr.addColorStop(0,'rgba(0,0,0,.25)');gr.addColorStop(.3,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(255,255,255,.12)');x.fillStyle=gr;x.fillRect(0,0,S,S);
 y.fillStyle='#fff';y.fillRect(0,0,S,S);y.fillStyle='#000';for(let px=0;px<S;px+=2){const len=10+r()*70;y.fillRect(px,S-len,2,len)}
 const t1=new THREE.CanvasTexture(a),t2=new THREE.CanvasTexture(b);for(const t of[t1,t2]){t.wrapS=THREE.RepeatWrapping;t.repeat.set(5,1);t.anisotropy=4}t1.colorSpace=THREE.SRGBColorSpace;HAIRTEX=[t1,t2];return HAIRTEX}
function hairMat(col){if(HAIRMAT[col])return HAIRMAT[col];const[t1,t2]=hairTex(),c=new THREE.Color(col).multiplyScalar(1.45);
 const m=new THREE.MeshPhysicalMaterial({color:c,map:t1,bumpMap:t1,bumpScale:1.5,alphaMap:t2,alphaTest:.5,side:THREE.DoubleSide,roughness:.42,anisotropy:.85,anisotropyRotation:Math.PI/2,sheen:.3,sheenColor:new THREE.Color(col).lerp(new THREE.Color('#ffffff'),.4)});HAIRMAT[col]=m;return m}
function hairGeo(kind){if(HAIRGEO[kind])return HAIRGEO[kind];const g=new THREE.SphereGeometry(1,72,56),p=g.attributes.position,n=p.count;
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ph=Math.atan2(z,x);let X=x*(x<0?1+.08*Math.min(1,-x*2):1),Y=y*1.22,Z=z*.9,s=1.075+.05*Math.max(0,y);
  const HL=(x,z)=>{const az=Math.abs(z);return kind==='short'?.12+.4*x-(x<0?.25*-x:0)+.05*Math.exp(-(az*az)/.02)*Math.max(0,x)-.07*Math.max(0,x)*Math.min(1,az*2.2):(kind==='bob'?.02:.04)+.42*x+.05*Math.max(0,x)*Math.sin(z*2.2+.6)},hl=HL(x,z);
  if(y<hl&&!((kind==='long'||kind==='bob')&&x<.18)){const rr=Math.hypot(x,z)||1,cp=x/rr,sp=z/rr;let yy=hl,xx=x,zz=z;for(let it=0;it<6;it++){const q=Math.sqrt(Math.max(0,1-yy*yy));xx=q*cp;zz=q*sp;yy=HL(xx,zz)}
   const X2=xx*(xx<0?1+.08*Math.min(1,-xx*2):1),s2=1.012;p.setXYZ(i,X2*s2,yy*1.22*s2,zz*.9*s2);continue}
  if(y<hl){const dd=hl-y;if((kind==='long'||kind==='bob')&&x<.18){const L=kind==='long'?2.6:1.1;Y=1.22*hl-dd*1.22*L;s=1.08+.12*Math.min(1,dd*1.5);Z*=1+.1*Math.min(1,dd);if(x>-.2)Z*=1+.12*Math.min(1,dd*2);s*=1+.035*Math.sin(ph*19+dd*3)*Math.min(1,dd*2)}else s=.93}
  else{const f=THREE.MathUtils.smoothstep(y-hl,0,.3);s=1.012+(s-1.012)*f;s*=1+(.012*Math.sin(ph*23+y*5)+.008*Math.sin(ph*41-y*9))*f}
  p.setXYZ(i,X*s,Y*(y<hl?1:s),Z*s)}
 g.computeVertexNormals();g.computeTangents();HAIRGEO[kind]=g;return g}
/* ---- v8: realistic skinned bodies built from a sculpted distance field ---- */
const BODY={},smin=(a,b,k)=>{if(k<=1e-4)return Math.min(a,b);const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const sdSph=(x,y,z,c,r)=>Math.hypot(x-c[0],y-c[1],z-c[2])-r;
function sdEll(px,py,pz,c,r){const x=(px-c[0])/r[0],y=(py-c[1])/r[1],z=(pz-c[2])/r[2],k0=Math.hypot(x,y,z),k1=Math.hypot(x/r[0],y/r[1],z/r[2]);return k1<1e-6?-Math.min(r[0],r[1],r[2]):k0*(k0-1)/k1}
function sdRC(px,py,pz,a,b,r1,r2){const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],l2=bx*bx+by*by+bz*bz,rr=r1-r2,a2=l2-rr*rr,il2=1/l2,ax=px-a[0],ay=py-a[1],az=pz-a[2],y=ax*bx+ay*by+az*bz,z=y-l2;
 const qx=ax*l2-bx*y,qy=ay*l2-by*y,qz=az*l2-bz*y,x2=qx*qx+qy*qy+qz*qz,y2=y*y*l2,z2=z*z*l2,k=Math.sign(rr)*rr*rr*x2;
 if(Math.sign(z)*a2*z2>k)return Math.sqrt(x2+z2)*il2-r2;if(Math.sign(y)*a2*y2<k)return Math.sqrt(x2+y2)*il2-r1;return(Math.sqrt(x2*a2*il2)+y*rr)*il2-r1}
function bodyDef(f,b){const mb=b===0?.9:b===2?1.1:1,hz=f?1.0:1.1,sz=f?1.95:2.25,th=.12,sn=Math.sin(th),cs=Math.cos(th);
 const S=[[0,16.35,-sz],[0,16.35,sz]],arms=S.map(s=>{const z=Math.sign(s[2]),E=[0,s[1]-3.3*cs,s[2]+z*3.3*sn],W=[0,E[1]-3*cs,E[2]+z*3*sn],Hd=[0,W[1]-.62*cs,W[2]+z*.62*sn];return{E,W,Hd}});
 const H=[[0,10.2,-hz],[0,10.2,hz]];return{f,b,mb,hz,sz,th,S,arms,H,K:H.map(h=>[0,5.35,h[2]]),A:H.map(h=>[0,.95,h[2]*1.02])}}
function bodySDF(D,px,py,pz,o){const f=D.f,mb=D.mb,ss=THREE.MathUtils.smoothstep;
 let t=sdEll(px,py,pz,[0,10.45,0],[1.38*(f?1.02:mb),1.35,f?2.15:2.0*mb]);
 t=smin(t,sdEll(px,py,pz,[.08,12.7,0],f?[1.02*mb,1.9,1.45*mb]:[1.18*mb,1.9,1.7*mb]),.9);
 if(D.b===2&&!f)t=smin(t,sdEll(px,py,pz,[.55,12.3,0],[1.55,1.7,1.8]),.8);
 t=smin(t,sdEll(px,py,pz,[0,15.0,0],f?[1.15,1.9,1.7]:[1.36*mb,2.0,1.98*mb]),.9);
 for(const s of[-1,1]){t=smin(t,sdEll(px,py,pz,[-.5,10.0,s*(f?.92:.82)],f?[1.12,1.12,1.06]:[1.0,1.05,1.0]),.5);
  if(f)t=smin(t,sdSph(px,py,pz,[.88,14.85,s*.76],.72*mb),.38);else t=smin(t,sdEll(px,py,pz,[.72,15.45,s*.95],[.55,.8,.95]),.5);
  t=smin(t,sdEll(px,py,pz,[-.55,15.2,s*.95],[.6,1.3,.9]),.5)}
 t=smin(t,sdRC(px,py,pz,[-.12,16.5,-(D.sz-.3)],[-.12,16.5,D.sz-.3],f?.6:.72,f?.6:.72),.75);
 const neck=sdRC(px,py,pz,[-.08,16.6,0],[.1,19.0,0],f?.55:.66,f?.48:.58);t=smin(t,neck,.6);
 o.t=t;o.neck=neck;let best=t;
 for(let i=0;i<2;i++){const S=D.S[i],a=D.arms[i];let d=sdSph(px,py,pz,[S[0]-.05,S[1]-.1,S[2]],f?.64:.8*mb);
  d=smin(d,sdRC(px,py,pz,S,a.E,f?.58:.74*mb,f?.44:.55*mb),.35);d=smin(d,sdRC(px,py,pz,[a.E[0]+.05,a.E[1],a.E[2]],a.W,f?.46:.58*mb,f?.31:.38),.25);
  d=smin(d,sdEll(px,py,pz,a.Hd,f?[.36,.5,.16]:[.42,.58,.19]),.16);
  const dd=Math.hypot(px-S[0],py-S[1],pz-S[2]);o['a'+i]=d;best=smin(best,d,.5*Math.max(0,1-dd/1.8))}
 for(let i=0;i<2;i++){const H=D.H[i],K=D.K[i],A=D.A[i],z=H[2];
  let d=sdRC(px,py,pz,[H[0]+.05,H[1]+.35,z*1.05],K,f?1.3*mb:1.25*mb,f?.74:.78);d=smin(d,sdSph(px,py,pz,[.44,K[1],z],.36),.25);
  let c=sdRC(px,py,pz,K,A,f?.66:.72,f?.34:.4);c=smin(c,sdEll(px,py,pz,[-.24,K[1]-1.55,z],f?[.5,1.25,.48]:[.56,1.3,.55]),.4);d=smin(d,c,.3);
  let ft=smin(sdRC(px,py,pz,[-.12,.45,z],[1.75,.28,z*1.03],f?.36:.42,f?.23:.28),sdSph(px,py,pz,A,f?.34:.4),.25);ft=Math.max(ft,.22-py);d=smin(d,ft,.22);
  o['l'+i]=d;best=smin(best,d,.6*ss(py,8.2,10.2))}
 return best}
function buildBody(f,b){const key=f+'_'+b;if(BODY[key])return BODY[key];const D=bodyDef(f,b),h=.2,x0=-2.4,y0=-.3,z0=-4,nx=27,ny=99,nz=40,o={},sd=(x,y,z)=>bodySDF(D,x,y,z,o);
 const sx=nx+1,sy=ny+1,F=new Float32Array(sx*sy*(nz+1)),fi=(i,j,k)=>i+sx*(j+sy*k),ci=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<=nz;k++)for(let j=0;j<sy;j++)for(let i=0;i<sx;i++)F[fi(i,j,k)]=sd(x0+i*h,y0+j*h,z0+k*h);
 const V=new Int32Array(nx*ny*nz).fill(-1),pos=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],c=new Float32Array(8);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let m=0;for(let n=0;n<8;n++){c[n]=F[fi(i+(n&1),j+(n>>1&1),k+(n>>2&1))];if(c[n]<0)m|=1<<n}if(m===0||m===255)continue;
  let ax=0,ay=0,az=0,cnt=0;for(const[a,q]of E){if((c[a]<0)!==(c[q]<0)){const t=c[a]/(c[a]-c[q]);ax+=(a&1)+((q&1)-(a&1))*t;ay+=(a>>1&1)+((q>>1&1)-(a>>1&1))*t;az+=(a>>2&1)+((q>>2&1)-(a>>2&1))*t;cnt++}}
  V[ci(i,j,k)]=pos.length/3;pos.push(x0+(i+ax/cnt)*h,y0+(j+ay/cnt)*h,z0+(k+az/cnt)*h)}
 const idx=[],quad=(a,q,r,s,fl)=>{if(a<0||q<0||r<0||s<0)return;if(fl)idx.push(a,r,q,a,s,r);else idx.push(a,q,r,a,r,s)};
 for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=0;i<nx;i++){const a=F[fi(i,j,k)];if((a<0)!==(F[fi(i+1,j,k)]<0))quad(V[ci(i,j-1,k-1)],V[ci(i,j,k-1)],V[ci(i,j,k)],V[ci(i,j-1,k)],a<0)}
 for(let k=1;k<nz;k++)for(let j=0;j<ny;j++)for(let i=1;i<nx;i++){const a=F[fi(i,j,k)];if((a<0)!==(F[fi(i,j+1,k)]<0))quad(V[ci(i-1,j,k-1)],V[ci(i-1,j,k)],V[ci(i,j,k)],V[ci(i,j,k-1)],a<0)}
 for(let k=0;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const a=F[fi(i,j,k)];if((a<0)!==(F[fi(i,j,k+1)]<0))quad(V[ci(i-1,j-1,k)],V[ci(i,j-1,k)],V[ci(i,j,k)],V[ci(i-1,j,k)],a<0)}
 const n=pos.length/3,P=new Float32Array(pos),N=new Float32Array(n*3),e=.03;
 for(let v=0;v<n;v++){let x=P[v*3],y=P[v*3+1],z=P[v*3+2];for(let it=0;it<3;it++){const d=sd(x,y,z),gx=sd(x+e,y,z)-sd(x-e,y,z),gy=sd(x,y+e,z)-sd(x,y-e,z),gz=sd(x,y,z+e)-sd(x,y,z-e),gl=Math.hypot(gx,gy,gz)||1;
   if(it<2){x-=gx/gl*d;y-=gy/gl*d;z-=gz/gl*d}else{N[v*3]=gx/gl;N[v*3+1]=gy/gl;N[v*3+2]=gz/gl}}P[v*3]=x;P[v*3+1]=y;P[v*3+2]=z}
 // winding check
 let dot=0;for(let t=0;t<idx.length;t+=3){const a=idx[t]*3,q=idx[t+1]*3,r=idx[t+2]*3,ux=P[q]-P[a],uy=P[q+1]-P[a+1],uz=P[q+2]-P[a+2],wx=P[r]-P[a],wy=P[r+1]-P[a+1],wz=P[r+2]-P[a+2];dot+=(uy*wz-uz*wy)*N[a]+(uz*wx-ux*wz)*N[a+1]+(ux*wy-uy*wx)*N[a+2]}
 if(dot<0)for(let t=0;t<idx.length;t+=3){const s=idx[t+1];idx[t+1]=idx[t+2];idx[t+2]=s}
 // regions + skin weights. bones: 0 root,1 hipL,2 kneeL,3 hipR,4 kneeR,5 shL,6 elL,7 shR,8 elR
 const reg=new Uint8Array(n),par=new Float32Array(n),SI=new Uint16Array(n*4),SW=new Float32Array(n*4),ss=THREE.MathUtils.smoothstep;
 for(let v=0;v<n;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2];sd(x,y,z);const g=[o.t,o.a0,o.a1,o.l0,o.l1];let gi=0;for(let q=1;q<5;q++)if(g[q]<g[gi])gi=q;
  const w=[[0,1]];
  if(gi===1||gi===2){const i=gi-1,S=D.S[i],W=D.arms[i].W,ux=W[0]-S[0],uy=W[1]-S[1],uz=W[2]-S[2],L=Math.hypot(ux,uy,uz),s=((x-S[0])*ux+(y-S[1])*uy+(z-S[2])*uz)/L;
   reg[v]=s<3.3?2:s<6.2?3:4;par[v]=s;const rt=(1-ss(s,-.6,.35))*.45,wE=ss(s,2.85,3.75);w.length=0;w.push([0,rt],[5+i*2,(1-rt)*(1-wE)],[6+i*2,(1-rt)*wE])}
  else if(gi>=3){const i=gi-3,K=D.K[i];reg[v]=y>K[1]?5:y>1.25?6:7;par[v]=y;const rt=ss(y,9.3,10.9)*.85,wK=1-ss(y,K[1]-.75,K[1]+.75);w.length=0;w.push([0,rt],[1+i*2,(1-rt)*(1-wK)],[2+i*2,(1-rt)*wK])}
  else{reg[v]=o.neck<o.t+.03&&y>16.9?1:0;par[v]=y;const sd2=z<0?0:1,az=Math.abs(z),wh=(1-ss(y,8.9,10.7))*Math.min(1,az/1.2)*.75,ws=Math.min(1,Math.max(0,(az-(D.sz-.95))/.9))*ss(y,15.2,16.6)*.55;
   w.length=0;w.push([0,1-wh-ws]);if(wh>0)w.push([1+sd2*2,wh]);if(ws>0)w.push([5+sd2*2,ws])}
  let tot=0;for(const q of w)tot+=Math.max(0,q[1]);for(let q=0;q<4;q++){SI[v*4+q]=q<w.length?w[q][0]:0;SW[v*4+q]=q<w.length?Math.max(0,w[q][1])/(tot||1):0}}
 const deg=new Uint8Array(n),nb=new Int32Array(n*12).fill(-1),addN=(a,q)=>{for(let k=0;k<deg[a];k++)if(nb[a*12+k]===q)return;if(deg[a]<12)nb[a*12+deg[a]++]=q};for(let t=0;t<idx.length;t+=3){const a=idx[t],q=idx[t+1],r=idx[t+2];addN(a,q);addN(a,r);addN(q,a);addN(q,r);addN(r,a);addN(r,q)}
 const cav=new Float32Array(n);for(let v=0;v<n;v++){let ax=0,ay=0,az=0;for(let k=0;k<deg[v];k++){const q=nb[v*12+k];ax+=P[q*3];ay+=P[q*3+1];az+=P[q*3+2]}const d=deg[v]||1;cav[v]=(ax/d-P[v*3])*N[v*3]+(ay/d-P[v*3+1])*N[v*3+1]+(az/d-P[v*3+2])*N[v*3+2]}
 const surf=(y,ang)=>{const dx=Math.cos(ang),dz=Math.sin(ang);let r=3.6;sd(dx*r,y,dz*r);while(r>0&&o.t>0){r-=Math.max(.02,o.t*.9);sd(dx*r,y,dz*r)}return[dx*r,dz*r]};
 const B={D,n,P,N,reg,par,surf,deg,nb,cav,idx:new THREE.BufferAttribute(n<65535?new Uint16Array(idx):new Uint32Array(idx),1),nrm:new THREE.BufferAttribute(N,3),si:new THREE.BufferAttribute(SI,4),sw:new THREE.BufferAttribute(SW,4)};BODY[key]=B;return B}
function makePerson(shirt,skin,pants,hat,cap,o={}){if(RB.ok&&!LOW&&!o.proc)return personReal(shirt,skin,pants,hat,cap,o);const R=Math.random,g=new THREE.Group(),of=o.outfit;
 const cop=!!cap&&shirt==='#6b4a2e';let hair=o.hair!==undefined?o.hair:(R()*4|0);
 const female=!!of||o.female||hair===1||hair===3,dress=of==='dress'||(!of&&female&&!o.noDress&&R()<.35),bik=of==='bikini',seq=of==='sequin',top=of==='top';
 let shorts=o.shorts!==undefined?o.shorts:R()<.5;if(top||bik)shorts=true;if(top)pants=pick(['#2b4a7a','#111111','#e8e8e8','#3d5f8f']);
 const light=skin==='#f1c9a5'||skin==='#f5d7c0'||skin==='#e8b896',hairC=light&&R()<.35?pick(['#d8b46a','#a8743c','#c9c2b8','#7a5230']):pick(HAIRC);
 const dk=(c,k)=>new THREE.Color(c).multiplyScalar(k).getStyle(),lipC=female?pick(['#b0545e','#a9605f','#9e4a55','#c06a70']):dk(skin,.72),browC=dk(hairC,.8);
 let style=o.style||(o.tie||cop?'button':female?(dress?'dress':seq?'sequin':bik?'bikini':top?'top':pick(['tee','tee','tank','blouse'])):pick(['tee','tee','tee','polo','polo','tank','tank','hawaii','hawaii','button',...(shorts?['shirtless']:[])]));
 if(seq)style='sequin';const longS=style==='button'&&!cop&&(o.tie||R()<.6);
 const shoeT=o.heels?'heels':shorts&&R()<.55?'flip':'sneaker',shoeC=o.heels?pick(['#111111','#e8e8e8','#c0392b','#e8c23a',shirt]):shoeT==='flip'?pick(['#1d1d1d','#2a6fd1','#c0392b','#f4f1e6','#2e8b57']):pick(['#1d1d1d','#efefef','#6b4a2b','#efefef','#2b3a55']);
 let t=new Kit();const A=(geo,x,y,z,col,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>t.add('m',geo,x,y,z,rx,ry,rz,sx,sy,sz,col);
 const SPH=(r,w=12,h=9)=>new THREE.SphereGeometry(r,w,h),CYL=(a,b,h,s=12)=>new THREE.CylinderGeometry(a,b,h,s),CAP=(r,l,s=8)=>new THREE.CapsuleGeometry(r,l,3,s),RING=(r,tb)=>new THREE.TorusGeometry(r,tb,6,24);
 const build=female?(R()<.5?0:1):(o.build!==undefined?o.build:R()<.3?0:R()<.65?1:2),B=buildBody(female?1:0,build),D=B.D;
 const torsoSkin=style==='shirtless'||bik||top||dress||seq;
 const sleeve={tee:female?1.1:1.7,polo:1.6,hawaii:1.9,blouse:1.3,button:longS?6.05:1.8}[style]||0;
 const pantsOn=!dress&&!seq&&!bik,legTo=!pantsOn?99:shorts?(female?8.5:7.1):1.05;
 const cS=new THREE.Color(skin),cSh=new THREE.Color(shirt),cP=new THREE.Color(pants),cBelt=new THREE.Color(pants==='#111111'?'#3a2a1a':'#1d1d1d'),cCuff=new THREE.Color('#f4f1ea'),cColl=new THREE.Color(style==='polo'&&R()<.4?'#ffffff':dk(shirt,.88)),cRed=new THREE.Color(dk(skin,.86)).lerp(new THREE.Color('#c86a5a'),.25);
 const hp=style==='hawaii'?[new THREE.Color(pick(['#ffffff','#ffd166','#ff7a5c'])),new THREE.Color(pick(['#2e8b57','#7dff6a','#1f6f8b']))]:null,stripe=(style==='tee'||style==='polo')&&R()<.22?new THREE.Color(pick(['#ffffff','#111111','#1f3a8a'])):null;
 const n=B.n,PA=new Float32Array(n*3),CA=new Float32Array(n*3),IF=new Float32Array(n),SKN=new Float32Array(n),col=new THREE.Color();
 for(let v=0;v<n;v++){const x=B.P[v*3],y=B.P[v*3+1],z=B.P[v*3+2],az=Math.abs(z),rg=B.reg[v],pr=B.par[v];let C=cS,inf=0;
  if(rg>=5){if(rg<7&&y>legTo){C=cP;inf=.07}if(bik&&y>9.5){C=cSh;inf=.02}if((dress||seq)&&y>9.3){C=cSh;inf=.03}}
  else if(rg===2||rg===3){if(pr<sleeve&&!torsoSkin&&style!=='tank'){C=cSh;inf=.08}if(longS&&pr>5.72&&pr<6.05){C=cCuff;inf=.1}}
  else if(rg===1){if((style==='polo'||style==='button')&&y<17.5){C=cColl;inf=.13}else if(!torsoSkin&&style!=='tank'&&y<17.05){C=cSh;inf=.07}}
  else if(rg===0){if(y<11.0){if(pantsOn){C=cP;inf=.07;if(y>10.68){C=cBelt;inf=.11}}else if(bik){if(y>9.4&&y<10.75&&!(x>.9&&y>10.3)){C=cSh;inf=.02}}else{C=cSh;inf=.05}}
   else if(dress||seq){if(y<15.55||(Math.abs(az-1.08)<.14&&y<17)){C=cSh;inf=.05}}
   else if(top){if((y>12.9&&y<15.6)||(Math.abs(az-1.08)<.13&&y<17&&y>15)){C=cSh;inf=.05}}
   else if(bik){if((y>14.0&&y<15.6&&x>.2&&az<1.55)||Math.abs(y-14.55)<.2||(Math.abs(az-.98)<.11&&y>15.4&&x>-.2)){C=cSh;inf=.03}}
   else if(style!=='shirtless'){C=cSh;inf=y<11.7&&style!=='polo'&&style!=='button'?.13:.08;
    if(style==='tank'&&((az>D.sz-.8&&y>14.7)||(x>.35&&y>16.0))){C=cS;inf=0}
    if((style==='tee'||style==='blouse')&&x>.3&&y>16.75){C=cS;inf=0}if(style==='button'&&!o.tie&&x>.5&&y>16.3&&az<.35){C=cS;inf=0}}}
  if(C===cSh){if(hp){const nv=Math.sin(x*2.6+y*1.9)*Math.sin(z*2.3-y*1.4)+.5*Math.sin(x*4.1+z*3.7+y);if(nv>.8)C=hp[0];else if(nv<-.95)C=hp[1]}if(stripe&&((y*2.4|0)&1)&&rg===0)C=stripe}
  col.copy(C);if(C===cS){if(rg===6&&y>4.6&&y<6.1&&x>.2)col.lerp(cRed,.5);if(rg===3&&pr<3.7)col.lerp(cRed,.25);col.multiplyScalar(.97+.05*Math.sin(x*3+y*2+z*2.5))}
  else if(C===cSh||C===cP)col.multiplyScalar(.96+.06*Math.sin(y*6.3+x*2)*Math.sin(z*5.1));
  SKN[v]=C===cS?1:C===cP?-1:0;IF[v]=inf;CA[v*3]=col.r;CA[v*3+1]=col.g;CA[v*3+2]=col.b}
 for(let it=0;it<2;it++){const c2=CA.slice(),i2=IF.slice();for(let v=0;v<n;v++){const d=B.deg[v];if(!d)continue;let r=0,gg=0,bb=0,ii=0;for(let k=0;k<d;k++){const q=B.nb[v*12+k];r+=c2[q*3];gg+=c2[q*3+1];bb+=c2[q*3+2];ii+=i2[q]}if(!it){CA[v*3]=c2[v*3]*.6+r/d*.4;CA[v*3+1]=c2[v*3+1]*.6+gg/d*.4;CA[v*3+2]=c2[v*3+2]*.6+bb/d*.4}IF[v]=(i2[v]+ii/d)*.5}}
 for(let v=0;v<n;v++){const inf=IF[v],ao=1-Math.min(.32,Math.max(0,B.cav[v]*2.2));PA[v*3]=B.P[v*3]+B.N[v*3]*inf;PA[v*3+1]=B.P[v*3+1]+B.N[v*3+1]*inf;PA[v*3+2]=B.P[v*3+2]+B.N[v*3+2]*inf;CA[v*3]*=ao;CA[v*3+1]*=ao;CA[v*3+2]*=ao}
 const bg=new THREE.BufferGeometry();bg.setIndex(B.idx);bg.setAttribute('position',new THREE.BufferAttribute(PA,3));bg.setAttribute('normal',B.nrm);bg.setAttribute('color',new THREE.BufferAttribute(CA,3));bg.setAttribute('skinIndex',B.si);bg.setAttribute('skinWeight',B.sw);bg.setAttribute('skn',new THREE.BufferAttribute(SKN,1));
 const root=new THREE.Bone(),bone=(q,x,y,z)=>{const b=new THREE.Bone();b.position.set(x,y,z);q.add(b);return b};
 const hipL=bone(root,0,10.2,-D.hz),kneeL=bone(hipL,0,-4.85,0),hipR=bone(root,0,10.2,D.hz),kneeR=bone(hipR,0,-4.85,0),shL=bone(root,0,16.35,-D.sz),elL=bone(shL,0,-3.3,0),shR=bone(root,0,16.35,D.sz),elR=bone(shR,0,-3.3,0);
 shL.rotation.x=D.th;shR.rotation.x=-D.th;
 const body=new THREE.SkinnedMesh(bg,bodyMat);body.add(root);body.updateMatrixWorld(true);body.bind(new THREE.Skeleton([root,hipL,kneeL,hipR,kneeR,shL,elL,shR,elR]));body.castShadow=true;body.receiveShadow=true;body.userData.own=1;g.add(body);
 const sf=(y,a=0,off=.1)=>{const q=B.surf(y,a);return[q[0]+Math.cos(a)*off,q[1]+Math.sin(a)*off]};
 if(dress||seq){const fr=B.surf(11,0)[0],sr=B.surf(11,Math.PI/2)[1],hem=seq?8.7:7.6;A(new THREE.LatheGeometry([[2.95,hem],[2.93,hem+.28],[2.65,9.2],[2.3,10.1],[sr+.08,11.05]].map(([r,y])=>new THREE.Vector2(r,y)),28),0,0,0,shirt,fr/sr,1,1);
  if(seq)for(let i=0;i<30;i++){const y=11.2+R()*4.2,a=R()*6.28,q=sf(y,a,.06);A(SPH(.1,5,4),q[0],y,q[1],'#fff6d0')}}
 if(!torsoSkin&&style!=='tank'){
  if(style==='polo'||style==='button'){const nb=style==='polo'?2:5;for(let i=0;i<nb;i++){const y=16.35-i*1.15,q=sf(y,0,.1);A(SPH(.075,6,4),q[0],y,0,'#f4f1ea')}
   const yt=style==='polo'?16.1:13.9,q=sf(yt,0,.06);A(new THREE.BoxGeometry(.06,style==='polo'?1.4:5.4,.34),q[0],yt,0,dk(shirt,.9));if(style==='button'){const q2=sf(15.3,-.6,.04);A(new THREE.BoxGeometry(.06,.85,.8),q2[0],15.3,q2[1],dk(shirt,.86),1,1,1,0,.5,0)}}
  if(style==='tee'&&R()<.5){const lc=pick(['#ffffff','#111111','#e8c23a','#c0392b','#2a9d8f']),q=sf(15,0,.08);A(new THREE.BoxGeometry(.05,1.0,1.3),q[0],15,0,lc)}
  if(o.tie){A(SPH(.26,8,6),sf(16.85,0,.12)[0],16.85,0,'#7a0c24');for(const[y0,y1]of[[16.7,15.4],[15.4,14.0],[14.0,12.7]]){const ym=(y0+y1)/2,q=sf(ym,0,.1);A(new THREE.BoxGeometry(.1,y0-y1+.05,.5+(16.7-ym)*.03),q[0],ym,0,'#7a0c24')}}
  if(cop){let q=sf(15.6,.45,.05);A(new THREE.BoxGeometry(.1,.7,.55),q[0],15.6,q[1],'#d4af37');q=sf(15.4,-.45,.05);A(new THREE.BoxGeometry(.1,.35,.9),q[0],15.4,q[1],'#1f3a8a')}}
 if(pantsOn){const q=sf(10.9,0,.12);A(new THREE.BoxGeometry(.12,.42,.62),q[0],10.9,0,'#c9a227')}
 if(o.badge){const q=sf(9.9,.6,.1);A(CYL(.8,.8,.14,14),q[0],9.9,q[1],'#ffffff',1,1,1,0,0,Math.PI/2)}
 if(R()<.18&&!female&&style!=='button')A(RING(.74,.06),.18,17.15,0,'#d4af37',1,1,1,Math.PI/2-.35);
 // ---- neck & head
 pmesh(t,g);t=new Kit();
 const HY=19.75,hy=0,eyeC=light&&R()<.3?pick(['#3d6fa8','#4f7f4a','#6b8aa8']):pick(['#3b2414','#2a1a10','#4a2e1a']),beard=!female&&R()<.14,mous=!female&&!beard&&R()<.16;
 const faceM=faceMat({skin,lip:female?lipC:dk(skin,.8),brow:browC,beard,mous,stub:!female&&!beard&&R()<.45,female});let hairK=null;
 for(const s of[-1,1]){const z=s*.415;
  A(SPH(.17,16,12),1.13,hy+.22,z,'#ddd2c6');A(SPH(.1,16,12),1.23,hy+.22,z,eyeC);A(SPH(.042,10,8),1.297,hy+.22,z,'#0a0a0a');A(SPH(.015,6,5),1.33,hy+.245,z-s*.02,'#ffffff');
  A(new THREE.SphereGeometry(.185,16,8,0,Math.PI*2,0,Math.PI*.5),1.13,hy+.22,z,dk(skin,.92),1,1,1,0,0,-.4);
  A(new THREE.SphereGeometry(.182,16,5,0,Math.PI*2,Math.PI*.62,Math.PI*.28),1.13,hy+.22,z,dk(skin,.95),1,1,1,0,0,-.3);
  A(new THREE.TorusGeometry(.15,female?.013:.008,4,14,Math.PI),1.215,hy+.235,z,'#141010',1,1,1,0,Math.PI/2,-.35);
  A(SPH(.4,10,8),-.05,hy+.08,s*1.22,skin,.7,1.1,.38);A(SPH(.17,8,6),0,hy+.05,s*1.31,dk(skin,.78),.6,1,.3);
  if(o.earrings)A(SPH(.13,8,6),0,hy-.42,s*1.28,'#e8c23a')}
 if(!o.helmet&&(R()<(female?.1:cop?.35:.16)))for(const s of[-1,1]){A(SPH(.29,10,8),1.36,hy+.22,s*.42,'#0d0d0d',.32,.8,1);A(new THREE.BoxGeometry(.06,.06,1.25),.7,hy+.3,s*1.15,'#111111',1,1,1,0,Math.PI/2,0);A(new THREE.BoxGeometry(.06,.06,.3),1.4,hy+.28,0,'#111111')}
 // ---- hair & headwear
 if(o.helmet){A(new THREE.SphereGeometry(1.95,16,10,0,Math.PI*2,0,Math.PI*.58),-.05,hy+.15,0,pick(['#f2f2f2','#c0392b','#1d1d1d','#f4c430']),1.06,1.05,.95);A(new THREE.BoxGeometry(.3,1.1,2.5),1.85,hy+.45,0,'#222222')}
 else{
  if(hair!==2&&!cap)hairK=hair===1?(female&&R()<.25?'bob':'long'):'short';
  if(hair===2&&!female&&R()<.5)A(new THREE.SphereGeometry(1,20,6,0,Math.PI*2,Math.PI*.4,Math.PI*.2),-.1,hy,0,hairC,1.5,1.76,1.32,0,0,.3);
  
  if(hair===3){A(SPH(.62,10,8),-1.45,hy+.75,0,hairC);A(CAP(.33,1.9,6),-1.75,hy-.55,0,hairC,1,1,1,0,0,.25)}
  if(hat){A(CYL(1.55,1.7,1.2,16),0,hy+1.45,0,'#efe6cf');A(CYL(2.9,2.9,.18,20),0,hy+.85,0,'#efe6cf');A(CYL(1.72,1.72,.32,16),0,hy+1,0,'#7a1010')}
  if(cap){A(new THREE.SphereGeometry(1.56,16,8,0,Math.PI*2,0,Math.PI*.5),0,hy+.35,0,cop?'#4a3522':pick(['#1d1d1d','#c0392b','#1f4fd1','#f4f1e6']),1.08,.92,1,0,0,.1);A(new THREE.BoxGeometry(1.7,.12,2.2),1.55,hy+.55,0,cop?'#1d1d1d':'#2a2a2a',1,1,1,0,0,-.12);if(cop)A(new THREE.BoxGeometry(.1,.5,.6),1.62,hy+1.05,0,'#d4af37')}}
 {const hg=new THREE.Group();hg.position.y=HY;hg.scale.setScalar(.86);g.add(hg);pmesh(t,hg);const hm=new THREE.Mesh(headGeo(female?1:0),faceM);hm.scale.setScalar(1.4);hm.castShadow=true;hm.receiveShadow=true;hg.add(hm);
  if(hairK){const hr=new THREE.Mesh(hairGeo(hairK),hairMat(hairC));hr.scale.setScalar(1.4);hr.castShadow=true;hg.add(hr)}}
 const legs=[hipL,hipR],knees=[kneeL,kneeR],arms=[shL,shR],elbows=[elL,elR];
 for(const knee of knees){const sh=new Kit();
  if(shoeT==='sneaker'){sh.add('m',CAP(.62,1.95,10),.55,-4.6,0,0,0,Math.PI/2,1,.82,1.12,shoeC);sh.add('m',CAP(.68,2.05,10),.55,-5.1,0,0,0,Math.PI/2,1,.3,1.15,'#f2f2ee');sh.add('m',new THREE.BoxGeometry(1.1,.12,.5),.95,-4.12,0,0,0,-.25,1,1,1,shoeC==='#efefef'?'#c0392b':'#efefef')}
  else if(shoeT==='flip'){sh.add('m',new THREE.BoxGeometry(3.0,.22,1.15),.55,-5.24,0,0,0,0,1,1,1,shoeC);for(const zz of[-.36,.36])sh.add('m',new THREE.BoxGeometry(1.0,.09,.09),1.0,-4.85,zz,0,zz*1.6,-.3,1,1,1,shoeC)}
  else{sh.add('m',new THREE.BoxGeometry(1.3,.16,.9),1.25,-5.27,0,0,0,0,1,1,1,shoeC);sh.add('m',CYL(.12,.07,1.0,6),-.3,-4.95,0,0,0,0,1,1,1,shoeC);sh.add('m',RING(.4,.06),0,-4.35,0,Math.PI/2,0,0,1,1,1,shoeC);sh.add('m',new THREE.BoxGeometry(.5,.12,.85),1.3,-4.95,0,0,0,-.3,1,1,1,shoeC)}
  pmesh(sh,knee)}
 for(const[i,el]of[[0,elL],[1,elR]]){const f2=new Kit(),hs=female?.86:1,fy=-4.28+(female?.08:0);
  for(let k=0;k<4;k++)f2.add('m',CAP(.11*hs,.5*hs,5),-.27*hs+k*.18*hs,fy+Math.abs(k-1.5)*.05,0,0,0,0,1,1,1,skin);
  f2.add('m',CAP(.13*hs,.42*hs,5),.42*hs,-3.62,0,0,0,.6,1,1,1,skin);
  if(!female&&i===1&&R()<.3)f2.add('m',CYL(.46,.46,.36,14),0,-2.78,0,0,0,0,1,1,1,pick(['#d4af37','#1d1d1d','#c0c0c0']));if(female&&i===0&&R()<.4)f2.add('m',RING(.37,.07),0,-2.82,0,Math.PI/2,0,0,1,1,1,'#e8c23a');
  pmesh(f2,el)}
 g.userData={lL:legs[0],lR:legs[1],kL:knees[0],kR:knees[1],aL:arms[0],aR:arms[1],eL:elbows[0],eR:elbows[1],female};g.scale.setScalar(.92);g.rotation.order='YXZ';return g}

function rider(g,x,y,col,o){if(RB.ok&&!LOW)return riderReal(g,x,y,col,o);const p=makePerson(col,pick(['#d9a37a','#b9825a','#f1c9a5']),pick(PANTS),false,false,Object.assign({noDress:1,hair:pick([0,2])},o));p.position.set(x,y-1.45,0);const u=p.userData;
 u.lL.rotation.z=u.lR.rotation.z=1.35;u.kL.rotation.z=u.kR.rotation.z=-1.25;u.aL.rotation.z=u.aR.rotation.z=1.0;u.eL.rotation.z=u.eR.rotation.z=.5;u.lL.rotation.x=.12;u.lR.rotation.x=-.12;g.add(p);return p}
/* ---- realistic scanned characters (Microsoft Rocketbox, MIT) ---- */
const RB={ok:0,ld:0,av:[],cl:{}},RBN=[['Male_Adult_01',0],['Male_Adult_08',0],['Male_Adult_09',0],['Male_Adult_11',0],['Male_Adult_16',0],['Female_Adult_01',1],['Female_Adult_03',1],['Female_Adult_08',1],['Female_Adult_12',1],['Female_Adult_17',1],['Female_Adult_04',1],['Female_Adult_05',1],['Female_Adult_11',1],['Female_Adult_13',1]];
function rbLoad(){if(RB.ld)return;RB.ld=1;const L=new GLTFLoader();
 const pa=RBN.map(([n,f])=>L.loadAsync(`chars/${n}.glb`).then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;m.roughness=/opacity/.test(m.name)?.8:.58;m.envMapIntensity=.7;if(m.map)m.map.anisotropy=4}});RB.av.push({n,f,s:g.scene})}).catch(e=>console.warn('char',n,e)));
 const pb=[];for(const k of'fm')for(const a of['walk_neutral_01','idle_neutral_01','run_neutral_01','wave_01'])pb.push(fetch(`chars/anim_${k}_${a}.json`).then(r=>r.json()).then(j=>{RB.cl[k+a.split('_')[0]]=THREE.AnimationClip.parse(j)}).catch(e=>console.warn('anim',a,e)));
 Promise.all([...pa,...pb]).then(()=>{RB.ok=RB.av.length>0&&RB.cl.mwalk&&RB.cl.fwalk?1:0;if(RBX.includes(P.look))rbOne(P.look)})}
const RBX=['Male_Adult_02','Male_Adult_03','Male_Adult_06','Male_Adult_10','Male_Adult_12','Male_Adult_13','Male_Adult_14','Male_Adult_17','Male_Adult_18'];
function rbOne(n){if(RB.av.some(a=>a.n===n)||rbOne[n])return;rbOne[n]=1;new GLTFLoader().loadAsync(`chars/${n}.glb`).then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;m.roughness=/opacity/.test(m.name)?.8:.58;m.envMapIntensity=.7;if(m.map)m.map.anisotropy=4}});RB.av.push({n,f:0,s:g.scene});if(P.look===n&&playerMesh){scene.remove(playerMesh);disposePerson(playerMesh);playerMesh=null}}).catch(e=>{rbOne[n]=0;console.warn('char',n,e)})}
const RBS=.112;
function makeReal(o={}){let c=RB.av.filter(a=>o.f===undefined||a.f===o.f);if(o.n)c=RB.av.filter(a=>a.n===o.n);const a=pick(c.length?c:RB.av);
 const s=SkeletonUtils.clone(a.s);s.scale.setScalar(RBS);s.rotation.y=Math.PI/2;const g=new THREE.Group();g.add(s);g.rotation.order='YXZ';
 const mx=new THREE.AnimationMixer(s),k=a.f?'f':'m',act={},w={};for(const t of['idle','walk','run','wave']){const cl=RB.cl[k+t];if(!cl)continue;const ac=mx.clipAction(cl);ac.play();ac.setEffectiveWeight(t==='idle'?1:0);ac.time=Math.random()*cl.duration;act[t]=ac;w[t]=t==='idle'?1:0}
 g.updateMatrixWorld(true);g.userData={real:1,mx,act,w,f:a.f,hand:s.getObjectByName('Bip01_R_Hand'),sp:0,lp:null,female:!!a.f};return g}
function realAnim(m,dt,st,frozen){const u=m.userData;m.rotation.z=st==='dead'?Math.PI/2:0;const p=m.position;let sp=0;
 if(u.lp){sp=Math.hypot(p.x-u.lp.x,p.z-u.lp.z)/Math.max(dt,1e-3);if(sp>500)sp=u.sp}else u.lp=new THREE.Vector3();u.lp.copy(p);u.sp+=(sp-u.sp)*Math.min(1,dt*10);sp=u.sp;
 if(frozen||st==='dead')return;
 const tgt=st==='swimA'?'idle':st==='wave'&&u.act.wave?'wave':sp>58?'run':sp>4?'walk':'idle',kk=Math.min(1,dt*7);
 for(const t in u.act){u.w[t]+=((t===tgt?1:0)-u.w[t])*kk;u.act[t].setEffectiveWeight(u.w[t])}
 if(u.act.walk)u.act.walk.timeScale=clamp(sp/15,.7,2.1);if(u.act.run)u.act.run.timeScale=clamp(sp/52,.85,1.9);u.mx.update(dt)}
function jump(){if(!started||P.dead||P.inV||P.inside||menuOpen||P.jz>0||P.jv)return;if(P.swim){P.jv=1.25;P.jz=.01;return}P.jv=1.55;P.jz=.01;tone(180,.06,'sine',.02)}
const _ay=new THREE.Vector3(0,1,0),_ax=new THREE.Vector3(),_q1=new THREE.Quaternion(),_q2=new THREE.Quaternion();
function boneRot(b,axisW,ang){if(!b)return;b.parent.getWorldQuaternion(_q2);_q1.setFromAxisAngle(axisW,ang);b.quaternion.premultiply(_q2.clone().invert().multiply(_q1).multiply(_q2));b.updateMatrixWorld(true)}
function realPose(m,mode,t,k=1){const u=m.userData,s=m.children[0];if(!u.bn){u.bn={};for(const n of['L_UpperArm','R_UpperArm','L_Forearm','R_Forearm','L_Thigh','R_Thigh','L_Calf','R_Calf','Spine1','Head'])u.bn[n]=s.getObjectByName('Bip01_'+n)}
 m.updateMatrixWorld(true);const B=u.bn;_ax.set(0,0,1).applyQuaternion(m.getWorldQuaternion(_q1));const lat=_ax.clone();
 if(mode==='swim'){const a=t*.11;for(const[sd,off]of[['L',0],['R',Math.PI]]){const ph=(a+off)%(Math.PI*2);boneRot(B[sd+'_UpperArm'],lat,(ph)*-1);boneRot(B[sd+'_Forearm'],lat,-.5*Math.max(0,Math.sin(ph)))}
  for(const[sd,off]of[['L',0],['R',Math.PI]]){boneRot(B[sd+'_Thigh'],lat,Math.sin(t*.32+off)*.28);boneRot(B[sd+'_Calf'],lat,-.25-.2*Math.sin(t*.32+off+1))}
  boneRot(B.Head,lat,-.75)}
 else if(mode==='punch'){const pr=1-t/10,k2=Math.sin(Math.min(1,pr*1.7)*Math.PI*.5)*(pr<.6?1:Math.max(0,1-(pr-.6)*2.5));const sd=k?'L':'R',o=k?'R':'L',up=_ay;boneRot(B[sd+'_UpperArm'],lat,.6+.9*k2);boneRot(B[sd+'_Forearm'],lat,1.9*(1-k2));boneRot(B[o+'_UpperArm'],lat,.6);boneRot(B[o+'_Forearm'],lat,2);boneRot(B.Spine1,up,(k?1:-1)*.4*k2)}
  else if(mode==='jump'){for(const sd of['L','R']){boneRot(B[sd+'_Thigh'],lat,(sd==='L'?1.05:.6)*k);boneRot(B[sd+'_Calf'],lat,(sd==='L'?-1.5:-.9)*k);boneRot(B[sd+'_UpperArm'],lat,.55*k)}}}
function disposeReal(m){m.userData.mx.stopAllAction();m.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose()})}
function disposePerson(m){if(m.userData.real)return disposeReal(m);m.traverse(o=>{if(o.isMesh&&o.userData.own)o.geometry.dispose();if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose()})}

