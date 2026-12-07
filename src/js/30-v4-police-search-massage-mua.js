/* ================= v4: police search, massage, muay thai, money, weapons, substances ================= */
function los(x0,y0,x1,y1){const d=dist(x0,y0,x1,y1),n=Math.ceil(d/16);for(let i=1;i<n;i++){const t=i/n;if(tileAt(x0+(x1-x0)*t,y0+(y1-y0)*t)===BLD)return false}return true}
function roadNear(x,y,r,closest){const c=[];let best=null,bd=1e9;const scan=pts=>{for(const p of pts){const d=dist(p[0],p[1],x,y);if(d<r){c.push(p);if(d<bd){bd=d;best=p}}}};for(const e of edges)scan(e.pts);for(const q of rasters)if(q.t===ROAD)scan(q.pts);if(!c.length)return null;const p=closest?best:pick(c);return{x:p[0],y:p[1]}}
const zoneR=()=>300+Math.ceil(P.wanted)*110;
function bribeMenu(){const c=Math.ceil(P.wanted)*400;openMenu('Police officer','“You have problem, sir. Big problem… or maybe small problem?”',[[`Pay ฿${c} tea money`,()=>{if(pay(c)){closeMenu();P.wanted=0;P.ls=null;P.bust=0;toast('The officer pockets the cash and strolls off, whistling.',200)}}],['Refuse',closeMenu]])}
function stashMenu(name){if(P.wanted>0&&P.seen){toast('Not with the police watching! They would find your stash.',150);return}const S=P.stash,ws=WPN.filter(w=>S.own[w.id]).map(w=>w.name+(w.cd?` (${S.am[w.id]||0})`:'')).join(', ')||'none',carry=WPN.some(w=>w.id!=='fists'&&P.own[w.id]);
 openMenu(name,`Stash: ฿${S.money.toLocaleString()} · weapons: ${ws}. One shared stash, open at every safe house. It survives getting busted or wasted.`,[
 [`Stash all your cash (฿${P.money.toLocaleString()})`,()=>{S.money+=P.money;P.money=0;save();tone(660,.08,'triangle',.04);stashMenu(name)},P.money<=0],
 ['Stash ฿1,000',()=>{P.money-=1000;S.money+=1000;save();stashMenu(name)},P.money<1000],
 [`Take all stashed cash (฿${S.money.toLocaleString()})`,()=>{P.money+=S.money;S.money=0;save();tone(880,.08,'triangle',.04);stashMenu(name)},S.money<=0],
 ['Take ฿1,000',()=>{const n=Math.min(1000,S.money);S.money-=n;P.money+=n;save();stashMenu(name)},S.money<=0],
 ['Stash all weapons and ammo',()=>{for(const w of WPN){if(w.id==='fists'||!P.own[w.id])continue;S.own[w.id]=1;S.am[w.id]=(S.am[w.id]||0)+(P.am[w.id]||0);delete P.own[w.id];P.am[w.id]=0}P.wp=0;P.gun=0;save();stashMenu(name)},!carry],
 ['Take all stashed weapons',()=>{for(const id in S.own){P.own[id]=1;P.am[id]=(P.am[id]||0)+(S.am[id]||0)}S.own={};S.am={};save();stashMenu(name)},!Object.keys(S.own).length],
 [`Rest until healed · free`,()=>{closeMenu();fade(()=>{P.hp=100;P.drunk=0;clock+=120;toast('You sleep it off. Two hours later you feel fine.',180)})},P.hp>=100&&!(P.drunk>1)],
 ['Leave',closeMenu]])}
function fade(fn){let d=$('fade');if(!d){d=document.createElement('div');d.id='fade';d.style.cssText='position:fixed;inset:0;background:#000;opacity:0;transition:opacity .5s;pointer-events:none;z-index:60';document.body.appendChild(d)}d.style.opacity=1;setTimeout(()=>{fn();d.style.opacity=0},650)}

