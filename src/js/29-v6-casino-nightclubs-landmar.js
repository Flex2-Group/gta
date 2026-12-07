/* ================= v6: casino, nightclubs, landmarks ================= */
let CAS=null,DANCE=null;
const SYM=['🍒','🍋','🔔','⭐','💎','7'],SPAY={'7':50,'💎':25,'⭐':12,'🔔':8,'🍋':5,'🍒':3};
function canvasGame(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;c.className='game';return c}
function slotsMenu(bet){bet=bet||100;const c=canvasGame(420,170);CAS={k:'slots',cv:c,reels:[5,5,5],spin:0,bet,res:''};
 openMenu('Lucky Dragon slots','Three of a kind pays big: 7-7-7 pays 50×. Two cherries gives your bet back.',[[`Spin · ฿${bet}`,slotSpin],[bet===100?'Switch to ฿500 spins':'Switch to ฿100 spins',()=>slotsMenu(bet===100?500:100)],['Leave',closeMenu]],c);slotDraw()}
function slotDraw(){if(!CAS||CAS.k!=='slots')return;const g=CAS.cv.getContext('2d');g.fillStyle='#2a0a0a';g.fillRect(0,0,420,170);
 for(let i=0;i<3;i++){g.fillStyle='#fff8e7';g.fillRect(20+i*135,16,110,110);g.font='64px serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#c0392b';g.fillText(SYM[CAS.reels[i]],75+i*135,74)}
 g.textBaseline='alphabetic';g.fillStyle='#ffd166';g.font='700 18px Arial';g.textAlign='left';g.fillText(CAS.res||`฿${CAS.bet} a spin`,20,156)}
function slotSpin(){const me=CAS;if(!me||me.k!=='slots'||me.spin)return;if(!pay(me.bet))return;const w=[0,0,0,1,1,1,2,2,3,3,4,5];const res=[pick(w),pick(w),pick(w)];if(Math.random()<.035)res[1]=res[2]=res[0];
 me.spin=1;me.res='Spinning…';let n=0;const tick=()=>{if(CAS!==me)return;n++;for(let i=0;i<3;i++)me.reels[i]=n<10+i*6?(Math.random()*6)|0:res[i];if(n%2)tone(500+n*15,.03,'square',.015);slotDraw();
  if(n<24){setTimeout(tick,55);return}me.spin=0;const[a,b,c]=res.map(i=>SYM[i]);let win=0;if(a===b&&b===c)win=me.bet*SPAY[a];else if([a,b,c].filter(x=>x==='🍒').length===2)win=me.bet;
  if(win){P.money+=win;save();cash();me.res=`WIN ฿${win.toLocaleString()}!`;if(win>=me.bet*10)msg('JACKPOT!',120);tone(880,.3,'triangle',.05)}else me.res='No luck. Spin again?';slotDraw()};tick()}
const REDS=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],WHEEL=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
function roulMenu(){const c=canvasGame(420,210);CAS={k:'roul',cv:c,ang:0,txt:'Place your bet.'};const b=(l,amt,f,p)=>[l,()=>roulSpin(amt,f,p)];
 openMenu('Roulette','“Place your bets, please.” Single-zero wheel.',[b('฿500 on red · pays 2×',500,n=>REDS.includes(n),2),b('฿500 on black · pays 2×',500,n=>n>0&&!REDS.includes(n),2),b('฿500 on odd · pays 2×',500,n=>n%2===1,2),b('฿500 on even · pays 2×',500,n=>n>0&&n%2===0,2),b('฿2,000 on red · pays 2×',2000,n=>REDS.includes(n),2),b('฿200 on lucky 7 · pays 36×',200,n=>n===7,36),b('฿200 on zero · pays 36×',200,n=>n===0,36),['Leave',closeMenu]],c);roulDraw()}
