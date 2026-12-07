/* ================= ground mesh ================= */
const GCOL={[SAND]:'#efdcab',[ROAD]:'#3e4146',[SIDE]:'#bdb7aa',[BLD]:'#8c877c',[GROUND]:'#a48d6c',[GRASS]:'#6a9a4c',[HILL]:'#4f8040',[WALK]:'#6a4660',[PIER]:'#8a6a45',[TEMPLE]:'#e3c25e'};
/* ---- v10: textured ground (asphalt, pavers, grass, sand, rock) + smooth road-edge distance field ---- */
let GTU=null,GKD=null,GKC=null;
/* ---- v12: photo-scanned CC0 textures (Poly Haven, see tex/CREDITS.txt), swapped in over the generated ones when loaded ---- */
function phLoad(name,dTex,nTex,mode){const a=new Image();a.onload=()=>{const S=a.width,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.drawImage(a,0,0);const d=g.getImageData(0,0,S,S),x=d.data;let m=[0,0,0];for(let i=0;i<x.length;i+=4){m[0]+=x[i];m[1]+=x[i+1];m[2]+=x[i+2]}const n=x.length/4;m=m.map(v=>v/n);const L=(m[0]+m[1]+m[2])/3,k=mode==='lum'?[128/L,128/L,128/L]:m.map(v=>128/v);
  for(let i=0;i<x.length;i+=4){x[i]=Math.min(255,x[i]*k[0]);x[i+1]=Math.min(255,x[i+1]*k[1]);x[i+2]=Math.min(255,x[i+2]*k[2])}g.putImageData(d,0,0);dTex.dispose();dTex.image=c;dTex.needsUpdate=true};a.src=`tex/${name}_diff.jpg`;
 if(nTex){const b=new Image();b.onload=()=>{nTex.dispose();nTex.image=b;nTex.needsUpdate=true};b.src=`tex/${name}_nor.jpg`}}
