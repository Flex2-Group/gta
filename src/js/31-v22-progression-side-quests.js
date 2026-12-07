/* ================= v22: progression, side quests, gangs, minigames, clothes & black-market shops ================= */
const XPN=l=>Math.round(250*Math.pow(l,1.45));
const LV_GIFT={4:'moto',8:'car',12:'sbike',16:'super',20:'gtuk'};
const LV_TXT={2:'Black-market dealers will now sell to you',3:'New quest givers around town',4:'Gift: a motorbike',5:'Perk: +1 strength',6:'Better gear at the black market',7:'Perk: slow health regeneration',8:'Gift: a car',9:'New outfits in the shops',10:'Perk: +1 strength, +10% job pay',12:'Gift: Raijin 1000 superbike',14:'Elite black-market weapons',15:'Perk: +1 strength',16:'Gift: Vayu GT supercar',18:'All characters unlocked',20:'Gift: Golden Tuk-tuk. You run this town.'};
function gainXP(n,why){if(!(n>0))return;P.xp=(P.xp||0)+Math.round(n);P.lvl=P.lvl||1;let up=false;while(P.xp>=XPN(P.lvl)){P.xp-=XPN(P.lvl);P.lvl++;up=true;levelUp(P.lvl)}if(!up&&n>=15)xpPop(`+${Math.round(n)} XP${why?' · '+why:''}`);save()}
function xpPop(t){const e=$('lvl');e.dataset.pop=t;e.textContent=t;clearTimeout(e._t);e._t=setTimeout(()=>{e.dataset.pop=''},1800)}
function levelUp(l){msg(`LEVEL ${l}`,200);tone(523,.12,'triangle',.05);setTimeout(()=>tone(659,.12,'triangle',.05),120);setTimeout(()=>tone(784,.25,'triangle',.05),240);
 const cash=l*400;P.money+=cash;if(l%5===0)P.str=(P.str||0)+1;const g=LV_GIFT[l];if(g){const r=roadNear(P.x,P.y,300,1)||{x:P.x+30,y:P.y};const v=makeVeh(g,r.x,r.y,P.a);v.keep=1;vehs.push(v)}
 toast(`LEVEL ${l}! +฿${cash.toLocaleString()}${LV_TXT[l]?' · '+LV_TXT[l]:''}`,320);save()}
const jobPay=n=>Math.round(n*(1+((P.lvl||1)>=10?.1:0)+Math.min(.15,(P.lvl||1)*.008)));

/* ---- outfits (Rocketbox avatars) + accessories ---- */
const OUTFITS=[
 {n:'Male_Adult_01',name:'Beach Bum · striped polo & cargo shorts',p:0,l:1,shop:'any'},
 {n:'Male_Adult_08',name:'Office Escape · sky-blue shirt & jeans',p:1800,l:1,shop:'mall'},
 {n:'Male_Adult_09',name:'Night Owl · black tee & jeans',p:1500,l:1,shop:'market'},
 {n:'Male_Adult_11',name:'Soi Regular · dark tee & jeans',p:1200,l:2,shop:'market'},
 {n:'Male_Adult_16',name:'Weekend Casual · blue tee',p:1600,l:2,shop:'surf'},
 {n:'Male_Adult_02',name:'Expat Classic · beige knit & chinos',p:3200,l:3,shop:'mall'},
 {n:'Male_Adult_06',name:'Red Alert · red long-sleeve',p:2500,l:3,shop:'market'},
 {n:'Male_Adult_10',name:'Street Racer · red bomber',p:4500,l:5,shop:'surf'},
 {n:'Male_Adult_12',name:'Denim on Denim',p:5200,l:6,shop:'market'},
 {n:'Male_Adult_17',name:'Tracksuit Boss · blue & white',p:6500,l:7,shop:'surf'},
 {n:'Male_Adult_13',name:'Golf Club Argyle',p:7800,l:9,shop:'tailor'},
 {n:'Male_Adult_18',name:'Low Profile · grey hoodie',p:6000,l:8,shop:'market'},
 {n:'Male_Adult_14',name:'Property Tycoon · smart shirt & khakis',p:12000,l:10,shop:'tailor'},
 {n:'Male_Adult_03',name:'The Godfather · blazer',p:25000,l:12,shop:'tailor'},
 {n:'Female_Adult_01',name:'Character: Mali · pink blouse',p:8000,l:6,shop:'mall'},
 {n:'Female_Adult_17',name:'Character: Nina · beach casual',p:8000,l:8,shop:'surf'},
 {n:'Female_Adult_12',name:'Character: Kat · street style',p:10000,l:11,shop:'market'},
 {n:'Female_Adult_03',name:'Character: Lada · night out',p:12000,l:14,shop:'mall'},
 {n:'Female_Adult_08',name:'Character: Joy · relaxed',p:10000,l:18,shop:'tailor'}];
