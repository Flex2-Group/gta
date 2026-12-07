/* ================= game state (from the 2D game) ================= */
const VT={
 moto:{w:22,h:9,max:6.8,acc:.2,turn:.078,hp:60,grip:.42,name:'Motorbike'},
 car:{w:40,h:19,max:6.4,acc:.13,turn:.056,hp:130,grip:.26,name:'Car'},
 bus:{w:46,h:21,max:4.9,acc:.09,turn:.042,hp:170,grip:.34,name:'Baht bus'},
 tuk:{w:30,h:17,max:4.6,acc:.12,turn:.066,hp:80,grip:.32,name:'Tuk-tuk'},
 pickup:{w:42,h:20,max:6,acc:.13,turn:.049,hp:150,grip:.25,name:'Pickup'},
 police:{w:42,h:19,max:5.4,acc:.11,turn:.058,hp:160,grip:.27,name:'Police car'},
 jetski:{w:24,h:10,max:6.4,acc:.16,turn:.075,hp:60,grip:.11,name:'Jet ski',boat:1},
 boat:{w:48,h:18,max:7.4,acc:.11,turn:.05,hp:160,grip:.085,name:'Speedboat',boat:1},
 super:{w:44,h:20,max:9.6,acc:.22,turn:.064,hp:150,grip:.34,name:'Vayu GT supercar',rare:1},
 sbike:{w:24,h:9,max:9.2,acc:.3,turn:.085,hp:70,grip:.46,name:'Raijin 1000 superbike',rare:1},
 gtuk:{w:30,h:17,max:7,acc:.18,turn:.07,hp:120,grip:.34,name:'Golden Tuk-tuk',rare:1},
 cboat:{w:56,h:18,max:11,acc:.15,turn:.05,hp:180,grip:.09,name:'Cigarette racing boat',boat:1,rare:1},
};
const CARC=['#e8e4dc','#c0392b','#2c3e50','#7f8c8d','#f1c40f','#16a085','#d35400','#f4f1ea','#1f1f1f','#8e44ad'];
const SHIRT=['#e74c3c','#3498db','#f1c40f','#2ecc71','#ecf0f1','#e67e22','#9b59b6','#1abc9c','#34495e','#ff8fab','#ffffff','#222222'];
const SKIN=['#f1c9a5','#d9a37a','#b9825a','#8d5a3c','#f5d7c0'];
let vehs=[],peds=[],cops=[],bullets=[],fx=[],picks=[],decals=[],skids=[];
function makeVeh(type,x,y,a){const d=VT[type];const col=type==='bus'?(Math.random()<.75?'#2e7dd1':pick(['#d63b3b','#f2c12e','#3bb273'])):type==='police'?'#f2f2f2':type==='tuk'?pick(['#2a9d8f','#e9c46a','#e76f51']):type==='jetski'?pick(['#ffcc00','#ff5d73','#3fd0ff']):type==='boat'?'#f7f7f2':type==='super'?pick(['#c6ff00','#ff6a00','#e8c23a']):type==='sbike'?'#e10600':type==='gtuk'?'#d4af37':type==='cboat'?'#ff2d6f':pick(CARC);
 return{type,x,y,a,sp:0,vx:0,vy:0,w:d.w,h:d.h,hp:d.hp,max:d.max,col,rider:pick(SHIRT),driver:null,ai:null,wreck:0,stuck:0,rev:0,keep:0}}
const P={x:LOC.start.x,y:LOC.start.y,a:0,hp:100,inV:null,money:200,wanted:0,cool:0,gun:0,ammo:0,hasGun:false,cd:0,bust:0,condo:false,swim:false,step:0,stash:{money:0,own:{},am:{}},wp:0,own:{fists:1},am:{},str:0,owned:[],found:[],fx:{}};
try{const s=JSON.parse(localStorage.getItem('pattz-save')||'{}');if(typeof s.money==='number')P.money=s.money;if(s.amulet)P.amulet=1;if(s.condo){P.condo=true;P.x=LOC.condo.x;P.y=LOC.condo.y}if(s.gun){P.hasGun=true;P.ammo=s.ammo||24}if(s.own)P.own=s.own;if(s.am)P.am=s.am;if(s.str)P.str=s.str;if(s.owned)P.owned=s.owned;if(s.found)P.found=s.found;if(s.stash)P.stash=s.stash;if(s.bank)P.bank=s.bank;P.xp=s.xp||0;P.lvl=s.lvl||1;P.look=s.look||'Male_Adult_01';P.looks=s.looks||['Male_Adult_01'];P.acc=s.acc||'none';P.accs=s.accs||['none'];P.qd=s.qd||0;P.gh=s.gh||{};try{P.fpv=!!localStorage.pattzFpv}catch(_){}if(s.gun&&!P.own.pistol){P.own.pistol=1;P.am.pistol=s.ammo||24}}catch(e){}
function save(){try{localStorage.setItem('pattz-save',JSON.stringify({money:P.money,condo:P.condo,gun:P.hasGun,ammo:P.ammo,amulet:P.amulet||0,own:P.own,am:P.am,str:P.str||0,owned:P.owned,found:P.found,stash:P.stash,bank:P.bank||0,xp:P.xp||0,lvl:P.lvl||1,look:P.look,looks:P.looks,acc:P.acc,accs:P.accs,qd:P.qd||0,gh:P.gh}))}catch(e){}}
for(const y of[2100,2600,3200,3800,4400])for(let k=0;k<2;k++){const v=makeVeh('jetski',coastX(y)-40-k*30,y+k*26,Math.PI);v.keep=1;vehs.push(v)}
for(const dy of[-46,46]){const v=makeVeh('boat',BH.x-30,BH.y+dy,Math.PI);v.keep=1;vehs.push(v)}
{const v=makeVeh('boat',KLP.x+50,KLP.y+44,0);v.keep=1;vehs.push(v)}
{const a=findWalk(beachX(4700)+300,4720),b=findWalk(SUK+120,2000);picks.push({x:LOC.hospital.x,y:LOC.hospital.y+30,k:'health',keep:1},{x:3200,y:4600,k:'wpn',w:'pistol',keep:1},{x:a.x,y:a.y,k:'ammo',keep:1},{x:b.x,y:b.y,k:'ammo',keep:1},{x:VIEW.x,y:VIEW.y+30,k:'cash',v:500,keep:1});const wp=(x,y,w)=>{const s=findWalk(x,y);picks.push({x:s.x,y:s.y,k:'wpn',w,keep:1})};wp(beachX(5200)+150,5240,'bat');wp(2450,5900,'smg');wp(beachX(700)+250,700,'shotgun');wp(KL.cx,KL.cy,'rifle');wp(SUK+60,9200,'minigun');placeRare()}

