/* ================= props ================= */
const lampBulbMat=new THREE.MeshBasicMaterial({color:'#555',toneMapped:false});
const strMat=new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false});
function imgSwap(t,url){const i=new Image();i.onload=()=>{t.dispose();t.image=i;t.needsUpdate=true};i.src=url;return t}
function frondTex(){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
 for(let x=6;x<500;x+=3){const tt=x/512,L=Math.max(6,(1-Math.abs(tt-.42)*1.5)*60);for(const s of[-1,1]){g.strokeStyle=`hsl(${80+Math.random()*34},${40+Math.random()*20}%,${18+Math.random()*18+tt*6}%)`;g.lineWidth=2.2;g.beginPath();g.moveTo(x,64);g.quadraticCurveTo(x+9,64+s*L*.4,x+24+Math.random()*4,64+s*L*(.88+Math.random()*.15));g.stroke()}}
 g.strokeStyle='#7a6a40';g.lineWidth=3.5;g.beginPath();g.moveTo(0,64);g.lineTo(512,64);g.stroke();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return imgSwap(t,'tex/palm_frond.png')}
function leafTex(){const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 g.strokeStyle='rgba(70,52,34,.85)';g.lineWidth=1.6;for(let i=0;i<9;i++){const a=r()*6.28;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*90,128+Math.sin(a)*90);g.stroke()}
 for(let i=0;i<560;i++){const a=r()*6.28,d=Math.sqrt(r())*108,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d*.92,rx=6+r()*6,ry=2.4+r()*1.8,l=15+r()*24+(d/108)*6;
  g.save();g.translate(x,y);g.rotate(a+(r()-.5)*1.3);g.fillStyle=`hsl(${80+r()*40|0},${36+r()*26|0}%,${l|0}%)`;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.fill();g.strokeStyle='rgba(20,30,10,.3)';g.lineWidth=.6;g.beginPath();g.moveTo(-rx,0);g.lineTo(rx,0);g.stroke();g.restore()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return imgSwap(t,'tex/leaf_cluster.png')}
function treeGeo(type,seed){let sd=seed*9301+49297;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const[rx,ry,cy,N,qs]=[[14,11,24,78,11],[23,7.5,27,92,12],[8,15,29,66,10]][type],k=new Kit(),bark='#5a4632',th=cy-ry*.45;
 k.add('m',new THREE.CylinderGeometry(type===1?1.1:.9,type===1?2.4:1.8,th,8,3).translate(0,th/2,0),0,0,0,0,0,0,1,1,1,bark);
 const nb=type===2?3:4;for(let i=0;i<nb;i++){const a=i/nb*6.28+r(),L=(type===1?rx*.85:rx*.65)*(.8+r()*.4),el=type===1?.45:type===2?1.15:.8,g=new THREE.CylinderGeometry(.3,.75,L,6).translate(0,L/2,0);
  xf(g,0,th*.82,0,0,0,-(Math.PI/2-el));xf(g,0,0,0,0,a,0);k.add('m',g,0,0,0,0,0,0,1,1,1,bark)}
 const pos=[],nor=[],uv=[],col=[],idx=[],q=new THREE.Quaternion(),e=new THREE.Euler(),tmp=new THREE.Vector3(),n=new THREE.Vector3();let v=0;
 for(let i=0;i<N;i++){const u=r()*2-1,ph=r()*6.28,s=Math.sqrt(1-u*u),rr=.5+.5*Math.sqrt(r()),cx=Math.cos(ph)*s*rx*rr,cc=cy+u*ry*rr,cz=Math.sin(ph)*s*rx*rr,size=qs*(.8+r()*.5),shade=.5+.5*((u+1)/2)*(.55+.45*rr);
  e.set(r()*6.28,r()*6.28,r()*6.28);q.setFromEuler(e);
  for(const[a,b,s1,t1]of[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]]){tmp.set(a*size,b*size,0).applyQuaternion(q);const px=cx+tmp.x,py=cc+tmp.y,pz=cz+tmp.z;pos.push(px,py,pz);n.set(px/rx,(py-cy)/ry+.25,pz/rx).normalize();nor.push(n.x,n.y,n.z);uv.push(s1,t1);col.push(shade,shade*1.02,shade*.96)}
  idx.push(v,v+1,v+2,v,v+2,v+3);v+=4}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));lg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));lg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));lg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));lg.setIndex(idx);
 return{trunk:k.out().m,leaves:lg}}