function phTex(name,mode){const an=Math.min(8,renderer.capabilities.getMaxAnisotropy()),mk=(rgb,srgb)=>{const c=document.createElement('canvas');c.width=c.height=4;const g=c.getContext('2d');g.fillStyle=`rgb(${rgb})`;g.fillRect(0,0,4,4);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=an;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
 const d=mk([128,128,128],1),n=mk([128,128,255],0);phLoad(name,d,n,mode);return[d,n]}
function gTexGen(kind){const S=512,mk=()=>{const c=document.createElement('canvas');c.width=c.height=S;return c},ca=mk(),ch=mk(),g=ca.getContext('2d'),h=ch.getContext('2d');let sd=kind*7919+17;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const W=(fn,x,y,m)=>{for(const ox of[-S,0,S])for(const oy of[-S,0,S]){const X=x+ox,Y=y+oy;if(X>-m&&X<S+m&&Y>-m&&Y<S+m)fn(X,Y)}};
 const blob=(x,y,rx,ry,rot,c,hv)=>W((X,Y)=>{g.fillStyle=c;g.beginPath();g.ellipse(X,Y,rx,ry,rot,0,7);g.fill();if(hv!==null){h.fillStyle=hv;h.beginPath();h.ellipse(X,Y,rx,ry,rot,0,7);h.fill()}},x,y,Math.max(rx,ry)+1);
 const stroke=(pts,w,c,hv)=>{let a=1e9,b=1e9,A=-1e9,B=-1e9;for(const[x,y]of pts){a=Math.min(a,x);b=Math.min(b,y);A=Math.max(A,x);B=Math.max(B,y)}
  for(const ox of[-S,0,S])for(const oy of[-S,0,S]){if(A+ox<-w||a+ox>S+w||B+oy<-w||b+oy>S+w)continue;for(const[ctx,col]of[[g,c],[h,hv]]){if(col===null)continue;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x+ox,y+oy):ctx.moveTo(x+ox,y+oy));ctx.stroke()}}};
 const grey=(l,a=1)=>`rgba(${l|0},${l|0},${l|0},${a})`,walk=(n,st,tw)=>{let x=r()*S,y=r()*S,a=r()*6.28;const p=[[x,y]];for(let k=0;k<n;k++){a+=(r()-.5)*tw;x+=Math.cos(a)*st;y+=Math.sin(a)*st;p.push([x,y])}return p};
 let ns=2,bl=.8;
 if(kind===0){// asphalt: bitumen with exposed aggregate, pits and a few cracks
  g.fillStyle='#45474b';g.fillRect(0,0,S,S);h.fillStyle=grey(90);h.fillRect(0,0,S,S);
  for(let i=0;i<15000;i++){const x=r()*S,y=r()*S,rr=.5+r()*r()*2.4,l=55+r()*95,w=r()<.15?12:0;blob(x,y,rr,rr*(.6+r()*.4),r()*3,`rgb(${l+w|0},${l+w*.6|0},${l|0})`,grey(120+r()*135))}
  for(let i=0;i<4500;i++)blob(r()*S,r()*S,.5+r()*.8,.5+r()*.8,0,'rgba(20,20,22,.8)',grey(20));
  for(let i=0;i<3;i++)stroke(walk(50,5,.9),1+r()*1.5,'rgba(22,22,24,.85)',grey(0));
  ns=3;bl=.6}
 else if(kind===1){// square concrete pavers, 4x4 per texture
  g.fillStyle='#55524c';g.fillRect(0,0,S,S);h.fillStyle=grey(0);h.fillRect(0,0,S,S);const P=S/4;
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const l=150+r()*40,t=(r()-.5)*10;g.fillStyle=`rgb(${l+t|0},${l|0},${l-t-6|0})`;g.fillRect(i*P+3,j*P+3,P-6,P-6);h.fillStyle=grey(150);h.fillRect(i*P+3,j*P+3,P-6,P-6);h.fillStyle=grey(225);h.fillRect(i*P+8,j*P+8,P-16,P-16)}
  for(let i=0;i<9000;i++)blob(r()*S,r()*S,.5+r()*1.1,.5+r()*1.1,0,grey(r()<.5?90:230,.25),grey(r()<.5?120:255,.2));
  for(let i=0;i<40;i++){const rr=8+r()*40;blob(r()*S,r()*S,rr,rr*(.4+r()*.6),r()*3,`rgba(40,35,28,${.04+r()*.08})`,null)}
  for(let i=0;i<4;i++)stroke(walk(10,4,1.2),1,'rgba(40,38,34,.6)',grey(60));
  ns=2.2;bl=1.8}
 else if(kind===2){// grass: blades over dirt
  g.fillStyle='#55803c';g.fillRect(0,0,S,S);h.fillStyle=grey(60);h.fillRect(0,0,S,S);
  for(let i=0;i<260;i++)blob(r()*S,r()*S,6+r()*20,4+r()*14,r()*3,`rgba(${95+r()*40|0},${82+r()*30|0},40,${.1+r()*.14})`,null);
  for(let i=0;i<17000;i++){const x=r()*S,y=r()*S,a=-Math.PI/2+(r()-.5)*1.8,L=3+r()*8,l=16+r()*32;stroke([[x,y],[x+Math.cos(a)*L,y+Math.sin(a)*L]],.8+r()*.9,`hsl(${78+r()*30|0},${32+r()*30|0}%,${l|0}%)`,grey(60+l*4))}
  ns=2;bl=.5}
 else if(kind===3){// sand: grains + wind ripples
  const id=g.createImageData(S,S),hd=h.createImageData(S,S);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const rp=Math.sin(2*Math.PI*(y*6/S+.08*Math.sin(2*Math.PI*x*2/S)+.03*Math.sin(2*Math.PI*(x*5+y*3)/S))),gr=r(),l=200+gr*40-(r()<.03?70:0),i=(y*S+x)*4;
   id.data[i]=l;id.data[i+1]=l*.9;id.data[i+2]=l*.72;id.data[i+3]=255;const hv=128+rp*45+gr*55;hd.data[i]=hd.data[i+1]=hd.data[i+2]=hv;hd.data[i+3]=255}
  g.putImageData(id,0,0);h.putImageData(hd,0,0);
  for(let i=0;i<120;i++)blob(r()*S,r()*S,1+r()*2.5,1+r()*1.5,r()*3,`rgba(${230+r()*25|0},${215+r()*25|0},190,.9)`,grey(255));
  ns=1.4;bl=.6}
 else{// rock / exposed hillside
  g.fillStyle='#7a7266';g.fillRect(0,0,S,S);h.fillStyle=grey(128);h.fillRect(0,0,S,S);
  for(let i=0;i<900;i++){const rr=4+r()*r()*40,l=80+r()*90;blob(r()*S,r()*S,rr,rr*(.5+r()*.5),r()*3,`rgba(${l+10|0},${l|0},${l-12|0},.35)`,grey(60+r()*190,.35))}
  for(let i=0;i<8;i++)stroke(walk(30,6,.7),1+r()*2,'rgba(40,36,30,.7)',grey(0));
  for(let i=0;i<6000;i++)blob(r()*S,r()*S,.6+r(),.6+r(),0,grey(r()<.5?40:200,.3),null);
  ns=3;bl=1}
 // normalise albedo so its mean is mid-grey (the shader multiplies it onto the tile colour)
 {const d=g.getImageData(0,0,S,S),a=d.data;let m=[0,0,0];for(let i=0;i<a.length;i+=4){m[0]+=a[i];m[1]+=a[i+1];m[2]+=a[i+2]}const n=a.length/4;m=m.map(v=>128/(v/n));const lum=(m[0]+m[1]+m[2])/3;
  for(let i=0;i<a.length;i+=4)for(let c=0;c<3;c++)a[i+c]=Math.min(255,a[i+c]*(kind===2?lum:m[c]));g.putImageData(d,0,0)}
 // blur height seamlessly, then build a tangent-space normal map
 const big=document.createElement('canvas');big.width=big.height=S*3;const bx=big.getContext('2d');for(let i=0;i<3;i++)for(let j=0;j<3;j++)bx.drawImage(ch,i*S,j*S);
 const hb=mk(),hx=hb.getContext('2d');hx.filter=`blur(${bl}px)`;hx.drawImage(big,-S,-S);hx.filter='none';
 const hd=hx.getImageData(0,0,S,S).data,nc=mk(),nx=nc.getContext('2d'),nd=nx.createImageData(S,S),H=(a,b)=>hd[(((b+S)%S)*S+((a+S)%S))*4]/255;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=(H(x+1,y)-H(x-1,y))*ns,dy=(H(x,y+1)-H(x,y-1))*ns,X=-dx,Y=dy,l=Math.hypot(X,Y,1),i=(y*S+x)*4;nd.data[i]=(X/l*.5+.5)*255;nd.data[i+1]=(Y/l*.5+.5)*255;nd.data[i+2]=(1/l*.5+.5)*255;nd.data[i+3]=255}
 nx.putImageData(nd,0,0);return[ca,nc]}
