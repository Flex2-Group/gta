/* ================= world (same layout as the 2D game) ================= */
const T=32,MW=310,MH=380,W=MW*T,H=MH*T;
const SEA=0,SAND=1,ROAD=2,SIDE=3,BLD=4,GROUND=5,GRASS=6,HILL=7,WALK=8,PIER=9,TEMPLE=10;
const map=new Uint8Array(MW*MH);
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
const tileAt=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return SEA;return map[(y/T|0)*MW+(x/T|0)]};
function coastX(y){
 if(y<1200)return 2000+40*Math.sin(Math.PI*y/1200);
 if(y<5200)return 2000+300*Math.sin(Math.PI*(y-1200)/4000);
 if(y<6400)return 2000-500*Math.sin(Math.PI*(y-5200)/1200);
 return 2000+(y-6400)*.08+30*Math.sin((y-6400)/500);
}
const beachX=y=>coastX(y)+210,secondX=y=>coastX(y)+720,thirdX=y=>3700+50*Math.sin(y/900),SUK=5600;
const islands=[{name:'Koh Larn',cx:600,cy:4400,rx:320,ry:560,peak:75},{name:'Koh Sak',cx:950,cy:3300,rx:90,ry:110,peak:22},{name:'Koh Krok',cx:300,cy:3000,rx:70,ry:90,peak:18}];
function inIsl(x,y){for(const i of islands){const d=((x-i.cx)/i.rx)**2+((y-i.cy)/i.ry)**2;if(d<1)return[i,d]}return null}
function seaDepth(x,y){if(x>6000){const q=Math.sqrt(inLake(x,y));return q<1?(1-q)*500:0}let d=coastX(y)-x;for(const i of islands){const q=Math.sqrt(((x-i.cx)/i.rx)**2+((y-i.cy)/i.ry)**2);d=Math.min(d,(q-1)*Math.min(i.rx,i.ry))}return Math.max(0,d)}
const LAKE={x:8250,y:3950,rx:520,ry:680},inLake=(x,y)=>((x-LAKE.x)/LAKE.rx)**2+((y-LAKE.y)/LAKE.ry)**2;
const PEAKS=[[8900,9800,1100,200],[7900,7300,900,150],[9200,2200,800,120],[8600,11200,900,160],[7400,10800,700,90],[9600,6200,700,110]];
function hillH(x,y){if(x<6300)return 0;let h=0;for(const[px,py,r,a]of PEAKS){const d=Math.hypot(x-px,y-py)/r;if(d<1)h=Math.max(h,a*Math.pow((Math.cos(d*Math.PI)+1)/2,1.15))}
 h+=6*Math.sin(x/260+y/410)*Math.sin(y/330);return Math.max(0,h)*clamp((x-6300)/700,0,1)*clamp((inLake(x,y)-1.25)/1.4,0,1)}
