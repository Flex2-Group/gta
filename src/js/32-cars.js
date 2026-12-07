/* ================= detailed procedural cars (lofted bodies, interiors, detailed wheels) + hero GLB ================= */
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
const CG_DEF={Wf:1,yb:3.2,n:5,tb:.12,gh:.66,rear:1,tw:3.2,rr:.64,hl:2.4,lift:2.2,ax:[.63,-.62],r:4.3,crown:.25,Lf:1,belt:11.6,nose:10,tail:11.2,roof:18.4,wsB:.36,wsT:.04,rfE:-.36,rgB:-.62,bp:-.1,cat:'std'};
const CG_ST={
 sedan:{},
 hatch:{Lf:.88,belt:11.8,nose:10.4,tail:12.2,roof:19,wsB:.4,wsT:.08,rfE:-.72,rgB:-.93,r:4.1,ax:[.68,-.68],bp:-.12,tbar:1},
 coupe:{Lf:.98,belt:11,nose:9.2,tail:10.8,roof:16.8,wsB:.32,wsT:-.04,rfE:-.3,rgB:-.66,r:4.5,n:3.8,gh:.62,bp:-.22,rear:0,tw:3.6,rr:.7,cat:'sport'},
 sports:{Lf:1.02,Wf:1.06,yb:2.6,belt:10.2,nose:7.6,tail:10.4,roof:15.4,wsB:.3,wsT:-.1,rfE:-.3,rgB:-.76,r:4.6,n:3.2,tb:.16,gh:.6,bp:-.24,rear:0,tw:3.9,rr:.74,tbar:1,cat:'sport'},
 suv:{Lf:1.06,Wf:1.06,yb:4.6,belt:13.8,nose:12.6,tail:13.6,roof:21.8,wsB:.42,wsT:.18,rfE:-.84,rgB:-.93,r:5,ax:[.64,-.62],n:6,gh:.72,bp:-.06,clad:1,tw:3.8,rr:.6,rails:1,cat:'off'},
 crossover:{Wf:1.03,yb:4.1,belt:13,nose:11.6,tail:12.9,roof:20.2,wsB:.4,wsT:.12,rfE:-.66,rgB:-.88,r:4.8,n:4.6,bp:-.08,clad:1,tw:3.6,rr:.66,tbar:1},
 wagon:{Lf:1.04,tail:11.8,roof:18.6,rfE:-.82,rgB:-.93,rails:1,bp:-.12},
 muscle:{Lf:1.06,Wf:1.04,belt:11.2,nose:10.6,tail:11,roof:16.8,wsB:.24,wsT:-.08,rfE:-.3,rgB:-.62,r:4.6,n:7,tb:.06,gh:.64,bp:-.18,tw:3.9,rr:.66,stripe:1,scoop:1,cat:'sport'},
 mpv:{Lf:1.02,yb:3.8,belt:13.4,nose:11.8,tail:13.6,roof:23.4,wsB:.6,wsT:.34,rfE:-.88,rgB:-.95,r:4.4,n:6.5,gh:.76,bp:.08,tbar:1},
 kei:{Lf:.8,Wf:.88,belt:12.6,nose:11.8,tail:12.8,roof:22,wsB:.66,wsT:.4,rfE:-.86,rgB:-.96,r:3.6,ax:[.72,-.72],n:8,gh:.8,bp:0,tw:2.6,rr:.62,cat:'eco'},
 luxury:{Lf:1.1,Wf:1.04,belt:12.4,nose:11.2,tail:12,roof:19,wsB:.34,rfE:-.38,rgB:-.62,r:4.6,n:5.5,tw:3.6,rr:.7,lux:1,cat:'lux'},
 roadster:{Lf:.9,belt:10.6,nose:8.8,tail:10.6,roof:13.8,wsB:.24,wsT:.1,rfE:-.2,rgB:-.4,r:4.4,n:3.6,gh:.62,bp:-.22,rear:0,conv:1,tw:3.6,rr:.7,cat:'sport'},
 taxi:{base:'sedan',taxi:1,cat:'eco'},
 police:{base:'sedan',police:1,cat:'eco'},
 policesuv:{base:'suv',police:1,rails:0},
 pickup:{yb:4.4,belt:13.4,nose:12.6,tail:13.2,roof:21.4,wsB:.44,wsT:.22,rfE:-.04,rgB:-.12,r:4.9,ax:[.64,-.6],n:6,gh:.74,bp:.08,rear:0,clad:1,bed:1,tw:3.7,rr:.6,cat:'off'},
 pickup2:{base:'pickup',rfE:-.28,rgB:-.34,bp:-.06,rear:1},
 pickup4:{base:'pickup',yb:5.6,belt:14.6,nose:13.8,tail:14.4,roof:22.6,r:5.6,rfE:-.28,rgB:-.34,bp:-.06,rear:1,tw:4.2,rr:.55,knob:1,bull:1,lbar:1},
 glb:{base:'hyper'},
 hyper:{Lf:1.04,Wf:1.08,yb:2.2,belt:9,nose:5.8,tail:9.8,roof:13.4,wsB:.5,wsT:.06,rfE:-.16,rgB:-.72,r:4.6,ax:[.64,-.64],n:2.8,tb:.18,gh:.58,rear:0,tw:4.2,rr:.76,tbar:1,intake:1,wing:1,cat:'sport'},
};
const CG_POOL={car:['sedan','sedan','hatch','hatch','coupe','sports','suv','suv','crossover','crossover','wagon','muscle','mpv','kei','kei','luxury','luxury','roadster','taxi','taxi','pickup2'],police:['police','police','policesuv'],pickup:['pickup','pickup2','pickup2','pickup4'],super:['glb','glb','hyper','hyper','sports']};
const CG_COL=[['#0d0d0f','m'],['#f4f4f2','s'],['#c9ccd1','m'],['#5a5f66','m'],['#0e2a5a','m'],['#1e5bd6','m'],['#b3121b','m'],['#d4142a','s'],['#ff6a00','p'],['#ffcc00','s'],['#0f6b3a','m'],['#5de04a','p'],['#7a1fa8','p'],['#ff2d8d','p'],['#19d6f2','p'],['#3a2a1f','m'],['#c8a46a','m'],['#3b4034','x'],['#1a1a1a','x'],['#e8e1d0','p'],['#8a0f2b','m'],['#2e8b9a','m'],['#9fb8c9','m'],['#e6e2d8','s'],['#2f3542','m']];
const CG_TAXI=[['#ff4fa3','#ff4fa3'],['#2fa84f','#f4d21f'],['#1f63c7','#f4d21f'],['#f07a1a','#f07a1a'],['#e3342f','#1f63c7'],['#7cc242','#7cc242']];
const CG_WS={std:['five','split','y','turbine','steel'],sport:['five','split','mesh','turbine','y'],off:['dish','off','five'],eco:['steel','five','y'],lux:['mesh','split','turbine']};
const CG_RIMF=['chrome','chrome','silver','black','gun','gold','bronze','white'],CG_CAL=['#d01818','#f2c200','#111','#1e5bd6','#7ad31a','#ff6a00'];
const CG_INT=['#141414','#141414','#5b3a24','#8b1a1a','#d8cbb3','#1c2a44','#2a2a2a'],CG_ACC=['#ff2d8d','#19d6f2','#ffb347','#f5e9d0','#ff3b30','#7a5cff'];
const cgR=a=>a[Math.random()*a.length|0];
function cgPick(v){const st=cgR(CG_POOL[v.type]||['sedan']),S=Object.assign({},CG_DEF,CG_ST[CG_ST[st].base]||{},CG_ST[st]),c=cgR(CG_COL),o={st,vr:Math.random()*3|0,fin:c[1],ic:cgR(CG_INT),ac:cgR(CG_ACC)};
 v.col=c[0];o.c2=c[0];
 if(S.taxi){const t=cgR(CG_TAXI);v.col=t[0];o.c2=t[1];o.fin='s'}
 if(S.police){v.col='#f2f2f2';o.c2='#16264a';o.fin='s'}
 o.wh=cgR(CG_WS[S.cat]);o.rim=S.cat==='eco'?cgR(['silver','silver','black','chrome']):cgR(CG_RIMF);o.cal=cgR(CG_CAL);
 const sp=S.cat==='sport',r=Math.random;
 o.roof2=!S.police&&!S.taxi&&r()<.22;o.stripe=S.stripe?r()<.7:sp&&r()<.25;o.tint=r()<.4;o.glow=sp&&r()<.35||r()<.06;
 o.spoiler=S.wing?2:sp?cgR([0,1,2,3]):r()<.15?1:0;o.exh=sp?cgR([2,4]):S.cat==='lux'?2:1;o.sun=!S.conv&&r()<.3;o.scoop=S.scoop&&r()<.7;
 o.rails=S.rails&&r()<.8;o.cargo=S.bed&&r()<.6;o.ok=[o.spoiler,o.exh,o.sun?1:0,o.scoop?1:0,o.rails?1:0,o.cargo?1:0,o.wh].join('');return o}