function roadSDF(){const R=8,GW=Math.ceil(MW*T/R),GH=Math.ceil(MH*T/R),F=new Float32Array(GW*GH).fill(40);
 for(const r of rasters){if(r.t!==ROAD)continue;const rad=r.w/2,p=r.pts;for(let i=1;i<p.length;i++){const[ax,ay]=p[i-1],[bx,by]=p[i],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1;
  const x0=Math.max(0,Math.floor((Math.min(ax,bx)-rad-40)/R)),x1=Math.min(GW-1,Math.ceil((Math.max(ax,bx)+rad+40)/R)),y0=Math.max(0,Math.floor((Math.min(ay,by)-rad-40)/R)),y1=Math.min(GH-1,Math.ceil((Math.max(ay,by)+rad+40)/R));
  for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const px=gx*R+R/2,py=gy*R+R/2;let t=((px-ax)*dx+(py-ay)*dy)/l2;t=t<0?0:t>1?1:t;const d=Math.hypot(px-ax-dx*t,py-ay-dy*t)-rad,k=gy*GW+gx;if(d<F[k])F[k]=d}}}
 const U=new Uint8Array(GW*GH);for(let i=0;i<U.length;i++)U[i]=Math.max(0,Math.min(255,Math.round((F[i]+40)*255/80)));
 const t=new THREE.DataTexture(U,GW,GH,THREE.RedFormat,THREE.UnsignedByteType);t.unpackAlignment=1;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return[t,GW*R,GH*R,U,GW,GH]}
function kindField(U,GW,GH){const R=8,RAD=44,out=new Uint8Array(GW*GH*4),uni=new Uint8Array(MW*MH),ex=k=>k===PIER||k===TEMPLE;
 const vh=(i,j)=>{let h=(i*374761393+j*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296},vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(vh(i,j)*(1-u)+vh(i+1,j)*u)*(1-v)+(vh(i,j+1)*(1-u)+vh(i+1,j+1)*u)*v};
 for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const k=map[ty*MW+tx];let u=1;for(let j=-3;j<=3&&u;j++)for(let i=-3;i<=3;i++){const a=tx+i,b=ty+j;if(a<0||b<0||a>=MW||b>=MH)continue;const kk=map[b*MW+a];if(kk!==k&&!ex(kk)){u=0;break}}uni[ty*MW+tx]=u}
 const acc=new Float32Array(16);
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const o=(gy*GW+gx)*4,px=gx*R+R/2,py=gy*R+R/2,tx0=Math.min(MW-1,px/T|0),ty0=Math.min(MH-1,py/T|0),k0=map[ty0*MW+tx0];out[o+3]=U[gy*GW+gx];
  if(uni[ty0*MW+tx0]){out[o]=out[o+1]=k0*20;out[o+2]=255;continue}
  const wx=px+(vn(px/53,py/53)-.5)*34+(vn(px/13+5,py/13)-.5)*9,wy=py+(vn(px/53+19,py/53+7)-.5)*34+(vn(px/13,py/13+9)-.5)*9,cx=Math.floor(wx/T),cy=Math.floor(wy/T);acc.fill(0);
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=cx+i,b=cy+j;if(a<0||b<0||a>=MW||b>=MH)continue;const kk=map[b*MW+a];if(ex(kk))continue;
   const dx=Math.max(a*T-wx,0,wx-(a+1)*T),dy=Math.max(b*T-wy,0,wy-(b+1)*T),d=Math.hypot(dx,dy);if(d>=RAD)continue;let w=1-d/RAD;acc[kk]+=w*w*(3-2*w)}
  let ka=k0,wa=-1,kb=k0,wb=0;for(let k=0;k<12;k++)if(acc[k]>wa){wa=acc[k];ka=k}for(let k=0;k<12;k++)if(k!==ka&&acc[k]>wb){wb=acc[k];kb=k}
  if(wa<=0){ka=kb=k0;wa=1;wb=0}out[o]=ka*20;out[o+1]=(wb>0?kb:ka)*20;out[o+2]=Math.round((wa-wb)/(wa+wb)*255)}
 const t=new THREE.DataTexture(out,GW,GH,THREE.RGBAFormat,THREE.UnsignedByteType);t.magFilter=t.minFilter=THREE.NearestFilter;t.needsUpdate=true;return t}