const GOLF=(x,y)=>x>8300&&x<9300&&y>5300&&y<6500;
for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){
 const px=tx*T+16,py=ty*T+16,cx=coastX(py),ii=inIsl(px,py);let t;
 if(ii){const[i,d]=ii;t=d>.8?SAND:HILL;if(i.name==='Koh Larn'&&px>720&&Math.abs(py-4400)<170&&d<.8)t=(tx%4&&ty%4)?BLD:GROUND}
 else if(px<cx)t=SEA;
 else{const dc=px-cx;
  if(dc<150)t=SAND;
  else if(py>5350&&py<6350&&px<3100)t=hash(tx,ty)<.1?BLD:HILL;
  else if(px>5800){const hh=hillH(px,py);
   if(inLake(px,py)<1)t=SEA;else if(GOLF(px,py))t=GRASS;else if(hh>45)t=hash(tx,ty)<.03?BLD:HILL;
   else if(px>7300)t=hash(tx*.25|0,ty*.25|0)<.2?((tx%5&&ty%4)?BLD:GROUND):GRASS;
   else t=hash(tx*.37|0,ty*.37|0)<.35?((tx%5&&ty%4)?BLD:GROUND):GRASS}
  else t=(tx%6===0||ty%5===0)?GROUND:BLD;}
 map[ty*MW+tx]=t;
}
for(let y=5060;y<5340;y+=8)for(let x=coastX(y)-80;x<beachX(y)+230;x+=8){const tx=x/T|0,ty=y/T|0;if(tx>=0)map[ty*MW+tx]=BLD}
const KNOI=[[SUK,6000],[6000,5985],[6400,5995],[6800,6050],[7200,6150],[7550,6290]],KTALO=[[SUK,6900],[6000,6915],[6500,6950],[7000,7020],[7500,7140],[8000,7300],[8500,7520],[9000,7790],[9300,7930]];
{const segD=(x,y,P)=>{let b=1e9;for(let i=1;i<P.length;i++){const[ax,ay]=P[i-1],[bx,by]=P[i],dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);b=Math.min(b,Math.hypot(x-ax-dx*t,y-ay-dy*t))}return b};
 for(let ty=150;ty<260;ty++)for(let tx=176;tx<300;tx++){const px=tx*T+16,py=ty*T+16;if(hillH(px,py)>45||inLake(px,py)<1.3)continue;for(const[P,xe]of[[KNOI,7500],[KTALO,8300]]){if(px>xe)continue;const d=segD(px,py,P);if(d>40&&d<150)map[ty*MW+tx]=(hash(tx*.5|0,ty*.5|0)<.18||(tx+ty)%9===0)?GROUND:BLD}}}
const N={},edges=[],rasters=[];
function node(id,x,y){N[id]={id,x,y,out:[]}}
function line(pts,step=40){const o=[pts[0]];for(let k=1;k<pts.length;k++){const[x0,y0]=pts[k-1],[x1,y1]=pts[k];const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/step));for(let j=1;j<=n;j++)o.push([x0+(x1-x0)*j/n,y0+(y1-y0)*j/n])}return o}
const vp=(f,y0,y1)=>{const o=[],s=y1>y0?40:-40;for(let y=y0;s>0?y<y1:y>y1;y+=s)o.push([f(y),y]);o.push([f(y1),y1]);return o};
function edge(a,b,pts,name,w,lane,one){const e={a,b,pts,name,w,lane,main:true};edges.push(e);N[a].out.push(e);rasters.push({pts,w,t:ROAD,name});
 if(!one){const r={a:b,b:a,pts:pts.slice().reverse(),name,w,lane,twin:e};e.twin=r;edges.push(r);N[b].out.push(r)}}