/* ---------- weapons ---------- */
const WPN=[{id:'fists',name:'Fists'},{id:'bat',name:'Baseball bat',price:800},{id:'knife',name:'Butterfly knife',melee:1,md:1.7,price:700,bm:1,lvl:2},{id:'machete',name:'Machete',melee:1,md:3.2,price:2600,bm:1,lvl:4},
 {id:'pistol',name:'Pistol',cd:14,sp:15,l:40,spread:.02,n:1,dmg:2,pick:24,price:5000,ammoP:300,bm:1,lvl:2},{id:'revolver',name:'.357 Revolver',cd:30,sp:17,l:46,spread:.012,n:1,dmg:4,pick:18,price:7500,ammoP:450,bm:1,lvl:3},
 {id:'smg',name:'SMG',cd:5,sp:15,l:36,spread:.09,n:1,dmg:1,pick:60,price:12000,ammoP:500,bm:1,lvl:6},
 {id:'shotgun',name:'Shotgun',cd:42,sp:14,l:20,spread:.22,n:6,dmg:2,pick:12,price:15000,ammoP:500,bm:1,lvl:6},
 {id:'rifle',name:'Assault rifle',cd:8,sp:18,l:52,spread:.04,n:1,dmg:3,pick:45,price:30000,ammoP:800,bm:1,lvl:10},{id:'sniper',name:'Sniper rifle',cd:70,sp:28,l:90,spread:.002,n:1,dmg:9,pick:10,price:45000,ammoP:1500,bm:1,lvl:14},{id:'lmg',name:'Light machine gun',cd:3,sp:17,l:48,spread:.08,n:1,dmg:2,pick:150,price:80000,ammoP:2500,bm:1,lvl:14},
 {id:'minigun',name:'Minigun',cd:2,sp:17,l:44,spread:.13,n:1,dmg:2,pick:400}];
function giveWeapon(id,quiet){const w=WPN.find(x=>x.id===id);const had=P.own[id];P.own[id]=1;if(w.cd)P.am[id]=(P.am[id]||0)+w.pick;if(!had){P.wp=WPN.indexOf(w);P.gun=WPN[P.wp].cd?1:0}if(!quiet)toast(had?`+${w.pick} ${w.name} ammo`:`${w.name}! Q to switch weapons.`,had?80:200);save()}
function gunShop(){if(P.wanted>0){toast('“Come back when the police are not after you.”',140);return}
 openMenu('Uncle Somchai’s Sporting Goods','“Hunting supplies. For hunting. Strictly for hunting.”',[...WPN.filter(w=>w.price).map(w=>[P.own[w.id]?(w.cd?`${w.name} ammo ×${w.pick} · ฿${w.ammoP}`:`${w.name} (owned)`):`${w.name} · ฿${w.price.toLocaleString()}`,()=>{if(P.own[w.id]){if(w.cd&&pay(w.ammoP)){P.am[w.id]+=w.pick;save();gunShop()}}else if(pay(w.price)){giveWeapon(w.id);gunShop()}},P.own[w.id]&&!w.cd]),['Leave',closeMenu]])}

/* ---------- money ---------- */
const BIZ={seven:[40000,400],casino:[500000,5000],club:[80000,1000],beer:[20000,250],massage:[30000,350],muay:[45000,500],gogo:[60000,800]};
const vKey=v=>v.type+':'+v.name;
function bizOpt(v){const b=BIZ[v.type],own=P.owned.includes(vKey(v));return[own?`You own this place · earns ฿${b[1]}/hour`:`Buy the business · ฿${b[0].toLocaleString()} · earns ฿${b[1]}/hour`,()=>{if(pay(b[0])){P.owned.push(vKey(v));save();closeMenu();msg('NEW BUSINESS',150);toast(`You own ${v.name}! It pays ฿${b[1]} every in-game hour, wherever you are.`,280)}},own]}
const income=()=>P.owned.reduce((s,k)=>s+(BIZ[k.split(':')[0]]||[0,0])[1],0);
function lottery(){if(!pay(100))return;const r=Math.random();if(r<.01){addMoney(10000,'LOTTERY JACKPOT!');msg('JACKPOT!',160)}else if(r<.135)addMoney(500,'Lottery win');else toast('No luck. “Next time, next time!”',110)}
function fareK(){const t=P.inV&&P.inV.type;return t==='tuk'||t==='gtuk'?1.3:t==='moto'?.8:t==='car'||t==='super'?1.1:1}
function toggleDuty(){if(P.duty){P.duty=false;if(M&&M.type==='fare')endMission('Off duty.');else toast('Off duty.',80);return}const v=P.inV;
 if(!v||!['tuk','moto','car','gtuk','super','sbike','pickup'].includes(v.type)){toast('Taxi duty: get in a tuk-tuk, motorbike or car first, then press T.',150);return}
 if(M&&M.type!=='fare'){toast('Finish your current job first.',100);return}P.duty=true;toast(`On duty as a ${v.type==='moto'||v.type==='sbike'?'motorbike taxi':v.type.includes('tuk')?'tuk-tuk driver':'taxi driver'}. Pick up your first fare! (T to stop)`,170);if(!M)startFare()}