function roulDraw(){const R=CAS;if(!R||R.k!=='roul')return;const g=R.cv.getContext('2d');g.fillStyle='#0d5e2f';g.fillRect(0,0,420,210);const cx=110,cy=105,r=92,s=Math.PI*2/37;
 WHEEL.forEach((n,i)=>{g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,R.ang+i*s,R.ang+(i+1)*s);g.closePath();g.fillStyle=n===0?'#1e8a3a':REDS.includes(n)?'#b3131b':'#111';g.fill();
  g.save();g.translate(cx,cy);g.rotate(R.ang+(i+.5)*s);g.fillStyle='#fff';g.font='700 9px Arial';g.textAlign='center';g.fillText(n,r-10,3);g.restore()});
 g.beginPath();g.arc(cx,cy,34,0,7);g.fillStyle='#6b3a1f';g.fill();g.fillStyle='#c9a227';g.beginPath();g.arc(cx,cy,8,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.moveTo(cx,cy-r-2);g.lineTo(cx-7,cy-r-14);g.lineTo(cx+7,cy-r-14);g.fill();
 g.fillStyle='#ffd166';g.font='700 17px Arial';g.textAlign='left';const lines=R.txt.split('\n');lines.forEach((l,i)=>g.fillText(l,222,70+i*26,190));if(R.n!==undefined&&!R.spinning){g.font='700 46px Arial';g.fillStyle=R.n===0?'#3fd46a':REDS.includes(R.n)?'#ff4d4d':'#fff';g.fillText(R.n,250,170)}}
function roulSpin(amt,f,p){const me=CAS;if(!me||me.k!=='roul'||me.spinning)return;if(!pay(amt))return;const idx=(Math.random()*37)|0,n=WHEEL[idx],s=Math.PI*2/37;
 const target=-Math.PI/2-(idx+.5)*s,start=me.ang;let end=target;while(end>start-Math.PI*8)end-=Math.PI*2;me.spinning=1;me.txt='No more bets!';let t=0;const T0=46;
 const tick=()=>{if(CAS!==me)return;t++;const e=1-Math.pow(1-t/T0,3);me.ang=start+(end-start)*e;if(t%3===0)tone(1200,.02,'square',.01);roulDraw();if(t<T0){setTimeout(tick,45);return}
  me.spinning=0;me.n=n;const col=n===0?'green':REDS.includes(n)?'red':'black',win=f(n);if(win){P.money+=amt*p;save();cash();tone(880,.3,'triangle',.05)}me.txt=`${n} ${col}.\n${win?`You win ฿${(amt*p).toLocaleString()}!`:'House wins.'}`;roulDraw()};tick()}
function bjVal(h){let v=0,a=0;for(const c of h){v+=Math.min(10,c.r);if(c.r===1)a++}while(a&&v+10<=21){v+=10;a--}return v}
function bjStart(bet){if(!pay(bet))return;const deck=[];for(let d=0;d<2;d++)for(let s=0;s<4;s++)for(let r=1;r<=13;r++)deck.push({r,s});deck.sort(()=>Math.random()-.5);
 CAS={k:'bj',cv:canvasGame(420,232),deck,bet,base:bet,p:[deck.pop(),deck.pop()],d:[deck.pop(),deck.pop()],done:0,txt:'Hit or stand?'};
 openMenu('Blackjack','Beat the dealer without going over 21. Blackjack pays 2.5×. Dealer stands on 17.',[],CAS.cv);if(bjVal(CAS.p)===21)bjEnd();else bjOpts()}
