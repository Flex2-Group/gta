/* ================= buildings ================= */
const bTop=new Float32Array(MW*MH);
const U={night:{value:0}};
function buildBuildings(){
 const rects=[],open={};
 for(let ty=0;ty<MH;ty++){let tx=0;while(tx<MW){if(map[ty*MW+tx]!==BLD){tx++;continue}const s=tx,gx=tx/6|0;while(tx<MW&&map[ty*MW+tx]===BLD&&(tx/6|0)===gx&&tx-s<8)tx++;const key=s+','+tx+','+(ty/5|0);const r=open[key];if(r&&r.y1===ty)r.y1=ty+1;else{const nr={x0:s,x1:tx,y0:ty,y1:ty+1};rects.push(nr);open[key]=nr}}}
 const WALLS=['#e8e0d0','#f0e6c8','#d9e4e8','#e9d3c3','#cfd8d2','#f2efe8','#e6cfa8','#c8d3dc','#efe1d6','#dcdcdc','#f1d9b5','#d7c4b0','#e8c9c0','#cfe0d6'],TALL=['#f4f4f0','#dfe8ee','#cfd9df','#e9e4da','#bcd0dc','#e4ecef'];
 const AWN=['#c0392b','#1f6fb2','#2a9d8f','#e9c46a','#7b3fa0','#e76f51','#2d6a4f','#f4f1e6'],TANK=['#c9ccd0','#2c6fb5','#c9ccd0','#e6e6e2'];
 const bm=new THREE.MeshStandardMaterial({roughness:.8,metalness:.04});
 const STU=phTex('white_stucco','chan');bm.onBeforeCompile=sh=>{sh.uniforms.uNight=U.night;sh.uniforms.tSt={value:STU[0]};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;varying float vBase;varying float vSeed;varying float vH;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nmat4 bIM=modelMatrix*instanceMatrix;vWP=(bIM*vec4(transformed,1.)).xyz;vWN=normalize(mat3(bIM)*objectNormal);vBase=bIM[3].y;vSeed=bIM[3].x*.0131+bIM[3].z*.0071;vH=length(bIM[1].xyz);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform float uNight;uniform sampler2D tSt;varying vec3 vWP;varying vec3 vWN;varying float vBase;varying float vSeed;varying float vH;
float hh3(vec3 p){p=mod(p,251.);return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh3(i),hh3(i+vec3(1,0,0)),f.x),mix(hh3(i+vec3(0,1,0)),hh3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh3(i+vec3(0,0,1)),hh3(i+vec3(1,0,1)),f.x),mix(hh3(i+vec3(0,1,1)),hh3(i+1.),f.x),f.y),f.z);}
vec3 room(vec2 p,vec2 sz,vec3 d,float D,float rs,float lit,float shop){
 float tx=d.x>0.?(sz.x-p.x)/max(d.x,1e-4):-p.x/min(d.x,-1e-4);float ty=d.y>0.?(sz.y-p.y)/max(d.y,1e-4):-p.y/min(d.y,-1e-4);float tz=D/max(d.z,1e-3);
 float t=min(tz,min(tx,ty));vec3 h=vec3(p,0.)+d*t;
 vec3 wall=mix(vec3(.8,.74,.62),vec3(.7,.76,.8),step(.6,rs))*(.82+.18*hh3(vec3(rs*91.)));vec3 c;
 if(t==tz){c=wall;
  if(shop>.5){float sh=fract(h.y/5.);vec3 pc=vec3(hh3(vec3(floor(h.x/1.8),floor(h.y/5.),rs*9.)),hh3(vec3(floor(h.x/1.8)+3.,floor(h.y/5.),1.)),hh3(vec3(floor(h.x/1.8),5.,floor(h.y/5.))));c=h.y<sz.y*.8?mix(vec3(.82),pc*.85+.1,step(.22,sh)):vec3(.95);}
  else{float fu=step(.18,h.x/sz.x)*step(h.x/sz.x,.22+.45*fract(rs*7.))*step(h.y,sz.y*.3);c=mix(c,vec3(.24,.17,.13)+.18*fract(rs*13.),fu);
   float pic=step(.55,fract(rs*3.7))*step(abs(h.x/sz.x-.72),.09)*step(abs(h.y/sz.y-.58),.08);c=mix(c,vec3(.25,.3,.45)+.2*fract(rs*5.),pic);}}
 else if(t==ty)c=d.y<0.?(shop>.5?vec3(.75,.74,.7):vec3(.34,.23,.15)*(.85+.15*step(.5,fract(h.z*.22)))):vec3(.93,.91,.87)*(shop>.5?1.15:1.);
 else c=wall*.8;
 if(d.y>0.&&t==ty&&abs(h.x-sz.x*.5)<2.&&abs(h.z-D*.5)<2.)c=vec3(1.4,1.25,1.);
 return c*mix(1.,.42,h.z/D)*lit;}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