const RACE=[[SUK,N.D2.y],[N.C2.x,N.C2.y],[N.B2.x,N.B2.y],[N.B1.x,N.B1.y],[N.C1.x,N.C1.y],[N.D1.x,N.D1.y],[SUK,N.D2.y-200]];
const RACE_T=(()=>{let L=dist(SUK,N.D1.y+260,RACE[0][0],RACE[0][1]);for(let i=1;i<RACE.length;i++)L+=dist(RACE[i-1][0],RACE[i-1][1],RACE[i][0],RACE[i][1]);return L/4.4|0})();
function showroom(){openMenu('Siam Supercars','“Only the finest. Cash only, no questions.”',[['Raijin 1000 superbike · ฿60,000',()=>buyRide('sbike',60000)],['Vayu GT supercar · ฿150,000',()=>buyRide('super',150000)],['Leave',closeMenu]])}
function buyRide(t,c){if(!pay(c))return;closeMenu();const m=markers.find(x=>x.id==='show'),p=roadNear(m.x,m.y,200)||m;const v=makeVeh(t,p.x+20,p.y+20,0);v.keep=1;vehs.push(v);msg('DELIVERED',120);toast(`Your ${VT[t].name} is parked right next to the showroom.`,200)}

/* ---------- venue extras: massage, muay thai, cannabis, kratom, dealers ---------- */
const FIGHT_N=['Petchdam Lukjao','Kongthai Sor Wichai','Saeksan Noi','Rittidet Kiatmoo','Phetmorakot Jr','Yodkhun Sitmonchai','Thongchai “Hurricane”','Nakrob Lookdoi'];
const OPP=[{n:'“Kid” Kiattisak',fee:200,prize:600,hp:60,dmg:7,spd:1.3},{n:'Somrak “The Elbow”',fee:400,prize:1500,hp:100,dmg:10,spd:1.6},{n:'Yodsanan “Iron Shin”',fee:800,prize:4000,hp:150,dmg:13,spd:1.9}];
const VCOL={seven:'#ff8c1a',casino:'#ffd700',club:'#b07cff',gogo:'#ff4fd8',beer:'#ffd166',massage:'#7dff6a',muay:'#ff5c5c',weed:'#39ff7a',kratom:'#d4b25a'};
const VLABEL={seven:'Convenience store · open 24 hours',casino:'Casino',club:'Nightclub',gogo:'Gogo bar',beer:'Beer bar',massage:'Massage parlour',muay:'Muay Thai stadium'};
const CALLS={seven:['*Ding dong!* “Sawasdee ka!”','*Ding dong!*'],club:['Party tonight! Best DJ in Pattaya!','Free shot before midnight!','Come dance! Ladies free, you pay ha ha!'],casino:['Feeling lucky tonight, sir?','Welcome! The tables are hot tonight!','Jackpot is very big! Come play!'],massage:['Massage, sir? Very good massage!','Foot massage ฿250! You walk too much!','Thai massage! Make you strong!','Sabai sabai! Come relax!'],muay:['Fight tonight! Muay Thai!','Big fight! Place your bets!','Ringside! Come watch!','You want to fight? Ha ha!'],weed:['Cannabis! Legal, local, very good!','Pre-roll ฿150! Come try!','Sativa, indica, hash! Welcome!'],kratom:['Kratom tea! Fresh leaf!','Kratom! Make you strong, work all day!'],dealer:['Psst. You want something special?','Hey friend… mushrooms? Something stronger?']};
const SPOTS={seven:[[11,12,8]],casino:[[14,-9,2],[14,9,2],[20,-26,0]],club:[[13,-17,2],[13,17,2],[18,-24,0],[19,-28,0],[18,26,0]],gogo:[[12,-26,0],[12,26,0],[17,-36,0],[9,15,2]],beer:[[17,-18,1],[19,10,0]],massage:[[9,-11,1],[9,5,1],[16,-21,0]],muay:[[14,-26,4],[14,26,2]],weed:[[14,-6,5]],kratom:[[7,0,6]],dealer:[[8,0,7]]};
const SKN=['#f1c9a5','#e3b48c','#d9a37a','#c99068'];
function makeMasseuse(){return makePerson(pick(['#2e7d32','#b5651d','#7b3fa0','#c0392b','#1f6f8b']),pick(SKN),'#2a2a2a',false,false,{hair:pick([1,3]),noDress:1,shorts:false,earrings:Math.random()<.5})}
function makeFighter(c){const sk=pick(['#d9a37a','#c99068','#b9825a']);return makePerson(sk,sk,c,false,false,{noDress:1,hair:0,shorts:true})}
function extPerson(v,s){const k=s[2];
 if(k===2)return makePerson('#151515','#b9825a','#151515',false,false,{hair:0,noDress:1,tie:true,shorts:false});
 if(v.type==='massage')return makeMasseuse();if(k===4)return makeFighter(pick(['#c0392b','#1f4fd1']));
 if(k===5)return makePerson('#2e7d32',pick(SKIN),'#222222',true,false,{noDress:1,hair:pick([0,2])});
 if(k===6)return makePerson(pick(['#d35400','#8e44ad','#16a085']),'#b9825a','#5a3a24',false,false,{hair:1,noDress:1,shorts:false});
 if(k===8)return makePerson(pick(SHIRT),pick(SKIN),pick(PANTS),Math.random()<.15,false,{});
 if(k===7)return makePerson('#1c1c1c','#b9825a','#2b3a55',false,true,{noDress:1,hair:0,shorts:false});
 return makeLady(v.type==='gogo'?pick(['bikini','sequin','sequin']):pick(['dress','top','dress']))}