function groundU(){if(GTU)return GTU;const an=Math.min(8,renderer.capabilities.getMaxAnisotropy()),mkT=(c,srgb)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=an;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
 const L=[0,1,2,3,4].map(k=>gTexGen(k).map((c,i)=>mkT(c,i===0))),[sdf,sw,shh,sdU,sgw,sgh]=roadSDF(),kf=kindField(sdU,sgw,sgh);sdf.dispose();
 const W8=phTex('herringbone_brick_02','chan');GTU={tWk:{value:W8[0]},tWkN:{value:W8[1]},tAs:{value:L[0][0]},tAsN:{value:L[0][1]},tPv:{value:L[1][0]},tPvN:{value:L[1][1]},tGr:{value:L[2][0]},tGrN:{value:L[2][1]},tSd:{value:L[3][0]},tSdN:{value:L[3][1]},tRk:{value:L[4][0]},tRkN:{value:L[4][1]},tKf:{value:kf},uWS:{value:new THREE.Vector2(sw,shh)},uKG:{value:new THREE.Vector2(sgw,sgh)},uMT:{value:new THREE.Vector2(MW,MH)}};
 {const kc=new THREE.DataTexture(GKC,MW,MH,THREE.RGBAFormat,THREE.UnsignedByteType);kc.colorSpace=THREE.SRGBColorSpace;kc.magFilter=kc.minFilter=THREE.LinearFilter;kc.needsUpdate=true;GTU.tKc={value:kc}}
 for(const[nm,a,b,md]of[['asphalt_02','tAs','tAsN','chan'],['concrete_tiles','tPv','tPvN','chan'],['grass_ground','tGr','tGrN','lum'],['coast_sand_01','tSd','tSdN','lum'],['aerial_rocks_02','tRk','tRkN','lum']])phLoad(nm,GTU[a].value,GTU[b].value,md);return GTU}