const ACCS=[{id:'none',name:'No accessory',p:0,l:1},{id:'shades',name:'Aviator sunglasses',p:600,l:1},{id:'cap',name:'Baseball cap (magenta)',p:400,l:1},{id:'capc',name:'Baseball cap (cyan)',p:400,l:2},{id:'straw',name:'Straw beach hat',p:350,l:1},{id:'chain',name:'Gold chain',p:9000,l:6},{id:'bandana',name:'Red bandana',p:250,l:3},{id:'shadesc',name:'Sunglasses + gold chain',p:9500,l:10}];
function outfitOK(o){return RB.av.some(a=>a.n===o.n)||RBX.includes(o.n)}
function wearOutfit(n){P.look=n;rbOne(n);if(playerMesh){scene.remove(playerMesh);disposePerson(playerMesh);playerMesh=null}save()}
function addAcc(m,id){const u=m.userData;if(u.acc){u.acc.parent&&u.acc.parent.remove(u.acc);u.acc=null}if(!id||id==='none')return;const s=m.children[0],hd=s.getObjectByName('Bip01_Head');if(!hd)return;
 const g=new THREE.Group(),ws=hd.getWorldScale(new THREE.Vector3()).x;g.scale.setScalar(1/ws);const blk=mat('#0c0c0e',{metalness:.6,roughness:.15}),gold=mat('#d4af37',{metalness:1,roughness:.25});
 const shades=()=>{for(const z of[-.55,.55]){const l=new THREE.Mesh(box(.12,.42,.62),blk);l.position.set(1.3,1.18,z);g.add(l)}const b=new THREE.Mesh(box(.08,.08,1.7),gold);b.position.set(1.42,1.26,0);g.add(b)};
 const cap=c=>{const cm=mat(c,{roughness:.8});const d=new THREE.Mesh(new THREE.SphereGeometry(1.32,14,8,0,Math.PI*2,0,Math.PI/2),cm);d.rotation.z=-Math.PI/2;d.position.set(1.55,.15,0);g.add(d);const br=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.1,14,1,false,0,Math.PI),cm);br.rotation.z=Math.PI/2;br.rotation.x=Math.PI/2;br.position.set(1.7,.95,0);g.add(br)};
 const chain=()=>{const t=new THREE.Mesh(new THREE.TorusGeometry(1.15,.09,6,22),gold);t.rotation.y=Math.PI/2;t.position.set(-1.25,.55,0);t.rotation.z=.35;g.add(t)};
 const specs=()=>{const fr=mat('#1a1410',{metalness:.3,roughness:.4}),ln=new THREE.MeshStandardMaterial({color:'#cfe6f0',transparent:true,opacity:.22,roughness:.05,metalness:.2,depthWrite:false});for(const z of[-.5,.5]){const l=new THREE.Mesh(box(.34,.03,.48),ln);l.position.set(1.3,1.2,z);g.add(l);for(const[dx,dz,sx,sz]of[[.18,0,.05,.56],[-.18,0,.05,.56],[0,.27,.4,.05],[0,-.27,.4,.05]]){const f=new THREE.Mesh(box(sx,.06,sz),fr);f.position.set(1.3+dx,1.21,z+dz);g.add(f)}const t=new THREE.Mesh(box(.05,1.1,.05),fr);t.position.set(1.4,.66,z*1.62);g.add(t)}const b=new THREE.Mesh(box(.05,.06,.24),fr);b.position.set(1.4,1.22,0);g.add(b)};if(id==='specs')specs();else if(id==='shades')shades();else if(id==='cap')cap('#FF2D8D');else if(id==='capc')cap('#19D6F2');else if(id==='chain')chain();else if(id==='shadesc'){shades();chain()}
 else if(id==='straw'){const sm=mat('#d8b46a',{roughness:.9});const top=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.25,1.1,16),sm);top.rotation.z=-Math.PI/2;top.position.set(2,.1,0);g.add(top);const br=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.08,20),sm);br.rotation.z=-Math.PI/2;br.position.set(1.5,.1,0);g.add(br)}
 else if(id==='bandana'){const d=new THREE.Mesh(new THREE.SphereGeometry(1.3,14,8,0,Math.PI*2,0,Math.PI/2),mat('#c0392b',{roughness:.85}));d.rotation.z=-Math.PI/2;d.position.set(1.45,.1,0);g.add(d)}
 hd.add(g);u.acc=g}