function cgSpec(st,vr,v){const S=Object.assign({},CG_DEF,CG_ST[CG_ST[st].base]||{},CG_ST[st]);const d=vr-1;
 S.L=v.w*S.Lf*(1+d*.035);S.W=v.h*S.Wf*(1+d*.015);S.roof+=d*.35;S.nose+=d*.2;
 const L2=S.L/2;S.L2=L2;
 S.top=[[1.06,S.nose-1.8],[.96,S.nose],[S.wsB,S.belt],[S.rgB,S.belt],[-.95,S.tail],[-1.06,S.tail-1.8]];
 const yt=u=>cgI(S.top,u);S.rp=[[S.wsB,yt(S.wsB)-.6],[S.wsT,S.roof],[(S.wsT+S.rfE)/2,S.roof+S.crown],[S.rfE,S.roof],[S.rgB,yt(S.rgB)-.6]];
 S.fy=Math.max(S.yb+.6,3);S.sx=S.bp*L2+2.4;S.ex=S.sx-1.6;S.ey=Math.max(S.fy+8.4,S.belt+1.8);S.dz=S.W*.22;S.twoY=S.taxi?99:S.police?S.belt-3.2:-1;return S}
function cgI(p,u){if(u>=p[0][0])return p[0][1];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if(u>=b[0]){const t=(a[0]-u)/(a[0]-b[0]),k=(1-Math.cos(t*Math.PI))/2;return a[1]+(b[1]-a[1])*k}}return p[p.length-1][1]}
function cgSec(S,u){const x=u*S.L2,e=Math.abs(u);const yt=cgI(S.top,u);let yb=S.yb;if(e>.86)yb+=(e-.86)/.14*S.lift;
 for(const a of S.ax){const dx=x-a*S.L2,R=S.r+1.15;if(Math.abs(dx)<R)yb=Math.max(yb,S.r+Math.sqrt(R*R-dx*dx)*.97)}
 yb=Math.min(yb,yt-1.3);const t=Math.max(0,(e-.72)/.28);return[yb,yt,S.W/2*(1-.2*t*t)]}
