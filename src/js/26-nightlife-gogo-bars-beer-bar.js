/* ================= nightlife: gogo bars, beer bars and the people in them ================= */
const GOGO_N=['Electric Orchid A Go Go','Starlight A Go Go','Neon Angels','Kitty Kat Club','Ruby Moon A Go Go','Sapphire A Go Go','Paradise Club','Lucky Star A Go Go','Diamond Dolls','Cherry Bomb A Go Go','Silk A Go Go','Purple Haze','Moonlight Lounge','Firefly A Go Go','Velvet Club','Champagne A Go Go','Honey Bee A Go Go','Lipstick Club','Tropical Heat A Go Go','Blue Lagoon Club','Lotus A Go Go','Spice Girls Club','Rainbow A Go Go','Midnight Club','Peppermint A Go Go','Wild Orchid','Glitter A Go Go','Angel Eyes','Crazy Horse A Go Go','Sugar Club','Venus A Go Go','Black Pearl','Flamingo A Go Go','Golden Kiss','Pink Panther Club','Starlite Lounge','Showgirls A Go Go','Temptations','Caramel A Go Go','Jade Club','Bangkok Dolls','Hollywood A Go Go','Sky Bar A Go Go','Mermaid Club'];
const BEER_N=['Sunset Beer Bar','Happy Hour Bar','Lucky 7 Bar','Cheers Bar','Hangover Bar','Chok Dee Bar','Sabai Bar','Cowboy Corner','Smile Bar','Gecko Bar','Lonely Hearts Bar','Coconut Bar','Hello Bar','Bamboo Bar','Monkey Bar','Butterfly Bar','Lady Luck Bar','Big Buffalo Bar','Rock Bar','Paradise Beer','Tropicana Bar','Welcome Bar','Twilight Bar','Soi Cat Bar','Easy Bar','Sweet Heart Bar','Island Bar','Lemon Bar'];
const GIRLS=['Noi','Ploy','Fon','Joy','Mint','Nok','Bee','Pim','Aom','Kwan','Fah','Ning','Dao','Lek','Nan','Gift','Pat','Toey','Am','Jum','Oil','Namwan','Ice','Mai','Tukta','Lin','Cake','Bow'];
const OUTFIT_C=['#ff2d6f','#ff4fd8','#ffffff','#111111','#e8c23a','#2ad4ff','#c0392b','#8e44ad','#ff7a00','#1abc9c','#e0115f'];
const LINES={
 call:['Hello! Welcome! Come inside!','Sit down please! Happy hour!','Where you go, handsome man?','Cold beer! Cheap cheap!','Hey you! Come play Connect Four!','Sawasdee ka! Come in, come in!','Welcome na! Dancing inside, no cover!','You look thirsty! Sit down!'],
 greet:['Hello handsome man! Where you come from?','Sit down please! Same same but different!','You very handsome. Like Thai movie star.','Where you stay? Jomtien? Ooh, rich man!','You play Connect Four? I never lose na.','Butterfly man! You talk to every girl!','Today I very tired, but you make me smile.','Mai pen rai! No problem!','First time Pattaya? I can tell!','You buy me drink? Just one, okay?'],
 chat:['I from Isaan. Very far, very hot!','My buffalo sick. Joke! Ha ha!','You drink slowly slowly, okay?','I like your shirt. Very... colourful.','My mama say I work too much.','You know Koh Larn? Water very clear.','Tomorrow I go temple. Today I go dancing.','You speak Thai? Say "chok dee"!','Football tonight! You like Liverpool? Everybody like Liverpool.','Som tam very spicy. You can eat? Farang cannot!','My cousin say he saw a golden tuk-tuk on Koh Larn!','They say a crazy supercar is hiding at the end of a Jomtien soi.','Somebody leave a red superbike in a side soi near Sukhumvit. Very fast!','Fisherman say a pink racing boat floats out by the far island.'],
 thanks:['Khob khun ka! You good man!','Cheers! Chok dee!','Ooh, tequila! Now we best friends.','You so kind. I remember you na.','Thank you darling! One more later?'],
 dancer:['Hello! You like music?','Tip me and I dance more crazy!','I number one dancer here!','Hello mister! You having fun?'],
 tip:['Khob khun ka! You my favourite!','Wow! Big tipper!','For you I dance all night!','Thank you na! Kiss kiss!'],
 c4win:['Ha ha! You lose! Buy me drink!','Too easy! Again?','I tell you I never lose!'],
 c4lose:['Aiii! You cheat! Again!','Lucky lucky! Next time I win!','Wow, you very clever!']};
const venues=[];
const MASS_N=['Lotus Thai Massage','Sabai Spa','Orchid Massage','Happy Feet Massage','Jasmine Spa','Golden Hands Massage','Lemongrass Spa','Bamboo Massage','Sawasdee Massage','Relax Corner','Siam Touch','Coconut Spa','Healthy Massage','Green Garden Massage','Paradise Feet','Smile Massage','Tamarind Spa','Ruen Thai Massage','Blue Lotus Spa','Happy Hands','Chill Out Massage','Sunrise Spa','Royal Thai Massage','Moonflower Spa','Palm Tree Massage','Easy Feet','Herbal House','Silk Touch Spa','Baan Sabai','Mango Massage','Cosy Corner Spa','Rose Garden Massage'];
const MUAY_N=['Tiger Muay Thai Stadium','Buakhao Fight Club','Jomtien Boxing Stadium','Iron Elbow Gym','Siam Warrior Arena'];
const WEED_N=['Green Buddha Cannabis','High Tide Dispensary','Ganja Garden','Pattaya Kush Co.','Mary Jane Beach Club','Happy Leaf','420 Soi','Cloud Nine Cannabis','Bud Brothers','Island Green'];
const DEAL_N=['Shady Somchai','Uncle Pong','“The Pharmacist”','Mister Lek'];
const SHOP={weed:1,kratom:1,dealer:1};
function placeVenue(x,y,type){const tx0=x/T|0,ty0=y/T|0;
 for(let r=0;r<=3;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const tx=tx0+i,ty=ty0+j;if(tx<2||ty<2||tx>=MW-2||ty>=MH-2)continue;const t=map[ty*MW+tx];if(t!==SIDE&&t!==WALK)continue;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const lx=dy?1:0,ly=dx?1:0;if(map[(ty+dy)*MW+tx+dx]!==BLD||(map[(ty+dy+ly)*MW+tx+dx+lx]!==BLD&&map[(ty+dy-ly)*MW+tx+dx-lx]!==BLD)||(type==='gogo'&&y>4990&&y<5345&&dy))continue;
   const wx=tx*T+16+dx*16,wy=ty*T+16+dy*16,a=Math.atan2(-dy,-dx),x2=wx-dx*18,y2=wy-dy*18;
   if(venues.some(v=>dist(v.x,v.y,x2,y2)<(type==='seven'&&v.type==='seven'?380:type==='seven'||v.type==='seven'?50:type==='gogo'&&v.type==='gogo'?44:type==='massage'&&v.type==='massage'?62:SHOP[type]||SHOP[v.type]?55:90)))return null;if(markers.some(m=>dist(m.x,m.y,x2,y2)<80))return null;
   const v={type,wx,wy,x:x2,y:y2,a,lad:null,called:0};venues.push(v);return v}}
 return null}
const CLUB_N=['Pulse','Lunar Club','Bass Temple','Hangar 9','Neon Jungle','Afterglow','Echo Room'],CAS_N=['Royal Siam Casino','Golden Naga Casino','Lucky Dragon Casino','Crown Jewel Casino'];
function genVenues(){const NAMES={seven:['7-Twelve'],club:CLUB_N,casino:CAS_N,gogo:GOGO_N,beer:BEER_N,massage:MASS_N,muay:MUAY_N,weed:WEED_N,dealer:DEAL_N,kratom:['Kratom stall']},cnt={};const add=(x,y,t)=>{const v=placeVenue(x,y,t);if(v){const a=NAMES[t];cnt[t]=(cnt[t]||0)+1;v.name=a[(cnt[t]-1)%a.length]}};
 add(beachX(5300)+60,5300,'club');
 for(const off of[56,66,48])for(let y=5020;y<5340;y+=22){add(beachX(y)+off,y,'gogo');add(beachX(y)-off,y+11,'gogo')}
 add(3240,3330,'muay');add(secondX(2300)+64,2300,'muay');add(beachX(8000)+420,8036,'muay');add(thirdX(4100)+64,4100,'muay');add(beachX(1900)+64,1900,'muay');
 for(let k=1;k<=13;k++){if(k===6)continue;const y=1500+(k-1)*280;for(let x=beachX(y)+200;x<secondX(y)-60;x+=420)add(x,y-36,'massage')}
 for(let y=1600;y<4900;y+=650)add(secondX(y)+64,y+100,'massage');for(const y of[7500,8100,8700])add(beachX(y)+330,y-36,'massage');for(let y=3150;y<4900;y+=330)add(3160,y,'massage');for(let y=1500;y<5000;y+=500)add(thirdX(y)+64,y+60,'massage');for(let y=6700;y<9200;y+=700)add(beachX(y)+64,y+300,'massage');
 for(let y=1700;y<4800;y+=900)add(beachX(y)+64,y+150,'weed');for(const k of[2,5,9,12]){const y=1500+(k-1)*280;add(beachX(y)+300,y+36,'weed')}add(beachX(5100)+64,5100,'weed');add(beachX(7600)+64,7600,'weed');add(beachX(8800)+64,8800,'weed');
 for(let y=1500;y<5000;y+=380)add(secondX(y)-64,y+60,'kratom');for(let y=3100;y<4900;y+=420)add(3160,y+200,'kratom');for(let y=6900;y<9200;y+=600)add(beachX(y)+64,y+120,'kratom');
 add(beachX(5000)+170,5000,'dealer');add(3240,4700,'dealer');add(secondX(3900)+130,3900,'dealer');add(beachX(9100)+500,9136,'dealer');
 {const named=(P,f,name,t)=>{const i=Math.min(P.length-2,Math.floor(f*(P.length-1))),u=f*(P.length-1)-i,x=P[i][0]+(P[i+1][0]-P[i][0])*u,y=P[i][1]+(P[i+1][1]-P[i][1])*u;for(const o of[46,-46,60,-60,80,-80])for(const s2 of[0,40,-40,90,-90]){const v=placeVenue(x+s2,y+o,t);if(v){v.name=name;v.real=1;return v}}};
  named(KNOI,.32,'The Stables','beer');named(KTALO,.2,"Caesar's Bar",'beer');named(KTALO,.34,'BB Bar','beer');
  for(let f=.1;f<.85;f+=.09){add(KNOI[0][0]+(f*1950),KNOI[0][1]+f*200+(f*10%2>1?46:-46),'beer')}
  for(let f=.06;f<.62;f+=.05){const i=Math.floor(f*(KTALO.length-1)),u=f*(KTALO.length-1)-i,x=KTALO[i][0]+(KTALO[i+1][0]-KTALO[i][0])*u,y=KTALO[i][1]+(KTALO[i+1][1]-KTALO[i][1])*u;add(x,y+((f*100|0)%2?46:-46),'beer')}}
 const soi=k=>1500+(k-1)*280;
 for(let x=beachX(soi(6))+120;x<secondX(soi(6))-60;x+=66){add(x,soi(6)+36,'gogo');add(x+33,soi(6)-36,'beer')}
 for(let y=3700;y<4300;y+=80)add(3240,y+40,'gogo');
 for(let y=3150;y<4900;y+=70)add(3160,y,'gogo');for(let y=4400;y<5000;y+=60){add(beachX(y)+64,y,'gogo');add(secondX(y)-64,y+30,'gogo')}
 for(const k of[7,8,13]){const y=1500+(k-1)*280;for(let x=beachX(y)+110;x<secondX(y)-60;x+=60)add(x,y+36,'gogo')}
 for(let y=1600;y<4300;y+=300)add(secondX(y)+64,y+150,'gogo');for(const y of[7200,7800])for(let x=beachX(y)+500;x<beachX(y)+1200;x+=120)add(x,y-36,'gogo');
 for(const[x,y]of[[secondX(3250)+64,3250],[beachX(7350)+64,7350],[beachX(10500)+64,10500],[3240,3550],[secondX(1500)+64,1520],[beachX(4100)+64,4100]])add(x,y,'club');
 for(const[x,y]of[[beachX(3900)+64,3900],[secondX(2700)+64,2700],[beachX(8300)+64,8300],[beachX(11100)+64,11100]])add(x,y,'casino');
 for(let k=1;k<=13;k++){if(k===6)continue;const y=soi(k);for(let x=beachX(y)+130;x<secondX(y)-60;x+=140){add(x,y+36,'beer');add(x+70,y-36,'beer')}}
 for(let y=3050;y<4950;y+=140){add(3240,y,'beer');add(3160,y+70,'beer')}
 for(let y=1400;y<4900;y+=320)add(beachX(y)+64,y,'beer');
 for(let y=1400;y<4900;y+=360){add(secondX(y)+64,y,'beer');add(secondX(y)-64,y+180,'beer')}
 for(const y of[2000,2500,3600,4300])for(let x=secondX(y)+150;x<thirdX(y)-60;x+=200)add(x,y+36,'beer');
 for(const y of[7200,7800,8400,9000])for(let x=beachX(y)+150;x<beachX(y)+1200;x+=210)add(x,y+36,'beer');
 for(let y=6600;y<9200;y+=480)add(beachX(y)+64,y,'beer');
 for(let y=400;y<1150;y+=200)add(beachX(y)+64,y,'beer');
 add(KL.cx+KL.rx-150,4440,'beer');add(KL.cx+KL.rx-210,4360,'beer'); for(let k=1;k<=13;k++){const y=1500+(k-1)*280;for(let x=beachX(y)+410;x<secondX(y)-60;x+=300)add(x,y+36,'massage')}
 for(let y=1500;y<5000;y+=260)add(beachX(y)+64,y+80,'massage');for(let y=1400;y<4900;y+=330)add(secondX(y)-64,y+200,'massage');
 for(const y of[2000,2500,3600,4300])for(let x=secondX(y)+120;x<thirdX(y)-60;x+=170)add(x,y-36,'massage');
 for(const y of[7200,7800,8400,9000])for(let x=beachX(y)+200;x<beachX(y)+1200;x+=260)add(x,y+36,'massage');
 for(const y of[10200,10800,11400])for(let x=beachX(y)+150;x<beachX(y)+1500;x+=230){add(x,y+36,'beer');add(x+110,y-36,'massage')}for(let y=9500;y<11800;y+=420){add(beachX(y)+64,y,'beer');add(beachX(y)+64,y+200,'kratom')}add(beachX(10800)+400,10836,'gogo');add(beachX(10800)+520,10836,'gogo');add(beachX(10200)+700,10164,'weed');
 {let k=0;for(const r of rasters){if(r.t!==ROAD)continue;let acc=180+((k++)*137)%300;for(let i=1;i<r.pts.length;i++){const[a0,b0]=r.pts[i-1],[a1,b1]=r.pts[i],sl=Math.hypot(a1-a0,b1-b0)||1;acc+=sl;if(acc<440)continue;acc=0;const nx=-(b1-b0)/sl,ny=(a1-a0)/sl,sd=i%2?1:-1,o=r.w/2+28;add(a1+nx*o*sd,b1+ny*o*sd,'seven')}}}}