/* ---- places: quest givers, minigames, clothes shops, black markets ---- */
const GSPOT=[];let SQ=null;const QMESH=new Map();
function spot(o){const s=findWalk(o.x,o.y);Object.assign(o,{x:s.x,y:s.y});GSPOT.push(o);MAPX.push({x:o.x,y:o.y,c:o.c,ic:o.ic,label:o.label||o.name,cat:o.cat,r:7,go:()=>setWP({x:o.x,y:o.y}),sp:o});return o}
function buildSpots(){const B=y=>beachX(y);
 // quest givers
 spot({k:'quest',q:'courier',name:'Auntie Lek',label:'Auntie Lek · deliveries',x:3230,y:3760,c:'#19D6F2',ic:'!',cat:'jobs',l:1,av:{f:1},line:'“Hungry farang everywhere and my nephew crashed the bike again. You deliver, I pay.”'});
 spot({k:'quest',q:'flyers',name:'Jimmy the Promoter',label:'Jimmy · flyer run',x:B(5150)+120,y:5150,c:'#19D6F2',ic:'!',cat:'jobs',l:1,av:{n:'Male_Adult_09'},line:'“Flyers, my friend! Every corner, every bar, before the boss sees me napping.”'});
 spot({k:'quest',q:'chase',name:'Mama Noi',label:'Mama Noi · tab runners',x:B(3600)+200,y:3600,c:'#19D6F2',ic:'!',cat:'jobs',l:1,av:{f:1},line:'“That one drank eleven beers and ran! Bring back my money, na!”'});
 spot({k:'quest',q:'collect',name:'Coconut Joe',label:'Coconut Joe · beach clean-up',x:B(2300)+40,y:2300,c:'#19D6F2',ic:'!',cat:'jobs',l:1,av:{n:'Male_Adult_16'},line:'“Coconuts all over Beach Road. Tourists trip, I get blamed. Collect them, quick.”'});
 spot({k:'quest',q:'photo',name:'Professor Ploy',label:'Prof. Ploy · photo hunt',x:B(1500)+180,y:1500,c:'#19D6F2',ic:'!',cat:'jobs',l:2,av:{f:1},line:'“My guidebook needs fresh photos. Get the shots, I pay per picture.”'});
 spot({k:'quest',q:'race',name:'Wichai',label:'Wichai · time trials',x:SUK-80,y:2600,c:'#19D6F2',ic:'!',cat:'jobs',l:2,av:{n:'Male_Adult_11'},line:'“Motorbike taxi boss. You think you are fast? Beat my time across town.”'});
 spot({k:'quest',q:'repo',name:'Khun Somsak',label:'Somsak · repo jobs',x:3200,y:4480,c:'#19D6F2',ic:'!',cat:'jobs',l:3,av:{n:'Male_Adult_08'},line:'“Pawn shop business. Customers forget to pay. Their cars do not forget the way to my garage.”'});
 spot({k:'quest',q:'records',name:'DJ Tonn',label:'DJ Tonn · vinyl drops',x:B(5250)+80,y:5250,c:'#19D6F2',ic:'!',cat:'jobs',l:3,av:{n:'Male_Adult_09'},line:'“Three clubs, three crates of records, one hour to doors. Go go go.”'});
 spot({k:'quest',q:'gang',name:'Officer Daeng (off duty)',label:'Off-duty Daeng · clean-up',x:B(3300)+260,y:3360,c:'#FF2D8D',ic:'!',cat:'crime',l:4,av:{n:'Male_Adult_11'},line:'“Off the record: a crew is shaking down shops. I cannot touch them. You can.”'});
 spot({k:'quest',q:'escort',name:'Madam Orchid',label:'Madam Orchid · VIP rides',x:B(4300)+250,y:4300,c:'#19D6F2',ic:'!',cat:'jobs',l:5,av:{f:1},line:'“My VIP guests pay for a smooth ride. Scratch the car, you lose the tip.”'});
 spot({k:'quest',q:'boat',name:'Captain Bird',label:'Captain Bird · sea runs',x:BH.x+120,y:BH.y-60,c:'#19D6F2',ic:'!',cat:'jobs',l:4,av:{n:'Male_Adult_16'},line:'“Tourists want the islands, fishermen want ice. Take the speedboat, hit the buoys.”'});
 spot({k:'quest',q:'gang',name:'Uncle Chai',label:'Uncle Chai · Jomtien turf',x:B(8600)+300,y:8600,c:'#FF2D8D',ic:'!',cat:'crime',l:7,av:{n:'Male_Adult_08'},line:'“The Jomtien Jaguars think they own the beach road. Show them they do not.”'});
 // minigames
 spot({k:'wheel',name:'Lucky Tom’s Prize Wheel',x:B(5050)+150,y:5050,c:'#FFB347',ic:'★',cat:'fun',av:{n:'Male_Adult_16'},line:'“Spin to win! Cash, guns, wheels! Everybody wins something… almost.”'});
 spot({k:'wheel',name:'Jomtien Prize Wheel',x:B(8000)+120,y:8000,c:'#FFB347',ic:'★',cat:'fun',av:{f:1},line:'“Spin, spin! Big prize today, I promise!”'});
 spot({k:'shell',name:'Magic Kai · shell game',x:B(4800)+160,y:4800,c:'#FFB347',ic:'★',cat:'fun',av:{n:'Male_Adult_11'},line:'“Three cups, one ball. Keep your eye on it, boss.”'});
 spot({k:'arm',name:'Big Bun · arm wrestling',x:B(3900)+140,y:3900,c:'#FFB347',ic:'★',cat:'fun',av:{n:'Male_Adult_09'},line:'“Nobody beats Big Bun. ฿500 says you cannot either.”'});
 spot({k:'scratch',name:'Lottery & scratch cards',x:3200,y:3300,c:'#FFB347',ic:'★',cat:'fun',av:{f:1},line:'“Lucky numbers! Scratch cards! Today is your day!”'});
 spot({k:'arm',name:'Muscle Beach arm wrestling',x:B(8300)+80,y:8300,c:'#FFB347',ic:'★',cat:'fun',av:{n:'Male_Adult_16'},line:'“Jomtien champion, three years running. You want to try?”'});
 // clothes shops
 spot({k:'cloth',shop:'mall',name:'Central Bay Mall · Fashion',x:B(3200)+330,y:3200,c:'#8dffaa',ic:'👕',cat:'shops',av:{f:1},line:'“Welcome ka! New season, air-con, fitting rooms.”'});
 spot({k:'cloth',shop:'market',name:'Soi Buakhao Night Market',x:3200,y:4100,c:'#8dffaa',ic:'👕',cat:'shops',av:{f:1},line:'“Same same but different! Good price for you!”'});
 spot({k:'cloth',shop:'surf',name:'Jomtien Surf Co.',x:B(7900)+180,y:7900,c:'#8dffaa',ic:'👕',cat:'shops',av:{n:'Male_Adult_16'},line:'“Board shorts, tees, beach life. Stay salty.”'});
 spot({k:'cloth',shop:'tailor',name:'Royal Siam Tailors',x:secondX(2200)+60,y:2200,c:'#8dffaa',ic:'👕',cat:'shops',av:{n:'Male_Adult_08'},line:'“Custom suit, ready tomorrow. Very handsome, sir.”'});
 spot({k:'cloth',shop:'market',name:'Naklua Street Threads',x:B(900)+200,y:900,c:'#8dffaa',ic:'👕',cat:'shops',av:{f:1},line:'“Local style, cheap cheap.”'});
 // black markets
 spot({k:'bm',name:'Back-alley dealer · Soi 13',x:secondX(4600)-60,y:4600,c:'#FF2D8D',ic:'✖',cat:'crime',l:2,av:{n:'Male_Adult_09'},line:'“You did not see me. I did not see you. What do you need?”'});
 spot({k:'bm',name:'Container yard · Sukhumvit',x:SUK+90,y:5400,c:'#FF2D8D',ic:'✖',cat:'crime',l:2,av:{n:'Male_Adult_11'},line:'“Fell off a boat from Cambodia. Cash only.”'});
 spot({k:'bm',name:'Night fisherman · Naklua',x:B(500)+80,y:500,c:'#FF2D8D',ic:'✖',cat:'crime',l:6,av:{n:'Male_Adult_08'},line:'“The fish bite at night. So do these.”'});
 // gang turf
 GANGS.forEach(g=>{MAPX.push({x:g.x,y:g.y,c:'#ff5c5c',ic:'☠',label:g.name+' turf',cat:'crime',r:8,go:()=>setWP({x:g.x,y:g.y})})})}
const GANGS=[{name:'Soi Dogs',x:3350,y:4900,c:'#c0392b'},{name:'Jomtien Jaguars',x:0,y:8700,c:'#e8c23a'},{name:'Naklua Night Kings',x:0,y:1050,c:'#8e44ad'}];
function nearSpot(){if(P.inV||P.inside)return null;let b=null,bd=28;for(const s of GSPOT){const d=dist(s.x,s.y,P.x,P.y);if(d<bd){bd=d;b=s}}return b}
function spotMenu(s){if(s.k==='quest')return questMenu(s);if(s.k==='wheel')return wheelMenu(s);if(s.k==='shell')return shellMenu(s);if(s.k==='arm')return armMenu(s);if(s.k==='scratch')return scratchMenu(s);if(s.k==='cloth')return clothMenu(s);if(s.k==='bm')return bmMenu(s)}

/* ---- quests ---- */
const QN=(n)=>'#'+String(n).padStart(2,'0');
function questMenu(s){const L=P.lvl||1;if(L<s.l){openMenu(s.name,`“Come back when people know your name.” (Needs level ${s.l})`,[['Leave',closeMenu]]);return}
 if(SQ){openMenu(s.name,`You are already on a job: ${SQ.title}.`,[['Abandon current job',()=>{questFail('Job abandoned.');closeMenu()}],['Keep going',closeMenu]]);return}
 const q=makeQuest(s);if(!q){openMenu(s.name,'“Nothing for you right now. Come back later.”',[['Leave',closeMenu]]);return}
 const card=document.createElement('div');card.className='qcard';card.innerHTML=`<div class="qn">${QN((P.qd||0)+1)}</div><div><div class="qt">${q.title.toUpperCase()}</div><div class="qd">${q.desc}</div><div class="qr">Reward ฿${q.reward.toLocaleString()} · ${q.xp} XP${q.prize?' · Bonus prize':''}</div></div>`;
 openMenu(s.name,s.line,[['Start job',()=>{closeMenu();startQuest(q)}],['Not now',closeMenu]],card)}