function guard(m,t,punch){const u=m.userData;if(u.real){m.position.y+=Math.abs(Math.sin(t*.12))*.8;return rPose(m,'guard',t,punch)}u.aL.rotation.z=1.25;u.aR.rotation.z=1.25;u.eL.rotation.z=1.9;u.eR.rotation.z=1.9;u.aL.rotation.x=.25;u.aR.rotation.x=-.25;m.position.y+=Math.abs(Math.sin(t*.12))*.8;
 if(punch>0){u.aR.rotation.z=1.55;u.eR.rotation.z=.15}else if(punch<0){u.aR.rotation.z=2.7;u.eR.rotation.z=1.6;u.aL.rotation.z=1.6}}
function shopOpen(v){if(v.type==='weed')weedMenu(v);else if(v.type==='kratom')kratomMenu(v);else dealerMenu(v)}
function weedMenu(v){openMenu(v.name,'“Sawasdee! Sativa, indica, pre-rolls. All legal, all local.”',[['Pre-roll joint · ฿150',()=>buyUse('weed',150)],['Space cookie · ฿250',()=>buyUse('cookie',250)],['Hash · ฿400',()=>buyUse('hash',400)],['Lottery ticket · ฿100',lottery],['Leave',closeMenu]])}
function kratomMenu(){openMenu('Kratom stall','“Kratom tea! Fresh leaf! Make you strong, work all day!”',[['Iced kratom tea · ฿40',()=>buyUse('kratom',40)],['Bag of leaves to chew · ฿20',()=>buyUse('kratomL',20)],['Leave',closeMenu]])}
function dealerMenu(v){openMenu(v.name,'“Psst. Quick, quick. Police everywhere.”',[['Magic mushroom shake · ฿600',()=>buyUse('shroom',600,1)],['Ice · ฿1,000',()=>buyUse('ice',1000,1)],['Walk away',closeMenu]])}
const DRUG={weed:{k:'weed',t:3600,say:'You light up. Everything slows down and gets… interesting.'},cookie:{k:'weed',t:6000,say:'The cookie tastes totally normal. For now.'},hash:{k:'hash',t:4800,say:'Heavy hash. Your eyelids weigh a tonne.'},
 kratom:{k:'kratom',t:3600,say:'Bitter tea. You feel alert, strong and ready to work.'},kratomL:{k:'kratom',t:2000,say:'You chew the leaves like a local. Energy up.'},
 shroom:{k:'shroom',t:5400,say:'The shake kicks in. The colours start to breathe.'},ice:{k:'ice',t:3000,say:'Your heart is pounding. You feel unstoppable. This will not end well.'}};
function buyUse(id,c,illegal){if(!pay(c))return;closeMenu();const d=DRUG[id];
 if(illegal&&nearCop(450)&&Math.random()<.6){addWanted(2);toast('A cop saw the deal go down!',150)}
 P.fx[d.k]=Math.min((P.fx[d.k]||0)+d.t,d.t*2.2);if(d.k==='ice')P.fx.crash=0;toast(d.say,200);tone(330,.3,'sine',.04)}