function bjOpts(){const B=CAS;menuOpts=[['Hit',()=>{B.p.push(B.deck.pop());if(bjVal(B.p)>21)bjEnd();else bjOpts()}],['Stand',bjEnd],[`Double down · +฿${B.bet.toLocaleString()}`,()=>{if(!pay(B.bet))return;B.bet*=2;B.p.push(B.deck.pop());bjEnd()},B.p.length>2]];renderOpts();bjDraw()}
function bjEnd(){const B=CAS;if(!B||B.k!=='bj')return;B.done=1;const pv=bjVal(B.p),pbj=pv===21&&B.p.length===2;if(pv<=21&&!pbj)while(bjVal(B.d)<17)B.d.push(B.deck.pop());const dv=bjVal(B.d),dbj=dv===21&&B.d.length===2;let win=0;
 if(pv>21)B.txt=`Bust with ${pv}. Dealer wins.`;else if(pbj&&!dbj){win=B.bet*2.5;B.txt='BLACKJACK!'}else if(dbj&&!pbj)B.txt='Dealer has blackjack.';else if(dv>21||pv>dv){win=B.bet*2;B.txt=`You win, ${pv} against ${dv}!`}else if(pv===dv){win=B.bet;B.txt=`Push at ${pv}. Bet returned.`}else B.txt=`Dealer wins, ${dv} against ${pv}.`;
 if(win){P.money+=Math.round(win);save();cash();tone(880,.3,'triangle',.05)}menuOpts=[[`Deal again · ฿${B.base.toLocaleString()}`,()=>bjStart(B.base)],[B.base===500?'Raise to ฿2,000 hands':'Drop to ฿500 hands',()=>bjStart(B.base===500?2000:500)],['Leave the table',closeMenu]];renderOpts();bjDraw()}
function bjDraw(){const B=CAS;if(!B||B.k!=='bj')return;const g=B.cv.getContext('2d');g.fillStyle='#0d5e2f';g.fillRect(0,0,420,232);
 const card=(c,x,y,hid)=>{g.fillStyle=hid?'#8e1b1b':'#fff';g.fillRect(x,y,52,74);g.strokeStyle='#222';g.strokeRect(x,y,52,74);if(hid)return;g.fillStyle=c.s<2?'#c0392b':'#111';g.font='700 22px Arial';g.textAlign='center';g.fillText(['A','2','3','4','5','6','7','8','9','10','J','Q','K'][c.r-1],x+26,y+32);g.font='26px serif';g.fillText(['♥','♦','♠','♣'][c.s],x+26,y+62)};
 g.fillStyle='#ffd166';g.font='700 15px Arial';g.textAlign='left';g.fillText(`Dealer${B.done?' · '+bjVal(B.d):''}`,10,18);B.d.forEach((c,i)=>card(c,10+i*58,24,i===1&&!B.done));
 g.fillStyle='#ffd166';g.textAlign='left';g.font='700 15px Arial';g.fillText(`You · ${bjVal(B.p)}    Bet ฿${B.bet.toLocaleString()}`,10,122);B.p.forEach((c,i)=>card(c,10+i*58,128,false));g.fillStyle='#fff';g.textAlign='left';g.font='700 15px Arial';g.fillText(B.txt,10,224)}
function cageMenu(){openMenu(`${P.inside.name} · cashier`,'“Chips, sir? Or perhaps you want to own the whole place?”',[['Lottery ticket · ฿100',lottery],bizOpt(P.inside),['Leave',closeMenu]])}
function clubDJ(){openMenu('DJ booth','The DJ lifts one headphone. “Request? ฿500.”',[['Request a banger · ฿500',()=>{if(pay(500)){closeMenu();for(const n of IN.npcs)n.cheer=240;IN.drop=420;msg('DROP THE BASS!',120);tone(55,.6,'sawtooth',.08)}}],['Never mind',closeMenu]])}
function vipMenu(){openMenu('VIP table','“Bottle service, sir? Everybody loves a big spender.”',[['Vodka bottle with sparklers · ฿5,000',()=>{if(pay(5000)){closeMenu();drink(2);for(const n of IN.npcs){n.cheer=300;if(n.role==='hostess')n.hearts=Math.min(5,(n.hearts||0)+1)}IN.drop=300;msg('BOTTLE SERVICE!',140);toast('Sparklers, cheering and a crowd of new best friends. You run this club tonight.',240)}}],['Bucket of beers · ฿1,200',()=>{if(pay(1200)){drink(1.5);toast('Chok dee!',100);vipMenu()}}],bizOpt(P.inside),['Leave',closeMenu]])}
function danceOff(){if(!pay(200))return;const keys=['↑','↓','←','→'],c=canvasGame(420,112);const D={seq:Array.from({length:8},()=>pick(keys)),i:0,hits:0,cv:c,t:0};DANCE=D;
 openMenu('Dance-off','Press the arrow keys in order before the bar runs out (or tap the arrows). Hit 6 of 8 to win ฿1,500.',[['↑',()=>danceStep(D.seq[D.i]==='↑')],['↓',()=>danceStep(D.seq[D.i]==='↓')],['←',()=>danceStep(D.seq[D.i]==='←')],['→',()=>danceStep(D.seq[D.i]==='→')],['Give up',closeMenu]],c);
 D.timer=setInterval(()=>{if(DANCE!==D||!menuOpen){clearInterval(D.timer);return}if(D.i>=D.seq.length)return;D.t++;if(D.t>=Math.max(14,30-D.i*2))danceStep(false);else danceDraw()},50);danceDraw()}