function farPoint(min,max){for(let k=0;k<60;k++){const r=roadPoint(min,max);if(r&&tileAt(r.x,r.y)!==SEA)return r}return roadPoint(300,3000)}
function walkNear(x,y,r){for(let k=0;k<40;k++){const a=rnd(0,7),d=rnd(0,r),p=findWalk(x+Math.cos(a)*d,y+Math.sin(a)*d);if(pedOk(tileAt(p.x,p.y))&&tileAt(p.x,p.y)!==SEA)return p}return findWalk(x,y)}
function makeQuest(s){const L=P.lvl||1,sc=1+L*.08,o={giver:s.name,t:0};
 switch(s.q){
 case'courier':{const pts=[0,1,2].map(()=>farPoint(500,1800));const d=pts.reduce((a,p,i)=>a+dist(p.x,p.y,i?pts[i-1].x:P.x,i?pts[i-1].y:P.y),0);return Object.assign(o,{type:'route',title:'Lunch rush',desc:`Deliver three boxes of som tam before they go soggy. Any vehicle is fine.`,pts,t:(d/2.6+1500)|0,reward:Math.round((250+d/7)*sc),xp:60+L*6,lbl:'Drop-off'})}
 case'flyers':{const pts=[];for(let i=0;i<5;i++)pts.push(walkNear(beachX(5170)+rnd(-60,600),rnd(4400,5300),120));return Object.assign(o,{type:'route',title:'Paper the town',desc:'Stick five flyers on the marked corners. On foot only, the boss is watching.',pts,foot:1,t:95*60,reward:Math.round(450*sc),xp:70+L*5,lbl:'Flyer spot'})}
 case'chase':return Object.assign(o,{type:'chase',title:'Runner with a tab',desc:'A customer ran off without paying. Catch them and get Mama Noi’s money back.',t:75*60,reward:Math.round(600*sc),xp:90+L*6,s})
 case'collect':{const items=[];for(let i=0;i<7;i++){const y=rnd(1300,4600);items.push({x:beachX(y)-rnd(20,110),y,got:0})}return Object.assign(o,{type:'collect',title:'Coconut sweep',desc:'Collect seven loose coconuts along the beach before the evening crowd.',items,t:120*60,reward:Math.round(500*sc),xp:70+L*5})}
 case'photo':{const all=[{x:SANC.x,y:SANC.y+120,n:'Sanctuary of Truth'},{x:BUDDHA.x,y:BUDDHA.y+150,n:'Big Buddha Hill'},{x:VIEW.x,y:VIEW.y,n:'Pattaya Viewpoint'},{x:beachX(5170)+30,y:5000,n:'Walking Street sign'},{x:BH.x+60,y:BH.y,n:'Bali Hai Pier'},{x:LAKE.x-200,y:LAKE.y,n:'Mabprachan Lake'}];const pts=all.sort(()=>Math.random()-.5).slice(0,3).map(p=>Object.assign(findWalk(p.x,p.y),{n:p.n}));return Object.assign(o,{type:'route',title:'Postcard hunt',desc:`Photograph ${pts.map(p=>p.n).join(', ')}.`,pts,t:240*60,reward:Math.round(1200*sc),xp:120+L*6,lbl:'Photo spot',photo:1})}
 case'race':{const pts=[];let px=P.x,py=P.y;for(let i=0;i<6;i++){let r=null;for(let k=0;k<30;k++){const c=roadPoint(350,900);if(c&&dist(c.x,c.y,px,py)>300){r=c;break}}r=r||roadPoint(300,1200);pts.push(r);px=r.x;py=r.y}const d=pts.reduce((a,p,i)=>a+dist(p.x,p.y,i?pts[i-1].x:P.x,i?pts[i-1].y:P.y),0);return Object.assign(o,{type:'route',title:'Wichai’s time trial',desc:'Six checkpoints, one clock. Car or bike, your choice.',pts,needV:1,t:(d/3.4+700)|0,reward:Math.round((800+d/5)*sc),xp:110+L*7,lbl:'Checkpoint',race:1,prize:Math.random()<.35})}
 case'repo':{const r=farPoint(900,2200);return Object.assign(o,{type:'repo',title:'Repossession',desc:`A customer skipped payments. Take the marked car near ${r.name||'town'} and bring it to the garage, not a scratch.`,at:r,dest:findWalk(s.x+40,s.y),t:200*60,reward:Math.round(1500*sc),xp:130+L*7})}
 case'records':{const cl=venues.filter(v=>v.type==='club'||v.type==='gogo').sort(()=>Math.random()-.5).slice(0,3).map(v=>({x:v.x,y:v.y,n:v.name}));if(cl.length<3)return null;return Object.assign(o,{type:'route',title:'Vinyl drop',desc:`Deliver record crates to ${cl.map(c=>c.n).join(', ')}.`,pts:cl,t:180*60,reward:Math.round(900*sc),xp:100+L*6,lbl:'Club'})}
 case'gang':{const g=s.name.includes('Chai')?GANGS[1]:GANGS[0];return Object.assign(o,{type:'gang',title:`Clean-up: ${g.name}`,desc:`Break up the ${g.name} crew at their hangout. Expect fists, maybe worse.`,g,n:3+Math.min(5,L>>1),t:240*60,reward:Math.round(2000*sc),xp:180+L*8,prize:Math.random()<.5})}
 case'escort':{const r=farPoint(1200,2600);return Object.assign(o,{type:'route',title:'VIP transfer',desc:`Drive Madam Orchid’s VIP to ${r.name||'the hotel'}. Keep the car above 70% health for the tip.`,pts:[r],needV:1,vip:1,t:((dist(r.x,r.y,P.x,P.y))/3.6+900)|0,reward:Math.round(1400*sc),xp:120+L*6,lbl:'Hotel'})}
 case'boat':{const pts=[];for(let i=0;i<5;i++){const y=rnd(2400,6800);pts.push({x:coastX(y)-rnd(250,900),y})}return Object.assign(o,{type:'route',title:'Buoy run',desc:'Take a speedboat or jet ski from the pier and hit all five buoys.',pts,boat:1,t:200*60,reward:Math.round(1600*sc),xp:140+L*6,lbl:'Buoy',prize:Math.random()<.4})}}}