function patchGround(m){m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,groundU());
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float kind;varying float vKind;varying vec3 vGW;varying vec3 vGN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvKind=kind;vGW=(modelMatrix*vec4(transformed,1.)).xyz;vGN=normalize(mat3(modelMatrix)*objectNormal);');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vKind;varying vec3 vGW;varying vec3 vGN;uniform sampler2D tWk,tWkN,tAs,tAsN,tPv,tPvN,tGr,tGrN,tSd,tSdN,tRk,tRkN,tKf;uniform vec2 uWS;\nfloat gh(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1.,0.)),f.x),mix(gh(i+vec2(0.,1.)),gh(i+1.),f.x),f.y);}\nuniform vec2 uKG;vec4 kfT(vec2 c){return texelFetch(tKf,ivec2(clamp(c,vec2(0.),uKG-1.)),0);}float gSdf(vec2 q){vec2 c=q/8.-.5,b=floor(c),f=c-b;return mix(mix(kfT(b).a,kfT(b+vec2(1.,0.)).a,f.x),mix(kfT(b+vec2(0.,1.)).a,kfT(b+1.).a,f.x),f.y)*80.-40.;}\nuniform sampler2D tKc;uniform vec2 uMT;'+'\nvoid gMat(float gK,vec2 gQ,float gBig,inout vec3 col,inout vec3 gNm,inout float gNs,inout float gRough){\n float gSd=40.;if(abs(gK-2.)<.5||abs(gK-3.)<.5){gSd=gSdf(gQ);if(abs(gK-2.)<.5&&gSd>30.)gSd=-5.;gK=gSd<0.?2.:3.;}\n if(abs(gK-2.)<.5){vec2 uv=gQ/26.,uv2=mat2(.8,-.6,.6,.8)*gQ/33.+.37;float sw=smoothstep(.35,.65,gn(gQ/83.+3.));vec3 a=mix(texture2D(tAs,uv).rgb,texture2D(tAs,uv2).rgb,sw);float m2=dot(texture2D(tAs,gQ/171.+.31).rgb,vec3(.333));\n  col=vec3(.135,.128,.118)*mix(a*4.6,vec3(1.),.2)*(.82+.36*m2)*(.86+.28*gBig);\n  float patchy=smoothstep(.62,.66,gn(gQ/31.+7.));col*=1.-patchy*.14;\n  col*=1.-.35*smoothstep(-4.,0.,gSd);\n  gNm=mix(texture2D(tAsN,uv).xyz,texture2D(tAsN,uv2).xyz,sw)*2.-1.;gNs=1.;gRough=.96-.2*smoothstep(.6,.85,gn(gQ/45.));}\n else if(abs(gK-3.)<.5){vec2 uv=gQ/24.;vec3 a=texture2D(tPv,uv).rgb;col=vec3(.34,.325,.3)*pow(a*4.6,vec3(1.25))*(.86+.24*gBig);gNm=texture2D(tPvN,uv).xyz*2.-1.;gNs=1.;gRough=.8;\n  if(gSd<2.4){float s=step(.5,fract((gQ.x+gQ.y)/18.));col=mix(vec3(.5,.05,.035),vec3(.78,.77,.72),s)*(.88+.18*gBig);gRough=.6;\n   vec2 gd=vec2(gSdf(gQ+vec2(4.,0.))-gSdf(gQ-vec2(4.,0.)),gSdf(gQ+vec2(0.,4.))-gSdf(gQ-vec2(0.,4.)));gd/=max(length(gd),1e-4);\n   float tilt=smoothstep(2.4,0.,gSd)*1.6;gNm=vec3(-gd*tilt,1.);col*=1.-.25*smoothstep(1.2,0.,gSd);}}\n else if(gK>5.5&&gK<7.5){vec2 uv=gQ/30.,uv2=mat2(.8,-.6,.6,.8)*gQ/37.+.21;float sw=smoothstep(.35,.65,gn(gQ/71.+9.));vec3 a=mix(texture2D(tGr,uv).rgb,texture2D(tGr,uv2).rgb,sw);float m2=dot(texture2D(tGr,gQ/97.+.5).rgb,vec3(.333));\n  vec3 c=col*a*4.6*(.7+.6*m2)*(.82+.36*gBig);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.78)*.8;vec3 nm=mix(texture2D(tGrN,uv).xyz,texture2D(tGrN,uv2).xyz,sw)*2.-1.;\n  float sl=smoothstep(.1,.32,1.-normalize(vGN).y);vec3 rk=texture2D(tRk,gQ/64.).rgb*4.6*vec3(.4,.37,.32)*(.8+.4*gBig);vec3 rn=texture2D(tRkN,gQ/64.).xyz*2.-1.;\n  col=mix(c,rk,sl);gNm=mix(nm,rn,sl);gNs=1.;gRough=.95;}\n else if(abs(gK-1.)<.5||gK<.5){vec2 uv=gQ/30.,uv2=mat2(.8,-.6,.6,.8)*gQ/41.+.6;vec3 a=mix(texture2D(tSd,uv).rgb,texture2D(tSd,uv2).rgb,smoothstep(.35,.65,gn(gQ/77.)));col*=a*4.6*(.92+.12*gBig);gNm=texture2D(tSdN,uv).xyz*2.-1.;gNs=gK<.5?.0:1.;gRough=.95;}\n else if(abs(gK-5.)<.5){vec2 uv=gQ/34.;vec3 a=texture2D(tSd,uv).rgb;vec3 c=col*a*4.2*(.8+.34*gBig);float gw=smoothstep(.55,.8,gn(gQ/19.)*.7+gn(gQ/5.)*.3);vec3 g=vec3(.16,.22,.09)*texture2D(tGr,gQ/30.).rgb*4.6;col=mix(c,g,gw*.6);gNm=mix(texture2D(tSdN,uv).xyz,texture2D(tGrN,gQ/30.).xyz,gw)*2.-1.;gNs=1.;gRough=.96;}\n else if(abs(gK-8.)<.5){vec2 uv=gQ/22.;col=vec3(.4,.33,.27)*texture2D(tWk,uv).rgb*4.6*(.88+.24*gBig);gNm=texture2D(tWkN,uv).xyz*2.-1.;gNs=1.;gRough=.75;}\n else if(abs(gK-9.)<.5){float f=fract(gQ.x/5.);col*=.85+.22*gh(vec2(floor(gQ.x/5.),3.))-step(f,.1)*.4;gRough=.8;}\n else if(abs(gK-10.)<.5){vec2 f=fract(gQ/12.);col*=1.-max(step(f.x,.05),step(f.y,.05))*.25;gRough=.5;}\n else if(gK<11.5&&gK>10.5){}\n else col*=.82+.25*gBig;\n}\n')
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec2 gQ=vGW.xz;float gBig=gn(gQ/90.)*.6+gn(gQ/23.)*.4;float gRough=.92;vec3 gNm=vec3(0.,0.,1.);float gNs=0.;float gK=vKind;
 vec2 wq=gQ+(vec2(gn(gQ/7.),gn(gQ/7.+13.))-.5)*5.;
 if(gK<8.5||gK>10.5){diffuseColor.rgb=texture2D(tKc,(gQ+(vec2(gn(gQ/41.),gn(gQ/41.+17.))-.5)*30.)/32./uMT).rgb;
  vec2 c=wq/8.-.5,b=floor(c),f=c-b;f=f*f*(3.-2.*f);float kk[8];float ww[8];int nk=0;
  for(int i=0;i<4;i++){vec2 o=vec2(float(i-(i/2)*2),float(i/2));vec4 t=kfT(b+o);float bw=(o.x>.5?f.x:1.-f.x)*(o.y>.5?f.y:1.-f.y);float m=t.b;
   float ka=floor(t.r*12.75+.5),kb=floor(t.g*12.75+.5);float wa=bw*(.5+.5*m),wb=bw*(.5-.5*m);
   bool fa=false,fb=false;for(int j=0;j<8;j++){if(j>=nk)break;if(kk[j]==ka){ww[j]+=wa;fa=true;}else if(kk[j]==kb){ww[j]+=wb;fb=true;}}
   if(!fa){kk[nk]=ka;ww[nk]=wa;nk++;}if(!fb&&kb!=ka){kk[nk]=kb;ww[nk]=wb;nk++;}}
  float kA=kk[0],WA=ww[0],kB=kk[0],WB=-1.;for(int j=1;j<8;j++){if(j>=nk)break;if(ww[j]>WA){kA=kk[j];WA=ww[j];}}
  for(int j=0;j<8;j++){if(j>=nk)break;if(kk[j]!=kA&&ww[j]>WB){kB=kk[j];WB=ww[j];}}
  if(WB<0.){kB=kA;WB=0.;}
  gK=kA;float mg=(WA-WB)/max(WA+WB,1e-4);
  bool nat=(kA<1.5||kA==5.||kA==6.||kA==7.)&&(kB<1.5||kB==5.||kB==6.||kB==7.);float band=nat?.75:.16;
  vec3 cA=diffuseColor.rgb;gMat(kA,gQ,gBig,cA,gNm,gNs,gRough);
  if(kB!=kA&&mg<band&&!((kA==2.||kA==3.)&&(kB==2.||kB==3.))){vec3 cB=diffuseColor.rgb,nB=vec3(0.,0.,1.);float sB=0.,rB=.92;gMat(kB,gQ,gBig,cB,nB,sB,rB);
   float t=.5-.5*mg/band;if(nat){float nz=gn(gQ/6.)*.55+gn(gQ/2.3)*.45;t=smoothstep(.15,.85,t+(nz-.5)*.55);}else t=smoothstep(0.,1.,t);
   cA=mix(cA,cB,t);gNm=mix(gNm,nB,t);gNs=mix(gNs,sB,t);gRough=mix(gRough,rB,t);}
  diffuseColor.rgb=cA;}
 else gMat(gK,gQ,gBig,diffuseColor.rgb,gNm,gNs,gRough);
 {float dc=length(vGW-cameraPosition);float fd=1.-smoothstep(60.,260.,dc);if(fd>0.&&gK!=0.&&gK!=4.){float md=gn(gQ*.9)*.5+gn(gQ*2.3)*.3+gn(gQ*5.1)*.2;diffuseColor.rgb*=1.+(md-.5)*.22*fd;gNs*=1.+.6*fd;}}
