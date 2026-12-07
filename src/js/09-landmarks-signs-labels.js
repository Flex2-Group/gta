/* ================= landmarks, signs, labels ================= */
function textCanvas(text,{size=40,color='#fff',bg='rgba(10,8,20,.9)',pad=14,font='Anuphan, Arial, sans-serif',glow=false}={}){const c=document.createElement('canvas'),g=c.getContext('2d');g.font=`700 ${size}px ${font}`;const w=Math.ceil(g.measureText(text).width)+pad*2,h=Math.ceil(size*1.45);c.width=w;c.height=h;g.font=`700 ${size}px ${font}`;
 if(bg){g.fillStyle=bg;g.beginPath();g.roundRect?g.roundRect(0,0,w,h,h*.2):g.rect(0,0,w,h);g.fill()}if(glow){g.shadowColor=color;g.shadowBlur=size*.35}g.fillStyle=color;g.textBaseline='middle';g.fillText(text,pad,h/2+2);return c}
const signMats=[];
function buildSigns(){
 for(const s of signs){const tx=s.x/T|0,ty=s.y/T|0;let dir=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const t=map[(ty+dy)*MW+tx+dx];if(t!==BLD&&t!==undefined){dir=[dx,dy];break}}if(!dir)continue;
  const c=textCanvas(s.t,{size:34,color:s.c,glow:true}),tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  const m=new THREE.MeshBasicMaterial({map:tex,toneMapped:false,transparent:true});signMats.push(m);const h=15,w=h*c.width/c.height;
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);const gx=tx*T+16+dir[0]*17.5,gz=ty*T+16+dir[1]*17.5;mesh.position.set(gx,hAt(gx,gz)+30+hash(tx,ty)*16,gz);mesh.rotation.y=Math.atan2(dir[0],dir[1]);scene.add(mesh);signFrame(mesh,w,h,s.c)}
 // Walking Street entrance arch
 {const x=beachX(5005),y=5005,g=hAt(x,y),pm=new THREE.MeshStandardMaterial({color:'#2b2b33',metalness:.6,roughness:.4});for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(5,70,5),pm);p.position.set(x+s*62,g+35,y);p.castShadow=true;scene.add(p)}
  const c=textCanvas('WALKING STREET',{size:64,color:'#ff4fd8',glow:true}),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:t,toneMapped:false,side:THREE.DoubleSide});signMats.push(m);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(124,124*c.height/c.width),m);pl.position.set(x,g+64,y);pl.rotation.y=Math.PI;scene.add(pl)}
 // PATTAYA CITY hillside letters
 {const c=textCanvas('PATTAYA CITY',{size:110,color:'#ffffff',bg:null,font:'Arial Black, Arial, sans-serif'}),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,transparent:true,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:0,side:THREE.DoubleSide});signMats.push(m);m.isLetters=true;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(260,260*c.height/c.width),m);pl.position.set(VIEW.x-40,hAt(VIEW.x,VIEW.y)+22,VIEW.y-70);pl.rotation.y=-Math.PI/2+.5;pl.rotation.x=-.15;scene.add(pl)}
}
function buildBuddha(){const g=hAt(BUDDHA.x,BUDDHA.y),gold=new THREE.MeshStandardMaterial({color:'#d9aa35',metalness:.85,roughness:.28}),white=new THREE.MeshStandardMaterial({color:'#efe9dc',roughness:.6});const grp=new THREE.Group();grp.position.set(BUDDHA.x,g,BUDDHA.y);
 const add=(geo,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;grp.add(o)};
 add(new THREE.CylinderGeometry(78,86,14,8),white,0,7,0);add(new THREE.CylinderGeometry(62,66,10,16),gold,0,19,0);
 add(new THREE.SphereGeometry(40,24,16),gold,0,40,0,1.25,.55,1.1);add(new THREE.SphereGeometry(26,20,14),gold,0,70,0,.85,1.25,.8);add(new THREE.SphereGeometry(15,16,12),gold,6,108,0);add(new THREE.ConeGeometry(5,16,10),gold,6,126,0);
 grp.rotation.y=Math.PI;scene.add(grp)}
function label(text,color,bg,scale=.32){const c=textCanvas(text,{size:30,color,bg}),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,toneMapped:false}));s.scale.set(c.width*scale,c.height*scale,1);return s}