function palmGeo(h,bend,seed){
 const k=new Kit(),tr=new THREE.CylinderGeometry(1.2,2.3,h,9,18).translate(0,h/2,0).toNonIndexed(),p=tr.attributes.position,cl=new Float32Array(p.count*3),a=new THREE.Color('#7a6247'),b=new THREE.Color('#9b8262');
 for(let i=0;i<p.count;i++){const y=p.getY(i),t=y/h;p.setX(i,p.getX(i)+bend*t*t);const cc=(Math.floor(y/2.4)%2)?a:b;const r=y<3?1.08:1;p.setX(i,p.getX(i)*1);cl.set([cc.r*r,cc.g*r,cc.b*r],i*3)}
 tr.setAttribute('color',new THREE.BufferAttribute(cl,3));tr.computeVertexNormals();k.add('t',tr);
 k.add('t',new THREE.SphereGeometry(2.6,10,8),bend,h,0,0,0,0,1,1.3,1,'#6e5b3a');
 for(let i=0;i<6;i++){const an=i/6*Math.PI*2+seed;k.add('t',new THREE.SphereGeometry(1.35,8,6),bend+Math.cos(an)*2.2,h-1.6-(i%2)*1.2,Math.sin(an)*2.2,0,0,0,1,1,1,i%3?'#5f6d28':'#7a5d2c')}
 const fr=[];const n=15;
 for(let i=0;i<n;i++){const L=26+((seed*7+i*13)%9),g=new THREE.PlaneGeometry(L,13,12,2).rotateX(-Math.PI/2).translate(L/2,0,0),pp=g.attributes.position;
  const droop=10+((i*5+seed*3)%7);for(let j=0;j<pp.count;j++){const x=pp.getX(j),z=pp.getZ(j),t=x/L;pp.setY(j,-t*t*droop+Math.abs(z)*.32*(1-t*.5));pp.setZ(j,z*(1-t*.55))}
  g.computeVertexNormals();const pitch=i<4?.75:.25+((i*3)%4)*.12;xf(g,bend,h+.6,0,0,i/n*Math.PI*2+seed+(i%2)*.2,pitch);fr.push(g)}
 const f=mergeGeometries(fr.map(g=>{const o=new THREE.BufferGeometry();o.setAttribute('position',g.attributes.position);o.setAttribute('normal',g.attributes.normal);o.setAttribute('uv',g.attributes.uv);o.setIndex(g.index);return o}));
 return{trunk:k.out().t,fronds:f}}
function rot(list,ry){return list}
/* ---- 3D grass tufts streamed around the camera ---- */
const GRS={m:null,cx:-1e9,cz:-1e9,u:{uT:{value:0}}};
function bladeClump(nb,seg,sd){let z=sd;const r=()=>(z=(z*16807)%2147483647)/2147483647,P=[],N=[],C=[],I=[],c=new THREE.Color();let v=0;
 for(let b=0;b<nb;b++){const ang=r()*6.283,rad=Math.pow(r(),.6)*2.6,bx=Math.cos(ang)*rad,bz=Math.sin(ang)*rad,h=2.4+r()*4,w=.13+r()*.12,lean=.25+r()*.9,fa=r()*6.283,dx=Math.cos(fa),dz=Math.sin(fa),px=-dz,pz=dx;
  const hu=.2+r()*.07,sa=.35+r()*.25,dry=r()<.14;
  for(let i=0;i<=seg;i++){const t=i/seg,y=h*(t-.12*t*t*lean),o=lean*h*.45*t*t,wd=w*(1-t*.92),cx=bx+dx*o,cz=bz+dz*o;
   const nx=-dx*(1-t)*.3+px*.0,ny=1,nz=-dz*(1-t)*.3;
   c.setHSL(dry?.13:hu,dry?.3:sa+.1,(dry?.26:.09)+t*(dry?.14:.15));
   for(const sgn of[-1,1]){P.push(cx+px*wd*sgn,y,cz+pz*wd*sgn);const bn=new THREE.Vector3(dx+nx,.9*ny,dz+nz).normalize();N.push(bn.x*.5,.86,bn.z*.5);C.push(c.r,c.g,c.b)}
   if(i<seg)I.push(v+i*2,v+i*2+1,v+i*2+2,v+i*2+1,v+i*2+3,v+i*2+2)}
  v+=(seg+1)*2}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g}