function startQuest(q){SQ=q;SQ.i=0;SQ.t0=SQ.t;if(q.type==='chase'){const p=walkNear(P.x,P.y,260);const pd=spawnPed(p.x,p.y,'flee');pd.keep=1;pd.runner=1;pd.sp=.42;pd.fx=P.x;pd.fy=P.y;pd.t=9999;SQ.ped=pd}
 if(q.type==='repo'){const v=makeVeh(pick(['car','pickup']),q.at.x,q.at.y,rnd(0,6));v.keep=1;v.repo=1;vehs.push(v);SQ.car=v}
 if(q.type==='gang'){SQ.peds=[];SQ.spawned=0}
 if(q.vip&&P.inV)SQ.vhp=P.inV.hp;
 msg(q.title.toUpperCase(),140);tone(784,.15,'triangle',.05);toast(q.desc,260);qTarget()}
function qTarget(){if(!SQ){WP.q=0;return}let t=null;if(SQ.type==='route')t=SQ.pts[SQ.i];else if(SQ.type==='collect'){let bd=1e9;for(const it of SQ.items)if(!it.got){const d=dist(it.x,it.y,P.x,P.y);if(d<bd){bd=d;t=it}}}else if(SQ.type==='chase')t=SQ.ped;else if(SQ.type==='repo')t=P.inV===SQ.car?SQ.dest:SQ.car;else if(SQ.type==='gang')t=SQ.g;
 if(t){WP.on=true;WP.q=1;if(Math.abs(WP.x-t.x)+Math.abs(WP.y-t.y)>40){WP.x=t.x;WP.y=t.y;WP.path=null;WP.cool=0}}}
function questDone(extra){const q=SQ;SQ=null;WP.on=false;WP.path=null;WP.q=0;let pay=jobPay(q.reward);if(extra)pay+=extra;P.qd=(P.qd||0)+1;msg('JOB DONE',160);tone(659,.12,'triangle',.05);setTimeout(()=>tone(988,.25,'triangle',.05),140);
 addMoney.nx=1;addMoney(pay,q.title);addMoney.nx=0;gainXP(q.xp,q.title);if(q.prize)givePrize();save()}
function questFail(t){if(!SQ)return;if(SQ.ped){SQ.ped.keep=0;SQ.ped.runner=0}if(SQ.car)SQ.car.repo=0;SQ=null;WP.on=false;WP.path=null;WP.q=0;msg('JOB FAILED',140);toast(t||'Out of time.',180);tone(200,.3,'sawtooth',.04)}
function givePrize(){const r=Math.random(),L=P.lvl||1;
 if(r<.3){const w=pick(WPN.filter(w=>w.price&&(w.lvl||1)<=L+2));if(w){giveWeapon(w.id,true);toast(`Bonus prize: ${w.name}!`,220)}}
 else if(r<.55){const a=pick(ACCS.filter(a=>a.id!=='none'&&!(P.accs||[]).includes(a.id)));if(a){P.accs=[...(P.accs||[]),a.id];toast(`Bonus prize: ${a.name}! Wear it at any clothes shop.`,240)}else addMoney(1500,'Bonus prize')}
 else if(r<.7){const o=pick(OUTFITS.filter(o=>outfitOK(o)&&!(P.looks||[]).includes(o.n)&&o.p>0));if(o){P.looks=[...(P.looks||[]),o.n];toast(`Bonus prize: ${o.name}! Wear it at any clothes shop.`,240)}else addMoney(2000,'Bonus prize')}
 else if(r<.8){const t=pick(['moto','car','pickup','tuk']);const p=roadNear(P.x,P.y,300,1)||P;const v=makeVeh(t,p.x+20,p.y,P.a);v.keep=1;vehs.push(v);toast(`Bonus prize: a ${VT[t].name.toLowerCase()} parked nearby!`,240)}
 else addMoney(1000+L*250,'Bonus prize');save()}
function questTick(){if((P.lvl||1)>=7&&frame%150===0&&P.hp<100&&!P.dead)P.hp=Math.min(100,P.hp+1);
 gangTick();if(!SQ)return;SQ.t--;if(SQ.t<=0){questFail('Out of time.');return}const here=P.inV||P;if(frame%20===0)qTarget();
 if(SQ.type==='route'){const p=SQ.pts[SQ.i],r=SQ.boat?60:SQ.race?50:36;if(SQ.foot&&P.inV){if(frame%120===0)toast('On foot for this one.',90);return}if(SQ.needV&&!P.inV)return;if(SQ.boat&&!(P.inV&&VT[P.inV.type].boat))return;
  if(dist(here.x,here.y,p.x,p.y)<r){SQ.i++;tone(880,.1,'square',.04);if(SQ.photo){flash=4;toast(`Snap! ${p.n}`,100)}if(SQ.i>=SQ.pts.length){let ex=0;if(SQ.vip&&P.inV&&P.inV.hp/VT[P.inV.type].hp>.7)ex=Math.round(SQ.reward*.5);if(SQ.race){const left=SQ.t/60|0;ex+=left*20}questDone(ex);return}toast(`${SQ.lbl||'Stop'} ${SQ.i} of ${SQ.pts.length}`,80)}}
 else if(SQ.type==='collect'){for(const it of SQ.items)if(!it.got&&dist(it.x,it.y,here.x,here.y)<(P.inV?26:18)){it.got=1;tone(990,.08,'triangle',.04);const n=SQ.items.filter(i=>i.got).length;toast(`Coconut ${n} of ${SQ.items.length}`,70);if(n===SQ.items.length){questDone();return}}}
 else if(SQ.type==='chase'){const p=SQ.ped;if(!p||p.gone||!peds.includes(p)){questFail('The runner got away.');return}p.st='flee';p.t=9999;p.fx=P.x;p.fy=P.y;const d=dist(p.x,p.y,P.x,P.y);if(d>1400){questFail('The runner got away.');return}
  if(p.st==='dead'){questFail('That was a bit much. Mama Noi wanted the money, not a body.');return}if(d<20&&!P.inV){p.keep=0;p.runner=0;p.st='walk';questDone()}}
 else if(SQ.type==='repo'){const v=SQ.car;if(!v||v.wreck){questFail('The car is wrecked.');return}if(P.inV===v&&dist(v.x,v.y,SQ.dest.x,SQ.dest.y)<60&&Math.abs(v.sp)<1.5){const ok=v.hp/VT[v.type].hp;v.repo=0;v.keep=0;questDone(ok>.85?Math.round(SQ.reward*.3):0)}}
 else if(SQ.type==='gang'){if(!SQ.spawned&&dist(P.x,P.y,SQ.g.x,SQ.g.y)<500){SQ.spawned=1;for(let i=0;i<SQ.n;i++){const p=walkNear(SQ.g.x,SQ.g.y,90);SQ.peds.push(spawnGang(p.x,p.y,SQ.g,true))}toast(`The ${SQ.g.name} spot you. Here they come!`,150)}
  if(SQ.spawned&&SQ.peds.every(p=>p.st==='dead'||p.gone)){questDone()}}}