function cgRing(yb,yt,hw,n,tb,M){const yc=(yb+yt)/2,hh=(yt-yb)/2,r=[];for(let j=0;j<M;j++){const t=j/M*Math.PI*2,c=Math.cos(t),s=Math.sin(t);let z=hw*Math.sign(c)*Math.pow(Math.abs(c),2/n);const y=yc+hh*Math.sign(s)*Math.pow(Math.abs(s),2/n);if(s>0)z*=1-tb*s*s;r.push([y,z])}return r}
function cgSide(S,u,y){const[yb,yt,hw]=cgSec(S,u),yc=(yb+yt)/2,hh=(yt-yb)/2,ys=Math.min(1,Math.abs((y-yc)/hh)),s=Math.pow(ys,S.n/2),c=Math.sqrt(Math.max(0,1-s*s));let z=hw*Math.pow(c,2/S.n);if(y>yc)z*=1-S.tb*s*s;return z}
/* loft rings -> per-material triangle buckets pushed into a Kit */
function cgMesh(k,rings,closed,cls,caps){const M=rings[0].p.length,pos=[];for(const r of rings)for(const q of r.p)pos.push(r.x,q[0],q[1]);
 const tris=[],seg=closed?M:M-1,P=i=>[pos[i*3],pos[i*3+1],pos[i*3+2]];
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<seg;j++){const a=i*M+j,b=i*M+(j+1)%M,c=a+M,d=b+M,y=(pos[a*3+1]+pos[b*3+1]+pos[c*3+1]+pos[d*3+1])/4,z=(pos[a*3+2]+pos[b*3+2]+pos[c*3+2]+pos[d*3+2])/4;
  const key=cls({i,j,u:(rings[i].u+rings[i+1].u)/2,y,z,r:rings[i],M});if(key)tris.push(a,c,b,key,b,c,d,key)}
 if(caps)for(const[ri,dir]of[[0,-1],[rings.length-1,1]]){const r=rings[ri],ci=pos.length/3;let yc=0;for(const q of r.p)yc+=q[0];yc/=M;pos.push(r.x+dir*.25,yc,0);
  for(let j=0;j<M;j++){const a=ri*M+j,b=ri*M+(j+1)%M,y=(pos[a*3+1]+pos[b*3+1]+yc)/3,z=(pos[a*3+2]+pos[b*3+2])/3,key=cls({cap:dir,u:dir*1.05,y,z,r,M});if(!key)continue;if(dir>0)tris.push(ci,b,a,key);else tris.push(ci,a,b,key)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const id=[];for(let t=0;t<tris.length;t+=4)id.push(tris[t],tris[t+1],tris[t+2]);g.setIndex(id);g.computeVertexNormals();
 const nor=g.attributes.normal.array,B={};for(let t=0;t<tris.length;t+=4){const key=tris[t+3],b=B[key]||(B[key]={p:[],n:[]});for(let q=0;q<3;q++){const v=tris[t+q];b.p.push(pos[v*3],pos[v*3+1],pos[v*3+2]);b.n.push(nor[v*3],nor[v*3+1],nor[v*3+2])}}
 for(const key in B){const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(B[key].p,3));gg.setAttribute('normal',new THREE.Float32BufferAttribute(B[key].n,3));(k.p[key]=k.p[key]||[]).push(gg)}}
function cgBody(k,S,o){const L2=S.L2,NS=72,M=28,rings=[];
 for(let i=0;i<=NS;i++){const u=-1+2*i/NS,[yb,yt,hw]=cgSec(S,u);rings.push({x:u*L2,u,yb,yt,hw,p:cgRing(yb,yt,hw,S.n,S.tb,M)})}
 const sh=(r,dx,f)=>{const yc=(r.yb+r.yt)/2,hh=(r.yt-r.yb)/2*f;return{x:r.x+dx,u:r.u,yb:yc-hh,yt:yc+hh,hw:r.hw*f,p:r.p.map(q=>[yc+(q[0]-yc)*f,q[1]*f])}};
 const r0=rings[0],r1=rings[rings.length-1];rings.unshift(sh(r0,-1.1,.74),sh(r0,-.6,.93));rings.push(sh(r1,.6,.93),sh(r1,1.1,.74));
 cgMesh(k,rings,true,q=>{const r=q.r,yc=(r.yb+r.yt)/2,s=q.cap?(q.y-yc)/((r.yt-r.yb)/2):Math.sin((q.j+.5)/q.M*Math.PI*2),az=Math.abs(q.z)/r.hw,u=q.u;
  if(s<-.82)return'trim';
  if(S.clad&&q.y<r.yb+1.7)return'trim';
  if(S.bed&&u<S.rgB-.02&&u>-.97&&s>.8)return'bed';
  return q.y<S.twoY?'paint2':'paint'},true);
 /* greenhouse */
 const u0=S.wsB,u1=S.conv?S.wsT-.02:S.rgB,NG=44,K=18,gr=[];
 for(let i=0;i<=NG;i++){const u=u1+(u0-u1)*i/NG,[,yt,hw]=cgSec(S,u),base=yt-.6,h=Math.max(0,cgI(S.rp,u)-base),wb=hw*.84,wt=hw*S.gh,p=[];
  for(let j=0;j<=K;j++){const t=j/K*Math.PI,c=Math.cos(t),s=Math.sin(t),zf=Math.sign(c)*Math.pow(Math.abs(c),2/3),yf=Math.pow(Math.abs(s),2/3);p.push([base+h*yf,zf*(wb+(wt-wb)*yf)])}gr.push({x:u*L2,u,p})}
 const YF=j=>Math.pow(Math.abs(Math.sin(j/K*Math.PI)),2/3),CZ=j=>Math.pow(Math.abs(Math.cos(j/K*Math.PI)),2/3);
 cgMesh(k,gr,false,q=>{const yf=(YF(q.j)+YF(q.j+1))/2,cz=(CZ(q.j)+CZ(q.j+1))/2,u=q.u;if(yf<.08)return'trim';
  const ws=u>S.wsT,rg=u<S.rfE;if(ws||rg){if(cz<.72)return'glass';if(cz<.9)return S.cat==='sport'||o.roof2?'roof':'paint';return'glass'}
  if(yf>.84)return'roof';if(Math.abs(u-S.bp)<.035)return'trim';return'glass'},false);
 if(S.conv){const x=S.wsT*L2-.8;k.add('trim',new THREE.BoxGeometry(.6,.5,S.W*S.gh*1.6),x,S.roof-.1,0)}}