function danceKey(code){const D=DANCE;if(!D||D.i>=D.seq.length)return;danceStep({ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'}[code]===D.seq[D.i])}
function danceStep(ok){const D=DANCE;if(!D||D.i>=D.seq.length)return;if(ok){D.hits++;tone(660+D.i*50,.08,'triangle',.04)}else tone(150,.1,'square',.04);D.i++;D.t=0;
 if(D.i>=D.seq.length){clearInterval(D.timer);const win=D.hits>=6;if(win){addMoney(1500,'Dance-off win');for(const n of IN.npcs)n.cheer=200}$('ml').textContent=win?`${D.hits}/8! The crowd goes wild. You win the dance-off!`:`${D.hits}/8. A tourist in socks and sandals beats you.`;menuOpts=[['Again · ฿200',danceOff],['Done',closeMenu]];renderOpts()}danceDraw()}
function danceDraw(){const D=DANCE;if(!D)return;const g=D.cv.getContext('2d');g.fillStyle='#14001f';g.fillRect(0,0,420,112);
 D.seq.forEach((k,i)=>{g.fillStyle=i<D.i?'#444':i===D.i?'#ff4fd8':'#b07cff';g.font='700 40px Arial';g.textAlign='center';g.fillText(k,30+i*51,58)});
 g.fillStyle='#4fe3ff';g.fillRect(10,80,400*Math.max(0,1-D.t/Math.max(14,30-D.i*2)),10);g.fillStyle='#fff';g.font='700 14px Arial';g.textAlign='left';g.fillText(`Hits ${D.hits}`,10,106)}
function buildLandmarks(){const wood=new THREE.MeshStandardMaterial({color:'#7a4a24',roughness:.85}),dark=new THREE.MeshStandardMaterial({color:'#4a2a12',roughness:.9}),gold=new THREE.MeshStandardMaterial({color:'#d4af37',metalness:.9,roughness:.3});
 const g=new THREE.Group(),base=hAt(SANC.x,SANC.y);g.position.set(SANC.x,base,SANC.y);const add=(geo,m,x,y,z,ry=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;g.add(o)};
 add(new THREE.BoxGeometry(140,6,140),dark,0,3,0);for(let i=0;i<5;i++){const s=104-i*18;add(new THREE.BoxGeometry(s,14,s),i%2?dark:wood,0,13+i*14,0);add(new THREE.ConeGeometry(s*.74,10,4),wood,0,25+i*14,0,Math.PI/4)}
 for(const[x,z]of[[-52,-52],[52,-52],[-52,52],[52,52]]){for(let i=0;i<3;i++)add(new THREE.BoxGeometry(20-i*5,12,20-i*5),i%2?dark:wood,x,12+i*12,z);add(new THREE.ConeGeometry(6,34,8),dark,x,59,z)}
 add(new THREE.ConeGeometry(10,76,8),wood,0,118,0);add(new THREE.CylinderGeometry(.7,.7,30,6),gold,0,170,0);
 for(let i=0;i<20;i++){const a=i/20*Math.PI*2;add(new THREE.CylinderGeometry(1.6,1.9,26,8),dark,Math.cos(a)*62,19,Math.sin(a)*62)}
 scene.add(g);const l=label('Sanctuary of Truth','#10262a','rgba(255,255,255,.85)',.26);l.position.set(SANC.x,base+195,SANC.y);scene.add(l);}

function renderOpts(){const mb=$('mb');mb.innerHTML='';menuOpts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.type='button';b.textContent=`${i+1}. ${o[0]}`;b.disabled=!!o[2];b.onclick=()=>pickOpt(i);mb.appendChild(b)})}
function openMenu(title,line,opts,extra){menuOpen=true;$('menu').style.display='flex';$('mt').textContent=title;$('ml').textContent=line||'';const mc=$('mc');mc.innerHTML='';if(extra)mc.appendChild(extra);menuOpts=opts;renderOpts();if(document.pointerLockElement)document.exitPointerLock();for(const k in K)K[k]=false}
function closeMenu(){menuOpen=false;$('menu').style.display='none';C4=null;POOL=null;TRAIN=null;CAS=null;if(DANCE){clearInterval(DANCE.timer);DANCE=null}}
function pickOpt(i){const o=menuOpts[i];if(o&&!o[2])o[1]()}
function pay(n){if(P.money<n){toast(`You need ฿${n.toLocaleString()}. You have ฿${P.money.toLocaleString()}.`,140);return false}P.money-=n;save();tone(660,.06,'triangle',.04);return true}
const heartsOf=n=>'♥'.repeat(n.hearts)+'♡'.repeat(5-n.hearts);
function drink(n){P.drunk=(P.drunk||0)+n;tone(523,.08,'triangle',.04);toast(P.drunk>6?'You are very drunk. Take a baht bus home, not the wheel.':P.drunk>3?'Everything is wonderful. Everyone is your friend.':'Chok dee! Cheers!',130)}
function interact(){if(P.fight)return;const n=IN&&IN.near;if(!n){toast('Walk up to someone, the bar, or a game table.',90);return}
 ({fn:()=>n.fn(),exit:exitVenue,bar:barMenu,girl:()=>girlMenu(n.n),dancer:()=>dancerMenu(n.n),c4:()=>startC4(null),pool:startPool,massage:massageMenu,bet:betMenu,train:startTrain,fight:fightMenu,roul:roulMenu,bj:()=>bjStart(500),slots:()=>slotsMenu(100),cage:cageMenu,dj:clubDJ,vip:vipMenu,danceoff:danceOff,counter:sevenMenu,atm:atmMenu,slush:slushMenu,fridge:sevenMenu})[n.k]()}
function barMenu(){const gogo=P.inside.type==='gogo',bell=gogo?1500:800;openMenu(`${P.inside.name} · bar`,pick(['“What you drink, sir?”','“Cold beer? Very cold!”','“Ice in your beer okay na?”']),[
 ...(P.inside.gc?[jerkyOpt()]:[]), ['Beer · ฿90',()=>{if(pay(90)){drink(1);barMenu()}}],['Whisky soda · ฿150',()=>{if(pay(150)){drink(1.6);barMenu()}}],['Bottle of water · ฿20',()=>{if(pay(20)){P.drunk=Math.max(0,(P.drunk||0)-1.5);toast('Much better.',80);barMenu()}}],
 [`Ring the bell: drinks for the whole bar · ฿${bell.toLocaleString()}`,()=>{if(pay(bell)){closeMenu();ringBell()}}],['Lottery ticket · ฿100',lottery],bizOpt(P.inside),['Close',closeMenu]])}
function ringBell(){for(let i=0;i<7;i++)setTimeout(()=>tone(1568,.25,'sine',.06),i*130);for(const n of IN.npcs){n.cheer=200;if(n.role==='hostess'||n.role==='dancer')n.hearts=Math.min(5,n.hearts+1)}P.drunk=(P.drunk||0)+1;msg('DING DING DING!',120);toast('The whole bar cheers. You are the big boss tonight!',220);const f=IN.npcs.find(n=>n.hearts>=5);if(f)checkAmulet(f)}
function girlMenu(n){const beer=P.inside.type==='beer';openMenu(`${n.name}  ${heartsOf(n)}`,`“${n.line||(n.line=pick(LINES.greet))}”`,[
 ['Buy her a lady drink · ฿180',()=>{if(pay(180)){n.hearts=Math.min(5,n.hearts+1);n.line=pick(LINES.thanks);n.cheer=90;drink(.5);checkAmulet(n);girlMenu(n)}}],
 ['Chat',()=>{n.line=pick(LINES.chat);if(n.hearts<2&&Math.random()<.4)n.hearts++;girlMenu(n)}],
 beer?['Challenge her to Connect Four · ฿100 bet',()=>startC4(n)]:['Dance with her · ฿300',()=>{if(pay(300)){n.dance=700;n.hearts=Math.min(5,n.hearts+1);n.line='Ooh, you can dance! A little bit...';checkAmulet(n);closeMenu()}}],
 barFineOpt(n),['Say goodbye',()=>{n.line=null;closeMenu()}]])}
function dancerMenu(n){openMenu(`#${n.num} ${n.name}  ${heartsOf(n)}`,`“${n.line||(n.line=pick(LINES.dancer))}”`,[
 ['Tip her · ฿100',()=>{if(pay(100)){n.hearts=Math.min(5,n.hearts+1);n.line=pick(LINES.tip);checkAmulet(n);dancerMenu(n)}}],
 ['Buy her a lady drink · ฿250',()=>{if(pay(250)){n.hearts=Math.min(5,n.hearts+2);n.line=pick(LINES.thanks);checkAmulet(n);dancerMenu(n)}}],barFineOpt(n),['Close',closeMenu]])}
function checkAmulet(n){if(P.amulet||!n||n.hearts<5)return;P.amulet=1;save();setTimeout(()=>{msg('LUCKY CHARM',150);toast(`${n.name} ties a lucky amulet on your wrist. Every job now pays 25% more.`,320);cash()},400)}
function startC4(n){n=n||IN.npcs.find(x=>x.role==='hostess');if(!pay(100))return;const cv=document.createElement('canvas');cv.width=420;cv.height=360;cv.className='game';
 C4={n,b:Array.from({length:6},()=>Array(7).fill(0)),cv,turn:1,over:0};cv.onclick=e=>{const r=cv.getBoundingClientRect();c4Play(((e.clientX-r.left)/r.width*7)|0)};
 openMenu(`Connect Four vs ${n.name}`,'You are red. Four in a row wins ฿250. Click a column or press 1–7.',[['Give up',()=>{closeMenu();toast(`${n.name}: “Ha ha! Next time buy me drink!”`,150)}]],cv);c4Draw()}
function c4Drop(b,c,w){for(let r=5;r>=0;r--)if(!b[r][c]){b[r][c]=w;return r}return -1}
function c4Win(b,w){for(let r=0;r<6;r++)for(let c=0;c<7;c++){if(b[r][c]!==w)continue;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let k=1;while(k<4){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>5||cc<0||cc>6||b[rr][cc]!==w)break;k++}if(k===4)return true}}return false}
function c4AI(b){const ok=[0,1,2,3,4,5,6].filter(c=>!b[0][c]),test=(c,w)=>{const r=c4Drop(b,c,w),win=c4Win(b,w);b[r][c]=0;return win};
 for(const c of ok)if(test(c,2))return c;if(Math.random()<.88)for(const c of ok)if(test(c,1))return c;
 const safe=ok.filter(c=>{const r=c4Drop(b,c,2);let bad=false;if(r>0){b[r-1][c]=1;bad=c4Win(b,1);b[r-1][c]=0}b[r][c]=0;return!bad}),pool=safe.length?safe:ok;
 let best=pool[0],bs=-1e9;for(const c of pool){const s=-Math.abs(3-c)*1.6+Math.random()*3;if(s>bs){bs=s;best=c}}return best}