const YS=[1200,3000,5000];
node('A0',beachX(300),300);node('D0',SUK,300);
YS.forEach((y,k)=>{node('A'+(k+1),beachX(y),y);node('B'+(k+1),secondX(y),y);node('C'+(k+1),thirdX(y),y);node('D'+(k+1),SUK,y)});
node('C4',thirdX(6700),6700);node('K0',SUK,6000);node('K1',SUK,6900);node('K3',KNOI[5][0],KNOI[5][1]);node('D4',SUK,6700);node('D5',SUK,9300);
node('J0',beachX(6400),6400);node('J1',beachX(6700),6700);node('J2',beachX(9300),9300);
const KTX=y=>9450+140*Math.sin((y-3000)/650);node('E1',KTX(3000),3000);node('K2',KTX(7930),7930);KTALO[KTALO.length-1]=[KTX(7930),7930];node('E2',KTX(5000),5000);node('E3',KTX(9300),9300);node('E4',KTX(11900),11900);node('D6',SUK,11900);node('J3',beachX(11900),11900);
edge('A0','A1',vp(beachX,300,1200),'Naklua Road',96,22);
edge('A1','A2',vp(beachX,1200,3000),'Beach Road',96,0,1);
edge('A2','A3',vp(beachX,3000,5000),'Beach Road',96,0,1);
edge('B3','B2',vp(secondX,5000,3000),'Second Road',96,0,1);
edge('B2','B1',vp(secondX,3000,1200),'Second Road',96,0,1);
edge('C1','C2',vp(thirdX,1200,3000),'Third Road',96,22);
edge('C2','C3',vp(thirdX,3000,5000),'Third Road',96,22);
edge('C3','C4',vp(thirdX,5000,6700),'Third Road',96,22);
[['D0','D1'],['D1','D2'],['D2','D3'],['D3','K0'],['K0','D4'],['D4','K1'],['K1','D5']].forEach(([a,b])=>edge(a,b,line([[SUK,N[a].y],[SUK,N[b].y]]),'Sukhumvit Road',160,44));
const hz=(a,b,name)=>edge(a,b,line([[N[a].x,N[a].y],[N[b].x,N[b].y]]),name,96,22);
hz('A0','D0','Wong Amat Road');
[['North Pattaya Road',1],['Central Pattaya Road',2],['South Pattaya Road',3]].forEach(([n,k])=>{hz('A'+k,'B'+k,n);hz('B'+k,'C'+k,n);hz('C'+k,'D'+k,n)});
hz('J1','C4','Thepprasit Road');hz('C4','D4','Thepprasit Road');hz('J2','D5','Na Jomtien Road');
edge('J0','J1',vp(beachX,6400,6700),'Jomtien Beach Road',96,22);
edge('J1','J2',vp(beachX,6700,9300),'Jomtien Beach Road',96,22);
edge('B3','J0',line([[N.B3.x,5000],[2650,5350],[2550,5700],[2350,6050],[N.J0.x,6400]]),'Pratumnak Road',80,20);
edge('J2','J3',vp(beachX,9300,11900),'Jomtien Beach Road',96,22);edge('D5','D6',line([[SUK,9300],[SUK,11900]]),'Sukhumvit Road',160,44);
edge('E1','E2',vp(KTX,3000,5000),'Khao Talo Road',80,20);edge('E2','K2',vp(KTX,5000,7930),'Khao Talo Road',80,20);edge('K2','E3',vp(KTX,7930,9300),'Khao Talo Road',80,20);edge('K0','K3',line(KNOI),'Soi Khao Noi',72,18);edge('K1','K2',line(KTALO),'Soi Khao Talo',72,18);edge('E3','E4',vp(KTX,9300,11900),'Khao Talo Road',80,20);
hz('D2','E1','Pornprapanimit Road');hz('D3','E2','Siam Country Club Road');hz('D5','E3','Huai Yai Road');hz('J3','D6','Na Jomtien Soi 30');hz('D6','E4','Chaiyapruek Road');
for(let k=1;k<=13;k++){const y=1500+(k-1)*280;rasters.push({pts:line([[beachX(y),y],[secondX(y),y]]),w:56,t:ROAD,name:'Soi '+k})}
rasters.push({pts:vp(()=>3200,3000,5000),w:56,t:ROAD,name:'Soi Buakhao'});
[2000,2500,3600,4300].forEach(y=>rasters.push({pts:line([[secondX(y),y],[thirdX(y),y]]),w:56,t:ROAD,name:'Side soi'}));
[1800,4000,6000].forEach(y=>rasters.push({pts:line([[thirdX(y),y],[SUK,y]]),w:56,t:ROAD,name:'Side soi'}));
[7200,7800,8400,9000].forEach(y=>rasters.push({pts:line([[beachX(y),y],[beachX(y)+1300,y]]),w:56,t:ROAD,name:'Jomtien soi'}));
[10200,10800,11400].forEach(y=>rasters.push({pts:line([[beachX(y),y],[SUK,y]]),w:56,t:ROAD,name:'Na Jomtien soi'}));
{const lr=[];for(let i=0;i<=56;i++){const a=i/56*Math.PI*2;lr.push([LAKE.x+Math.cos(a)*(LAKE.rx+90),LAKE.y+Math.sin(a)*(LAKE.ry+90)])}rasters.push({pts:line(lr),w:56,t:ROAD,name:'Mabprachan Lake Road'})}
rasters.push({pts:line([[LAKE.x,3000],[LAKE.x,LAKE.y-LAKE.ry-90]]),w:56,t:ROAD,name:'Mabprachan Lake Road'},{pts:line([[LAKE.x,LAKE.y+LAKE.ry+90],[LAKE.x,5000]]),w:56,t:ROAD,name:'Mabprachan Lake Road'});
{const along=(P,f)=>{let L=0;const seg=[];for(let i=1;i<P.length;i++){const l=dist(P[i-1][0],P[i-1][1],P[i][0],P[i][1]);seg.push(l);L+=l}let d=f*L;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const t=d/seg[i],[ax,ay]=P[i],[bx,by]=P[i+1],l=seg[i];return{x:ax+(bx-ax)*t,y:ay+(by-ay)*t,nx:-(by-ay)/l,ny:(bx-ax)/l}}d-=seg[i]}return{x:P[P.length-1][0],y:P[P.length-1][1],nx:0,ny:1}};
 for(let k=1;k<=12;k++){const q=along(KTALO,k/14),sd=k%2?1:-1,len=k<9?260:180;rasters.push({pts:line([[q.x,q.y],[q.x+q.nx*len*sd,q.y+q.ny*len*sd]]),w:44,t:ROAD,name:'Soi Khao Talo '+k})}
 for(let k=1;k<=6;k++){const q=along(KNOI,k/7.5),sd=k%2?-1:1;rasters.push({pts:line([[q.x,q.y],[q.x+q.nx*220*sd,q.y+q.ny*220*sd]]),w:44,t:ROAD,name:'Soi Khao Noi '+k})}}