/* gangs: loiter on turf, attack when provoked or when you're a known enemy */
function gangMesh(p){const m=makeReal({f:0});addAcc(m,'bandana');if(m.userData.acc)m.userData.acc.traverse(o=>{if(o.isMesh)o.material=mat(p.gang.c,{roughness:.85})});return m}
function spawnGang(x,y,g,hot){const p=spawnPed(x,y,hot?'hostile':'loiter');p.gang=g;p.hp=3+((P.lvl||1)>>2);p.keep=1;p.cd=rnd(20,60);p.sp=.5;p.armed=Math.random()<Math.min(.5,.08*(P.lvl||1));return p}
function gangTick(){if(frame%90!==0)return;for(const g of GANGS){if(!g.x)g.x=beachX(g.y)+(g.name.includes('Jaguar')?380:260);const d=dist(P.x,P.y,g.x,g.y);const here=peds.filter(p=>p.gang===g&&p.st!=='dead');
  if(d<700&&here.length<4&&(P.lvl||1)>=3){const p=walkNear(g.x,g.y,120);spawnGang(p.x,p.y,g,(P.gh||{})[g.name]>0)}
  if(d>1600)for(const p of here)if(!SQ||!SQ.peds||!SQ.peds.includes(p)){p.keep=0;p.gone=1}}}
function gangStep(p){if(p.st==='loiter'){p.step+=.02;if(Math.random()<.01)p.a+=rnd(-1,1);if(dist(p.x,p.y,P.x,P.y)<70&&(P.gh||{})[p.gang.name]>0)p.st='hostile';return}
 const d=dist(p.x,p.y,P.x,P.y),a=Math.atan2(P.y-p.y,P.x-p.x);p.a=a;if(P.dead||P.inside){p.st='loiter';return}if(d>900){p.st='loiter';return}
 if(p.armed&&d<260&&d>40){if(--p.cd<=0){p.cd=rnd(50,90);const c=Math.cos(a+rnd(-.08,.08)),s=Math.sin(a+rnd(-.08,.08));bullets.push({x:p.x+c*10,y:p.y+s*10,vx:c*13,vy:s*13,l:40,from:'g'});tone(170,.06,'square',.04)}if(d>120){moveFoot(p,Math.cos(a)*1.4,Math.sin(a)*1.4,false);p.step+=.25}return}
 if(d>15){moveFoot(p,Math.cos(a)*(P.inV?2.4:1.9),Math.sin(a)*(P.inV?2.4:1.9),false);p.step+=.3}else if(--p.cd<=0){p.cd=rnd(35,60);p.punch=10;if(!P.inV){P.hp-=5+((P.lvl||1)>>2);shake=3;tone(90,.08,'square',.05)}}if(p.punch>0)p.punch--}
function gangHit(p){const g=p.gang;if(!g)return;P.gh=P.gh||{};P.gh[g.name]=(P.gh[g.name]||0)+1;for(const q of peds)if(q.gang===g&&q.st==='loiter'&&dist(q.x,q.y,p.x,p.y)<300)q.st='hostile'}

/* ---- minigames ---- */
const PWHEEL=[['฿100',.22,()=>addMoney(100,'Prize wheel')],['฿500',.16,()=>addMoney(500,'Prize wheel')],['Nothing! Next time.',.22,()=>toast('The wheel stops on a sad face. Next time!',140)],['฿2,000',.08,()=>addMoney(2000,'Prize wheel')],['Ammo crate',.08,()=>{const w=WPN.find(x=>x.cd&&P.own[x.id]);if(w){P.am[w.id]+=w.pick*2;toast(`Prize: ${w.pick*2} ${w.name} rounds`,150)}else giveWeapon('pistol')}],['Mystery prize',.1,givePrize],['+150 XP',.1,()=>gainXP(150,'Prize wheel')],['JACKPOT ฿20,000',.012,()=>{msg('JACKPOT',200);addMoney(20000,'Prize wheel jackpot')}],['Free motorbike',.028,()=>{const p=roadNear(P.x,P.y,300,1)||P;const v=makeVeh('moto',p.x+20,p.y,0);v.keep=1;vehs.push(v);toast('You won a motorbike! It is parked by the road.',200)}]];
function wheelMenu(s){openMenu(s.name,s.line,[['Spin · ฿200',()=>{if(!pay(200))return;spinWheel(s)}],['Leave',closeMenu]])}
function spinWheel(s){let r=Math.random()*PWHEEL.reduce((a,w)=>a+w[1],0),w=PWHEEL[0];for(const x of PWHEEL){r-=x[1];if(r<=0){w=x;break}}const el=document.createElement('div');el.className='spin';el.textContent='🎡  Spinning…';openMenu(s.name,'Round and round…',[],el);
 let n=0;const iv=setInterval(()=>{el.textContent='🎡  '+pick(PWHEEL)[0];tone(400+n*25,.03,'square',.02);if(++n>22){clearInterval(iv);el.textContent='🎡  '+w[0];w[2]();gainXP(10);setTimeout(()=>wheelMenu(s),900)}},90)}
function shellMenu(s){openMenu(s.name,s.line,[['Bet ฿300',()=>shellPlay(s,300)],['Bet ฿1,000',()=>shellPlay(s,1000)],['Leave',closeMenu]])}
function shellPlay(s,b){if(!pay(b))return;const win=Math.floor(Math.random()*3),el=document.createElement('div');el.className='spin';el.textContent='🥥  🥥  🥥   Shuffling…';const pickC=i=>{const ok=i===win&&Math.random()<.85;el.textContent=[0,1,2].map(j=>j===(ok?i:win)?'⚪':'🥥').join('  ');if(ok){addMoney(b*2,'Shell game');gainXP(15)}else toast(`Wrong cup! The ball was under cup ${win+1}.`,140);setTimeout(()=>shellMenu(s),1100)};
 openMenu(s.name,'“Where is the ball?”',[['Cup 1',()=>pickC(0)],['Cup 2',()=>pickC(1)],['Cup 3',()=>pickC(2)]],el)}
