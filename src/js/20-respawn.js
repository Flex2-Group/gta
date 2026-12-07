/* ================= respawn ================= */
function down(kind){if(SQ)questFail(kind==='busted'?'You got busted.':'You got wasted.');P.dead=1;P.deadT=170;msg(kind==='busted'?'BUSTED':'WASTED',170);tone(kind==='busted'?300:120,.7,'sawtooth',.05);P.kind=kind}
function respawn(){const k=P.kind,fee=k==='busted'?Math.min(P.money,500+(P.wanted|0)*400+Math.round(P.money*.25)):Math.min(P.money,1000+Math.round(P.money*.25));P.money-=fee;const lostW=WPN.some(w=>w.id!=='fists'&&P.own[w.id]);P.own={fists:1};P.am={};P.wp=0;P.gun=0;
 const s=k==='busted'?LOC.police:LOC.hospital;if(P.inV){P.inV.driver=null;P.inV=null}P.x=s.x;P.y=s.y;P.hp=100;P.wanted=0;P.ls=null;P.fx={};P.dead=0;P.bust=0;P.fight=null;if(k==='busted'){P.gun=0;P.wp=0}
 cops=[];vehs=vehs.filter(v=>v.driver!=='cop');endMission();toast((k==='busted'?`Released from the police station. Fine: ฿${fee.toLocaleString()}`:`Patched up at the hospital. Bill: ฿${fee.toLocaleString()}`)+(lostW?(k==='busted'?'. Your weapons were confiscated.':'. Your weapons are gone.'):'')+(P.stash.money||Object.keys(P.stash.own).length?' Your stash is safe.':' Tip: stash cash and weapons at a safe house.'),320);save()}