function c4Draw(){if(!C4)return;const g=C4.cv.getContext('2d');g.fillStyle='#1f4fd1';g.fillRect(0,0,420,360);for(let r=0;r<6;r++)for(let c=0;c<7;c++){const v=C4.b[r][c];g.fillStyle=v===1?'#e63946':v===2?'#ffd166':'#0b1e4a';g.beginPath();g.arc(30+c*60,30+r*60,24,0,7);g.fill()}}
function c4Play(c){if(!C4||C4.over||C4.turn!==1||c<0||c>6||C4.b[0][c])return;c4Drop(C4.b,c,1);tone(300,.05,'triangle',.04);if(c4End())return;C4.turn=2;c4Draw();const me=C4;
 setTimeout(()=>{if(C4!==me)return;c4Drop(me.b,c4AI(me.b),2);tone(240,.05,'triangle',.04);me.turn=1;if(!c4End())c4Draw()},550)}
function c4End(){const b=C4.b,n=C4.n;let res=null;if(c4Win(b,1))res='win';else if(c4Win(b,2))res='lose';else if(b[0].every(x=>x))res='draw';c4Draw();if(!res)return false;C4.over=1;
 if(res==='win'){addMoney(250,'Connect Four win');n.hearts=Math.min(5,n.hearts+1);n.line=pick(LINES.c4lose);checkAmulet(n)}else if(res==='draw'){P.money+=100;n.line='Same same! Draw!'}else n.line=pick(LINES.c4win);
 $('ml').textContent=`${res==='win'?'You win!':res==='lose'?'You lose.':'Draw.'}  ${n.name}: “${n.line}”`;menuOpts=[['Play again · ฿100',()=>startC4(n)],['Done',closeMenu]];renderOpts();return true}