const CG_WG={};
function cgWheelGeo(st,r,w,rr,knob){const key=[st,r,w,rr,knob].join('|');if(CG_WG[key])return CG_WG[key];const k=new Kit(),R=r*rr,h=w/2,V=(a,b)=>new THREE.Vector2(a,b);
 const pts=[V(R*.98,-h+.25),V(R+(r-R)*.45,-h),V(r-.35,-h+.1),V(r-.06,-h+.42)];for(let i=0;i<=12;i++){const a=-h+.5+(w-1)*i/12,gv=i===3||i===6||i===9;pts.push(V(gv?r-.2:r,a))}
 pts.push(V(r-.06,h-.42),V(r-.35,h-.1),V(R+(r-R)*.45,h),V(R*.98,h-.25));
 k.add('tire',new THREE.LatheGeometry(pts,40),0,0,0,Math.PI/2,0,0,1,1,1,'#171717');
 if(knob)for(let i=0;i<22;i++){const a=i/22*Math.PI*2;for(const z of[-1,1])k.add('tire',new THREE.BoxGeometry(1.1,.4,w*.36),Math.cos(a+z*.07)*(r+.05),Math.sin(a+z*.07)*(r+.05),z*w*.22,0,0,a+Math.PI/2,1,1,1,'#1b1b1b')}
 const dp=st==='dish'||st==='off'?1.1:st==='mesh'?.55:.4,zf=h-dp;
 k.add('tire',new THREE.CylinderGeometry(R*.8,R*.8,.4,28),0,0,zf-.9,Math.PI/2,0,0,1,1,1,'#8e9095');k.add('tire',new THREE.CylinderGeometry(R*.36,R*.36,.6,16),0,0,zf-.75,Math.PI/2,0,0,1,1,1,'#55575b');
 k.add('tire',new THREE.CylinderGeometry(R*.97,R*.97,.2,24),0,0,-h+.3,Math.PI/2,0,0,1,1,1,'#0c0c0c');
 k.add('rim',new THREE.CylinderGeometry(R,R,w*.82,32,1,true),0,0,0,Math.PI/2);k.add('rim',new THREE.TorusGeometry(R-.05,dp>1?.3:.17,8,36),0,0,h-.2);
 k.add('rim',new THREE.CylinderGeometry(r*.19,r*.21,.6,16),0,0,zf+.1,Math.PI/2);k.add('rim',new THREE.CylinderGeometry(r*.1,r*.1,.3,12),0,0,zf+.45,Math.PI/2);
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2;k.add('rim',new THREE.CylinderGeometry(.16,.16,.5,6),Math.cos(a)*r*.13,Math.sin(a)*r*.13,zf+.35,Math.PI/2)}
 const sp=(n,wd,d,off=0,z=zf,tw=0,r0=r*.17,r1=R-.1)=>{for(let i=0;i<n;i++){const a=off+i/n*Math.PI*2,l=r1-r0,rc=r0+l/2;k.add('rim',new THREE.BoxGeometry(l,wd,d).rotateX(tw),Math.cos(a)*rc,Math.sin(a)*rc,z,0,0,a)}};
 ({five:()=>sp(5,r*.3,.45),split:()=>{sp(5,r*.13,.4,.14);sp(5,r*.13,.4,-.14)},mesh:()=>{sp(10,r*.08,.3,0,zf,.5);sp(10,r*.08,.3,Math.PI/10,zf+.06,-.5);k.add('rim',new THREE.TorusGeometry(R*.86,.1,6,32),0,0,zf+.1)},
  turbine:()=>sp(14,r*.13,.25,0,zf,.75),y:()=>{sp(5,r*.2,.45,0,zf,0,r*.17,R*.6);for(const s of[-1,1])for(let i=0;i<5;i++){const a=i/5*Math.PI*2,a2=a+s*.2,x0=Math.cos(a)*R*.55,y0=Math.sin(a)*R*.55,x1=Math.cos(a2)*(R-.1),y1=Math.sin(a2)*(R-.1),l=Math.hypot(x1-x0,y1-y0);k.add('rim',new THREE.BoxGeometry(l,r*.1,.4),(x0+x1)/2,(y0+y1)/2,zf,0,0,Math.atan2(y1-y0,x1-x0))}},
  dish:()=>sp(6,r*.2,.4),off:()=>{sp(6,r*.24,.6);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;k.add('rim',new THREE.CylinderGeometry(.12,.12,.4,6),Math.cos(a)*(R-.28),Math.sin(a)*(R-.28),h-.05,Math.PI/2)}},
  steel:()=>{k.add('rim',new THREE.CylinderGeometry(R*.96,R*.96,.25,28),0,0,zf,Math.PI/2);k.add('rim',new THREE.TorusGeometry(R*.55,.12,6,28),0,0,zf+.12);k.add('rim',new THREE.TorusGeometry(R*.8,.1,6,28),0,0,zf+.12);k.add('rim',new THREE.CylinderGeometry(r*.3,r*.33,.5,20),0,0,zf+.2,Math.PI/2)}})[st]();
 return CG_WG[key]=k.out()}