genVenues();gcPlace();
{const used={};for(const v of venues)if(v.type==='seven'){const d=district(v.x,v.y).split(' · ')[0];used[d]=(used[d]||0)+1;v.name=`7-Twelve ${d}${used[d]>1?' #'+used[d]:''}`}}
const FREE=[],FREE_L=['Hello handsome! Where you go?','You want company tonight?','Hey sexy man! Come talk to me!','Where you stay? I come with you?','You lonely? Me too!','Short time, long time, you choose!','I like you! You buy me drink?','Hey you! Very handsome! Where you from?'];
function genFree(){const add=(x,y,night)=>{const s=findWalk(x,y);if(!pedOk(tileAt(s.x,s.y))||FREE.some(f=>dist(f.x,f.y,s.x,s.y)<36))return;FREE.push({x:s.x,y:s.y,night,m:null,gone:0,name:pick(GIRLS),a:rnd(0,7),hearts:0,called:0,ph:Math.random()*6})};
 for(let y=1450;y<5000;y+=45)add(beachX(y)-62,y+rnd(-12,12),Math.random()<.7);
 for(let y=5000;y<5340;y+=30)add(beachX(y)+rnd(-45,45),y,true);
 {const y=1500+5*280;for(let x=beachX(y)+80;x<secondX(y)-40;x+=50)add(x,y+(Math.random()<.5?40:-40),Math.random()<.5)}
 for(let y=3100;y<4900;y+=90)add(3240+rnd(-6,6),y,true);for(let y=1500;y<4900;y+=200)add(secondX(y)+60,y,true);
 for(let y=6800;y<9200;y+=120)add(beachX(y)-60,y,true)}
genFree();
function syncFree(){if(P.inside)return;const dk=darkness()>.25;if(frame%20===0||!FREE.near){FREE.near=new Set(FREE.filter(f=>(dk||!f.night)&&f.gone<frame).map(f=>(f.d=dist(f.x,f.y,P.x,P.y),f)).filter(f=>f.d<380).sort((a,b)=>a.d-b.d).slice(0,10))}for(const f of FREE){const d=dist(f.x,f.y,P.x,P.y),on=FREE.near.has(f)&&f.gone<frame;
 if(on&&!f.m){f.m=RB.ok?makeGirl(f):makeLady(pick(['dress','top','sequin','dress','top']));scene.add(f.m)}else if(!on&&f.m){scene.remove(f.m);disposePerson(f.m);f.m=null}
 if(!f.m)continue;f.m.position.set(f.x,hAt(f.x,f.y),f.y);f.m.rotation.y=-(d<200?Math.atan2(P.y-f.y,P.x-f.x):f.a);{const wv=d<120&&((frame>>5)+(f.ph*10|0))%3===0;if(f.m.userData.real)realAnim(f.m,SDT,wv?'wave':'idle');else{animPerson(f.m,0,false,wv?'wave':'walk');f.m.position.y+=Math.sin(frame*.03+f.ph)*.15;f.m.rotation.x=Math.sin(frame*.025+f.ph)*.04}}
 if(d<90+APPEAL*1.5&&!P.inV&&frame>f.called&&toastT<=0){f.called=frame+Math.max(600,3000-APPEAL*24);toast(`${f.name}: “${freeCall(f)}”`,150)}}}
function nearFree(){if(P.inV||P.inside)return null;let b=null,bd=26;for(const f of FREE){if(!f.m)continue;const d=dist(f.x,f.y,P.x,P.y);if(d<bd){bd=d;b=f}}return b}
/* ---- cut-away encounter: fade, title card, establishing shot of the hotel/condo, walk out ---- */
let CINE=null;const STAYS=['Sabai Residence','Seaview Inn','Soi 6 Boutique Hotel','Palm Court Condo','Baan Suay Apartments','Ocean Breeze Hotel','The Lotus Suites','Coral Tower Condo','Siam Smile Hotel','Nirvana Place'];
function findDoor(x0,y0,r0,r1){for(let k=0;k<500;k++){const r=rnd(r0,r1),a=rnd(0,7),tx=(x0+Math.cos(a)*r)/T|0,ty=(y0+Math.sin(a)*r)/T|0;if(tx<3||ty<3||tx>=MW-3||ty>=MH-3||map[ty*MW+tx]!==BLD)continue;
 for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const t1=map[(ty+dy)*MW+tx+dx],t2=map[(ty+dy*3)*MW+tx+dx*3];if((t1===SIDE||t1===WALK)&&t2!==BLD&&t2!==SEA)return{x:tx*T+16+dx*17,y:ty*T+16+dy*17,a:Math.atan2(dy,dx),h:bTop[ty*MW+tx]||60}}}return null}
function cutCard(a,b,ms){let d=$('cutc');if(!d){d=document.createElement('div');d.id='cutc';d.style.cssText='position:fixed;inset:0;z-index:61;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity .6s;font-family:Anuphan,Arial,sans-serif;color:#fff;text-align:center;text-shadow:0 2px 12px #000';document.body.appendChild(d)}
 d.innerHTML=`<div style="font-size:15px;letter-spacing:.5em;opacity:.7;margin-bottom:14px">${a}</div><div style="font:800 46px 'Arial Black',Arial,sans-serif;letter-spacing:.04em">${b}</div>`;d.style.opacity=1;setTimeout(()=>{d.style.opacity=0},ms)}
function letterbox(on){let t=$('lbt'),b=$('lbb');if(!t){const mk=(id,pos)=>{const e=document.createElement('div');e.id=id;e.style.cssText=`position:fixed;left:0;right:0;${pos}:0;height:0;background:#000;z-index:59;transition:height .7s;pointer-events:none`;document.body.appendChild(e);return e};t=mk('lbt','top');b=mk('lbb','bottom')}t.style.height=b.style.height=on?'11vh':'0'}
function roomScene(f){const own=P.condo&&Math.random()<.5;let d=own?findDoor(LOC.condo.x,LOC.condo.y,30,260):null;d=d||findDoor(P.x,P.y,260,900)||findDoor(P.x,P.y,60,1600);
 const place=own?'Your Jomtien condo':pick(STAYS),hrs=f._hrs||pick([2,3,3,4,8]);letterbox(true);let fd=$('fade');if(!fd){fd=document.createElement('div');fd.id='fade';fd.style.cssText='position:fixed;inset:0;background:#000;opacity:0;transition:opacity .5s;pointer-events:none;z-index:60';document.body.appendChild(fd);fd.offsetWidth}fd.style.transition='opacity .6s';fd.style.opacity=1;
 CINE={t:0,hold:1,d:d||{x:P.x,y:P.y,a:P.a,h:60},walk:0,f,place,robbed:0,wl:P.wanted,hrs};
 setTimeout(()=>{fd.style.opacity=1;f.gone=frame+6000;if(f.m){scene.remove(f.m);disposePerson(f.m);f.m=null}
  clock+=hrs*60;P.hp=100;P.drunk=0;P.fx.crash=0;P.fx.glow=4500;if(P.wanted<=2){P.wanted=0;P.ls=null}
  if(!own&&Math.random()<.1&&P.money>300){CINE.robbed=Math.min(P.money,(rnd(5,20)|0)*100);P.money-=CINE.robbed;save()}
  if(d){P.x=d.x+Math.cos(d.a)*3;P.y=d.y+Math.sin(d.a)*3;P.a=d.a;camYaw=d.a+Math.PI;camPitch=.22;const c=textCanvas(place,{size:44,color:own?'#ffd9a0':pick(['#ffe08a','#9fe8ff','#ff9ad5','#b8ff9f']),glow:true}),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sg=new THREE.Mesh(new THREE.PlaneGeometry(c.width/c.height*9,9),new THREE.MeshBasicMaterial({map:t,toneMapped:false,transparent:true}));sg.position.set(d.x+Math.cos(d.a)*1.5,hAt(d.x,d.y)+33,d.y+Math.sin(d.a)*1.5);sg.rotation.y=-d.a+Math.PI/2;scene.add(sg);CINE.sign=sg}
  cutCard(hrs>=8?'THE NEXT MORNING':`${hrs} HOURS LATER`,place,1800)},700);
 setTimeout(()=>{fd.style.transition='opacity 1.3s';fd.style.opacity=0;if(CINE)CINE.hold=0;setTimeout(()=>fd.style.transition='opacity .5s',1400)},2900)}
function cineStep(){const C=CINE;if(C.hold)return;C.t++;if(C.t===130)C.walk=1;if(C.t===200)C.walk=0;
 if(C.t>=300){CINE=null;letterbox(false);if(C.sign){const sg=C.sign;setTimeout(()=>{scene.remove(sg);sg.geometry.dispose();sg.material.map.dispose()},60000)}const f=C.f,lines=[`${f.name} kisses you goodbye at the door and heads home.`,`${f.name} leaves her LINE ID on the mirror. Sweet.`,`${f.name} says you snore like a buffalo. She still waves goodbye.`,`${f.name} borrows your sunglasses "forever". Fair trade.`];
  toast(C.robbed?`You wake up alone. ฿${C.robbed.toLocaleString()} is missing from your wallet. Classic Pattaya.`:pick(lines),240);
  setTimeout(()=>{if(toastT<=0)toast(`Afterglow: full health, sober${C.wl>0&&P.wanted===0?', heat gone':''}, +10% speed & health regen for 3 hours`,240)},4200);camPos.copy(camera.position)}}
