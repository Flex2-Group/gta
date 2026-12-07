/* ================= water ================= */
function waterNormals(){const s=256,c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d'),id=g.createImageData(s,s);
 const W2=[[3,1,.5],[5,-3,.3],[1,7,.25],[9,6,.15],[-12,9,.1],[17,-4,.07]];
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){let dx=0,dy=0;for(const[a,b,amp]of W2){const ph=2*Math.PI*(a*x+b*y)/s,cc=Math.cos(ph)*amp*2*Math.PI/s*40;dx+=cc*a;dy+=cc*b}
  const nx=-dx,ny=-dy,nz=1,l=Math.hypot(nx,ny,nz),i=(y*s+x)*4;id.data[i]=(nx/l*.5+.5)*255;id.data[i+1]=(ny/l*.5+.5)*255;id.data[i+2]=(nz/l*.5+.5)*255;id.data[i+3]=255}
 g.putImageData(id,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(380,380);return t}
const wn=waterNormals();
const wn2=wn.clone();wn2.repeat.set(97,97);wn2.needsUpdate=true;wn.anisotropy=wn2.anisotropy=8;
const waterMat=new THREE.MeshPhysicalMaterial({color:'#0c6377',roughness:.1,metalness:.15,transparent:true,opacity:.88,normalMap:wn,normalScale:new THREE.Vector2(.22,.22),clearcoat:.4,clearcoatRoughness:.06,clearcoatNormalMap:wn2,clearcoatNormalScale:new THREE.Vector2(.12,.12),ior:1.33,specularIntensity:.6});
const water=new THREE.Mesh(new THREE.PlaneGeometry(40000,40000).rotateX(-Math.PI/2),waterMat);water.position.set(W/2,-1,H/2);water.receiveShadow=true;scene.add(water);