/* small helpers for body details */
function cgSeamV(k,S,u,y0,y1){const x=u*S.L2,n=4;for(const sd of[-1,1])for(let i=0;i<n;i++){const ya=y0+(y1-y0)*i/n,yb=y0+(y1-y0)*(i+1)/n,ym=(ya+yb)/2;k.add('seam',new THREE.BoxGeometry(.14,yb-ya+.05,.12),x,ym,sd*(cgSide(S,u,ym)+.02))}}
function cgSeamH(k,S,u,wf){const x=u*S.L2,[,yt,hw]=cgSec(S,u);k.add('seam',new THREE.BoxGeometry(.14,.1,hw*2*wf),x,yt+.02,0)}
function cgExtras(k,S,o){const L2=S.L2,W=S.W,T=u=>cgI(S.top,u),xs=u=>u*L2;
 /* mirrors, handles, seams, chrome belt */
 for(const sd of[-1,1]){const u=S.wsB-.05,x=xs(u),z0=cgSide(S,u,S.belt-.6);k.add('paint',new THREE.BoxGeometry(1.7,1.3,2.3),x,S.belt+1.3,sd*(z0+1.4));k.add('chrome',new THREE.BoxGeometry(.12,1,1.9),x-.86,S.belt+1.3,sd*(z0+1.4));k.add('trim',new THREE.BoxGeometry(.9,.4,1),x,S.belt+.6,sd*(z0+.4));
  for(const uh of S.rear&&!S.bed?[S.bp+.05,S.rfE+.1]:[S.bp+.05]){const y=S.belt-1.6;k.add('chrome',new THREE.BoxGeometry(1.6,.36,.3),xs(uh),y,sd*(cgSide(S,uh,y)+.1))}
  if(S.lux||S.cat==='std')for(let i=0;i<6;i++){const ua=S.rgB+(S.wsB-S.rgB)*i/6,ub=S.rgB+(S.wsB-S.rgB)*(i+1)/6,um=(ua+ub)/2,y=S.belt-.75;k.add('chrome',new THREE.BoxGeometry((ub-ua)*L2+.1,.22,.16),xs(um),y,sd*(cgSide(S,um,y)+.03))}}
 cgSeamV(k,S,S.wsB+.03,S.yb+.8,S.belt-.4);cgSeamV(k,S,S.bp,S.yb+.8,S.belt-.4);if(S.rear&&!S.bed)cgSeamV(k,S,S.rfE+.02,S.yb+1.5,S.belt-.4);
 cgSeamH(k,S,.88,.62);if(!S.bed&&S.rgB>-.8)cgSeamH(k,S,-.88,.62);
 /* wheel-well liners + calipers */
 for(const a of S.ax){const x=a*L2,R=S.r+1.1;k.add('trim',new THREE.BoxGeometry(R*1.8,R*.9,W-S.tw*2-.6),x,S.r+R*.35,0);
  const RR=S.r*S.rr,zt=W/2-S.tw/2-.1,h=S.tw/2,dp=o.wh==='dish'||o.wh==='off'?1.1:o.wh==='mesh'?.55:.4;
  for(const sd of[-1,1])for(let i=0;i<3;i++){const an=2.15+i*.28;k.add('cal',new THREE.BoxGeometry(1,RR*.34,.75),x+Math.cos(an)*RR*.7,S.r+Math.sin(an)*RR*.7,sd*(zt+h-dp-.9),0,0,an+Math.PI/2)}}
 /* front/rear fascia anchored to the end cross-sections */
 const[fb,ft,fw]=cgSec(S,1),[rb,rt,rw]=cgSec(S,-1),yF=(fb+ft)/2,hF=(ft-fb)/2,yR=(rb+rt)/2,hR=(rt-rb)/2,yh=yF+hF*.4;
 k.add('grl',new THREE.BoxGeometry(1,hF*.7,fw*.56),L2+.55,yF-hF*.05,0);k.add('grl',new THREE.BoxGeometry(1,hF*.32,fw*1.2),L2+.35,yF-hF*.68,0);
 if(S.lux)for(let i=-4;i<=4;i++)k.add('chrome',new THREE.BoxGeometry(.3,hF*.62,.16),L2+1.08,yF-hF*.05,i*fw*.06);else for(let i=0;i<3;i++)k.add('chrome',new THREE.BoxGeometry(.2,.14,fw*.54),L2+1.07,yF+hF*.2-i*hF*.22,0);
 k.add('chrome',new THREE.CylinderGeometry(.6,.6,.3,18),L2+1.15,yF+hF*.08,0,0,0,Math.PI/2);
 k.add('white',new THREE.BoxGeometry(.2,1.2,3.4),L2+.95,yF-hF*.62,0);k.add('trim',new THREE.BoxGeometry(.18,1.4,3.6),L2+.9,yF-hF*.62,0);
 for(const sd of[-1,1]){k.add('head',new THREE.BoxGeometry(1,hF*.5,fw*.46),L2+.45,yh,sd*fw*.54);
  for(const f of[.42,.64]){k.add('chrome',new THREE.CylinderGeometry(.55,.55,.3,14),L2+.98,yh,sd*fw*f,0,0,Math.PI/2);k.add('drl',new THREE.CylinderGeometry(.34,.34,.36,12),L2+1.02,yh,sd*fw*f,0,0,Math.PI/2)}
  k.add('drl',new THREE.BoxGeometry(.2,.2,fw*.42),L2+.93,yh+hF*.27,sd*fw*.54);k.add('head',new THREE.CylinderGeometry(.4,.4,.3,10),L2+.62,yF-hF*.68,sd*fw*.72,0,0,Math.PI/2);
  k.add('tail',new THREE.BoxGeometry(1,hR*.42,rw*.42),-L2-.45,yR+hR*.4,sd*rw*.56)}
 if(S.tbar)k.add('tail',new THREE.BoxGeometry(1,.24,rw*1.3),-L2-.5,yR+hR*.56,0);
 k.add('chrome',new THREE.CylinderGeometry(.55,.55,.3,18),-L2-.98,yR+hR*.12,0,0,0,Math.PI/2);
 k.add('white',new THREE.BoxGeometry(.2,1.2,3.4),-L2-.95,yR-hR*.25,0);k.add('trim',new THREE.BoxGeometry(.18,1.4,3.6),-L2-.9,yR-hR*.25,0);
 const ez=o.exh===4?[-.42,-.6,.42,.6]:o.exh===2?[-.55,.55]:[-.55];for(const f of ez){const z=f*rw,y=yR-hR*.78;k.add('chrome',new THREE.CylinderGeometry(.5,.55,1.4,14),-L2-.4,y,z,0,0,Math.PI/2);k.add('seam',new THREE.CylinderGeometry(.36,.36,1.5,12),-L2-.42,y,z,0,0,Math.PI/2)}
 /* wipers */
 for(const sd of[-1,1])k.add('trim',new THREE.BoxGeometry(.2,.16,W*.34),xs(S.wsB)-.6,S.belt+.25,sd*W*.16,0,.25*sd,0);
 /* sporty kit */
 if(S.cat==='sport'){k.add('trim',new THREE.BoxGeometry(1.4,.3,W*.92),L2+.5,S.yb+S.lift-.6,0);for(const sd of[-1,1])k.add('trim',new THREE.BoxGeometry((S.ax[0]-S.ax[1])*L2-S.r*2.4,.7,.6),(S.ax[0]+S.ax[1])/2*L2,S.yb+.35,sd*(cgSec(S,0)[2]-.15));
  for(let i=-2;i<=2;i++)k.add('trim',new THREE.BoxGeometry(1.6,1.1,.2),-L2-.1,S.yb+S.lift+.2,i*W*.1)}
 if(S.intake)for(const sd of[-1,1]){const u=-.3,y=S.belt-3;k.add('grl',new THREE.BoxGeometry(5,2.4,.4),xs(u),y,sd*(cgSide(S,u,y)+.05),0,0,-.12)}
 const ty=T(-.93);if(o.spoiler===1)k.add('trim',new THREE.BoxGeometry(1.4,.4,W*.8),-L2+1.2,ty+.2,0);
 if(o.spoiler===2){for(const sd of[-1,1]){k.add('trim',new THREE.BoxGeometry(1,2.4,.4),-L2+2.6,ty+1.2,sd*W*.28);k.add('paint',new THREE.BoxGeometry(3,1.6,.25),-L2+2.4,ty+2.4,sd*W*.46)}k.add('paint',new THREE.BoxGeometry(2.8,.35,W*.92),-L2+2.4,ty+2.45,0,0,0,.08)}
 if(o.spoiler===3)k.add('paint',new THREE.BoxGeometry(2.2,.7,W*.82),-L2+1.4,ty+.3,0,0,0,-.3);
 if(o.scoop)k.add('paint',new THREE.BoxGeometry(5,1.1,3.4),xs((.96+S.wsB)/2),T((.96+S.wsB)/2)+.3,0,0,0,.06),k.add('grl',new THREE.BoxGeometry(.2,.8,2.8),xs((.96+S.wsB)/2)+2.5,T((.96+S.wsB)/2)+.4,0);
 /* roof items */
 const rx0=xs(S.wsT),rx1=xs(S.rfE),rxm=(rx0+rx1)/2,rl=rx0-rx1,wt=cgSec(S,(S.wsT+S.rfE)/2)[2]*S.gh;
 if(!S.conv){k.add('trim',new THREE.BoxGeometry(1.8,.8,.5),rx1+1.2,S.roof+.5,0,0,0,.25);
  if(o.sun)k.add('glass',new THREE.BoxGeometry(rl*.4,.12,wt*1.1),rxm+rl*.1,S.roof+S.crown+.1,0);
  if(o.rails)for(const sd of[-1,1]){k.add('chrome',new THREE.BoxGeometry(rl*.9,.35,.45),rxm,S.roof+.75,sd*wt*.85);for(const f of[-.4,.4])k.add('trim',new THREE.BoxGeometry(.8,.7,.5),rxm+f*rl,S.roof+.4,sd*wt*.85)}}
 if(S.taxi){k.add('white',new THREE.BoxGeometry(2.4,1.6,4.6),rxm,S.roof+1,0);k.add('tail',new THREE.BoxGeometry(2.5,.4,4.7),rxm,S.roof+.8,0)}
 if(S.police)k.add('trim',new THREE.BoxGeometry(3.2,.6,S.W*.72),rxm,S.roof+.3,0);
 if(S.conv)for(const sd of[-1,1])k.add('chrome',new THREE.TorusGeometry(1.4,.2,6,14,Math.PI),xs(S.bp)-2.6,S.belt,sd*W*.22,0,Math.PI/2,0);
 /* pickup bed, bull bar, light bar, cargo */
 if(S.bed){const xb0=xs(S.rgB)-.6,xb1=-L2+.6,bl=xb0-xb1,bm=(xb0+xb1)/2;for(const sd of[-1,1])k.add('trim',new THREE.BoxGeometry(bl,.45,.7),bm,S.belt+.2,sd*(cgSec(S,-.5)[2]-.5));k.add('trim',new THREE.BoxGeometry(.6,.45,W*.86),xb1,S.belt+.2,0);
  cgSeamV(k,S,-.95,S.yb+1.5,S.belt-.2);if(o.cargo)for(let i=0;i<3;i++)k.add('wood',new THREE.BoxGeometry(3.6,3,3.6),bm-bl*.3+i*bl*.28,S.belt+1.5,(i%2?1:-1)*W*.18,0,i*.3,0)}
 if(S.bull){for(const sd of[-1,1])k.add('chrome',new THREE.CylinderGeometry(.35,.35,6,8),L2+1.8,S.yb+2.6,sd*W*.3);k.add('chrome',new THREE.CylinderGeometry(.35,.35,W*.66,8),L2+1.8,S.yb+5.4,0,Math.PI/2);k.add('chrome',new THREE.CylinderGeometry(.3,.3,W*.6,8),L2+1.9,S.yb+3,0,Math.PI/2)}
 if(S.lbar){k.add('trim',new THREE.BoxGeometry(1,.9,S.W*.68),rx0-.5,S.roof+.8,0);for(let i=-3;i<=3;i++)k.add('drl',new THREE.CylinderGeometry(.32,.32,.2,10),rx0,S.roof+.8,i*S.W*.09,0,0,Math.PI/2)}}