function stepFx(){const f=P.fx;if(f.glow>0&&frame%40===0&&P.hp<100&&!P.dead)P.hp=Math.min(100,P.hp+1);for(const k in f)if(f[k]>0){f[k]--;if(k==='ice'&&f[k]===0){f.crash=1800;toast('The ice wears off. Everything hurts. The comedown is brutal.',220)}}
 if(f.crash>0)P.hp=Math.max(25,P.hp-.012);if((f.kratom>0||f.weed>0||f.hash>0)&&P.hp<100)P.hp=Math.min(100,P.hp+.012);if(f.ice>0&&P.hp<100)P.hp+=.02}
const spdK=()=>{const f=P.fx;return(f.glow>0?1.1:1)*(f.ice>0?1.5:f.kratom>0?1.22:1)*(f.hash>0||f.weed>0?.9:1)*(f.crash>0?.8:1)};
function fxName(){const f=P.fx;return[f.shroom>0&&'Tripping',f.ice>0&&'Wired',f.crash>0&&'Comedown',f.hash>0?'Very stoned':f.weed>0&&'Stoned',f.kratom>0&&'Kratom buzz'].filter(Boolean).join(' · ')}
function tripFx(){const f=P.fx,t=frame;let fl='';
 if(f.shroom>0)fl+=`hue-rotate(${(t*1.2)%360|0}deg) saturate(2.3) `;
 if(f.weed>0||f.hash>0)fl+=`saturate(${f.hash>0?1.6:1.35}) contrast(1.06) `+(f.hash>0?'blur(0.8px) ':'');
 if(f.ice>0)fl+=`contrast(1.45) saturate(1.3) brightness(${(1+Math.sin(t*.4)*.07).toFixed(2)}) `;
 if(f.kratom>0)fl+='contrast(1.12) sepia(.18) ';if(f.crash>0)fl+='grayscale(.65) brightness(.82) ';
 if(fl!==cv._fl){cv.style.filter=fl;cv._fl=fl}
 let o=$('trip');if(!o){o=document.createElement('div');o.id='trip';o.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;mix-blend-mode:screen;opacity:0';document.body.appendChild(o)}
 let bg='',op=0;
 if(f.shroom>0){bg=`conic-gradient(from ${t%360}deg at 50% 50%,#ff0080,#ffd000,#00ff9d,#00b3ff,#c000ff,#ff0080)`;op=.18+Math.sin(t*.03)*.06}
 else if(f.ice>0){const b=Math.pow(Math.max(0,Math.sin(t*.32)),8);bg='radial-gradient(ellipse at center,transparent 45%,#ff1030 100%)';op=.25+b*.45}
 else if(f.hash>0||f.weed>0){bg='radial-gradient(ellipse at center,transparent 40%,#3dff6a 120%)';op=.22+Math.sin(t*.02)*.05}
 else if(f.kratom>0){bg='radial-gradient(ellipse at center,transparent 55%,#ffb347 130%)';op=.12}
 if(o._bg!==bg){o.style.background=bg;o._bg=bg}o.style.opacity=op.toFixed(3);
 const fl2=$('flash2');if(fl2&&fl2._on){fl2._on--;fl2.style.opacity=fl2._on?.16:0}}

/* ---------- interior menus ---------- */
function massageMenu(){const v=P.inside;openMenu(`${v.name} · reception`,pick(['“Massage, sir? You look very tired.”','“Welcome ka. Which massage you like?”','“Sabai sabai. You choose.”']),[
 ['Foot massage · ฿250 · heal 40',()=>doMassage(250,'foot')],['Thai massage · ฿350 · full heal, sober up a bit',()=>doMassage(350,'thai')],['Oil massage · ฿500 · full heal, fully sober and clear-headed',()=>doMassage(500,'oil')],
 ['Lottery ticket · ฿100',lottery],bizOpt(v),['Never mind',closeMenu]])}
function doMassage(c,k){if(!pay(c))return;closeMenu();fade(()=>{P.hp=k==='foot'?Math.min(100,P.hp+40):100;if(k==='thai')P.drunk=Math.max(0,(P.drunk||0)-2);if(k==='oil'){P.drunk=0;P.fx={}}clock+=60;
 toast(k==='foot'?'An hour later your feet feel brand new.':k==='thai'?'You got folded like a pretzel. You feel amazing.':'An hour of bliss. You walk out a new man.',200);tone(523,.4,'sine',.03)})}
function betMenu(){if(IN.bout){toast('Fight in progress! Watch the ring.',90);return}if(P.fight)return;const pr=rnd(.3,.7),oR=+(0.9/pr).toFixed(1),oB=+(0.9/(1-pr)).toFixed(1),[a,b]=FIGHT_N.slice().sort(()=>Math.random()-.5);
 const go=(side,st)=>{if(pay(st)){closeMenu();IN.bout={t:0,dur:600,winR:Math.random()<pr,side,stake:st,odds:side==='R'?oR:oB,hR:100,hB:100,a,b};toast(`Seconds out! ${a} in red vs ${b} in blue.`,160);tone(880,.5,'triangle',.05)}};
 openMenu(`${P.inside.name} · bookie`,`“Tonight: ${a} in red, ${b} in blue. You bet?”`,[[`฿500 on red · pays ${oR}×`,()=>go('R',500)],[`฿500 on blue · pays ${oB}×`,()=>go('B',500)],[`฿2,000 on red · pays ${oR}×`,()=>go('R',2000)],[`฿2,000 on blue · pays ${oB}×`,()=>go('B',2000)],['Lottery ticket · ฿100',lottery],bizOpt(P.inside),['Leave',closeMenu]])}
function stepBout(){const b=IN.bout;if(!b)return;const fr=IN.npcs.find(n=>n.role==='fighterR'),fb=IN.npcs.find(n=>n.role==='fighterB');if(!fr||!fb){IN.bout=null;return}
 if(b.done){if(--b.done<=0){fr.down=fb.down=0;for(const n of[fr,fb]){n.x=n.x0;n.z=n.z0;n.a=n.a0;n.m.visible=true}IN.bout=null;P.obj=null}return}
 b.t++;const R=IN.R,cx=R.ox+20,cz=R.oz,ang=b.t*.012,gap=13+Math.sin(b.t*.05)*4;fr.x=cx-Math.cos(ang)*gap;fr.z=cz-Math.sin(ang)*gap;fb.x=cx+Math.cos(ang)*gap;fb.z=cz+Math.sin(ang)*gap;fr.a=Math.atan2(fb.z-fr.z,fb.x-fr.x);fb.a=fr.a+Math.PI;
 if(b.t%22===0){const rHit=Math.random()<(b.winR?.62:.38),k=rHit?'hB':'hR',winSide=b.winR?'hR':'hB';b[k]=Math.max(k===winSide?8:0,b[k]-rnd(4,10));(rHit?fr:fb).punch=10;tone(110,.05,'square',.04);for(const n of IN.npcs)if(n.role==='crowd')n.cheer=40}
 P.obj=`RED ${b.a}: ${b.hR|0}   ·   BLUE ${b.b}: ${b.hB|0}   ·   your ฿${b.stake.toLocaleString()} on ${b.side==='R'?'red':'blue'}`;
 const lose=b.winR?'hB':'hR';if(b[lose]<=0||b.t>=b.dur){const won=(b.side==='R')===b.winR,wn=b.winR?b.a:b.b;(b.winR?fb:fr).down=1;b.done=200;for(const n of IN.npcs)if(n.role==='crowd')n.cheer=200;
  msg(b[lose]<=0?'KNOCKOUT!':'DECISION',120);if(won)addMoney(Math.round(b.stake*b.odds),`${wn} wins! Bet paid`);else toast(`${wn} wins. Your ticket is worthless.`,180)}}
function fightMenu(){if(IN.bout){toast('Wait for this bout to finish.',90);return}const s=P.str||0;
 openMenu(`${P.inside.name} · fight card`,`Strength ${'★'.repeat(s)}${'☆'.repeat(5-s)} (train on the bags to hit harder) · Health ${P.hp|0}`,[...OPP.map((o,i)=>[`vs ${o.n} · entry ฿${o.fee} · purse ฿${o.prize.toLocaleString()}`,()=>{if(P.hp<50){toast('You are too beaten up. Get a massage first.',150);return}if(pay(o.fee)){closeMenu();startFight(i)}}]),['Not tonight',closeMenu]])}
function startFight(i){const R=IN.R,o=OPP[i],n=IN.npcs.find(x=>x.role==='fighterB'),r=IN.npcs.find(x=>x.role==='fighterR');r.m.visible=false;n.x=R.ox+45;n.z=R.oz;n.down=0;
 P.fight={o,n,hp:o.hp,t:90*60,cd:70,wind:0};P.x=R.ox-5;P.y=R.oz;P.fy=10.6;camYaw=0;msg('FIGHT!',90);tone(880,.6,'triangle',.05);toast(`vs ${o.n}. Space or click to strike. When he winds up, step away!`,220)}
function stepFight(){const F=P.fight,R=IN.R,n=F.n,cx=R.ox+20,cz=R.oz,L=36;
 const up=K.KeyW,dn=K.KeyS,lf=K.KeyA,rt=K.KeyD;let fw=(up?1:0)-(dn?1:0),sd=(rt?1:0)-(lf?1:0);if(J.on){fw=-J.y;sd=J.x;if(Math.hypot(fw,sd)<.2)fw=sd=0}
 const cy=Math.cos(camYaw),sy=Math.sin(camYaw);let mx=cy*fw-sy*sd,my=sy*fw+cy*sd;const l=Math.hypot(mx,my);P.moving=l>0;if(l>0){mx/=l;my/=l;const sp=2.3*Math.min(1.25,spdK());P.x=clamp(P.x+mx*sp,cx-L,cx+L);P.y=clamp(P.y+my*sp,cz-L,cz+L);P.step+=sp*.16}
 const d=dist(P.x,P.y,n.x,n.z);P.a=Math.atan2(n.z-P.y,n.x-P.x);if(P.cd>0)P.cd--;if(P.punch>0)P.punch--;
 if((K.Space||K.Mouse)&&P.cd<=0){P.cd=20;P.punch=10;tone(140,.05,'triangle',.05);if(d<19){F.hp-=9+3*(P.str||0)+(P.fx.ice>0?4:0)+rnd(-2,2);tone(90,.08,'square',.05);for(const c of IN.npcs)if(c.role==='crowd')c.cheer=50;if(F.wind>0&&Math.random()<.4){F.wind=0;F.cd=55}}}
 const ad=Math.atan2(P.y-n.z,P.x-n.x);n.a=ad;
 if(F.wind>0){if(--F.wind===0){n.punch=10;tone(160,.06,'square',.04);if(d<20){P.hp-=F.o.dmg+rnd(-2,2);shake=4;tone(70,.14,'sawtooth',.05)}F.cd=rnd(40,80)/F.o.spd*1.5}}
 else{if(d>15){n.x+=Math.cos(ad)*F.o.spd;n.z+=Math.sin(ad)*F.o.spd}else if(d<11){n.x-=Math.cos(ad)*.8;n.z-=Math.sin(ad)*.8}if(--F.cd<=0&&d<26)F.wind=Math.round(34/F.o.spd*1.5)}
 n.x=clamp(n.x,cx-L,cx+L);n.z=clamp(n.z,cz-L,cz+L);n.wind=F.wind>0;F.t--;
 P.obj=`${F.o.n}  ${'█'.repeat(Math.max(0,Math.ceil(F.hp/F.o.hp*10)))}${'░'.repeat(10-Math.max(0,Math.ceil(F.hp/F.o.hp*10)))}   ·   You ${P.hp|0}   ·   ${Math.max(0,F.t/60|0)}s`;
 P.hint=F.wind>0?'HE IS WINDING UP. STEP AWAY!':'Space / click: strike';
 if(F.hp<=0)endFight('win');else if(P.hp<=12)endFight('ko');else if(F.t<=0)endFight(F.hp/F.o.hp<P.hp/100?'win':'lose')}
function endFight(r){const F=P.fight,R=IN.R,n=F.n;P.fight=null;P.obj=null;P.fy=0;P.x=R.ox-42;P.y=R.oz;
 if(r==='win'){n.down=1;addMoney(F.o.prize,'Fight purse');msg('VICTORY',150);for(const c of IN.npcs)if(c.role==='crowd')c.cheer=300}
 else{msg(r==='ko'?'KNOCKED OUT':'LOST ON POINTS',150);if(r==='ko')P.hp=20;toast(r==='ko'?'You wake up outside the ropes. The crowd is still laughing.':'The judges give it to him. Train harder.',200)}
 IN.bout={done:220};}
let TRAIN=null;
function startTrain(){if((P.str||0)>=5){toast('You kick like a truck already. Strength maxed.',140);return}if(!pay(200))return;const c=document.createElement('canvas');c.width=420;c.height=90;c.className='game';c.onclick=trainHit;
 TRAIN={cv:c,t:0,n:0,hits:0,z0:.3+Math.random()*.4,zw:.17,res:''};openMenu('Heavy bag training','Kick when the marker is in the red zone. Land 5 of 6 clean kicks to get stronger. Space, click or Kick.',[['Kick',trainHit],['Stop',closeMenu]],c);POOL=null;trainTick()}
function trainTick(){if(!TRAIN||!menuOpen)return;TRAIN.t+=.025+TRAIN.n*.004;const g=TRAIN.cv.getContext('2d'),x=Math.sin(TRAIN.t*2.4)*.5+.5;g.fillStyle='#2b1d1d';g.fillRect(0,0,420,90);g.fillStyle='#e63946';g.fillRect(TRAIN.z0*420,20,TRAIN.zw*420,50);g.fillStyle='#fff';g.fillRect(x*420-3,10,6,70);g.fillStyle='#ffd166';g.font='700 18px Arial';g.fillText(`Kicks ${TRAIN.n}/6   Clean ${TRAIN.hits}   ${TRAIN.res}`,10,86);requestAnimationFrame(trainTick)}
function trainHit(){if(!TRAIN||TRAIN.n>=6)return;const x=Math.sin(TRAIN.t*2.4)*.5+.5,hit=x>=TRAIN.z0&&x<=TRAIN.z0+TRAIN.zw;TRAIN.n++;if(hit)TRAIN.hits++;TRAIN.res=hit?'THWACK!':'Whiff';tone(hit?90:200,.08,'square',.05);TRAIN.z0=.1+Math.random()*.7;
 if(TRAIN.n>=6){const ok=TRAIN.hits>=5;if(ok){P.str=(P.str||0)+1;save()}$('ml').textContent=ok?`The trainer nods. Strength ${P.str}/5. You hit harder now.`:`${TRAIN.hits}/6 clean. The trainer shakes his head: “Again!”`;menuOpts=[['Train again · ฿200',startTrain],['Done',closeMenu]];renderOpts()}}

/* ---------- rare rides ---------- */
function placeRare(){const put=(t,x,y,a=0)=>{const v=makeVeh(t,x,y,a);v.keep=1;v.hidden=1;vehs.push(v)};
 const r1=roadNear(beachX(9000)+1260,9000,300,1)||{x:beachX(9000)+1200,y:9000};put('super',r1.x,r1.y,0);
 const r2=roadNear((thirdX(6000)+SUK)/2,6000,400,1)||{x:SUK-200,y:6000};put('sbike',r2.x,r2.y+14,Math.PI/2);
 const r3=roadNear(KL.cx,KL.cy+KL.ry,400,1);if(r3)put('gtuk',r3.x,r3.y,0);
 const I=islands[islands.length-1];let bx=I.cx,by=I.cy+I.ry+80;if(tileAt(bx,by)!==SEA){bx=coastX(7000)-500;by=7000}put('cboat',bx,by,0)}

let beatT=null;
const VEN={el:null};function venTrack(type){const L=RTRK.list;if(!L)return false;const pool=type==='club'||type==='gogo'?(L['103.5 FM']||[]):type==='seven'||type==='massage'||type==='spa'?(L['90.75 FM']||[]):[...(L['91.75 FM']||[]),...(L['90.75 FM']||[])];if(!pool.length)return false;
 if(!VEN.el){VEN.el=new Audio();VEN.el.onended=()=>{if(P.inside)venTrack(VEN.type)}}VEN.type=type;const f=pick(pool);VEN.el.src='music/'+(f.file||f);VEN.el.volume=type==='club'?.75:.5;const pr=VEN.el.play();if(pr&&pr.catch)pr.catch(()=>{});return true}
function startMusic(type){stopMusic();if(venTrack(type))return;let s=0;const club=type==='club',gogo=type==='gogo'||club,nt=[220,262,294,330,392,440];beatT=setInterval(()=>{if(paused||!started)return;
 if(gogo){if(s%2===0)tone(58,.2,'sine',.1);if(s%2===1)tone(7000,.025,'square',.005);if(s%4===2)tone(116,.12,'sawtooth',.018);if(s%8===0)tone(nt[(s>>3)%6]*2,.25,'triangle',.014)}
 else{if(s%3===0)tone(nt[(Math.random()*6)|0]*2,.28,'triangle',.018);if(s%6===0)tone(98,.25,'sine',.05)}if(club&&s%4===0)tone(4200,.04,'square',.006);if(club&&IN&&IN.drop>0&&s%2===0)tone(41,.25,'sawtooth',.05);s++},club?195:gogo?240:210)}
function stopMusic(){if(beatT)clearInterval(beatT);beatT=null;if(VEN.el)VEN.el.pause()}