float wmask=0.;vec3 wcell=vec3(0.);vec3 wInt=vec3(0.);float wGlow=0.;float gy=vWP.y-vBase-12.;float flr=gy/27.;float bmp=0.;
vec3 Vd=normalize(vWP-cameraPosition);
if(abs(vWN.y)<.5){
 bool fx=abs(vWN.x)>.5;float uu=fx?vWP.z:vWP.x;float u=uu/14.;vec2 f=fract(vec2(u,flr));wcell=vec3(floor(u),floor(flr),floor(fract(vSeed)*100.));
 vec3 dr=vec3(fx?Vd.z:Vd.x,Vd.y,-dot(Vd,vWN));
 float rnd=hh3(wcell);float st=fract(vSeed*7.31);bool glassT=vH>205.&&st<.55;
 vec3 base=diffuseColor.rgb;float mot=vn3(vWP*.08)*.5+vn3(vWP*.5)*.3+vn3(vWP*2.2)*.2;vec3 stc=texture2D(tSt,vec2(uu,vWP.y)/20.).rgb*4.6;base*=mix(vec3(1.),stc,.8)*(.82+.28*mot);
 float colN=vn3(vec3(uu/1.7,0.,vSeed*40.));float streak=smoothstep(.55,.92,colN)*pow(1.-fract(flr),1.5)*(glassT?0.:.42);base*=1.-streak;if(!glassT&&flr>=1.){float sx=abs(f.x-.5);base*=1.-step(sx,.27)*smoothstep(.3,.02,f.y)*(.12+.14*vn3(vec3(uu*.9,flr,3.)));}
 base*=mix(.68,1.,smoothstep(0.,16.,gy+vn3(vWP*.4)*7.));
 diffuseColor.rgb=base;bmp=mot*.2+dot(stc,vec3(.33))*.45;
 float dayLit=mix(.62,1.,1.-uNight);
 if(flr<1.&&flr>0.){
  if(f.x>.05&&f.x<.95&&f.y>.04&&f.y<.74){wmask=1.;
   if(hh3(wcell+3.)<.4*(1.-uNight)){wmask=0.;diffuseColor.rgb=vec3(.56,.58,.6)*(.74+.26*step(.5,fract(gy*1.3)))*(.85+.2*vn3(vWP*.6));bmp=step(.5,fract(gy*1.3))*.6;}
   else{wInt=room(vec2(f.x*14.,f.y*27.),vec2(14.,27.),dr,26.,hh3(wcell+5.),1.,1.);wGlow=1.;}}
  else if(f.y>.84)diffuseColor.rgb=base*.8;
  else if(f.x<.05||f.x>.95)diffuseColor.rgb=base*.88;
 }else if(flr>=1.){
  float rs=hh3(wcell+5.),on=step(.5,hh3(wcell+7.));
  if(glassT){if(f.y>.08&&f.y<.95&&f.x>.035){wmask=1.;wInt=room(vec2(f.x*14.,f.y*27.),vec2(14.,27.),dr,30.,rs,mix(dayLit*.55,on*1.1+.05,uNight),0.)*vec3(.55,.75,.78);wGlow=on;}else{diffuseColor.rgb=mix(base,vec3(.9),.6);bmp=.6;}}
  else{
   if(f.x>.22&&f.x<.78&&f.y>.3&&f.y<.82){wmask=1.;vec2 wl=vec2((f.x-.22)/.56,(f.y-.3)/.52);
    wInt=room(vec2(f.x*14.,f.y*27.),vec2(14.,27.),dr,17.,rs,mix(dayLit*.7,on*1.15+.04,uNight),0.);wGlow=on;
    float cv=hh3(wcell+11.);
    if(cv<.38){float cw=.18+.3*fract(cv*9.);if(wl.x<cw||wl.x>1.-cw){vec3 cc=mix(vec3(.9,.87,.8),vec3(.75,.55,.45),step(.25,cv))*(.85+.15*sin(wl.x*90.));wInt=cc*mix(dayLit*.9,on*1.2+.1,uNight);}}
    else if(cv<.52){float sl=step(.45,fract(wl.y*22.));wInt=mix(wInt,vec3(.86,.85,.8)*mix(dayLit,on+.1,uNight),sl*step(wl.y,.3+.7*fract(cv*13.)));}
    if(abs(wl.x-.5)<.018)wInt=vec3(.82);
    wInt*=1.-.35*smoothstep(.8,1.,wl.y);}
   else if(f.x>.19&&f.x<.81&&f.y>.27&&f.y<.85){diffuseColor.rgb=vec3(.93,.92,.89);bmp=.7;}
   else if(f.y>.21&&f.y<.27&&f.x>.17&&f.x<.83){diffuseColor.rgb=base*.72;bmp=1.;}
   else if(f.y>.94){diffuseColor.rgb=base*.86;bmp=.5;}}
 }
 diffuseColor.rgb*=(.95+.05*hh3(vec3(floor(u*5.),0.,floor(vSeed*50.))));
 if(wmask>0.){diffuseColor.rgb=wInt*.1;}
}else{diffuseColor.rgb*=.62*(.85+.15*hh3(vec3(floor(vWP.xz/3.),1.)))*(.85+.3*vn3(vWP*.15));}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.04,wmask);')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.12,wmask);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float bH=bmp*.35;vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);float hx=dFdx(bH),hy=dFdy(bH);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);vec3 grd=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*normal-grd);}')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(wmask>0.)totalEmissiveRadiance+=wInt*vec3(.86,.92,.94)*mix(.34,1.3,uNight);');
 };
 const det={ledge:[],cap:[],tank:[],ac:[],house:[],awn:[],leg:[],balc:[],rail:[]};
 const im=new THREE.InstancedMesh(unitBox,bm,rects.length),M4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();
 rects.forEach((r,i)=>{if(sdbrHit(r)){M4.makeScale(0,0,0);im.setMatrixAt(i,M4);return}const cx=(r.x0+r.x1)/2*T,cy=(r.y0+r.y1)/2*T,w=(r.x1-r.x0)*T-2,d=(r.y1-r.y0)*T-2,h0=hash(r.x0*1.3+r.y0,r.y0*.7+r.x1);let h;
  const fb=cx-beachX(cy);
  if(inIsl(cx,cy))h=38+h0*34;else if(cy>5050&&cy<5345&&cx<beachX(cy)+240)h=46+h0*46;else if(cy>5350&&cy<6350&&cx<3100)h=48+h0*60;else if(cx>SUK+200)h=34+h0*44;
  else if(fb>0&&fb<520&&h0<.34)h=210+hash(r.y0,r.x0)*470;else if(h0<.06)h=200+hash(r.x1,r.y1)*300;else h=56+h0*112;
  h=Math.max(27,Math.round(h/27)*27)+2;
  let base=Infinity;for(let ty=r.y0;ty<=r.y1;ty+=Math.max(1,r.y1-r.y0))for(let tx=r.x0;tx<=r.x1;tx+=Math.max(1,r.x1-r.x0))base=Math.min(base,HC[ty*(MW+1)+tx]);
  base-=12;const top=base+h+12,g0=base+12,tall=h>190;M4.compose(new THREE.Vector3(cx,base,cy),q,new THREE.Vector3(w,h+12,d));im.setMatrixAt(i,M4);
  const wc=tall?TALL[hash(r.x0,r.y1)*TALL.length|0]:WALLS[hash(r.y0,r.x1)*WALLS.length|0];c.set(wc);im.setColorAt(i,c);
  for(let ty=r.y0;ty<r.y1;ty++)for(let tx=r.x0;tx<r.x1;tx++)bTop[ty*MW+tx]=top;
  const hh=(a,b)=>hash(cx*.013+a,cy*.017+b);
  det.cap.push([cx,top-1,cy,w+1.8,2.6,d+1.8,0,0,tall?'#d9dcdf':c.clone().multiplyScalar(.82).getStyle()]);
  if(tall||hh(1,1)<.55)for(let y=g0+27;y<top-8;y+=27)det.ledge.push([cx,y-.7,cy,w+(tall?3.2:1.6),1.3,d+(tall?3.2:1.6),0,0,tall?'#f2f2ee':'#e9e5dc']);
  if(tall){det.house.push([cx+(hh(2,2)-.5)*w*.3,top,cy+(hh(3,3)-.5)*d*.3,w*.32,16,d*.3,0,0,'#cfd3d6']);if(hh(9,1)<.5)det.house.push([cx,top+16,cy,w*.12,22,d*.12,0,0,'#9aa0a6'])}
  else if(w>18&&d>18){const nt=1+(hh(4,4)*3|0);for(let k=0;k<nt;k++)det.tank.push([cx+(hh(k,5)-.5)*(w-12),top+1.5,cy+(hh(5,k)-.5)*(d-12),1,1,1,0,0,TANK[hh(k,k)*TANK.length|0]]);
   for(let k=0;k<2;k++)det.ac.push([cx+(hh(k,7)-.5)*(w-8),top+1.5,cy+(hh(7,k)-.5)*(d-8),4,2.8,3,hh(k,8)*3,0,'#dcdcd8'])}
  if(!tall)for(let k=0;k<3;k++){if(hh(k,11)<.4)continue;const side=hh(k,12)*4|0,fl=1+(hh(k,13)*Math.max(1,(h/27|0)-1)|0),y=g0+fl*27-8;if(y>top-6)continue;
   const along=(hh(k,14)-.5)*.8;if(side<2){const z=cy+(side?1:-1)*(d/2+1.4);det.ac.push([cx+along*w,y,z,3.4,2.4,2.4,0,0,'#e4e4e0'])}else{const x=cx+(side===2?1:-1)*(w/2+1.4);det.ac.push([x,y,cy+along*d,2.4,2.4,3.4,0,0,'#e4e4e0'])}}
  const tAt=(tx,ty)=>map[ty*MW+tx],streety=t=>t===SIDE||t===WALK||t===PIER;
  const mx=(r.x0+r.x1)>>1,my=(r.y0+r.y1)>>1,ac=AWN[hh(6,6)*AWN.length|0],ay=g0+19,ap=h<60?0:1;
  if(!tall&&h>=80&&hh(20,1)<.6){const nf=h/27|0,bw=w*(.4+hh(21,2)*.3),bd=d*(.4+hh(22,3)*.3);for(let fl=1;fl<nf;fl++){const y=g0+fl*27;
   if(streety(tAt(mx,r.y1))){const z=r.y1*T-1;det.balc.push([cx,y-.9,z+2.5,bw,.9,5]);det.rail.push([cx,y,z+4.85,bw,4,.3])}
   if(streety(tAt(mx,r.y0-1))){const z=r.y0*T+1;det.balc.push([cx,y-.9,z-2.5,bw,.9,5]);det.rail.push([cx,y,z-4.85,bw,4,.3])}
   if(streety(tAt(r.x1,my))){const x=r.x1*T-1;det.balc.push([x+2.5,y-.9,cy,5,.9,bd]);det.rail.push([x+4.85,y,cy,.3,4,bd])}
   if(streety(tAt(r.x0-1,my))){const x=r.x0*T+1;det.balc.push([x-2.5,y-.9,cy,5,.9,bd]);det.rail.push([x-4.85,y,cy,.3,4,bd])}}}
  if(streety(tAt(mx,r.y1)))det.awn.push([cx,ay,r.y1*T-1,w-3,.5,7,0,.32,ac]);
  if(streety(tAt(mx,r.y0-1)))det.awn.push([cx,ay,r.y0*T+1,w-3,.5,7,Math.PI,.32,ac]);
  if(streety(tAt(r.x1,my)))det.awn.push([r.x1*T-1,ay,cy,d-3,.5,7,Math.PI/2,.32,ac]);
  if(streety(tAt(r.x0-1,my)))det.awn.push([r.x0*T+1,ay,cy,d-3,.5,7,-Math.PI/2,.32,ac]);
  bx2(r,cx,cy,w,d,h,g0,top,tall,hh,streety,tAt,mx,my,wc);
 });
 im.castShadow=true;im.receiveShadow=true;im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere();scene.add(im);
 const dm=new THREE.MeshStandardMaterial({roughness:.75});
 inst(unitBox,dm,det.cap);inst(unitBox,new THREE.MeshStandardMaterial({color:'#e2ded6',roughness:.8}),det.balc);inst(unitBox,new THREE.MeshStandardMaterial({color:'#35383b',roughness:.4,metalness:.6}),det.rail);inst(unitBox,dm,det.ledge);inst(unitBox,dm,det.house);inst(unitBox,new THREE.MeshStandardMaterial({roughness:.5,metalness:.3}),det.ac);
 const tk=new Kit();tk.add('m',new THREE.CylinderGeometry(3.6,3.6,7,14),0,5.6,0);tk.add('m',new THREE.SphereGeometry(3.6,14,6,0,Math.PI*2,0,Math.PI/2),0,9.1,0,0,0,0,1,.35,1);for(const[a,b]of[[-2,-2],[2,-2],[-2,2],[2,2]])tk.add('m',new THREE.BoxGeometry(.5,2.2,.5),a,1.1,b);
 inst(tk.out().m,new THREE.MeshStandardMaterial({metalness:.7,roughness:.3}),det.tank);
 const ag=new THREE.BoxGeometry(1,1,1).translate(0,0,.5);inst(ag,new THREE.MeshStandardMaterial({roughness:.85,side:THREE.DoubleSide}),det.awn);
}