function cgInt(k,S,o){const L2=S.L2,sx=S.sx,fy=S.fy,dz=S.dz,ex=S.ex,ey=S.ey,xb=S.bp*L2,xw=S.wsB*L2,bl=S.belt,ic=o.ic,ac=o.ac,dk='#141518',md='#2a2c31',I=(g,x,y,z,c,rx=0,ry=0,rz=0)=>k.add('int',g,x,y,z,rx,ry,rz,1,1,1,c);
 const back=S.rear?xb-9:xb-3.5;I(new THREE.BoxGeometry(xw-back,.4,S.W*.8),(xw+back)/2,fy,0,dk);
 for(const z of[-dz,dz]){I(new THREE.BoxGeometry(4.2,1.3,3.6),sx,fy+2.2,z,ic);for(const s of[-1,1])I(new THREE.BoxGeometry(4,1,.6),sx,fy+2.9,z+s*1.7,md);
  I(new THREE.BoxGeometry(1.1,6,3.6),sx-2.3,fy+5.6,z,ic,0,0,.22);I(new THREE.BoxGeometry(1.15,5,1.1),sx-2.25,fy+5.4,z,ac,0,0,.22);for(const s of[-1,1])I(new THREE.BoxGeometry(1.3,5,.6),sx-2.1,fy+5.6,z+s*1.75,md,0,0,.22);
  I(new THREE.BoxGeometry(1,1.8,2.4),sx-3.25,fy+9.5,z,ic,0,0,.22)}
 if(S.rear){const rx=xb-4.6;I(new THREE.BoxGeometry(4,1.3,S.W*.68),rx,fy+2.2,0,ic);I(new THREE.BoxGeometry(1.1,5.6,S.W*.68),rx-2.2,fy+5.3,0,ic,0,0,.26);for(const z of[-dz,dz])I(new THREE.BoxGeometry(1,1.6,2.2),rx-3,fy+8.8,z,ic,0,0,.26)}
 if(S.rear===2){const rx=xb-9.4;I(new THREE.BoxGeometry(3.6,1.3,S.W*.68),rx,fy+2.2,0,ic);I(new THREE.BoxGeometry(1.1,5,S.W*.68),rx-2,fy+5,0,ic,0,0,.26)}
 const d0=ex+6.2,dl=Math.max(3,xw-d0+1),dx=d0+dl/2-.5;I(new THREE.BoxGeometry(dl,3,S.W*.84),dx,ey-3.6,0,dk);I(new THREE.BoxGeometry(dl+.4,.6,S.W*.86),dx-.2,ey-1.9,0,md);I(new THREE.BoxGeometry(.3,.35,S.W*.82),d0-.1,ey-2.6,0,ac);
 I(new THREE.BoxGeometry(1.4,1.2,3.4),d0+.3,ey-1.4,-dz,dk);I(new THREE.BoxGeometry(5.5,1.8,1.7),sx+1.2,fy+2.4,0,md);I(new THREE.CylinderGeometry(.14,.14,1.4,6),sx+2.6,fy+3.9,0,'#777',0,0,.3);I(new THREE.SphereGeometry(.4,8,6),sx+2.4,fy+4.6,0,'#222');
 const tl=.45,wx=ex+4.8,wy=ey-3,sw=new THREE.TorusGeometry(1.5,.24,8,24).rotateY(Math.PI/2).rotateZ(tl);I(sw,wx,wy,-dz,'#101012');
 for(const g of[new THREE.BoxGeometry(.25,.35,2.8),new THREE.BoxGeometry(.25,1.5,.4).translate(0,-.75,0)])I(g.rotateZ(tl),wx,wy,-dz,'#1c1c1f');I(new THREE.CylinderGeometry(.45,.45,.4,12).rotateZ(Math.PI/2+tl),wx,wy,-dz,ac);
 I(new THREE.CylinderGeometry(.25,.25,2.4,8).rotateZ(Math.PI/2+tl),wx+1.2,wy+.5,-dz,dk);
 for(const sd of[-1,1]){const z=sd*(S.W*.4);I(new THREE.BoxGeometry(xw-back-2,2.6,.3),(xw+back)/2,bl-1.6,z,ic);k.add('amb',new THREE.BoxGeometry(xw-back-2.5,.14,.12),(xw+back)/2,bl-.2,z-sd*.2)}
 k.add('amb',new THREE.BoxGeometry(.14,.12,S.W*.8),d0-.3,ey-2.3,0)}