function grassInit(){const mk=(geo,N)=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.95,envMapIntensity:.35});
  m.onBeforeCompile=sh=>{sh.uniforms.uT=GRS.u.uT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 wp=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float k=max(0.,transformed.y)/7.;float gs=sin(uT*.9+wp.x*.012+wp.z*.008)*.5+.5;transformed.x+=(sin(uT*2.1+wp.x*.07+transformed.z*.3)*.5+gs*1.2)*k*k*1.2;transformed.z+=cos(uT*1.6+wp.z*.06+transformed.x*.3)*k*k*.8;}')
   .replace('#include <color_vertex>','#include <color_vertex>\n vColor.rgb*=mix(.55,1.,clamp(position.y/3.,0.,1.));')};
  const im=new THREE.InstancedMesh(geo,m,N);im.count=0;im.frustumCulled=false;im.receiveShadow=true;im.castShadow=false;im.userData.noAO=1;scene.add(im);return im};
 GRS.m=mk(bladeClump(22,5,7),9000);GRS.f=mk(bladeClump(10,3,11),12000)}
function grassTick(){if(!GRS.m){if(!built)return;grassInit()}GRS.u.uT.value=performance.now()/1000;const cx=camera.position.x,cz=camera.position.z;
 if(Math.hypot(cx-GRS.cx,cz-GRS.cz)<90)return;GRS.cx=cx;GRS.cz=cz;const R=600,M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),P3=new THREE.Vector3(),c=new THREE.Color();let n=0,nf=0;const N=GRS.m.instanceMatrix.count,NF=GRS.f.instanceMatrix.count;
 const ok=(x,y,t)=>{for(const[a,b]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]]){const k=tileAt(x+a,y+b);if(k!==GRASS&&k!==HILL)return false}return true};
 const x0=Math.max(0,(cx-R)/T|0),x1=Math.min(MW-1,(cx+R)/T|0),y0=Math.max(0,(cz-R)/T|0),y1=Math.min(MH-1,(cz+R)/T|0);
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const t=map[ty*MW+tx];if(t!==GRASS&&t!==HILL)continue;const d=Math.hypot(tx*T+16-cx,ty*T+16-cz);if(d>R)continue;
  const near=d<230,k=near?12:d<420?5:3;for(let i=0;i<k;i++){if(near?n>=N:nf>=NF)break;const x=tx*T+hash(tx*3+i,ty)*T,y=ty*T+hash(ty*5+i,tx+i)*T;if(!ok(x,y,t))continue;const g=hAt(x,y),sc=.55+hash(x,y)*.6;
   Q.setFromAxisAngle(P3.set(0,1,0),hash(y,x)*6.28);M4.compose(P3.set(x,g-.2,y),Q,S.set(sc,sc*(.75+hash(x+1,y)*.6),sc));
   const tn=.85+hash(x+3,y)*.3;c.setRGB(tn*(.95+hash(y,x+2)*.15),tn,tn*.9);if(near){GRS.m.setMatrixAt(n,M4);GRS.m.setColorAt(n,c);n++}else{GRS.f.setMatrixAt(nf,M4);GRS.f.setColorAt(nf,c);nf++}}}
 GRS.m.count=n;GRS.f.count=nf;for(const m of[GRS.m,GRS.f]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
function buildProps(){
 const V=(x,y,z)=>new THREE.Vector3(x,y,z),M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
 /* palms */
 const palms=[];for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const t=map[ty*MW+tx],h=hash(tx+3,ty+7),px=tx*T+16,py=ty*T+16;const isl=inIsl(px,py);
  if(t===SAND&&((!isl&&h<.09&&px>coastX(py)+30)||(isl&&h<.06)))palms.push([px+rnd(-8,8),py+rnd(-8,8)]);
  else if(t===SIDE&&h<.035&&py>1200&&py<5000&&Math.abs(px-beachX(py))<80)palms.push([px,py])}
 const ft=frondTex(),fmat=new THREE.MeshStandardMaterial({map:ft,alphaTest:.45,side:THREE.DoubleSide,roughness:.7}),fdep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:ft,alphaTest:.45});
 const tmat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});
 const PV=[palmGeo(54,3,1),palmGeo(66,8,2),palmGeo(80,14,3)];
 PV.forEach((pv,vi)=>{const list=palms.filter(([x,y])=>(hash(x,y)*3|0)===vi).map(([x,y])=>[x,hAt(x,y)-.5,y,1,.9+hash(y,x)*.25,1,hash(x+1,y)*6.28]);
  inst(pv.trunk,tmat,list);const fm=inst(pv.fronds,fmat,list);fm.customDepthMaterial=fdep;fm.userData.noAO=1});
 /* trees */
 const TV=[treeGeo(0,1),treeGeo(1,2),treeGeo(2,3),treeGeo(0,4),treeGeo(1,5)],lt=leafTex(),treeMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92}),BRK=phTex('bark_brown_02','chan'),leafMat=new THREE.MeshStandardMaterial({map:lt,vertexColors:true,alphaTest:.5,side:THREE.DoubleSide,roughness:.78}),leafDep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:lt,alphaTest:.5});
 treeMat.onBeforeCompile=sh=>{sh.uniforms.tBk={value:BRK[0]};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBW;varying vec3 vBN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvBW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;vBN=normalize(mat3(modelMatrix*instanceMatrix)*objectNormal);');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vBW;varying vec3 vBN;uniform sampler2D tBk;float bkL=0.;').replace('#include <color_fragment>','#include <color_fragment>\n{vec3 w=pow(abs(vBN),vec3(4.));w/=w.x+w.y+w.z+1e-4;vec3 b=(texture2D(tBk,vBW.zy/9.).rgb*w.x+texture2D(tBk,vBW.xz/9.).rgb*w.y+texture2D(tBk,vBW.xy/9.).rgb*w.z)*4.6;bkL=dot(b,vec3(.33));diffuseColor.rgb*=b;}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float bH=bkL*.25;vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);float hx=dFdx(bH),hy=dFdy(bH);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);vec3 grd=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*normal-grd);}')};
 tmat.onBeforeCompile=treeMat.onBeforeCompile;
 const trees=[];for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const t=map[ty*MW+tx],h=hash(tx+3,ty+7);if((t===HILL&&h<(tx>200?.3:.42))||(t===GRASS&&h<(tx>200?.1:.16)))trees.push([tx*T+16+rnd(-9,9),ty*T+16+rnd(-9,9),.8+hash(tx,ty)*.7])}
 for(let y=1300;y<5000;y+=75)for(const s of[-1,1]){const x=secondX(y)+s*60;if(tileAt(x,y)===SIDE)trees.push([x,y,.55])}
 for(let y=0;y<H;y+=110){const x=SUK+(y%220?96:-96);if(tileAt(x,y)===SIDE||tileAt(x,y)===GRASS)trees.push([x,y,.6])}
 TV.forEach((tg,vi)=>{const tc=new THREE.Color(),ch={};for(const t of trees){if((hash(t[0],t[1])*TV.length|0)!==vi)continue;const k=(t[0]/1400|0)+','+(t[1]/1400|0);(ch[k]=ch[k]||[]).push(t)}
  for(const k in ch){const L=ch[k].map(([x,y,s])=>[x,hAt(x,y)-.5,y,s,s,s,hash(y,x)*6.28,0,tc.setHSL(.22+hash(x,y)*.12,.3,.82+hash(y,y)*.18).getStyle()]);inst(tg.trunk,treeMat,L);const lm=inst(tg.leaves,leafMat,L);lm.customDepthMaterial=leafDep;lm.userData.noAO=1}});
 /* street lamps that lean over the road */
 const lk=new Kit();lk.add('m',new THREE.CylinderGeometry(.6,1.05,47,8),0,23.5,0);lk.add('m',new THREE.BoxGeometry(2.6,2.4,2.6),0,1.2,0);lk.add('m',new THREE.CylinderGeometry(.42,.42,13,6),5.6,47.6,0,0,0,Math.PI/2-.12);lk.add('m',new THREE.BoxGeometry(6,1.5,2.8),12.4,48.1,0);
 const lampList=lamps.map(l=>{let ry=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(tileAt(l.x+dx*70,l.y+dy*70)===ROAD){ry=Math.atan2(-dy,dx);break}return[l.x,hAt(l.x,l.y),l.y,1,1,1,ry]});
 inst(lk.out().m,new THREE.MeshStandardMaterial({color:'#5b6066',roughness:.45,metalness:.6}),lampList);
 inst(new THREE.BoxGeometry(5,.5,2.2).translate(12.4,47.2,0),lampBulbMat,lampList,false);
 lamps.forEach((l,i)=>{const ry=lampList[i][6];l.hx=l.x+Math.cos(ry)*12.4;l.hy=l.y-Math.sin(ry)*12.4});
 /* Walking Street string lights */
 const sb=new THREE.InstancedMesh(new THREE.SphereGeometry(1.4,6,4),strMat,strLights.length*7),sc2=new THREE.Color();let n=0;
 for(const l of strLights)for(let k=-3;k<=3;k++){M4.compose(V(l.x+k*17,hAt(l.x,l.y)+36+Math.abs(k)*k*.0+k*k*.5,l.y),q.identity(),V(1,1,1));sb.setMatrixAt(n,M4);sc2.set(NCOL[(n*7)%NCOL.length]);sb.setColorAt(n,sc2);n++}
 scene.add(sb);
 /* concrete power poles and the famous cable tangles */
 const cab=[];const poles=[];for(const r of rasters){if(r.t!==ROAD||r.w>60)continue;const p=line(r.pts,10);let acc=40;let run=[];
  for(let i=1;i<p.length;i++){acc+=dist(p[i-1][0],p[i-1][1],p[i][0],p[i][1]);if(acc<92)continue;acc=0;const dx=p[i][0]-p[i-1][0],dy=p[i][1]-p[i-1][1],l=Math.hypot(dx,dy)||1;const x=p[i][0]-dy/l*(r.w/2+9),y=p[i][1]+dx/l*(r.w/2+9);const t=tileAt(x,y);if(t===BLD||t===SEA||t===ROAD){run.push(null);continue}const o={x,y,a:Math.atan2(dy,dx)};poles.push(o);run.push(o)}
  for(let i=1;i<run.length;i++)if(run[i]&&run[i-1])cable(run[i-1],run[i])}
 function cable(A,B){const pa=pAt(A),pb=pAt(B);for(let c=0;c<pa.length;c++){const a=pa[c],b=pb[c],sag=5+((c*7)%5);let px=a[0],py=a[1],pz=a[2];for(let s=1;s<=8;s++){const t=s/8,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),z=a[2]+(b[2]-a[2])*t;cab.push(px,py,pz,x,y,z);px=x;py=y;pz=z}}}
 function pAt(P){const g=hAt(P.x,P.y),nx=-Math.sin(P.a),nz=Math.cos(P.a),o=[];for(const[y,z]of[[57,-5.5],[57,-2],[57,2],[57,5.5],[49,-1.2],[48.5,-.5],[48.2,.3],[47.8,1],[44,0]])o.push([P.x+nx*z,g+y,P.y+nz*z]);return o}
 const pk=new Kit();pk.add('m',new THREE.CylinderGeometry(.9,1.5,60,7),0,30,0);pk.add('m',new THREE.BoxGeometry(1.1,1.1,14),0,57,0);pk.add('m',new THREE.BoxGeometry(1,1,7),0,49,0);
 for(const z of[-5.5,-2,2,5.5])pk.add('m',new THREE.CylinderGeometry(.35,.35,1.4,5),0,58.2,z);
 const pg=pk.out().m;inst(pg,new THREE.MeshStandardMaterial({color:'#9a978e',roughness:.9}),poles.map(o=>[o.x,hAt(o.x,o.y),o.y,1,1,1,-o.a]));
 const tfm=poles.filter((o,i)=>i%5===2);inst(new THREE.CylinderGeometry(2.2,2.2,6,10).translate(2.6,40,0),new THREE.MeshStandardMaterial({color:'#7d8288',metalness:.5,roughness:.5}),tfm.map(o=>[o.x,hAt(o.x,o.y),o.y,1,1,1,-o.a]));
 const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(cab,3));const cl=new THREE.LineSegments(cg,new THREE.LineBasicMaterial({color:'#141414'}));scene.add(cl);
 /* beach umbrellas and deck chairs */
 const umb=[],chairs=[],UC=['#e8443a','#f4c430','#2f7fd1','#ffffff','#2aa876','#ff7aa2','#f08a24'];
 const beach=(y0,y1)=>{for(let y=y0;y<y1;y+=36){const cx=coastX(y);for(const off of[52,88]){const x=cx+off+rnd(-5,5);if(tileAt(x,y)===SAND&&hash(y,off)<.72){umb.push([x,hAt(x,y),y,1,1,1,0,0,UC[hash(x,y)*UC.length|0]]);for(const s of[-1,1])chairs.push([x-4,hAt(x,y),y+s*5.5,1,1,1,Math.PI])}}}};
 beach(1300,4950);beach(6500,9200);
 inst(new THREE.ConeGeometry(15,5,12,1,true).translate(0,22,0),fabricize(new THREE.MeshStandardMaterial({roughness:.85,side:THREE.DoubleSide}),1.6,1),umb);
 inst(new THREE.CylinderGeometry(.45,.45,22,6).translate(0,11,0),new THREE.MeshStandardMaterial({color:'#ddd',roughness:.5}),umb);
 const ck=new Kit();ck.add('m',new THREE.BoxGeometry(9,.7,4.4),-1,3.2,0,0,0,0,1,1,1,'#2d6db5');ck.add('m',new THREE.BoxGeometry(5,.7,4.4),5,5.2,0,0,0,.75,1,1,1,'#2d6db5');for(const[x,z]of[[-5,-1.9],[-5,1.9],[3,-1.9],[3,1.9]])ck.add('m',new THREE.BoxGeometry(.6,3,.6),x,1.5,z,0,0,0,1,1,1,'#e9e4d8');
 inst(ck.out().m,fabricize(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75}),.9,0),chairs);
}