function cineCam(){const C=CINE,d=C.d,g=hAt(d.x,d.y),u=Math.min(1,C.t/220),e=u*u*(3-2*u),ca=Math.cos(d.a),sa=Math.sin(d.a),px=-sa,py=ca;
 const dist0=150-e*60,side=55-e*25,cx=d.x+ca*dist0+px*side,cz=d.y+sa*dist0+py*side;camera.position.set(cx,Math.max(hAt(cx,cz)+8,g+40-e*22),cz);
 const ly=g+Math.min(d.h*.8,170)*(1-e)+14*e;look.set(d.x+ca*20*e,ly,d.y+sa*20*e);if(C.t>130){const q=Math.min(1,(C.t-130)/60)*.6;look.x+=(P.x-look.x)*q;look.z+=(P.y-look.z)*q;look.y+=(hAt(P.x,P.y)+12-look.y)*q}camera.lookAt(look);return true}
function freeMenu(f){return freeMenu2(f);const price=Math.max(800,1500-f.hearts*150);openMenu(`${f.name}  ${'♥'.repeat(f.hearts)}${'♡'.repeat(5-f.hearts)}`,`“${f.line||(f.line=pick(FREE_L))}”`,[
 ['Chat',()=>{f.line=pick(LINES.chat);if(f.hearts<2&&Math.random()<.5)f.hearts++;freeMenu(f)}],
 ['Buy her a drink from the beer cart · ฿100',()=>{if(pay(100)){f.hearts=Math.min(5,f.hearts+1);f.line=pick(LINES.thanks);drink(.4);freeMenu(f)}}],
 [`Take her back to your room · ฿${price.toLocaleString()}`,()=>{if(!pay(price))return;closeMenu();if(nearCop(220)&&Math.random()<.35){addWanted(1);toast('A cop saw the cash change hands!',150)}
  roomScene(f)}],
 ['Say goodbye',()=>{f.line=null;closeMenu()}]])}
const neonM=c=>MAT['neon'+c]||(MAT['neon'+c]=new THREE.MeshBasicMaterial({color:c,toneMapped:false}));
function buildVenues(){
 const bk=new Kit(),gk=new Kit(),B=(k,w,h,d,x,y,z,c,rz=0)=>k.add('m',new THREE.BoxGeometry(w,h,d),x,y,z,0,0,rz,1,1,1,c),C=(k,r,h,x,y,z,c)=>k.add('m',new THREE.CylinderGeometry(r,r,h,10),x,y,z,0,0,0,1,1,1,c);
 B(bk,1,26,16,.6,13,13,'#120d0a');B(bk,1,20,26,.6,10,-8,'#6b4a2b');B(bk,4,11,26,12,5.5,-8,'#7a5230');B(bk,6,1,28,12,11.5,-8,'#3e2a1a');
 for(const z of[-18,-8,2]){C(bk,.5,10,17,5,z,'#cccccc');C(bk,2.4,1.4,17,10.5,z,'#c0392b')}
 for(const z of[-22,22])C(bk,.6,27,15,13.5,z,'#dddddd');B(bk,17,1,48,7.5,27,0,'#1f6f66',-.12);B(bk,5,14,8,4,7,-20,'#e8e8e8');B(bk,.4,10,6,6.6,8,-20,'#33465a');
 B(bk,6,4,4,6,2,20,'#2e7d32');B(bk,6,4,4,6,6,20,'#2e7d32');B(bk,1,8,10,1.2,20,0,'#2a2a2a');
 for(const z of[-10,10])B(gk,2,30,3,1,15,z,'#1c1c1c');B(gk,2,3,23,1,31,0,'#1c1c1c');B(gk,.8,28,17,.5,14,0,'#8a0f2a');for(const z of[-20,20])B(gk,1,30,16,.6,15,z,'#151018');
 B(gk,10,1,40,5,37,0,'#111111');B(gk,6,1,22,3,.5,0,'#333333');for(const z of[-6,6])C(gk,.4,7,9,3.5,z,'#c9a227');B(gk,.3,1,12,9,6.5,0,'#8a0f2a');
 const bTpl=bk.out().m,gTpl=gk.out().m,vm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6});
 const beer=venues.filter(v=>v.type==='beer'),gogo=venues.filter(v=>v.type==='gogo'),pos=v=>[v.wx,hAt(v.x,v.y),v.wy,1,1,1,-v.a];
 inst(bTpl,vm,beer.map(pos));inst(gTpl,vm,gogo.map(pos));
 {const mk=new Kit(),tk=new Kit(),wk=new Kit(),kk=new Kit();
  B(mk,1,24,30,.6,12,0,'#bfe6ea');for(const z of[-15,15])B(mk,1.4,24,1.4,1,12,z,'#f4f1ea');B(mk,1.6,2,32,1,24.5,0,'#f4f1ea');for(const z of[-23,23])B(mk,1,26,14,.6,13,z,'#d9c3a0');B(mk,14,1,40,7,27,0,'#2e7d32',-.14);
  for(const z of[-11,5]){B(mk,9,2.4,7,9,4.5,z,'#5a3218');B(mk,2.4,9,7,4.6,9,z,'#5a3218');B(mk,6,1.6,6,16,2.8,z,'#5a3218');B(mk,8,1,6,9.5,6.2,z,'#f3e2c7');for(const zz of[-2.6,2.6])B(mk,1,3.4,1,9,1.7,z+zz,'#3a2010')}
  B(mk,.8,9,7,20,4.5,16,'#f7e9c8',.18);B(mk,.8,9,7,21.6,4.5,16,'#f7e9c8',-.18);for(const z of[-19,19]){C(mk,2.2,4,4,2,z,'#8b4a2b');mk.add('m',new THREE.SphereGeometry(3.4,8,6),4,6.5,z,0,0,0,1,1.3,1,'#2f7d3a')}
  B(tk,1,36,46,.6,18,0,'#3a3a3a');B(tk,1.6,3,48,1,35,0,'#c9a227');B(tk,1,18,12,1,9,0,'#111111');B(tk,.6,24,9,1.4,18,-15,'#c0392b');B(tk,.6,24,9,1.4,18,15,'#1f4fd1');B(tk,10,1,30,6,20,0,'#7a1010',-.12);
  for(const z of[-21,21])for(const y of[1.2,3.6,6])C(tk,3.6,2.4,6,y,z,'#1a1a1a');
  B(wk,1,24,32,.6,12,0,'#9fe0b0');B(wk,1.6,2,34,1,24.5,0,'#111111');for(const z of[-16,16])B(wk,1.4,24,1.4,1,12,z,'#111111');for(const z of[-22,22])B(wk,1,26,12,.6,13,z,'#1d3b2a');B(wk,6,4,10,4,2,-20,'#2a2a2a');wk.add('m',new THREE.SphereGeometry(3,7,5),4,6,-20,0,0,0,1.2,1.4,1.2,'#3f9a3a');B(wk,12,1,38,6,26,0,'#111111',-.12);
  B(kk,10,8,16,14,6,0,'#8b5a2b');B(kk,11,1,17,14,10.5,0,'#c9a227');for(const z of[-7,7])for(const x of[10,18])C(kk,.3,12,x,16.5,z,'#bbbbbb');B(kk,13,.6,20,14,22.6,0,'#d62828');C(kk,1.8,4,12,13,-3,'#3a7d2a');C(kk,1.8,4,12,13,3,'#3a7d2a');C(kk,1.6,5,22,2.5,-10,'#2a6fd1');
  const ty=t=>venues.filter(v=>v.type===t).map(pos),I2=(g,m,l,sh)=>{if(l.length)inst(g,m,l,sh)};I2(mk.out().m,vm,ty('massage'));I2(tk.out().m,vm,ty('muay'));I2(wk.out().m,vm,ty('weed'));I2(kk.out().m,vm,ty('kratom'));
  const xk=new Kit();xk.add('m',new THREE.BoxGeometry(1,9,2.6),1.8,30,-10);xk.add('m',new THREE.BoxGeometry(1,2.6,9),1.8,30,-10);I2(xk.out().m,neonM('#39ff7a'),ty('weed'),false);
  const rk=new Kit();for(const y of[4,40])rk.add('m',new THREE.BoxGeometry(1,1,46),1.6,y,0);I2(rk.out().m,neonM('#ff3b3b'),ty('muay'),false);
  const ck=new Kit();for(const y of[8,21])ck.add('m',new THREE.BoxGeometry(1,1,28),2.2,y,0);for(const z of[-17,17])ck.add('m',new THREE.BoxGeometry(1,24,1),2.2,16,z);inst(ck.out().m,neonM('#4fe3ff'),gogo.map(pos),false)}
 {const ck=new Kit(),cn=new Kit(),lk=new Kit(),ln=new Kit(),ty=t=>venues.filter(v=>v.type===t).map(pos),I2=(g,m,l,sh)=>{if(l.length)inst(g,m,l,sh)};
  B(ck,1,44,56,.6,22,0,'#e8d9b0');for(const z of[-24,-12,12,24])C(ck,1.8,40,6,20,z,'#f6f1e2');B(ck,10,3,56,6,41.5,0,'#d4af37');B(ck,4,10,26,2,49,0,'#d4af37');B(ck,18,1.5,34,10,30,0,'#7a0f1e',-.08);
  B(ck,20,.3,12,10,.2,0,'#b3131b');for(let i=0;i<3;i++)B(ck,4,1+i,30-i*4,13-i*3,(1+i)/2,0,'#efe6cf');B(ck,1.2,24,14,1,12,0,'#2a1a0a');for(const z of[-30,30]){C(ck,2.5,3,8,1.5,z,'#c9a227');ck.add('m',new THREE.SphereGeometry(3.2,10,8),8,6,z,0,0,0,1,1,1,'#2f7d3a')}
  for(const y of[2,43.5])cn.add('m',new THREE.BoxGeometry(1,1,56),1.4,y,0);for(const z of[-28,28])cn.add('m',new THREE.BoxGeometry(1,42,1),1.4,22,z);for(let z=-26;z<=26;z+=4)cn.add('m',new THREE.SphereGeometry(.7,6,4),10.5,29.2,z);
  I2(ck.out().m,vm,ty('casino'));I2(cn.out().m,neonM('#ffd700'),ty('casino'),false);
  B(lk,1,36,44,.6,18,0,'#121019');B(lk,1.4,18,12,.9,9,0,'#2a0a3a');for(const z of[-14,-8,8,14])C(lk,.5,6,12,3,z,'#c9a227');for(const s of[-1,1])B(lk,.4,.4,6,12,5.6,s*11,'#b3131b');B(lk,14,1,24,7,19,0,'#0a0a0a',-.1);
  for(const y of[6,14,22,30])ln.add('m',new THREE.BoxGeometry(1,.8,44),1.3,y,0);for(const z of[-21.5,21.5])ln.add('m',new THREE.BoxGeometry(1,34,.8),1.3,18,z);
  I2(lk.out().m,vm,ty('club'));I2(ln.out().m,neonM('#b07cff'),ty('club'),false)}
 {const s7=new Kit(),g7=new Kit(),l7=venues.filter(v=>v.type==='seven').map(pos);
  B(s7,1,28,34,.6,14,0,'#f4f4f0');B(s7,1.3,1.3,34,1.2,21.6,0,'#ff7a00');B(s7,1.3,1.3,34,1.2,20.3,0,'#0b8a3e');B(s7,1.3,1.3,34,1.2,19,0,'#e4002b');for(const z of[-17,-4.2,4.2,17])B(s7,1.4,15,1,1.2,7.5,z,'#9aa3aa');B(s7,1.4,1,34,1.2,15,0,'#9aa3aa');
  B(s7,5,6,5,4,3,13.5,'#1f6fd1');B(s7,5.4,.6,5.4,4,6.3,13.5,'#f4f4f0');B(s7,4,5,4,4,2.5,-14,'#2e7d32');B(s7,12,.6,3,8,4,-9,'#7a5230');for(const x of[3,13])B(s7,.6,4,3,x,2,-9,'#555555');
  for(const z of[-10.6,10.6])g7.add('m',new THREE.BoxGeometry(.5,13,12),1.25,7.5,z);g7.add('m',new THREE.BoxGeometry(.5,13,7.6),1.25,7.5,0);
  if(l7.length){inst(s7.out().m,vm,l7);inst(g7.out().m,neonM('#e4f7ff'),l7,false)}}
 const nk=new Kit();for(const z of[-12,12])nk.add('m',new THREE.BoxGeometry(1,30,1.2),1.8,15,z);nk.add('m',new THREE.BoxGeometry(1,1.2,25),1.8,32.6,0);inst(nk.out().m,neonM('#ff4fd8'),gogo.map(pos),false);
 const sk=new Kit();for(let z=-22;z<=22;z+=5.5)sk.add('m',new THREE.SphereGeometry(.8,6,4),15.5,25.6,z);inst(sk.out().m,strMat,beer.map(pos),false);
 for(const v of venues){if(v.type==='dealer'||v.gc||v.type==='sdbr')continue;const big=v.type==='casino'||v.type==='club',gogoV=v.type==='gogo'||v.type==='muay'||big,c=v.type==='seven'?textCanvas('7-TWELVE',{size:34,color:'#0b8a3e',bg:'rgba(255,255,255,.96)'}):textCanvas(v.type==='kratom'?'KRATOM':v.name,{size:gogoV?40:30,color:v.type==='casino'?'#ffd700':v.type==='club'?pick(['#b07cff','#4fe3ff','#ff4fd8']):v.type==='muay'?'#ff3b3b':v.type==='massage'?'#7dff6a':v.type==='weed'?'#39ff7a':v.type==='kratom'?'#ffd84f':gogoV?pick(['#ff4fd8','#4fe3ff','#ff3b6b','#ffd84f']):pick(['#ffd84f','#7dff6a','#ff7a5c','#4fe3ff']),glow:true}),tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.MeshBasicMaterial({map:tex,toneMapped:false,transparent:true});signMats.push(m);const h=big?14:gogoV?11:7.5,w=Math.min(big?80:gogoV?64:44,h*c.width/c.height),hh=w*c.height/c.width;const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),m);
  const lx=gogoV?2.2:1.6,ly=v.type==='seven'?24.8:v.type==='kratom'?26:v.type==='casino'?56:v.type==='club'?42:v.type==='muay'?46:gogoV?44:34;pl.position.set(v.wx+Math.cos(v.a)*lx,hAt(v.x,v.y)+ly,v.wy+Math.sin(v.a)*lx);pl.rotation.y=-v.a+Math.PI/2;scene.add(pl);signFrame(pl,w,hh,c&&v.type!=='seven'?null:'#0b8a3e')}
}
function makeLady(outfit,o={}){const c=pick(OUTFIT_C);return makePerson(c,pick(['#f1c9a5','#e3b48c','#d9a37a','#c99068']),c,false,false,Object.assign({outfit,hair:pick([1,1,1,3]),heels:true,earrings:Math.random()<.6,noDress:outfit!=='dress'},o))}
const vL=(v,lx,lz)=>[v.wx+Math.cos(v.a)*lx-Math.sin(v.a)*lz,v.wy+Math.sin(v.a)*lx+Math.cos(v.a)*lz];
function syncVenues(){if(P.inside)return;const px=P.x,py=P.y;
 for(const v of venues){const d=dist(v.x,v.y,px,py);
  if(d<420&&!v.lad){v.lad=[];const spots=SPOTS[v.type]||SPOTS.beer;
   for(const s of spots){const m=extPerson(v,s);m.userData.spot=s;m.userData.ph=Math.random()*6;v.lad.push(m);scene.add(m)}}
  else if(d>500&&v.lad){for(const m of v.lad){scene.remove(m);disposePerson(m)}v.lad=null}
  if(!v.lad)continue;
  for(const m of v.lad){const s=m.userData.spot,[x,y]=vL(v,s[0],s[1]),g=hAt(x,y),pd=dist(x,y,px,py);m.position.set(x,g+(s[2]===1?(v.type==='massage'?-.6:3.2):0),y);
   const fa=pd<240?Math.atan2(py-y,px-x):v.a;m.rotation.y=-fa;const doorman=s[2]===2;if(s[2]===4){animPerson(m,0,false,'walk');guard(m,frame+s[1]*7,((frame+s[1]*13)%50)<6?1:0);continue}
   animPerson(m,0,false,!doorman&&pd<150&&((frame>>5)+s[0])%3?'wave':'walk');if(s[2]===1)sitPose(m);else if(!doorman){m.position.y+=Math.sin(frame*.04+m.userData.ph)*.2;m.rotation.x=Math.sin(frame*.03+m.userData.ph)*.04}else if(m.userData.real)rPose(m,'arms');else{m.userData.aL.rotation.x=.5;m.userData.aR.rotation.x=-.5;m.userData.eL.rotation.z=m.userData.eR.rotation.z=1.3}}
  if(d<130&&!P.inV&&frame>v.called&&toastT<=0){v.called=frame+2400;toast(`“${pick(CALLS[v.type]||LINES.call)}”`,150)}}}