function startPool(){if(!pay(100))return;const cv=document.createElement('canvas');cv.width=420;cv.height=90;cv.className='game';cv.onclick=poolShoot;
 POOL={cv,t:0,shots:0,hits:0,zw:Math.max(.07,.2-(P.drunk||0)*.022),z0:.2+Math.random()*.55,res:''};
 openMenu('Pool vs Big Gary from Leeds','Shoot when the white marker is inside the green. Sink 2 of 3 to win ฿250. Space, click or Shoot.',[['Shoot',poolShoot],['Give up',closeMenu]],cv);poolTick()}
function poolPos(){return Math.sin(POOL.t*2.4)*.5+.5}
function poolTick(){if(!POOL||!menuOpen)return;POOL.t+=.02+(P.drunk||0)*.003;const g=POOL.cv.getContext('2d'),x=poolPos();g.fillStyle='#1e5e34';g.fillRect(0,0,420,90);g.fillStyle='#57d27a';g.fillRect(POOL.z0*420,20,POOL.zw*420,50);g.fillStyle='#fff';g.fillRect(x*420-3,10,6,70);g.fillStyle='#ffd166';g.font='700 18px Arial';g.fillText(`Shots ${POOL.shots}/3   Sunk ${POOL.hits}   ${POOL.res}`,10,86);requestAnimationFrame(poolTick)}
function poolShoot(){if(!POOL||POOL.shots>=3)return;const x=poolPos(),hit=x>=POOL.z0&&x<=POOL.z0+POOL.zw;POOL.shots++;if(hit)POOL.hits++;POOL.res=hit?'Clack! In!':'Missed!';tone(hit?520:160,.08,'triangle',.05);POOL.z0=.1+Math.random()*.7;
 if(POOL.shots>=3){const win=POOL.hits>=2;if(win)addMoney(250,'Pool win');$('ml').textContent=win?'You beat Big Gary! He buys the next round.':'Big Gary wins. He does a little dance about it.';if(win)P.drunk=(P.drunk||0)+.5;menuOpts=[['Play again · ฿100',startPool],['Done',closeMenu]];renderOpts()}}