rasters.push({pts:line([[2550,5700],[1720,5800]]),w:56,t:ROAD,name:'Viewpoint Road'});
const KL=islands[0],ring=[];for(let k=0;k<=72;k++){const a=k/72*Math.PI*2;ring.push([KL.cx+(KL.rx-95)*Math.cos(a),KL.cy+(KL.ry-95)*Math.sin(a)])}
rasters.push({pts:line(ring),w:56,t:ROAD,name:'Koh Larn Ring Road'});
rasters.push({pts:vp(beachX,4990,5345),w:110,t:WALK,name:'Walking Street'});
const BH={x:coastX(5345)-600,y:5345};
rasters.push({pts:line([[beachX(5345),5345],[BH.x-20,5345]]),w:60,t:PIER,name:'Bali Hai Pier'});
const KLP={x:KL.cx+KL.rx+230,y:4400};
rasters.push({pts:line([[KL.cx+KL.rx-40,4400],[KLP.x+20,4400]]),w:52,t:PIER,name:'Na Ban Pier'});
function stamp(r){const rad=r.w/2,p=line(r.pts,10);for(const[x,y]of p){for(let ty=(y-rad)/T|0;ty<=(y+rad)/T;ty++)for(let tx=(x-rad)/T|0;tx<=(x+rad)/T;tx++){if(tx<0||ty<0||tx>=MW||ty>=MH)continue;if(dist(tx*T+16,ty*T+16,x,y)<=rad)map[ty*MW+tx]=r.t}}}
for(const t of[ROAD,WALK,PIER])rasters.filter(r=>r.t===t).forEach(stamp);
{const cp=map.slice();for(let ty=1;ty<MH-1;ty++)for(let tx=1;tx<MW-1;tx++){const t=cp[ty*MW+tx];if(t===BLD||t===GROUND||t===GRASS||t===HILL||t===SAND){let r=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(cp[(ty+j)*MW+tx+i]===ROAD)r=1;if(r)map[ty*MW+tx]=SIDE}}}
function circ(x,y,r,t){for(let ty=(y-r)/T|0;ty<=(y+r)/T;ty++)for(let tx=(x-r)/T|0;tx<=(x+r)/T;tx++)if(dist(tx*T+16,ty*T+16,x,y)<=r)map[ty*MW+tx]=t}
const BUDDHA={x:2150,y:6000},VIEW={x:1720,y:5800},SANC={x:coastX(150)+130,y:150};
circ(BUDDHA.x,BUDDHA.y,100,TEMPLE);circ(BUDDHA.x,BUDDHA.y+130,40,GROUND);circ(VIEW.x,VIEW.y,64,GROUND);circ(SANC.x,SANC.y,85,TEMPLE);
const pedOk=t=>t===SIDE||t===SAND||t===GROUND||t===WALK||t===PIER||t===GRASS||t===HILL||t===TEMPLE;
function findWalk(x,y){for(let r=0;r<14;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const tx=(x/T|0)+i,ty=(y/T|0)+j;const t=map[ty*MW+tx];if(t===SIDE||t===GROUND||t===WALK)return{x:tx*T+16,y:ty*T+16}}return{x,y}}
const LOC={hospital:findWalk(secondX(2600)+64,2600),police:findWalk(beachX(3300)+64,3300),stall:findWalk(3256,4000),condo:findWalk(beachX(7600)+64,7600),start:findWalk(beachX(3060)-60,3060),pier:{x:BH.x+70,y:BH.y}};
const NAMES=['Same Same Bar','Lucky Prawn','Mango Sticky','Coconut Club','Soi Dog Café','Happy Gecko','Neon Naga','Moo Krata King','Durian Den','Big Mango Rooftop','Tuk Tuk Tavern','Sabai Sabai','Mai Pen Rai Pub','Jungle Juice','Golden Gecko','Spicy Squid','Banana Pancake Co.','Mart 24','Massage','Pharmacy','Gold Shop','Muay Thai Gym','Seafood BBQ','Bucket Bar','Karaoke 99','Rooftop 88','Sunset Shack','Pad Thai Palace','Bar Beer','Noodle Nook','Frog & Coconut','Sea Breeze Hotel'];
const NCOL=['#ff4fd8','#4fe3ff','#ffd84f','#7dff6a','#ff7a5c','#b07cff'];
const signs=[],lamps=[];
const addSign=(x,y)=>{const t=tileAt(x,y);if(t===BLD)signs.push({x,y,t:pick(NAMES),c:pick(NCOL)})};
for(let y=5050;y<5330;y+=34){addSign(beachX(y)+64,y);addSign(beachX(y)-64,y+17)}
for(let y=1300;y<4950;y+=210)addSign(beachX(y)+92,y);
for(let y=1300;y<4950;y+=300){addSign(secondX(y)+92,y);addSign(secondX(y)-92,y+150)}
for(let k=1;k<=13;k++){const y=1500+(k-1)*280;for(let x=beachX(y)+170;x<secondX(y)-80;x+=130)addSign(x,y+(x%2?44:-44))}
for(let y=6500;y<11900;y+=260)addSign(beachX(y)+92,y);
for(let y=1200;y<5000;y+=160)lamps.push({x:beachX(y)-62,y});
for(let y=1200;y<5000;y+=220)lamps.push({x:secondX(y)+60,y});
for(let y=0;y<H;y+=260){lamps.push({x:SUK-92,y});lamps.push({x:SUK+92,y:y+130})}
for(let y=6400;y<11900;y+=180)lamps.push({x:beachX(y)-62,y});
for(const y of YS)for(let x=beachX(y)+100;x<SUK;x+=280)lamps.push({x,y:y+60});
const strLights=[];for(let y=5000;y<5345;y+=40)strLights.push({x:beachX(y),y});

/* minimap image */
const COL={[SAND]:[236,217,168],[ROAD]:[70,73,80],[SIDE]:[184,178,165],[BLD]:[201,194,179],[GROUND]:[141,136,125],[GRASS]:[109,154,79],[HILL]:[77,125,59],[WALK]:[200,70,170],[PIER]:[138,106,69],[TEMPLE]:[230,190,80]};
const seaRGB=(x,y)=>{const k=clamp(seaDepth(x,y)/900,0,1);return[70-60*k|0,195-118*k|0,200-93*k|0]};
const mapImg=document.createElement('canvas');mapImg.width=MW;mapImg.height=MH;
{const g=mapImg.getContext('2d'),id=g.createImageData(MW,MH);for(let i=0;i<MW*MH;i++){const t=map[i],x=i%MW,y=i/MW|0;const c=t===SEA?seaRGB(x*T+16,y*T+16):t===BLD?(x*T>SUK+200?[175,170,160]:[205,198,184]):COL[t];id.data[i*4]=c[0];id.data[i*4+1]=c[1];id.data[i*4+2]=c[2];id.data[i*4+3]=255}g.putImageData(id,0,0)}