const CG_SCRT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#05070d';g.fillRect(0,0,512,256);
 for(const[cx,col]of[[70,'#19d6f2'],[186,'#ff2d8d']]){g.lineWidth=10;g.strokeStyle='#13202c';g.beginPath();g.arc(cx,128,52,.75*Math.PI,2.25*Math.PI);g.stroke();g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=14;g.beginPath();g.arc(cx,128,52,.75*Math.PI,1.7*Math.PI);g.stroke();g.shadowBlur=0;g.fillStyle='#f5e9d0';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText(cx<100?'88':'4.2',cx,140)}
 g.fillStyle='#0b1d35';g.fillRect(256,0,256,256);g.strokeStyle='#1f3b5c';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();g.moveTo(256+i*32,0);g.lineTo(256+i*32-40,256);g.stroke();g.beginPath();g.moveTo(256,i*32);g.lineTo(512,i*32+20);g.stroke()}
 g.strokeStyle='#ff2d8d';g.lineWidth=7;g.beginPath();g.moveTo(300,230);g.lineTo(340,150);g.lineTo(420,120);g.lineTo(470,30);g.stroke();g.fillStyle='#19d6f2';g.beginPath();g.arc(300,230,10,0,7);g.fill();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
function cgScreens(S){const d0=S.ex+6.2,ey=S.ey,dz=S.dz,mk=(w,h,u0,u1,x,y,z,tl)=>{const g=new THREE.PlaneGeometry(w,h).rotateY(-Math.PI/2).rotateZ(tl).translate(x,y,z),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,u0+uv.getX(i)*(u1-u0));return g};
 return mergeGeometries([mk(3,1.4,0,.5,d0-.45,ey-1.4,-dz,.35),mk(2.8,1.8,.5,1,d0-.2,ey-2.9,0,.3)])}
const CG_M={seam:new THREE.MeshBasicMaterial({color:'#040404'}),grl:new THREE.MeshPhysicalMaterial({color:'#08080a',metalness:.5,roughness:.22,clearcoat:1}),bed:new THREE.MeshStandardMaterial({color:'#18191b',roughness:.95}),
 gloss:new THREE.MeshPhysicalMaterial({color:'#060607',metalness:.3,roughness:.15,clearcoat:1,clearcoatRoughness:.02}),
 glass:new THREE.MeshPhysicalMaterial({color:'#1a2530',metalness:.2,roughness:.02,clearcoat:1,envMapIntensity:2.6,transparent:true,opacity:.66}),
 drl:new THREE.MeshBasicMaterial({color:'#f4fbff',toneMapped:false}),tire:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:.15}),
 int:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78}),scr:new THREE.MeshBasicMaterial({map:CG_SCRT,toneMapped:false})};