let ARM=null;function armMenu(s){openMenu(s.name,s.line,[['Wrestle for ฿500',()=>armStart(s,500,1)],['Wrestle for ฿2,000 (pro)',()=>armStart(s,2000,1.6)],['Leave',closeMenu]])}
function armStart(s,b,k){if(!pay(b))return;const el=document.createElement('div');el.className='arm';el.innerHTML='<div class="armbar"><i></i></div><div class="armt">MASH SPACE (or tap here)!</div>';el.onclick=armHit;openMenu(s.name,'3… 2… 1… PULL!',[],el);
 ARM={v:.5,k,b,s,el,iv:setInterval(()=>{if(!ARM)return;ARM.v-=.0115*ARM.k*(1-(P.str||0)*.05);el.querySelector('i').style.width=(ARM.v*100)+'%';if(ARM.v<=0||ARM.v>=1){clearInterval(ARM.iv);const w=ARM.v>=1;const A=ARM;ARM=null;if(w){addMoney(A.b*2,'Arm wrestling');gainXP(40,'Arm wrestling')}else toast('Your arm hits the table. Ouch.',140);setTimeout(()=>armMenu(A.s),1000)}},50)}}
function armHit(){if(!ARM)return;ARM.v=Math.min(1,ARM.v+.045);tone(220+ARM.v*300,.02,'square',.02)}
function scratchMenu(s){openMenu(s.name,s.line,[['Scratch card · ฿100',()=>scratch(s,100)],['Gold card · ฿1,000',()=>scratch(s,1000)],['Leave',closeMenu]])}
function scratch(s,c){if(!pay(c))return;const r=Math.random();let w=0;if(r<.01)w=c*100;else if(r<.06)w=c*10;else if(r<.2)w=c*3;else if(r<.4)w=c;const el=document.createElement('div');el.className='spin';el.textContent=w?`🎫  YOU WIN ฿${w.toLocaleString()}!`:'🎫  No luck this time.';if(w)addMoney(w,'Scratch card');openMenu(s.name,'Scratch scratch…',[['Another',()=>scratch(s,c)],['Leave',closeMenu]],el)}

/* ---- clothes shops ---- */
function clothMenu(s){RBX.forEach(rbOne);const L=P.lvl||1,have=P.looks||['Male_Adult_01'];const list=OUTFITS.filter(o=>(o.shop===s.shop||o.shop==='any'||have.includes(o.n))&&outfitOK(o));
 const opts=list.slice(0,7).map(o=>{const own=have.includes(o.n),cur=(P.look||'Male_Adult_01')===o.n;return[`${cur?'✓ ':''}${o.name} · ${own?(cur?'wearing':'owned, wear'):L<o.l?`level ${o.l}`:'฿'+o.p.toLocaleString()}`,()=>fitMenu(s,list,list.indexOf(o)),false]});
 opts.push(['Accessories…',()=>accMenu(s)],['Leave',closeMenu]);openMenu(s.name,s.line,opts)}
function accMenu(s){const L=P.lvl||1,have=P.accs||['none'];openMenu(s.name,'“Finish the look.”',[...ACCS.map(a=>{const own=a.id==='none'||have.includes(a.id),cur=(P.acc||'none')===a.id;return[`${cur?'✓ ':''}${a.name}${own?'':L<a.l?` · level ${a.l}`:` · ฿${a.p.toLocaleString()}`}`,()=>{if(!own){if(L<a.l)return;if(!pay(a.p))return;P.accs=[...have,a.id]}P.acc=a.id;if(playerMesh&&playerMesh.userData.real)addAcc(playerMesh,a.id);save();accMenu(s)},!own&&L<a.l]}).slice(0,8),['Back',()=>clothMenu(s)]])}

/* ---- black market (illicit weapons) ---- */
function bmMenu(s){const L=P.lvl||1;if(L<s.l){openMenu(s.name,'“Never seen you before. Get lost.” (Needs level '+s.l+')',[['Leave',closeMenu]]);return}if(P.wanted>0&&P.seen){toast('“Cops on you? Not here, not now.”',140);return}
 const stock=WPN.filter(w=>w.bm);openMenu(s.name,s.line,[...stock.map(w=>{const lk=L<(w.lvl||1);const own=P.own[w.id];return[lk?`${w.name} · level ${w.lvl}`:own?(w.cd?`${w.name} ammo ×${w.pick} · ฿${w.ammoP}`:`${w.name} (owned)`):`${w.name} · ฿${w.price.toLocaleString()}`,()=>{if(own){if(w.cd&&pay(w.ammoP)){P.am[w.id]=(P.am[w.id]||0)+w.pick;toast(`+${w.pick} rounds`,80);save()}return}if(pay(w.price)){giveWeapon(w.id);gainXP(25,'Black market');bmMenu(s)}},lk||(own&&!w.cd)]}).slice(0,7),['Body armour · ฿2,500 (full health)',()=>{if(pay(2500)){P.hp=100;toast('Armour on. Feeling bulletproof (you are not).',150)}}],['Leave',closeMenu]])}

