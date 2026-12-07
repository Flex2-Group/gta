/* ================= v7: 7-Twelve stores ================= */
const SEVEN_LINES=['“Sawasdee ka! Welcome to 7-Twelve!”','“Toastie? I heat for you, na.”','“You want a bag?”','“Member card ka? No? Okay okay.”'];
function alcoholOK(){const h=clock/60%24;return(h>=11&&h<14)||(h>=17)}
function sevenEat(name,price,hp,line){if(!pay(price))return;P.hp=Math.min(100,P.hp+hp);toast(`${name}. ${line}${hp?` +${hp} health.`:''}`,150);sevenMenu()}
function sevenMenu(){const own=P.owned.includes(vKey(P.inside));openMenu(`${P.inside.name} · counter`,pick(SEVEN_LINES),[
 ['Ham & cheese toastie · ฿39',()=>sevenEat('Ham & cheese toastie',39,25,'Molten cheese, burnt tongue, perfect.')],
 ['Cup noodles with hot water · ฿19',()=>sevenEat('Cup noodles',19,15,'Tom yum flavour. Spicy!')],
 ['Krating Ox energy drink · ฿15',()=>{if(!pay(15))return;P.hp=Math.min(100,P.hp+10);P.drunk=Math.max(0,(P.drunk||0)-1);toast('Krating Ox! Your heart is racing. +10 health, a little more sober.',150);sevenMenu()}],
 ['Elephant beer, big bottle · ฿65',()=>{if(!alcoholOK()){toast('“Sorry ka, no alcohol now. Only 11:00–14:00 and 17:00–24:00.”',200);return}if(pay(65)){drink(1.2);sevenMenu()}}],
 ['Water · ฿10',()=>{if(pay(10)){P.drunk=Math.max(0,(P.drunk||0)-1.5);toast('Ice cold. Much better.',90);sevenMenu()}}],
 ['First aid kit · ฿250',()=>sevenEat('First aid kit',250,100,'Plasters, Tiger Balm and painkillers. Good as new.')],
 ['Lottery ticket · ฿100',lottery],
 ['Counter services: bills, bank deposits, fines…',counterMenu],
 ...(P.wp>0?[['Rob the till!',robSeven]]:[]),
 bizOpt(P.inside),['Leave',closeMenu]])}
function counterMenu(){const opts=[
 ['Deposit ฿1,000 to your bank · ฿15 fee',()=>bankDep(1000,15)],['Deposit all your cash to your bank · ฿15 fee',()=>bankDep(P.money-15,15)],
 ['Top up your phone · ฿100',()=>{if(pay(100)){P.phone=(P.phone||0)+100;save();toast('Top-up done. Your phone has credit for taxi apps: the next 5 fares pay ฿50 extra.',200);P.fareBonus=(P.fareBonus||0)+5;counterMenu()}}]];
 if(P.condo)opts.push(['Pay your condo electricity bill · ฿850',()=>{if(pay(850)){P.billPaid=1;save();toast('Bill paid. The air-con stays on. You get a receipt longer than your arm.',200);counterMenu()}}]);
 if(P.wanted>0&&P.wanted<=1.5)opts.push(['Pay a traffic fine · ฿1,000 (clears 1 star)',()=>{if(pay(1000)){P.wanted=0;P.ls=null;toast('Fine paid at the counter. The police lose interest.',200);closeMenu()}}]);
 opts.push(['Back',sevenMenu]);openMenu('Counter services','“What you want to pay, ka?”  Bank balance: ฿'+(P.bank||0).toLocaleString(),opts)}
function bankDep(n,fee){n=Math.floor(n);if(n<=0||P.money<n+fee){toast(`You need ฿${(Math.max(n,1)+fee).toLocaleString()}.`,120);return}P.money-=n+fee;P.bank=(P.bank||0)+n;save();cash();toast(`Deposited ฿${n.toLocaleString()}. Bank balance: ฿${P.bank.toLocaleString()}. Banked money is safe if you get busted or wasted.`,220);counterMenu()}
function atmMenu(){const b=P.bank||0,fee=220,wd=n=>{n=Math.min(n,(P.bank||0)-fee);if(n<=0){toast('Not enough in the bank to cover that plus the ฿220 foreign card fee.',150);return}P.bank-=n+fee;P.money+=n;save();cash();tone(880,.08,'square',.03);atmMenu()};
 openMenu('ATM','Balance: ฿'+b.toLocaleString()+'.  Every withdrawal costs ฿220 (foreign card fee). Deposits are free here.',[
  ['Withdraw ฿1,000',()=>wd(1000)],['Withdraw ฿5,000',()=>wd(5000)],['Withdraw ฿20,000',()=>wd(20000)],['Withdraw everything',()=>wd(1e12)],
  ['Deposit all your cash',()=>{const n=P.money;if(n<=0){toast('No cash on you.',90);return}P.money=0;P.bank=b+n;save();cash();atmMenu()}],['Take your card',closeMenu]])}
function slushMenu(){openMenu('Slushie machine','Blue raspberry, cola or strawberry. ฿20 for a big cup.',[['Blue raspberry · ฿20',()=>slush('Blue raspberry')],['Cola · ฿20',()=>slush('Cola')],['Strawberry · ฿20',()=>slush('Strawberry')],['Leave',closeMenu]])}
function slush(f){if(!pay(20))return;P.hp=Math.min(100,P.hp+5);toast(`${f} slushie. BRAIN FREEZE! +5 health.`,130);closeMenu()}
function robSeven(){closeMenu();const n=(800+Math.random()*1700)|0;addMoney(n,'Robbed the till');addWanted(2);msg('ROBBERY!',120);for(const x of IN.npcs)x.cheer=0;toast('The cashier hands over the till and hits the silent alarm. Get out of here!',220)}