const CG_RM={chrome:VM.chrome,silver:[ '#c4c8ce',.85,.28],black:['#121214',.5,.25],gun:['#3d4147',.85,.3],gold:['#c9a246',1,.22],bronze:['#7a5a32',.9,.3],white:['#f2f2f2',.2,.3]};
const CG_MC={};function cgRim(f){const e=CG_RM[f];if(e.isMaterial)return e;return CG_MC['r'+f]||(CG_MC['r'+f]=new THREE.MeshPhysicalMaterial({color:e[0],metalness:e[1],roughness:e[2],clearcoat:.8,side:THREE.DoubleSide}))}
VM.chrome.side=THREE.DoubleSide;
function cgSolid(c,m=.3,r=.35){return CG_MC[c+m+r]||(CG_MC[c+m+r]=new THREE.MeshPhysicalMaterial({color:c,metalness:m,roughness:r,clearcoat:1}))}
function cgGlow(c){return CG_MC['g'+c]||(CG_MC['g'+c]=new THREE.MeshBasicMaterial({color:c,toneMapped:false}))}
const CG_PM={};function cgPaint(c,f,st,gr){const key=c+f+(st?1:0)+(gr?1:0);if(CG_PM[key])return CG_PM[key];const o={color:c,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6};
 if(f==='m')Object.assign(o,{metalness:.68,roughness:.3});else if(f==='p')Object.assign(o,{metalness:.45,roughness:.22,iridescence:.6,iridescenceIOR:1.5,iridescenceThicknessRange:[200,600]});else if(f==='x')Object.assign(o,{metalness:.25,roughness:.62,clearcoat:0});else Object.assign(o,{metalness:.05,roughness:.22});
 const m=new THREE.MeshPhysicalMaterial(o);m.onBeforeCompile=sh=>PAINT_SH(sh,st,gr);m.customProgramCacheKey=()=>'pnt'+(st?1:0)+(gr?1:0);return CG_PM[key]=m}
const CG_GLOWT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gd=g.createRadialGradient(64,64,8,64,64,64);gd.addColorStop(0,'rgba(255,255,255,1)');gd.addColorStop(.5,'rgba(255,255,255,.45)');gd.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gd;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const CG_GEO={};
function cgBuild(v){if(!v.cg)v.cg=cgPick(v);const o=v.cg;if(o.st==='glb'&&CG_GLB)return cgGlb(v,o);
 const st=o.st==='glb'?'hyper':o.st,S=cgSpec(st,o.vr,v),key=[st,o.vr,v.w,v.h,o.ok,o.ic,o.ac].join('|');
 const geo=CG_GEO[key]||(CG_GEO[key]=(()=>{const k=new Kit();cgBody(k,S,o);cgExtras(k,S,o);if(!LOW)cgInt(k,S,o);const out=k.out();if(!LOW)out.scr=cgScreens(S);return out})());
 const g=new THREE.Group(),body=cgPaint(v.col,o.fin,o.stripe,S.cat==='off'),lod=[];
 const mats={paint:body,paint2:cgPaint(o.c2,o.fin,0,S.cat==='off'),roof:o.roof2?CG_M.gloss:S.taxi?body:body,glass:o.tint?VM.glass:CG_M.glass,cal:cgSolid(o.cal),amb:cgGlow(o.ac),chrome:VM.chrome};
 for(const kk in geo){const m=new THREE.Mesh(geo[kk],mats[kk]||CG_M[kk]||VM[kk]);m.castShadow=kk==='paint'||kk==='paint2'||kk==='roof';m.receiveShadow=kk==='paint'||kk==='paint2';g.add(m);if(kk==='int'||kk==='amb'||kk==='scr'||kk==='cal'||kk==='seam')lod.push(m)}
 const wg=cgWheelGeo(o.wh,S.r,S.tw,S.rr,S.knob?1:0),rim=cgRim(o.rim),wh=[],fw=[],zt=S.W/2-S.tw/2-.1;
 S.ax.forEach((a,ai)=>{for(const sd of[-1,1]){const piv=new THREE.Group(),sp=new THREE.Group();piv.position.set(a*S.L2,S.r,sd*zt);if(sd<0)sp.scale.z=-1;piv.add(sp);
  const t=new THREE.Mesh(wg.tire,CG_M.tire);t.castShadow=true;sp.add(t);const r=new THREE.Mesh(wg.rim,rim);sp.add(r);g.add(piv);wh.push(sp);if(ai===0)fw.push(piv)}});
 if(o.glow){const gm=new THREE.Mesh(new THREE.PlaneGeometry(S.L*.95,S.W*1.25).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:CG_GLOWT,color:o.ac,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));gm.position.y=.35;g.add(gm)}
 if(S.police){const x=(S.wsT+S.rfE)/2*S.L2;g.userData.lr=part(box(2.8,1.4,S.W*.32),redMat,x,S.roof+1.2,S.W*.18,g,false);g.userData.lb=part(box(2.8,1.4,S.W*.32),blueMat,x,S.roof+1.2,-S.W*.18,g,false)}
 Object.assign(g.userData,{body,wh,fw,wr:S.r,lod,cgi:!LOW,eye:[S.ex,-S.dz,S.ey]});return g}
/* hero GLB supercar: Ferrari 458 Italia model by vicent091036 (CC BY 4.0), via three.js examples */
let CG_GLB=null;
{const dl=new DRACOLoader();dl.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');const gl=new GLTFLoader();gl.setDRACOLoader(dl);
 gl.load('cars/ferrari.glb',gt=>{const m=gt.scene,wrap=new THREE.Group();wrap.add(m);let bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(new THREE.Vector3());if(sz.z>sz.x)m.rotation.y=Math.PI/2;
  m.updateMatrixWorld(true);const fl=m.getObjectByName('wheel_fl'),wp=new THREE.Vector3();if(fl){fl.getWorldPosition(wp);if(wp.x<0)m.rotation.y+=Math.PI}m.updateMatrixWorld(true);
  bb=new THREE.Box3().setFromObject(m);const c=bb.getCenter(new THREE.Vector3());m.position.set(-c.x,-bb.min.y,-c.z);wrap.scale.setScalar(44/(bb.max.x-bb.min.x));
  m.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;const n=o.name;if(n.startsWith('rim_')||n==='trim'||/centre|yellow/.test(n))o.material=VM.chrome;else if(n==='glass')o.material=VM.glass});CG_GLB=wrap},undefined,()=>{})}
function cgGlb(v,o){const g=CG_GLB.clone(true),body=cgPaint(v.col,o.fin==='x'?'m':o.fin,o.stripe,0),wh=[];g.traverse(n=>{if(n.isMesh&&n.name==='body')n.material=body;if(/^wheel_(fl|fr|rl|rr)$/.test(n.name))wh.push(n)});
 Object.assign(g.userData,{body,wh,wax:'x',wr:4.6,lod:[]});return g}