/* ---- rendering for spots, quest items, quest targets ---- */
function iconTex(ic,c){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='rgba(7,8,18,.85)';g.strokeStyle=c;g.lineWidth=8;g.beginPath();g.moveTo(64,6);g.lineTo(120,50);g.lineTo(98,118);g.lineTo(30,118);g.lineTo(8,50);g.closePath();g.fill();g.stroke();g.fillStyle=c;g.font='900 64px Lato,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ic,64,70);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t}
const ICONT={};function spotSync(){if(!RB.ok)return;const cx=camera.position.x,cz=camera.position.z;
 for(const s of GSPOT){const near=Math.abs(s.x-cx)<1200&&Math.abs(s.y-cz)<1200;let m=QMESH.get(s);if(!m&&near){m=makeReal(s.av||{});const k=s.ic+s.c;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:ICONT[k]||(ICONT[k]=iconTex(s.ic,s.c)),depthTest:true,toneMapped:false}));sp.scale.set(9,9,1);sp.position.set(0,32,0);sp.userData.icon=1;m.add(sp);m.userData.icn=sp;QMESH.set(s,m);scene.add(m);s.a=Math.atan2(P.y-s.y,P.x-s.x)}
  if(!m)continue;m.visible=near;if(!near)continue;const d=dist(s.x,s.y,P.x,P.y);if(d<120)s.a+=angDiff(Math.atan2(P.y-s.y,P.x-s.x),s.a)*.05;m.position.set(s.x,hAt(s.x,s.y),s.y);m.rotation.y=-s.a;realAnim(m,SDT,d<60&&s.k==='quest'?'wave':'idle');m.userData.icn.position.y=32+Math.sin(frame*.06)*1.2;m.userData.icn.visible=!(SQ&&s.k==='quest')}
 // collectibles + quest beacon
 if(!QMESH.coco){QMESH.coco=new THREE.InstancedMesh(new THREE.SphereGeometry(3,12,9),new THREE.MeshStandardMaterial({color:'#6b4a2a',roughness:.8,emissive:'#FFB347',emissiveIntensity:.25}),12);QMESH.coco.count=0;scene.add(QMESH.coco);
  QMESH.beam=new THREE.Mesh(new THREE.CylinderGeometry(9,9,140,20,1,true),new THREE.MeshBasicMaterial({color:'#19D6F2',transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));QMESH.beam.visible=false;scene.add(QMESH.beam)}
 const cm=QMESH.coco;cm.count=0;if(SQ&&SQ.type==='collect'){const M4=new THREE.Matrix4();for(const it of SQ.items)if(!it.got){M4.makeTranslation(it.x,hAt(it.x,it.y)+3+Math.sin(frame*.08+it.x)*1,it.y);cm.setMatrixAt(cm.count++,M4)}cm.instanceMatrix.needsUpdate=true}
 const b=QMESH.beam;let t=null;if(SQ){if(SQ.type==='route')t=SQ.pts[SQ.i];else if(SQ.type==='repo')t=P.inV===SQ.car?SQ.dest:SQ.car;else if(SQ.type==='gang'&&!SQ.spawned)t=SQ.g}
 b.visible=!!t;if(t){b.position.set(t.x,(VT[(P.inV||{}).type||'car']||{}).boat?60:hAt(t.x,t.y)+70,t.y);b.material.color.set(SQ.type==='gang'?'#FF2D8D':'#19D6F2');b.material.opacity=.16+.08*Math.sin(frame*.1)}}

/* ---- first-person driving ---- */
let FPV=null;function fpvToggle(){P.fpv=!P.fpv;try{localStorage.pattzFpv=P.fpv?1:''}catch(_){}toast(P.fpv?'First-person driving ON (V to switch)':'Third-person camera (V to switch)',90)}
function fpvCam(){const v=P.inV;if(!v||!P.fpv||P.inside||CINE){if(FPV)FPV.visible=false;return false}const t=v.type,boat=VT[t].boat,bike=t==='moto'||t==='sbike'||t==='jetski';
 let seat={car:[-3,-4.2,13],police:[-3,-4.2,13.2],pickup:[-1,-4.4,14.6],bus:[12,-5.5,17],tuk:[-1,0,13.5],gtuk:[-1,0,13.5],super:[-4,-4,10.6],moto:[-2,0,14],sbike:[-2,0,13.6],jetski:[-3,0,9],boat:[-3,-3,12],cboat:[-3,-3,12]}[t]||[2,-4,12];{const em=vehMesh.get(v);if(em&&em.userData.eye)seat=em.userData.eye}
 const c=Math.cos(v.a),s=Math.sin(v.a),fx=seat[0],sd=seat[1],gy=boat?-1:(v._y!==undefined?v._y:hAt(v.x,v.y));const x=v.x+c*fx-s*sd,z=v.y+s*fx+c*sd,y=gy+seat[2];
 camera.position.set(x,y,z);const yo=clamp(angDiff(camYaw,v.a),-1.7,1.7),a=v.a+yo,pt=(camPitch-.26)*.8-.06;camera.lookAt(x+Math.cos(a)*50,y-50*Math.sin(pt)-2,z+Math.sin(a)*50);
 const m=vehMesh.get(v);if(m&&m.userData.rider)m.userData.rider.visible=false;
 if(!FPV){FPV=new THREE.Group();const dm=new THREE.MeshStandardMaterial({color:'#15161a',roughness:.7}),gm=new THREE.MeshStandardMaterial({color:'#0c0c0e',roughness:.4,metalness:.3});
  const dash=new THREE.Mesh(new THREE.BoxGeometry(14,1.6,4),dm);dash.position.set(0,-3.4,-5.5);FPV.add(dash);const wheel=new THREE.Mesh(new THREE.TorusGeometry(1.6,.22,8,24),gm);wheel.position.set(1.6,-2.6,-3.6);wheel.rotation.x=-.5;FPV.add(wheel);FPV.userData.wheel=wheel;
  const sc=document.createElement('canvas');sc.width=256;sc.height=128;FPV.userData.sc=sc;const st=new THREE.CanvasTexture(sc);st.colorSpace=THREE.SRGBColorSpace;FPV.userData.st=st;const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.2),new THREE.MeshBasicMaterial({map:st,toneMapped:false}));scr.position.set(-1.4,-2.45,-4.9);scr.rotation.x=-.35;FPV.add(scr);
  const bars=new THREE.Mesh(new THREE.BoxGeometry(5.5,.35,.35),gm);bars.position.set(0,-2.2,-3);FPV.add(bars);FPV.userData.bars=bars;camera.add(FPV);if(!camera.parent)scene.add(camera)}
 FPV.visible=true;const car=!bike&&t!=='tuk'&&t!=='gtuk';const cgi=car&&m&&m.userData.cgi;FPV.children[0].visible=(car||boat)&&!cgi;FPV.userData.wheel.visible=(car||boat)&&!cgi;FPV.userData.bars.visible=bike||t==='tuk'||t==='gtuk';FPV.userData.wheel.rotation.z=-(v.st||0)*1.2;
 if(frame%6===0){const g=FPV.userData.sc.getContext('2d');g.fillStyle='#070812';g.fillRect(0,0,256,128);g.fillStyle='#19D6F2';g.font='800 64px Roboto Condensed,sans-serif';g.textAlign='center';g.fillText(`${Math.abs(v.sp*20)|0}`,128,78);g.fillStyle='#FF2D8D';g.font='700 22px Lato,sans-serif';g.fillText('KM/H',128,110);FPV.userData.st.needsUpdate=true}
 camera.fov+=(72-camera.fov)*.1;camera.updateProjectionMatrix();return true}