function nearVenue(){if(P.inV)return null;let b=null,bd=30;for(const v of venues){const d=dist(v.x,v.y,P.x,P.y);if(d<bd){bd=d;b=v}}return b}

/* ---------- interiors ---------- */
const ROOM={gogo:{ox:-5200,oz:1500,hw:140,hd:100,h:72},beer:{ox:-5200,oz:3000,hw:130,hd:100,h:58},massage:{ox:-5200,oz:4500,hw:120,hd:90,h:50},muay:{ox:-5200,oz:6200,hw:160,hd:120,h:80},casino:{ox:-5200,oz:8000,hw:180,hd:130,h:70},club:{ox:-5200,oz:9800,hw:170,hd:130,h:80},seven:{ox:-5200,oz:11500,hw:110,hd:80,h:40}};
let IN=null;
function tileTex(a,b,n){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');for(let j=0;j<2;j++)for(let i=0;i<2;i++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*64,j*64,64,64)}g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(const o of[0,64]){g.strokeRect(o,0,64,64);g.strokeRect(o,64,64,64)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(n,n);t.colorSpace=THREE.SRGBColorSpace;return t}
function cPlane(draw,w,h,pw,ph){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));m.userData.c=c;m.userData.t=t;return m}
function poster(lines,bg,fg,w=40,h=28){return cPlane((g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.textAlign='center';g.font='700 44px Anuphan, Arial, sans-serif';lines.forEach((l,i)=>g.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*52+15))},400,280,w,h)}
function buildRoom(type){const R=ROOM[type],grp=new THREE.Group();grp.position.set(R.ox,0,R.oz);scene.add(grp);R.grp=grp;
 const k=new Kit(),bt=new Kit(),gogo=type==='gogo'||type==='club',{hw,hd,h}=R;
 const B=(w,hh,d,x,y,z,c,rz=0)=>k.add('m',new THREE.BoxGeometry(w,hh,d),x,y,z,0,0,rz,1,1,1,c),C=(rt,rb,hh,x,y,z,c,seg=12)=>k.add('m',new THREE.CylinderGeometry(rt,rb,hh,seg),x,y,z,0,0,0,1,1,1,c);
 const N=(w,hh,d,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),neonM(c));m.position.set(x,y,z);grp.add(m);return m};
 const floor=new THREE.Mesh(new THREE.BoxGeometry(hw*2,2,hd*2),gogo?new THREE.MeshStandardMaterial({color:'#1b0f1e',roughness:.15,metalness:.35}):new THREE.MeshStandardMaterial({map:type==='seven'?tileTex('#dcdcd6','#c8c8c0',18):type==='casino'?tileTex('#7a0f1e','#68101c',14):type==='massage'?tileTex('#a67c52','#946b43',8):type==='muay'?tileTex('#5d5d60','#545457',6):tileTex('#d8c8ad','#b3a285',10),roughness:.55}));floor.position.y=-1;floor.receiveShadow=true;grp.add(floor);
 const wallC=type==='seven'?'#e2e2dc':type==='club'?'#0f0b16':type==='casino'?'#3a0d12':gogo?'#2a1232':type==='massage'?'#e9dcc4':type==='muay'?'#2b2b30':'#e6d7b8';B(hw*2,h,4,0,h/2,-hd,wallC);B(hw*2,h,4,0,h/2,hd,wallC);B(4,h,hd*2,-hw,h/2,0,wallC);B(4,h,hd*2,hw,h/2,0,wallC);B(hw*2,2,hd*2,0,h+1,0,gogo?'#0c0710':type==='seven'?'#d8d8d2':type==='casino'?'#2a0a0e':'#4b3d30');
 B(1.5,30,22,-hw+2.6,15,0,gogo?'#7a0c24':type==='casino'?'#d4af37':'#2a1d12');
 const bottles=(x0,x1,y,z,axis)=>{for(let s=x0;s<x1;s+=3.2){const c=pick(['#2e8b57','#8b5a2b','#c9a227','#4682b4','#b22222','#e8e8e8','#7b3fa0']);const hgt=5+Math.random()*3;axis?bt.add('m',new THREE.CylinderGeometry(.9,1.1,hgt,8),z,y+hgt/2,s,0,0,0,1,1,1,c):bt.add('m',new THREE.CylinderGeometry(.9,1.1,hgt,8),s,y+hgt/2,z,0,0,0,1,1,1,c)}};
 R.rects=[];R.npcSlots=[];R.lights=[];
 if(type==='seven'){
  const PROD=['#e4002b','#ff7a00','#ffd166','#2a7dff','#0b8a3e','#7a3cff','#ffffff','#ff4fd8','#4fe3ff','#8b5a2b','#111111'],DRK=['#e4002b','#2a7dff','#0b8a3e','#ffd166','#ff7a00','#f4f4f0','#7dff6a','#6b3a1f'];
  for(const s of[-1,1]){B(hw*2-6,1.4,.6,0,30,s*(hd-2.4),'#ff7a00');B(hw*2-6,1.4,.6,0,28.6,s*(hd-2.4),'#0b8a3e');B(hw*2-6,1.4,.6,0,27.2,s*(hd-2.4),'#e4002b')}
  for(let x=-90;x<=90;x+=30)for(const z of[-50,-15,20,55])bt.add('m',new THREE.BoxGeometry(18,.5,5),x,h-.6,z,0,0,0,1,1,1,'#ffffff');
  B(54,13,10,-52,6.5,-50,'#e9e9e4');B(56,1,12,-52,13.4,-50,'#3a3a3a');B(5,4,5,-66,16,-50,'#222222');bt.add('m',new THREE.BoxGeometry(.3,2.4,3.6),-63.4,16.4,-50,0,0,0,1,1,1,'#4fe3ff');
  B(9,5,7,-40,16.4,-50,'#c9c9c9');bt.add('m',new THREE.BoxGeometry(.3,2.6,5),-35.4,16.4,-50,0,0,0,1,1,1,'#ff9a3c');for(let i=0;i<5;i++)C(.5,.5,7,-52+i*1.3,14.6,-47,'#c8a060',8);
  B(56,24,4,-52,21,-hd+3,'#d8d8d4');for(const y of[14,19,24,29])for(let x=-78;x<=-27;x+=2.9)k.add('m',new THREE.BoxGeometry(2.4,3.6,1.4),x,y,-hd+5.5,0,0,0,1,1,1,pick(PROD));
  R.counter=[-79,-25,-55,-45];R.rects.push(R.counter,[-80,-24,-hd,-hd+6]);R.npcSlots.push(['clerk',-60,0,-62,Math.PI/2,0],['clerk',-42,0,-62,Math.PI/2,0]);
  for(const z of[-12,18,48]){B(80,15,8,35,7.5,z,'#dcdcd8');B(82,1,9,35,15.4,z,'#cfcfca');for(const sd of[-1,1])for(const y of[2,6.5,11])for(let x=-2;x<=72;x+=3.2)k.add('m',new THREE.BoxGeometry(2.6,3.2,1.6),x,y+1.6,z+sd*4.6,0,0,0,1,1,1,pick(PROD));R.rects.push([-6,76,z-5,z+5])}
  B(10,32,150,hw-5,16,0,'#cdd4da');for(let z=-66;z<=66;z+=18){bt.add('m',new THREE.BoxGeometry(.4,24,15),hw-10.3,14,z,0,0,0,1,1,1,'#e2f6ff');for(const y of[4,10,16,22])for(let zz=-6;zz<=6;zz+=2.4)k.add('m',new THREE.CylinderGeometry(.8,.8,4.4,8),hw-11.6,y+2.2,z+zz,0,0,0,1,1,1,pick(DRK))}
  R.fridge=[hw-12,hw,-75,75];R.rects.push(R.fridge);
  B(12,16,8,-10,8,-hd+5,'#e4002b');for(const[x,c]of[[-14,'#2a7dff'],[-10,'#ff3b3b'],[-6,'#7a3cff']])bt.add('m',new THREE.CylinderGeometry(1.7,1.7,6,12),x,19,-hd+5,0,0,0,1,1,1,c);R.slush=[-17,-3,-hd,-hd+10];R.rects.push(R.slush);
  B(6,22,10,-hw+4,11,50,'#2f5f9a');bt.add('m',new THREE.BoxGeometry(.3,5,6),-hw+7.2,15,50,0,0,0,1,1,1,'#7dd3ff');B(1,2,6,-hw+7.4,10,50,'#222222');R.atm=[-hw,-hw+8,44,56];R.rects.push(R.atm);
  B(4,10,22,-hw+4,5,-30,'#8a8a8a');for(let i=0;i<14;i++)k.add('m',new THREE.BoxGeometry(.6,4,3),-hw+6.4,7+(i%2)*4.4,-39+(i>>1)*2.8,0,0,.15,1,1,1,pick(PROD));R.rects.push([-hw,-hw+7,-42,-18]);
  R.npcSlots.push(['customer',20,0,3,0,0],['customer',55,0,33,Math.PI,0],['customer',hw-22,0,-30,0,0]);if(Math.random()<.6)R.npcSlots.push(['customer',-60,0,-36,-Math.PI/2,0]);
  const p1=poster(['HAM & CHEESE','TOASTIE ฿39'],'#0b8a3e','#ffffff',30,20);p1.position.set(10,24,hd-2.7);p1.rotation.y=Math.PI;grp.add(p1);
  const p2=poster(['OPEN','24 HOURS'],'#ff7a00','#ffffff',26,18);p2.position.set(-hw+2.7,22,-60);p2.rotation.y=Math.PI/2;grp.add(p2);
  const ns=cPlane(()=>{},1024,160,60,9.4);ns.position.set(-52,36,-hd+2.6);grp.add(ns);R.nameSign=ns;
  R.lights=[[-52,36,-40,'#f4fbff'],[30,36,-30,'#f4fbff'],[30,36,35,'#f4fbff'],[-60,36,40,'#f4fbff'],[hw-20,30,0,'#e2f6ff']];
 }else if(type==='casino'){
  for(const s of[-1,1])N(hw*2-10,1,1,0,44,s*(hd-2.4),'#ffd700');N(1,1,hd*2-10,hw-2.4,44,0,'#ffd700');
  R.roul=[];R.bjt=[];R.rects=[];
  for(const s of[-1,1]){const x=-60,z=s*65;B(42,8,26,x,4,z,'#4a2a16');B(38,.6,22,x,8.3,z,'#0d5e2f');C(6,5,2,x+13,9.4,z,'#5a3218');C(4.6,4.6,.6,x+13,10.6,z,'#1a1a1a');C(.5,.5,2,x+13,11.6,z,'#d4af37');
   for(let i=0;i<6;i++)k.add('m',new THREE.CylinderGeometry(1,1,1.2,10),x-12+i*3,9.2,z+(i%2?3:-3),0,0,0,1,1,1,['#c0392b','#1f4fd1','#2e8b57','#111111','#f4f1e6','#d4af37'][i]);
   R.rects.push([x-22,x+22,z-14,z+14]);R.roul.push([x-22,x+22,z-14,z+14]);R.npcSlots.push(['croupier',x,0,z+s*19,-s*Math.PI/2,0]);
   for(const ox of[-12,0,12]){C(.5,.5,8,x+ox,4,z-s*19,'#888888');C(2.4,2.4,1,x+ox,8.6,z-s*19,'#7a0f1e');if(Math.random()<.75)R.npcSlots.push(['customer',x+ox,1.4,z-s*19,s*Math.PI/2,1])}
   const bx=40;B(36,8,22,bx,4,z,'#4a2a16');B(32,.6,18,bx,8.3,z,'#0f6e3a');for(let i=0;i<5;i++){k.add('m',new THREE.BoxGeometry(2.2,.2,3),bx-10+i*5,8.8,z-s*4,0,.2*i,0,1,1,1,'#ffffff')}C(1.2,1.2,3,bx+12,10,z+s*5,'#d4af37');
   R.rects.push([bx-18,bx+18,z-11,z+11]);R.bjt.push([bx-18,bx+18,z-11,z+11]);R.npcSlots.push(['croupier',bx,0,z+s*16,-s*Math.PI/2,0]);
   for(const ox of[-10,0,10]){C(.5,.5,8,bx+ox,4,z-s*16,'#888888');C(2.4,2.4,1,bx+ox,8.6,z-s*16,'#7a0f1e');if(Math.random()<.7)R.npcSlots.push(['customer',bx+ox,1.4,z-s*16,s*Math.PI/2,1])}}
  R.slots=[];for(const s of[-1,1]){for(let x=-130;x<=130;x+=13){const z=s*(hd-10);B(9,16,8,x,8,z,'#26263a');B(9,4,8.4,x,18,z,['#c0392b','#1f4fd1','#7b3fa0'][(x/13&3)%3]);
    bt.add('m',new THREE.BoxGeometry(6,6,.4),x,11.5,z-s*4.2,0,0,0,1,1,1,['#ffd84f','#4fe3ff','#ff4fd8','#7dff6a'][(x/13+3*s+8)&3]);bt.add('m',new THREE.BoxGeometry(7,1,.4),x,19,z-s*4.4,0,0,0,1,1,1,'#ffd700');
    C(.5,.5,8,x,4,z-s*12,'#888888');C(2.2,2.2,1,x,8.6,z-s*12,'#7a0f1e');if(Math.random()<.35)R.npcSlots.push(['customer',x,1.4,z-s*12,s*Math.PI/2,1])}
   const r=s>0?[-136,136,hd-15,hd]:[-136,136,-hd,-hd+15];R.rects.push(r);R.slots.push(r)}
  B(14,22,70,hw-18,11,-55,'#4a2a16');B(16,2,72,hw-18,43,-55,'#d4af37');for(let z=-88;z<=-22;z+=5)C(.3,.3,20,hw-25,32,z,'#d4af37',6);R.cage=[hw-25,hw,-92,-18];R.rects.push(R.cage);R.npcSlots.push(['croupier',hw-8,0,-55,Math.PI,0]);
  B(14,22,80,hw-25,11,60,'#2a1a12');B(18,1.5,84,hw-25,22.7,60,'#d4af37');B(6,46,80,hw-5,30,60,'#140c12');for(const y of[24,36,48]){B(7,.8,80,hw-6,y-.4,60,'#2a1a22');bottles(22,98,y,hw-6,1)}R.bar=[hw-32,hw-18,20,100];R.rects.push(R.bar);R.npcSlots.push(['bartender',hw-12,0,60,Math.PI,0]);
  for(const x of[-110,-10,90])for(const z of[-25,25]){C(3.5,3.5,h,x,h/2,z,'#d4af37',16);C(5,5,3,x,1.5,z,'#b8962e',16);C(5,5,3,x,h-1.5,z,'#b8962e',16);R.rects.push([x-5,x+5,z-5,z+5])}
  for(const x of[-60,40]){C(12,12,1,x,h-14,0,'#d4af37',24);C(.3,.3,13,x,h-6.5,0,'#888888',4);for(let i=0;i<18;i++){const a=i/18*Math.PI*2;bt.add('m',new THREE.SphereGeometry(1.3,8,6),x+Math.cos(a)*11,h-16-(i%2)*2,Math.sin(a)*11,0,0,0,1,1.6,1,'#fff4d0')}
   bt.add('m',new THREE.SphereGeometry(4,12,10),x,h-19,0,0,0,0,1,1.4,1,'#fff8e0');for(let i=0;i<10;i++){const a=i/10*Math.PI*2;bt.add('m',new THREE.SphereGeometry(1,6,5),x+Math.cos(a)*6,h-22,Math.sin(a)*6,0,0,0,1,1.6,1,'#ffe9b0')}}
  for(const[x,z]of[[-120,0],[-20,0],[100,-100],[100,100]])R.npcSlots.push(['hostess',x,0,z+rnd(-8,8),rnd(0,6.28),0]);
  const p1=poster(['JACKPOT','฿1,000,000'],'#7a0f1e','#ffd700',40,24);p1.position.set(-hw+2.7,44,-70);p1.rotation.y=Math.PI/2;grp.add(p1);
  const p2=poster(['BLACKJACK','PAYS 3 TO 2'],'#0d5e2f','#ffffff',36,22);p2.position.set(-hw+2.7,44,70);p2.rotation.y=Math.PI/2;grp.add(p2);
  const ns=cPlane(()=>{},1024,160,120,19);ns.position.set(hw-2.6,58,0);ns.rotation.y=-Math.PI/2;grp.add(ns);R.nameSign=ns;
  R.lights=[[-60,52,0,'#ffe2a8'],[40,52,0,'#ffe2a8'],[-60,40,-65,'#ffd9a0'],[40,40,65,'#ffd9a0'],[0,36,110,'#ff7ad8'],[hw-30,40,-55,'#ffd27a']];
 }else if(type==='club'){
  const fx0=20;const led=new THREE.InstancedMesh(new THREE.BoxGeometry(9.4,.4,9.4),new THREE.MeshBasicMaterial({color:'#ffffff',toneMapped:false}),120);let li=0;const lc=new THREE.Color('#000000');
  for(let gx=0;gx<12;gx++)for(let gz=0;gz<10;gz++){_o.position.set(fx0-55+gx*10,.2,-45+gz*10);_o.rotation.set(0,0,0);_o.scale.set(1,1,1);_o.updateMatrix();led.setMatrixAt(li,_o.matrix);led.setColorAt(li,lc);li++}grp.add(led);R.led=led;R.floorC=[fx0,0];
  B(44,2,90,hw-20,1,0,'#1c1c24');B(18,14,56,hw-32,9,0,'#16161e');N(1,1,56,hw-41.4,15,0,'#b07cff');N(1,1,56,hw-41.4,3,0,'#4fe3ff');for(const z of[-10,10]){C(3.4,3.4,.8,hw-32,16.4,z,'#333333');C(.6,.6,1,hw-32,17,z,'#ffffff')}
  for(const z of[-50,50]){B(14,36,14,hw-14,18,z,'#0c0c0c');for(const y of[8,20,31])C(4.5,4.5,.6,hw-21.4,y,z,'#2a2a2a')}R.dj=[hw-42,hw-22,-28,28];R.rects.push([hw-42,hw,-58,58]);R.npcSlots.push(['dj',hw-18,2,0,Math.PI,0]);
  B(160,22,14,10,11,-(hd-22),'#1a1026');B(164,1.5,18,10,22.7,-(hd-22),'#0e0e0e');N(160,1,1,10,20,-(hd-29.6),'#4fe3ff');B(160,46,6,10,30,-(hd-5),'#120a18');for(const y of[24,36,48]){B(160,.8,7,10,y-.4,-(hd-6),'#2a1a32');bottles(-66,86,y,-(hd-6),0)}
  R.bar=[-70,90,-hd+15,-hd+29];R.rects.push(R.bar);R.npcSlots.push(['bartender',-20,0,-(hd-9),Math.PI/2,0],['bartender',40,0,-(hd-9),Math.PI/2,0]);
  B(170,3,32,-45,1.5,hd-16,'#2a1236');for(const x of[-110,-60,-10,40]){B(30,8,10,x,7,hd-8,'#6a1a7a');B(30,14,4,x,10,hd-2.5,'#6a1a7a');C(5,5,6,x,6,hd-22,'#111111');bt.add('m',new THREE.CylinderGeometry(.9,1.1,6,8),x,12,hd-22,0,0,0,1,1,1,'#7dff6a');
   R.npcSlots.push(['hostess',x-7,4.4,hd-9,-Math.PI/2,1]);if(Math.random()<.6)R.npcSlots.push(['hostess',x+7,4.4,hd-9,-Math.PI/2,1])}
  N(170,1,1,-45,3.4,hd-32.4,'#ff4fd8');R.vip=[-130,40,hd-32,hd];R.rects.push(R.vip);
  for(let i=0;i<20;i++)R.npcSlots.push(['clubber',fx0-50+Math.random()*100,0,-40+Math.random()*80,rnd(0,6.28),0]);
  for(const x of[-50,0,60])R.npcSlots.push(['customer',x+rnd(-6,6),0,-hd+38,-Math.PI/2,0]);
  const disco=new THREE.Mesh(new THREE.IcosahedronGeometry(7,2),new THREE.MeshStandardMaterial({color:'#ffffff',metalness:1,roughness:.08,flatShading:true}));disco.position.set(fx0,h-12,0);grp.add(disco);R.disco=disco;
  R.cyc=[];const cy=(w,hh,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),new THREE.MeshBasicMaterial({color:'#ff00aa',toneMapped:false}));m.position.set(x,y,z);grp.add(m);R.cyc.push(m)};
  for(let x=-140;x<=140;x+=35)cy(1.2,1.2,hd*2-20,x,h-1.6,0);for(const s of[-1,1])for(let x=-150;x<=150;x+=30)cy(1,50,1,x,40,s*(hd-2.6));for(const z of[-90,-45,0,45,90])cy(1,50,1,-hw+2.6,40,z);
  R.lasers=[];for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,190,5).translate(0,-95,0),new THREE.MeshBasicMaterial({color:['#39ff7a','#ff2d6f','#4fe3ff'][i%3],transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));m.position.set(fx0+(i%6-2.5)*22,h-3,i<6?-40:40);grp.add(m);R.lasers.push(m)}
  const ns=cPlane(()=>{},1024,160,110,17);ns.position.set(hw-2.6,62,0);ns.rotation.y=-Math.PI/2;grp.add(ns);R.nameSign=ns;
  const p1=poster(['DJ TONIGHT','NO SLEEP TILL 6AM'],'#0c0710','#b07cff',40,22);p1.position.set(-hw+2.7,50,-70);p1.rotation.y=Math.PI/2;grp.add(p1);
  R.lights=[[fx0,64,0,'#ff2df0'],[fx0,64,-50,'#2ad4ff'],[fx0,64,50,'#7a3cff'],[hw-30,50,0,'#ff3b6b'],[0,40,-100,'#4fe3ff'],[-45,30,110,'#b07cff']];
 }else if(gogo){
  B(150,8,56,15,4,0,'#26262e');B(146,.6,52,15,8.3,0,'#3a1440');for(const z of[-28.5,28.5])N(150,.9,1,15,7.6,z,'#ff4fd8');for(const x of[-60.5,90.5])N(1,.9,56,x,7.6,0,'#ff4fd8');
  for(const x of[-40,-10,20,50,80])C(.9,.9,h-8,x,8+(h-8)/2,0,'#ececf4');
  for(const s of[-1,1]){B(224,9,14,0,4.5,s*(hd-9),'#8a1022');B(224,18,4,0,9,s*(hd-3.5),'#5e0a18');for(let x=-80;x<=80;x+=40){C(5.5,5.5,1,x,14,s*(hd-30),'#151515');C(.8,.8,14,x,7,s*(hd-30),'#555555')}
   N(hw*2-10,1,1,0,52,s*(hd-2.4),s>0?'#4fe3ff':'#ff4fd8');N(hw*2-10,1,1,0,24,s*(hd-2.4),s>0?'#ff4fd8':'#4fe3ff')}
  B(14,22,150,hw-30,11,0,'#3b1f2b');B(18,1.5,154,hw-30,22.7,0,'#0e0e0e');B(6,46,150,hw-5,30,0,'#140c12');for(const y of[24,36,48])B(7,.8,150,hw-6,y-.4,0,'#2a1a22');
  for(const y of[24,36,48])bottles(-72,72,y,hw-6,1);N(1,1,150,hw-23,21,0,'#4fe3ff');
  const bell=new THREE.Mesh(new THREE.ConeGeometry(4,7,16,1,true),new THREE.MeshStandardMaterial({color:'#d9aa35',metalness:.9,roughness:.25,side:THREE.DoubleSide}));bell.position.set(hw-30,44,52);grp.add(bell);C(.15,.15,24,hw-30,58,52,'#c9a227',4);
  const disco=new THREE.Mesh(new THREE.IcosahedronGeometry(6,2),new THREE.MeshStandardMaterial({color:'#ffffff',metalness:1,roughness:.1,flatShading:true}));disco.position.set(15,h-10,0);grp.add(disco);R.disco=disco;
  R.rects=[[-62,92,-30,30],[hw-38,hw,-78,78],[-114,114,hd-17,hd],[-114,114,-hd,-hd+17]];R.bar=[hw-38,hw-22,-78,78];
  [-40,-10,20,50,80].forEach((x,i)=>R.npcSlots.push(['dancer',x+4.5,8,0,i%2?Math.PI/2:-Math.PI/2,0]));
  for(const s of[-1,1])for(const x of[-92,-52,28,68])R.npcSlots.push(['hostess',x,1.4,s*(hd-11),-s*Math.PI/2,1]);
  for(const s of[-1,1])for(const x of[-72,48,88])if(Math.random()<.75)R.npcSlots.push(['customer',x,1.4,s*(hd-11),-s*Math.PI/2,1]);
  R.npcSlots.push(['bartender',hw-14,0,0,Math.PI,0]);R.npcSlots.push(['bartender',hw-14,0,-40,Math.PI,0]);
  R.lights=[[-40,60,0,'#ff3fb4'],[20,60,0,'#7a3cff'],[80,60,0,'#ff3fb4'],[0,40,-70,'#2ad4ff'],[0,40,70,'#ff2d6f'],[hw-30,40,0,'#ffb070']];
  const ns=cPlane(()=>{},1024,160,110,17);ns.position.set(0,62,hd-2.6);ns.rotation.y=Math.PI;grp.add(ns);R.nameSign=ns;
  const ag=poster(['A GO GO'],'#0c0710','#ff4fd8',36,14);ag.position.set(-hw+2.6,44,0);ag.rotation.y=Math.PI/2;grp.add(ag);
  R.cyc=[];const cy=(w,hh,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),new THREE.MeshBasicMaterial({color:'#ff00aa',toneMapped:false}));m.position.set(x,y,z);grp.add(m);R.cyc.push(m)};
  for(const x of[-110,-70,-30,10,50,90])cy(1.2,1.2,hd*2-20,x,h-1.6,0);for(const z of[-60,0,60])cy(hw*2-20,1.2,1.2,0,h-1.6,z);
  for(const s of[-1,1])for(let x=-125;x<=125;x+=25)cy(1,40,1,x,34,s*(hd-2.6));for(const z of[-80,-40,40,80])cy(1,40,1,-hw+2.6,34,z);
  for(const z of[-28.5,28.5])cy(150,.6,.6,15,.6,z);
  R.lasers=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,160,5).translate(0,-80,0),new THREE.MeshBasicMaterial({color:i%2?'#39ff7a':'#ff2d6f',transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));m.position.set(15+(i%4-1.5)*30,h-3,i<4?-30:30);grp.add(m);R.lasers.push(m)}
 }else if(type==='beer'){
  for(const z of[-1,1]){B(120,22,10,0,11,z*35,'#7a5230');B(124,1.5,14,0,22.7,z*35,'#3e2a1a')}for(const x of[-1,1]){B(10,22,60,x*55,11,0,'#7a5230');B(14,1.5,64,x*55,22.7,0,'#3e2a1a')}
  B(40,30,10,0,15,0,'#4a3322');for(const y of[14,22,30])B(42,.8,12,0,y,0,'#2e2016');for(const y of[14,22])for(const z of[-4,4])bottles(-18,18,y+.4,z,0);
  for(const z of[-60,-20,20,60])B(hw*2,3,4,0,h-2,z,'#3e2f22');
  for(const s of[-1,1])B(hw*2-8,20,1,0,10,s*(hd-2.6),'#6b4a2b');for(const s of[-1,1])B(1,20,hd*2-8,s*(hw-2.6),10,0,'#6b4a2b');
  const stools=[];for(let x=-45;x<=45;x+=18){stools.push([x,48,-Math.PI/2]);stools.push([x,-48,Math.PI/2])}for(const z of[-20,0,20]){stools.push([68,z,Math.PI]);stools.push([-68,z,0])}
  for(const[x,z]of stools){C(.6,.6,15,x,7.5,z,'#bbbbbb');C(2.6,2.6,1.6,x,15.8,z,'#c0392b');C(2,2.4,.6,x,.3,z,'#888888')}
  stools.sort(()=>Math.random()-.5).forEach(([x,z,a],i)=>{if(i<6)R.npcSlots.push(['hostess',x,9.1,z,a,1]);else if(i<9)R.npcSlots.push(['customer',x,9.1,z,a,1])});
  R.npcSlots.push(['bartender',22,0,24,Math.PI/2,0]);R.npcSlots.push(['hostess',-22,0,-24,-Math.PI/2,0]);
  B(30,1.5,22,-92,15,-72,'#5a3a24');for(const[a,b]of[[-104,-80],[-80,-80],[-104,-64],[-80,-64]])B(1.4,15,1.4,a,7.5,b,'#3e2a1a');B(17,13,2.4,-92,22.8,-72,'#1f4fd1');B(19,1,6,-92,16.2,-72,'#1f4fd1');
  for(let i=0;i<9;i++)k.add('m',new THREE.CylinderGeometry(.9,.9,.6,10),-98+(i%5)*3,18.8+(i/5|0)*2.4,-70.6,Math.PI/2,0,0,1,1,1,i%2?'#e8c23a':'#d62828');
  B(56,4,30,80,13.5,-68,'#4a2a16');B(50,1,24,80,16,-68,'#1e7a3c');for(const[a,b]of[[56,-80],[104,-80],[56,-56],[104,-56]])B(3,12,3,a,6,b,'#3e2010');
  ['#f4f1e6','#e8c23a','#1f4fd1','#d62828','#7b3fa0','#ff7a00','#2e8b57','#111111','#b22222'].forEach((c,i)=>k.add('m',new THREE.SphereGeometry(1.1,10,8),68+(i%3)*2.4+(i/3|0)*1.2,17.6,-70+(i/3|0)*2.1,0,0,0,1,1,1,c));
  B(.4,.4,40,96,17.2,-60,'#d8c49a',0);
  R.rects=[[-62,62,-42,42],[-108,-76,-85,-59],[52,108,-85,-51]];R.bar=[-62,62,-42,42];R.c4=[-108,-76,-85,-59];R.pool=[52,108,-85,-51];
  const tv=cPlane((g,W,H)=>{g.fillStyle='#2f8a3a';g.fillRect(0,0,W,H);for(let i=0;i<8;i++){g.fillStyle=i%2?'#2a7d34':'#33943f';g.fillRect(i*W/8,0,W/8,H)}g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(10,10,W-20,H-20);g.beginPath();g.moveTo(W/2,10);g.lineTo(W/2,H-10);g.stroke();g.beginPath();g.arc(W/2,H/2,40,0,7);g.stroke();
   for(let i=0;i<14;i++){g.fillStyle=i<7?'#d62828':'#1f4fd1';g.beginPath();g.arc(60+Math.random()*(W-120),40+Math.random()*(H-80),7,0,7);g.fill()}g.fillStyle='rgba(0,0,0,.6)';g.fillRect(10,10,190,36);g.fillStyle='#fff';g.font='700 24px Arial';g.fillText('RED 2 - 1 BLU',20,36)},512,288,52,29);
  tv.position.set(0,40,hd-3);tv.rotation.y=Math.PI;grp.add(tv);B(55,32,1.6,0,40,hd-2.2,'#111111');
  const p1=poster(['COLD BEER','฿80'],'#1d3557','#ffd166');p1.position.set(-hw+2.7,38,-55);p1.rotation.y=Math.PI/2;grp.add(p1);
  const p2=poster(['HAPPY HOUR','17:00 - 20:00'],'#c0392b','#ffffff');p2.position.set(hw-2.7,38,-40);p2.rotation.y=-Math.PI/2;grp.add(p2);
  const p3=poster(['CONNECT 4','CHAMPIONS','PLAY HERE'],'#f1c40f','#1f4fd1',30,22);p3.position.set(-92,36,-hd+2.7);grp.add(p3);
  const ns=cPlane(()=>{},1024,160,90,14);ns.position.set(hw-2.6,44,40);ns.rotation.y=-Math.PI/2;grp.add(ns);R.nameSign=ns;
  R.fans=[];for(const[x,z]of[[-70,30],[70,30],[0,-60]]){const f=new THREE.Group();f.position.set(x,h-6,z);for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(18,.4,3),new THREE.MeshStandardMaterial({color:'#5a4632'}));b.position.x=9;const piv=new THREE.Group();piv.rotation.y=i*Math.PI/2;piv.add(b);f.add(piv)}f.add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,3,10),new THREE.MeshStandardMaterial({color:'#333'})));grp.add(f);R.fans.push(f)}
  const sb=new Kit();for(const z of[-60,-20,20,60])for(let x=-hw+10;x<hw;x+=12)sb.add('m',new THREE.SphereGeometry(1,6,4),x,h-5.5-Math.sin((x+hw)/24)*1.5,z,0,0,0,1,1,1,NCOL[(Math.abs(x)+z)%6|0]||'#ffd84f');
  const sbm=new THREE.Mesh(sb.out().m,new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}));grp.add(sbm);
  R.lights=[[-60,48,40,'#ffc98a'],[60,48,40,'#ffc98a'],[-60,48,-40,'#ffc98a'],[60,48,-40,'#ffd9a0'],[0,40,0,'#ffb070'],[-92,40,-72,'#a0c4ff']];
  for(const z of[-1,1])N(118,.7,.7,0,23.8,z*41.5,z>0?'#ff7a00':'#4fe3ff');for(const x of[-1,1])N(.7,.7,58,x*61.5,23.8,0,'#ff4fd8');
  const bl=poster(['CHANG','ICE COLD'],'#0b3d1e','#7dff6a',26,16);bl.position.set(-hw+2.7,38,40);bl.rotation.y=Math.PI/2;grp.add(bl);
 }else if(type==='massage'){
  B(22,14,44,-72,7,-58,'#6b3a1f');B(24,1.2,46,-72,14.6,-58,'#3e2410');B(3,4,3,-72,17.2,-44,'#f4d03f');B(1.2,1.6,1.2,-72,20,-44,'#f4d03f');
  for(const s of[-1,1])for(let x=-20;x<=100;x+=30){B(24,3,15,x,1.5,s*64,'#efe2c6');B(22,.5,13,x-1,3.2,s*64,s>0?'#b03a2e':'#2e7d5b');B(5,2,11,x+8,3.8,s*64,'#ffffff');B(1,32,24,x+15,16,s*64,'#8e3b46')}
  for(const z of[-30,-10,10,30]){B(12,5,9,hw-14,2.5,z,'#6b3a1f');B(4,10,9,hw-6,7,z,'#6b3a1f');B(8,1,8,hw-14,5.5,z,'#f3e2c7');B(5,4,5,hw-28,2,z,'#5a3218')}
  B(4,1,22,hw-3,30,0,'#5a3a24');B(3,6,3,hw-3,33.5,0,'#d4af37');C(1.5,1.5,1,hw-3,31,-6,'#c0392b');C(1.5,1.5,1,hw-3,31,6,'#c0392b');
  for(const[x,z]of[[-hw+10,-hd+10],[-hw+10,hd-10],[hw-10,-hd+10],[hw-10,hd-10]]){C(3,2.4,6,x,3,z,'#8b4a2b');k.add('m',new THREE.SphereGeometry(5,8,6),x,10,z,0,0,0,1,1.4,1,'#2f7d3a')}
  for(let x=-90;x<=100;x+=24)bt.add('m',new THREE.SphereGeometry(2.4,8,6),x,h-9,0,0,0,0,1,1.25,1,'#ff6b3d');
  R.rects=[[-84,-60,-82,-34],[-36,116,50,hd],[-36,116,-hd,-50],[hw-34,hw,-36,36]];R.desk=[-84,-60,-82,-34];
  R.npcSlots.push(['reception',-90,0,-58,0,0]);
  for(const s of[-1,1])for(let x=-20;x<=100;x+=30)if(Math.random()<.55){R.npcSlots.push(['lying',x-9,4.6,s*64,Math.PI,0]);R.npcSlots.push(['masseuse',x,0,s*53,s>0?Math.PI/2:-Math.PI/2,1])}
  for(const z of[-30,10])R.npcSlots.push(['masseuse',hw-28,-2,z,0,1]);for(const z of[-10,30])if(Math.random()<.7)R.npcSlots.push(['customer',hw-14,-1.5,z,Math.PI,1]);
  const p1=poster(['THAI MASSAGE','1 HOUR ฿350'],'#2e7d32','#fff8e0',30,20);p1.position.set(-30,40,-hd+2.7);grp.add(p1);
  const p2=poster(['FOOT MASSAGE','฿250'],'#8e3b46','#fff8e0',30,20);p2.position.set(30,40,-hd+2.7);grp.add(p2);
  const p3=poster(['OIL MASSAGE','฿500'],'#5a3a24','#fff8e0',30,20);p3.position.set(30,40,hd-2.7);p3.rotation.y=Math.PI;grp.add(p3);
  const ns=cPlane(()=>{},1024,160,70,11);ns.position.set(hw-2.6,43,0);ns.rotation.y=-Math.PI/2;grp.add(ns);R.nameSign=ns;
  R.lights=[[-60,40,0,'#ffd2a0'],[40,40,45,'#ffb27a'],[40,40,-45,'#ffb27a'],[hw-20,36,0,'#ffe0b0'],[-72,36,-58,'#ffd2a0']];
 }else{
  const rx=20,rs=42,rh=10;B(rs*2+4,rh,rs*2+4,rx,rh/2,0,'#1f2a44');B(rs*2,.6,rs*2,rx,rh+.3,0,'#dcdcdc');B(rs*2-20,.1,rs*2-20,rx,rh+.65,0,'#c4c4c4');
  for(const[c,a,b2]of[['#c0392b',-1,-1],['#1f4fd1',1,1],['#f4f4f4',1,-1],['#f4f4f4',-1,1]])C(1.4,1.4,24,rx+a*rs,rh+12,b2*rs,c);
  for(const y of[6,12,18])for(const s of[-1,1]){B(rs*2,.6,.6,rx,rh+y,s*rs,s>0?'#1f4fd1':'#c0392b');B(.6,.6,rs*2,rx+s*rs,rh+y,0,s>0?'#1f4fd1':'#c0392b')}
  B(8,5,12,rx-rs-6,2.5,0,'#333333');
  for(const s of[-1,1]){B(hw*2-40,9,18,0,4.5,s*(hd-34),'#555559');B(hw*2-40,17,16,0,8.5,s*(hd-17),'#47474b')}
  for(const z of[-60,-25]){C(4.5,4.5,20,-110,26,z,'#8b1a1a');C(.3,.3,30,-110,51,z,'#999999')}
  B(16,14,34,hw-30,7,0,'#4a2a16');B(18,1.2,36,hw-30,14.6,0,'#2a170c');
  R.rects=[[rx-rs-2,rx+rs+2,-rs-2,rs+2],[rx-rs-10,rx-rs,-6,6],[-hw+20,hw-20,hd-43,hd],[-hw+20,hw-20,-hd,-hd+43],[-118,-102,-68,-17],[hw-38,hw-22,-17,17]];
  R.ring=[rx-rs-2,rx+rs+2,-rs-2,rs+2];R.bags=[-118,-102,-68,-17];R.book=[hw-38,hw-22,-17,17];
  for(const s of[-1,1])for(let x=-130;x<=130;x+=20){if(Math.random()<.75)R.npcSlots.push(['crowd',x+rnd(-4,4),9,s*(hd-34),s>0?-Math.PI/2:Math.PI/2,0]);if(Math.random()<.6)R.npcSlots.push(['crowd',x+rnd(-4,4),17,s*(hd-17),s>0?-Math.PI/2:Math.PI/2,0])}
  R.npcSlots.push(['fighterR',rx-25,rh+.6,-25,Math.PI/4,0],['fighterB',rx+25,rh+.6,25,-3*Math.PI/4,0],['bookie',hw-14,0,0,Math.PI,0],['trainer',-96,0,-42,Math.PI,0]);
  const p1=poster(['FIGHT NIGHT','EVERY NIGHT'],'#7a1010','#ffd166',40,26);p1.position.set(-hw+2.7,50,-60);p1.rotation.y=Math.PI/2;grp.add(p1);
  const p2=poster(['MUAY THAI','LIVE'],'#111111','#ff3b3b',40,26);p2.position.set(-hw+2.7,50,60);p2.rotation.y=Math.PI/2;grp.add(p2);
  const p3=poster(['BETS HERE'],'#c9a227','#111111',26,12);p3.position.set(hw-2.7,30,0);p3.rotation.y=-Math.PI/2;grp.add(p3);
  const ns=cPlane(()=>{},1024,160,120,19);ns.position.set(hw-2.6,58,0);ns.rotation.y=-Math.PI/2;grp.add(ns);R.nameSign=ns;
  R.lights=[[rx,72,0,'#ffffff'],[rx-40,60,40,'#fff3dd'],[rx+40,60,-40,'#fff3dd'],[-110,50,-40,'#ffd9a0'],[hw-30,45,0,'#ffd9a0'],[0,60,-90,'#ffe6c0']];
 }
 const m=new THREE.Mesh(k.out().m,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55}));m.castShadow=m.receiveShadow=true;grp.add(m);
 const bm=new THREE.Mesh(bt.out().m,new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}));grp.add(bm);
}
function setSign(R,name,col){const c=R.nameSign.userData.c,g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.fillStyle='rgba(10,5,15,.85)';g.fillRect(0,0,c.width,c.height);g.font='700 96px Anuphan, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=28;g.fillStyle=col;g.fillText(name,c.width/2,c.height/2+4,c.width-40);R.nameSign.userData.t.needsUpdate=true}
function enterVenue(v){if(SHOP[v.type]){shopOpen(v);return}let laid=false;if(P.wanted>0){if(v.type==='massage'&&!P.seen){laid=true;P.wanted=0;P.ls=null;P.bust=0}else{toast(v.type==='massage'?'Not with the police watching you!':'The doorman shakes his head. Lose the cops first.',150);return}}
 if(v.type==='club'&&!pay(300))return;const R=ROOM[v.type];if(!R.grp)(R.build?R.build():buildRoom(v.type));
 const hidden=scene.children.filter(o=>o.visible&&!o.isLight&&o!==playerMesh&&!Object.values(ROOM).some(r=>r.grp===o)&&o.type!=='Object3D');hidden.forEach(o=>o.visible=false);R.grp.visible=true;
 IN={v,R,npcs:[],hidden,near:null,env:scene.environment};scene.environment=null;setSign(R,v.name,v.type==='seven'?'#ff8c1a':v.type==='casino'?'#ffd700':v.type==='club'?'#b07cff':v.type==='gogo'?'#ff4fd8':v.type==='massage'?'#7dff6a':v.type==='muay'?'#ff3b3b':'#ffd84f');
 const names=GIRLS.slice().sort(()=>Math.random()-.5);let ni=0;
 for(const s of R.npcSlots){const role=s[0];let m;
  if(role==='dancer')m=makeLady(pick(['bikini','sequin','bikini']),{badge:true});else if(role==='hostess')m=makeLady(pick(['dress','top','dress','sequin']));
  else if(role==='bartender')m=makePerson(v.type==='gogo'?'#111111':'#ffffff','#c99068','#111111',false,false,{hair:0,noDress:1,tie:v.type==='gogo',shorts:false});
  else if(role==='reception'||role==='masseuse')m=makeMasseuse();else if(role==='fighterR')m=makeFighter('#c0392b');else if(role==='fighterB')m=makeFighter('#1f4fd1');
  else if(role==='bookie')m=makePerson('#f1c40f','#c99068','#3a3a3a',false,true,{noDress:1,hair:0,shorts:false});else if(role==='trainer')m=makePerson('#111111','#b9825a','#c0392b',false,false,{noDress:1,hair:0,shorts:true});
  else if(role==='lying')m=makePerson(pick(['#f1c9a5','#f5d7c0','#e8b896']),pick(['#f1c9a5','#f5d7c0','#e8b896']),'#2a2a2a',false,false,{noDress:1,hair:pick([0,2]),shorts:true});
  else if(role==='clerk')m=makePerson('#1f7a4a',pick(SKN),'#2b2b2b',false,false,{style:'polo',noDress:1,hair:pick([0,1,3]),shorts:false});
  else if(role==='croupier')m=makePerson('#ffffff','#c99068','#111111',false,false,{hair:pick([0,1]),noDress:1,tie:true,shorts:false});
  else if(role==='dj')m=makePerson('#111111','#b9825a','#222222',true,false,{noDress:1,hair:2,shorts:false});
  else if(role==='clubber')m=Math.random()<.55?makeLady(pick(['dress','sequin','top','dress'])):makePerson(pick(SHIRT),pick(['#f1c9a5','#f5d7c0','#e8b896','#c99068']),pick(PANTS),false,false,{noDress:1,hair:pick([0,2])});
  else m=makePerson(pick(SHIRT),pick(['#f1c9a5','#f5d7c0','#e8b896','#c99068']),pick(PANTS),Math.random()<.2,false,{noDress:1,hair:pick([0,2,0])});
  const n={role,m,x:R.ox+s[1],y:s[2],z:R.oz+s[3],x0:R.ox+s[1],z0:R.oz+s[3],a0:s[4],a:s[4],sit:!!s[5],name:names[ni++%names.length],num:11+(Math.random()*88|0),hearts:0,ph:Math.random()*6,cheer:0,dance:0};scene.add(m);IN.npcs.push(n)}
 P.inside=v;P.wx=P.x;P.wy=P.y;P.x=R.ox-R.hw+40;P.y=R.oz;P.a=0;P.swim=false;camYaw=0;camPitch=.2;camPos.set(P.x-40,26,P.y);if(v.type==='seven'){tone(659,.45,'sine',.07);setTimeout(()=>tone(523,.7,'sine',.07),400)}else if(v.type!=='massage')startMusic(v.type);P.fight=null;P.fy=0;P.obj=null;
 if(laid)toast('You slip into the back room and lie on a mattress. The police search sweeps past. You are clean.',260);else if(v.type==='massage')toast(`${v.name}. Talk to reception for a massage.`,220);else if(v.type==='seven')toast(`${v.name}. Toasties and lottery at the counter, cold drinks in the fridges, ATM by the door.`,240);else if(v.type==='club')toast(`${v.name}. ฿300 cover paid. Hit the LED floor for a dance-off, request a song from the DJ, or book a VIP table.`,280);else if(v.type==='casino')toast(`${v.name}. Roulette, blackjack and slots. The cashier sells the whole place if you get lucky.`,280);else if(v.type==='muay')toast(`${v.name}. Bet with the bookie, train on the bags, or step into the ring yourself.`,260);else toast(v.type==='gogo'?`${v.name}. Walk up to the stage to tip the dancers, or find the bar.`:`${v.name}. Grab a stool, buy a drink, and challenge someone to Connect Four.`,260);if(R.onEnter)R.onEnter(v)}
function exitVenue(){const v=P.inside;if(!v)return;if(P.fight){toast('You are in the middle of a fight!',90);return}closeMenu();P.obj=null;P.fy=0;for(const n of IN.npcs){scene.remove(n.m);disposePerson(n.m)}IN.hidden.forEach(o=>o.visible=true);scene.environment=IN.env;IN.R.grp.visible=false;IN=null;P.inside=null;stopMusic();
 P.x=v.x;P.y=v.y;P.a=v.a;camYaw=v.a;camPos.set(P.x-Math.cos(v.a)*50,hAt(P.x,P.y)+30,P.y-Math.sin(v.a)*50);toast((P.drunk||0)>3?'The street is spinning a little...':'Back on the street.',120)}
function walkIn(x,y){const R=IN.R,lx=x-R.ox,lz=y-R.oz;if(Math.abs(lx)>R.hw-8||Math.abs(lz)>R.hd-8)return false;for(const r of R.rects)if(lx>r[0]-4&&lx<r[1]+4&&lz>r[2]-4&&lz<r[3]+4)return false;return true}
function rectDist(x,z,r){return Math.hypot(Math.max(r[0]-x,0,x-r[1]),Math.max(r[2]-z,0,z-r[3]))}
function drunkK(){const f=P.fx||{};return clamp(((P.drunk||0)-2)*.25+(f.hash>0?.35:f.weed>0?.12:0)+(f.shroom>0?.45:0),0,1)}
function stepInside(){const R=IN.R;P.drunk=Math.max(0,(P.drunk||0)-.0006);if(IN.bout)stepBout();if(P.fight){stepFight();return}
 const up=K.KeyW,dn=K.KeyS,lf=K.KeyA,rt=K.KeyD;let fw=(up?1:0)-(dn?1:0),sd=(rt?1:0)-(lf?1:0);if(J.on){fw=-J.y;sd=J.x;if(Math.hypot(fw,sd)<.2)fw=sd=0}
 const cy=Math.cos(camYaw),sy=Math.sin(camYaw);let mx=cy*fw-sy*sd,my=sy*fw+cy*sd;const l=Math.hypot(mx,my);P.moving=l>0;
 if(l>0){mx/=l;my/=l;const dk=drunkK();if(dk){const w=Math.sin(frame*.045)*dk*.7;const ox=mx;mx-=my*w;my+=ox*w}const sp=(K.ShiftLeft||K.ShiftRight)?2.6:1.7;P.a+=angDiff(Math.atan2(my,mx),P.a)*.3;
  const nx=P.x+mx*sp,ny=P.y+my*sp;if(walkIn(nx,ny)){P.x=nx;P.y=ny}else if(walkIn(nx,P.y))P.x=nx;else if(walkIn(P.x,ny))P.y=ny;P.step+=sp*.16}
 let best=null,bd=1e9;const lx=P.x-R.ox,lz=P.y-R.oz,cons=(d,lim,o)=>{if(d<lim&&d<bd){bd=d;best=o}};
 cons(dist(lx,lz,-R.hw+8,0),32,{k:'exit',label:'leave'});if(R.bar)cons(rectDist(lx,lz,R.bar)+6,22,{k:'bar',label:'order at the bar'});if(R.desk)cons(rectDist(lx,lz,R.desk),20,{k:'massage',label:'talk to reception'});if(R.book)cons(rectDist(lx,lz,R.book),20,{k:'bet',label:'bet with the bookie'});if(R.bags)cons(rectDist(lx,lz,R.bags),18,{k:'train',label:'train on the heavy bag · ฿200'});if(R.ring)cons(rectDist(lx,lz,R.ring),14,{k:'fight',label:'sign up for a fight'});
 for(const n of IN.npcs){if(n.role==='hostess')cons(dist(P.x,P.y,n.x,n.z),28,{k:'girl',n,label:`talk to ${n.name}`});if(n.role==='dancer')cons(dist(P.x,P.y,n.x,n.z)-12,36,{k:'dancer',n,label:`tip ${n.name} (#${n.num})`})}
 if(R.c4)cons(rectDist(lx,lz,R.c4),16,{k:'c4',label:'play Connect Four'});if(R.counter)cons(rectDist(lx,lz,R.counter),18,{k:'counter',label:'go to the counter'});if(R.atm)cons(rectDist(lx,lz,R.atm),16,{k:'atm',label:'use the ATM'});if(R.slush)cons(rectDist(lx,lz,R.slush),16,{k:'slush',label:'buy a slushie · ฿20'});if(R.fridge)cons(rectDist(lx,lz,R.fridge),16,{k:'fridge',label:'grab something from the fridge'});if(R.roul)for(const r of R.roul)cons(rectDist(lx,lz,r),14,{k:'roul',label:'play roulette'});if(R.bjt)for(const r of R.bjt)cons(rectDist(lx,lz,r),14,{k:'bj',label:'play blackjack · ฿500 hands'});if(R.slots)for(const r of R.slots)cons(rectDist(lx,lz,r),24,{k:'slots',label:'play the slot machines'});if(R.cage)cons(rectDist(lx,lz,R.cage),18,{k:'cage',label:'visit the cashier'});if(R.dj)cons(rectDist(lx,lz,R.dj),18,{k:'dj',label:'request a song from the DJ'});if(R.vip)cons(rectDist(lx,lz,R.vip),16,{k:'vip',label:'book a VIP table'});if(R.floorC)cons(dist(lx,lz,R.floorC[0],R.floorC[1])+8,30,{k:'danceoff',label:'start a dance-off · ฿200'});if(R.pool)cons(rectDist(lx,lz,R.pool),16,{k:'pool',label:'play pool'});
 if(R.extra)R.extra(cons,lx,lz);IN.near=best;P.hint=best?`E: ${best.label}`:'';
 for(const n of IN.npcs)if(n.role==='hostess'&&!n.called&&dist(P.x,P.y,n.x,n.z)<60){n.called=1;if(toastT<=0)toast(`${n.name}: “${pick(LINES.greet)}”`,170)}}
function sitPose(m){const u=m.userData;if(u.real){m.position.y-=1.2;return rPose(m,'sit')}m.position.y-=1.45;u.lL.rotation.z=u.lR.rotation.z=1.45;u.kL.rotation.z=u.kR.rotation.z=-1.45;u.lL.rotation.x=.06;u.lR.rotation.x=-.06;u.aL.rotation.z=u.aR.rotation.z=.5;u.eL.rotation.z=u.eR.rotation.z=.9}
function dance(m,t,n){if(m.userData.real){m.position.y+=Math.abs(Math.sin(t*.09))*1.1;return rPose(m,'dance',t)}const u=m.userData,s=Math.sin(t*.09),c=Math.cos(t*.09),st=n.num%3;m.position.y+=Math.abs(s)*1.1;m.rotation.x=s*.07;
 u.lL.rotation.z=s*.25;u.lR.rotation.z=-s*.25;u.kL.rotation.z=-Math.max(0,s)*.6;u.kR.rotation.z=-Math.max(0,-s)*.6;u.lL.rotation.x=.12;u.lR.rotation.x=-.12;
 if(st===0){u.aR.rotation.z=2.75;u.aR.rotation.x=0;u.eR.rotation.z=.15;u.aL.rotation.z=.4+c*.5;u.aL.rotation.x=.2;u.eL.rotation.z=1}
 else if(st===1){u.aR.rotation.z=2.5+s*.3;u.aL.rotation.z=2.5-s*.3;u.aR.rotation.x=-.5;u.aL.rotation.x=.5;u.eL.rotation.z=u.eR.rotation.z=.7}
 else{u.aL.rotation.z=u.aR.rotation.z=.25;u.aL.rotation.x=.9;u.aR.rotation.x=-.9;u.eL.rotation.z=u.eR.rotation.z=1.7}}
function animInside(){if(!IN)return;for(const n of IN.npcs){const m=n.m;m.position.set(n.x,n.y,n.z);m.rotation.x=0;
 if(n.role==='lying'){animPerson(m,0,false,'walk');m.rotation.y=-n.a;m.rotation.z=Math.PI/2;continue}
 if(n.role==='fighterR'||n.role==='fighterB'){if(n.down){animPerson(m,0,false,'dead');m.position.y=n.y+1.6}else{animPerson(m,0,false,'walk');guard(m,frame+n.ph*30,n.punch>0?1:n.wind?-1:0);if(n.punch>0)n.punch--}if(!IN.bout&&!P.fight&&!n.down)n.a=Math.atan2(IN.R.oz-n.z,IN.R.ox+20-n.x);m.rotation.y=-n.a;continue}
 if(n.role==='crowd'&&(IN.bout||P.fight)&&Math.random()<.02)n.cheer=60;
 if(n.role==='trainer'){animPerson(m,0,false,'walk');m.rotation.y=-n.a;continue}
 if(n.role==='clubber'||n.role==='dj'){animPerson(m,0,false,'walk');dance(m,frame*(IN.drop>0?1.5:1)+n.ph*40,n);m.rotation.y=-(n.a+Math.sin(frame*.01+n.ph)*.8);if(n.role==='dj')m.rotation.y=-n.a;continue}
 const look=n.role!=='dancer'&&dist(P.x,P.y,n.x,n.z)<90,fa=look?Math.atan2(P.y-n.z,P.x-n.x):n.a;
 if(n.role==='dancer'){dance(m,frame+n.ph*40,n);m.rotation.y=-(n.a+Math.sin(frame*.012+n.ph)*1.3)}
 else if(n.dance>0){n.dance--;const sy=n.y;n.y=n.sit?0:n.y;m.position.y=n.sit?0:sy;dance(m,frame+n.ph*40,n);m.rotation.y=-fa;n.y=sy}
 else{animPerson(m,0,false,n.cheer>0&&(frame>>4)%2?'wave':'walk');if(n.cheer>0)n.cheer--;m.rotation.y=-fa;if(n.sit)sitPose(m);else m.position.y+=Math.sin(frame*.03+n.ph)*.15}}
 const R=IN.R;if(R.disco)R.disco.rotation.y+=.012;if(R.cyc)R.cyc.forEach((m,i)=>m.material.color.setHSL((frame*.004+i*.07)%1,1,.55));if(R.lasers)R.lasers.forEach((m,i)=>{m.rotation.x=Math.sin(frame*.021+i)*.75;m.rotation.z=Math.cos(frame*.017+i*1.3)*.75;m.visible=((frame>>6)+i)%3>0});if(R.fans)for(const f of R.fans)f.rotation.y+=.18;
 if(IN.drop>0)IN.drop--;if(R.led&&frame%3===0){const c=new THREE.Color(),dr=IN.drop>0;for(let i=0;i<120;i++){const gx=i/10|0,gz=i%10,w=Math.sin(gx*.8+frame*.06)+Math.cos(gz*.9-frame*.05);c.setHSL(((frame*.003)+gx*.05+gz*.03+(dr?(frame>>3)*.1:0))%1,1,clamp(.22+.22*w+(dr?.15:0),.05,.65));R.led.setColorAt(i,c)}R.led.instanceColor.needsUpdate=true}}

/* ---------- menus and bar games ---------- */
let menuOpen=false,menuOpts=[],C4=null,POOL=null;