`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=gRough;')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(gNs>0.){vec3 gWN=normalize(vGN);vec3 gT=normalize(vec3(1.,0.,0.)-gWN*gWN.x);vec3 gB=cross(gT,gWN);vec3 tn=normalize(vec3(gNm.xy*gNs,max(gNm.z,.05)));vec3 pn=normalize(gT*tn.x+gB*tn.y+gWN*tn.z);normal=normalize((viewMatrix*vec4(pn,0.)).xyz);}`);}}
function buildGround(){
 const n=MW*MH,pos=new Float32Array(n*12),col=new Float32Array(n*12),kind=new Float32Array(n*4),idx=new Uint32Array(n*6),c=new THREE.Color(),deep=new THREE.Color('#123f4a'),shal=new THREE.Color('#cfdcb4'),ROCK=new THREE.Color('#8a7f6a'),DKG=new THREE.Color('#2f5a2a'),LAKEC=new THREE.Color('#2d5f52');
 let p=0,q=0,v=0;GKD=new Uint8Array(n);GKC=new Uint8Array(n*4);
 for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const t=map[ty*MW+tx],x0=tx*T,y0=ty*T,k=ty*(MW+1)+tx,lift=t===SIDE?CURB:0;
  const hs=t===PIER?[PIERH,PIERH,PIERH,PIERH]:[HC[k]+lift,HC[k+1]+lift,HC[k+MW+2]+lift,HC[k+MW+1]+lift];
  const xs=[x0,x0+T,x0+T,x0],zs=[y0,y0,y0+T,y0+T];
  if(t===SEA){const d=clamp(seaDepth(x0+16,y0+16)/700,0,1);c.copy(x0>6000?LAKEC:shal).lerp(deep,Math.sqrt(d))}else c.set(GCOL[t]);
  if(t===HILL||t===GRASS){const sl=Math.max(Math.abs(HC[k]-HC[k+1]),Math.abs(HC[k]-HC[k+MW+1]))/T;if(sl>.5)c.lerp(ROCK,clamp((sl-.5)*1.4,0,.7));if(HC[k]>50)c.lerp(DKG,clamp((HC[k]-50)/140,0,.45));if(t===GRASS&&GOLF(x0,y0))c.set((tx>>1)%2?'#5fae4a':'#68b852')}
  const j=.97+hash(tx,ty)*.04;{const o=ty*MW+tx,cs=c.clone().multiplyScalar(j).convertLinearToSRGB();GKD[o]=t;GKC[o*4]=cs.r*255;GKC[o*4+1]=cs.g*255;GKC[o*4+2]=cs.b*255;GKC[o*4+3]=t*20}
  for(let m=0;m<4;m++){pos[p++]=xs[m];pos[p++]=hs[m];pos[p++]=zs[m];col[q++]=c.r*j;col[q++]=c.g*j;col[q++]=c.b*j;kind[v+m]=t}
  idx.set([v,v+3,v+1,v+1,v+3,v+2],(ty*MW+tx)*6);v+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('kind',new THREE.BufferAttribute(kind,1));g.setIndex(new THREE.BufferAttribute(idx,1));{const nor=new Float32Array(n*12),W1=MW+1;let o=0;for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const t=map[ty*MW+tx];for(const[ci,cj]of[[0,0],[1,0],[1,1],[0,1]]){const i=tx+ci,j=ty+cj;let nx=0,ny=1,nz=0;if(t!==PIER){const i0=Math.max(0,i-1),i1=Math.min(MW,i+1),j0=Math.max(0,j-1),j1=Math.min(MH,j+1);nx=-(HC[j*W1+i1]-HC[j*W1+i0])/((i1-i0)*T);nz=-(HC[j1*W1+i]-HC[j0*W1+i])/((j1-j0)*T);const l=Math.hypot(nx,1,nz);nx/=l;ny=1/l;nz/=l}nor[o++]=nx;nor[o++]=ny;nor[o++]=nz}}g.setAttribute('normal',new THREE.BufferAttribute(nor,3))}
 const gm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0});patchGround(gm);
 const m=new THREE.Mesh(g,gm);m.receiveShadow=true;scene.add(m);
 /* curbs: painted red/white where the pavement meets the road */
 const cp=[],cn=[],cc=[],ck=[],red=new THREE.Color('#c0392b'),wht=new THREE.Color('#ecebe4'),grey=new THREE.Color('#a9a59b');
 const face=(ax,az,ha,bx,bz,hb,nx,nz,cl)=>{const v=[[ax,ha,az],[bx,hb,bz],[bx,hb+CURB,bz],[ax,ha+CURB,az]];for(const i of[0,1,2,0,2,3]){cp.push(...v[i]);cn.push(nx,0,nz);cc.push(cl.r,cl.g,cl.b);ck.push(11)}};
 if(CURB)for(let ty=1;ty<MH-1;ty++)for(let tx=1;tx<MW-1;tx++){if(map[ty*MW+tx]!==SIDE)continue;const x0=tx*T,y0=ty*T,k=ty*(MW+1)+tx;
  for(const[dx,dy,ax,az,ka,bx,bz,kb,nx,nz]of[[0,-1,x0,y0,k,x0+T,y0,k+1,0,-1],[0,1,x0,y0+T,k+MW+1,x0+T,y0+T,k+MW+2,0,1],[-1,0,x0,y0,k,x0,y0+T,k+MW+1,-1,0],[1,0,x0+T,y0,k+1,x0+T,y0+T,k+MW+2,1,0]]){
   const nt=map[(ty+dy)*MW+tx+dx];if(nt===SIDE||nt===BLD)continue;const cl=nt===ROAD?((tx+ty)%2?red:wht):grey;face(ax,az,HC[ka],bx,bz,HC[kb],nx,nz,cl)}}
 const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(cp,3));cg.setAttribute('normal',new THREE.Float32BufferAttribute(cn,3));cg.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));cg.setAttribute('kind',new THREE.Float32BufferAttribute(ck,1));
 const cmat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,side:THREE.DoubleSide});patchGround(cmat);const cm=new THREE.Mesh(cg,cmat);cm.receiveShadow=true;scene.add(cm);
 /* road markings */
 const mp=[],mc=[];const white=new THREE.Color('#f2f0e6'),yel=new THREE.Color('#e8c23a');
 const quad=(ax,az,bx,bz,w,off,cc,lift=.6)=>{let dx=bx-ax,dz=bz-az;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const nx=-dz,nz=dx,ox=nx*off,oz=nz*off;const pts=[[ax+ox+nx*w,az+oz+nz*w],[bx+ox+nx*w,bz+oz+nz*w],[bx+ox-nx*w,bz+oz-nz*w],[ax+ox-nx*w,az+oz-nz*w]];const hh=pts.map(p=>hAt(p[0],p[1])+lift);
  for(const i of[0,1,2,0,2,3]){mp.push(pts[i][0],hh[i],pts[i][1]);mc.push(cc.r,cc.g,cc.b)}};
 for(const e of edges){if(!e.main)continue;const b=e.pts;for(let k=0;k<b.length-1;k++){const[ax,ay]=b[k],[bx,by]=b[k+1];
  if(e.name==='Sukhumvit Road'){quad(ax,ay,bx,by,.9,2.4,yel);quad(ax,ay,bx,by,.9,-2.4,yel);if(k%2===0){const mx=ax+(bx-ax)*.55,my=ay+(by-ay)*.55;quad(ax,ay,mx,my,.9,40,white);quad(ax,ay,mx,my,.9,-40,white)}quad(ax,ay,bx,by,.8,74,white);quad(ax,ay,bx,by,.8,-74,white)}
  else{if(k%2===0){const mx=ax+(bx-ax)*.55,my=ay+(by-ay)*.55;if(e.twin)quad(ax,ay,mx,my,1.1,0,white);else{quad(ax,ay,mx,my,1,16,white);quad(ax,ay,mx,my,1,-16,white)}}quad(ax,ay,bx,by,.8,e.w/2-6,white);quad(ax,ay,bx,by,.8,-e.w/2+6,white)}}}
 for(const id in N){for(const e of N[id].out){const b=e.pts;let acc=0,ax,ay,dx,dy;const want=e.w/2+18;for(let i=1;i<b.length;i++){const sl=dist(b[i-1][0],b[i-1][1],b[i][0],b[i][1]);if(acc+sl>=want){const f=(want-acc)/sl;ax=b[i-1][0]+(b[i][0]-b[i-1][0])*f;ay=b[i-1][1]+(b[i][1]-b[i-1][1])*f;dx=(b[i][0]-b[i-1][0])/sl;dy=(b[i][1]-b[i-1][1])/sl;break}acc+=sl}
  if(ax===undefined)continue;for(let o=-e.w/2+9;o<=e.w/2-9;o+=7)quad(ax,ay,ax+dx*16,ay+dy*16,1.7,o,white);quad(ax+dx*20,ay+dy*20,ax+dx*22,ay+dy*22,e.w/2-8,0,white)}}
 const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(mp,3));mg.setAttribute('color',new THREE.Float32BufferAttribute(mc,3));mg.computeVertexNormals();
 const mmM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2});mmM.onBeforeCompile=sh=>{Object.assign(sh.uniforms,groundU());sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vMQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMQ=(modelMatrix*vec4(transformed,1.)).xz;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vMQ;uniform sampler2D tAs;').replace('#include <color_fragment>','#include <color_fragment>\nfloat wq=dot(texture2D(tAs,vMQ/40.).rgb,vec3(.333));float wb=dot(texture2D(tAs,vMQ/230.+.2).rgb,vec3(.333));diffuseColor.rgb*=mix(.72,1.,smoothstep(.35,.65,wb))*.84;')};const mm=new THREE.Mesh(mg,mmM);mm.receiveShadow=true;scene.add(mm);
}

