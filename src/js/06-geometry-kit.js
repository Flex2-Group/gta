/* ================= geometry kit ================= */
const _o=new THREE.Object3D();
function clean(g){if(g.index)g=g.toNonIndexed();if(!g.attributes.normal)g.computeVertexNormals();const o=new THREE.BufferGeometry();o.setAttribute('position',g.attributes.position.clone());o.setAttribute('normal',g.attributes.normal.clone());if(g.attributes.color)o.setAttribute('color',g.attributes.color.clone());return o}
function xf(g,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){_o.position.set(x,y,z);_o.rotation.set(rx,ry,rz,'XYZ');_o.scale.set(sx,sy,sz);_o.updateMatrix();g.applyMatrix4(_o.matrix);return g}
function tint(g,hex){const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
class Kit{constructor(){this.p={}}
 add(k,g,x,y,z,rx,ry,rz,sx,sy,sz,col){g=xf(clean(g),x,y,z,rx,ry,rz,sx,sy,sz);if(col!==undefined)tint(g,col);(this.p[k]=this.p[k]||[]).push(g);return this}
 out(){const r={};for(const k in this.p)r[k]=mergeGeometries(this.p[k]);return r}}
let CANV=null;function fabricize(m,sc,panels){CANV=CANV||phTex('cotton_jersey','chan');m.onBeforeCompile=sh=>{sh.uniforms.tCv={value:CANV[0]};sh.uniforms.tCvN={value:CANV[1]};
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFP=transformed;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vFP;uniform sampler2D tCv,tCvN;float fbL=0.;').replace('#include <color_fragment>',`#include <color_fragment>
 {vec2 q=vec2(atan(vFP.z,vFP.x)*6.,length(vFP.xz)+vFP.y)/${sc.toFixed(2)};vec3 c=texture2D(tCv,q).rgb*4.6;fbL=dot(c,vec3(.33));diffuseColor.rgb*=mix(vec3(1.),c,.55);
 ${panels?'float pa=atan(vFP.z,vFP.x)/6.2832*12.;float sd=abs(fract(pa)-.5);diffuseColor.rgb*=.9+.1*smoothstep(.0,.06,.5-sd)+.06*sin(pa*3.1416);diffuseColor.rgb*=.78+.22*smoothstep(15.,9.,length(vFP.xz));':''}}`)
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 dpx=dFdx(vViewPosition),dpy=dFdy(vViewPosition);float dhx=dFdx(fbL),dhy=dFdy(fbL);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);vec3 gr=sign(det)*(dhx*r1+dhy*r2)*.04;normal=normalize(abs(det)*normal-gr);}')};return m}
function inst(geo,matl,list,cast=true){const im=new THREE.InstancedMesh(geo,matl,Math.max(1,list.length)),c=new THREE.Color();
 list.forEach((e,i)=>{_o.position.set(e[0],e[1],e[2]);_o.rotation.set(e[7]||0,e[6]||0,0,'YXZ');_o.scale.set(e[3],e[4],e[5]);_o.updateMatrix();im.setMatrixAt(i,_o.matrix);if(e[8]){c.set(e[8]);im.setColorAt(i,c)}});
 im.count=list.length;im.castShadow=cast;im.receiveShadow=true;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.computeBoundingSphere();scene.add(im);return im}
const unitBox=new THREE.BoxGeometry(1,1,1).translate(0,.5,0);

