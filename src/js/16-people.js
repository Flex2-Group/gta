/* ================= people ================= */
function spawnPed(x,y,st){const p={x,y,a:rnd(0,7),sp:rnd(.24,.4),c:pick(SHIRT),s:pick(SKIN),pa:pick(PANTS),hp:2,st:st||'walk',t:st==='flee'?160:0,fx:x,fy:y,hat:Math.random()<.35,step:rnd(0,7)};peds.push(p);return p}
function killPed(p,byPlayer){if(p.st==='dead')return;p.st='dead';p.t=0;decals.push({x:p.x,y:p.y,r:rnd(7,12),l:2400});
 for(let k=0;k<10;k++)fx.push({x:p.x,y:p.y,h:hAt(p.x,p.y)+8,vx:rnd(-2,2),vy:rnd(-2,2),vh:rnd(0,1.5),l:rnd(15,30),c:'#a3121b'});
 if(Math.random()<.6)picks.push({x:p.x+rnd(-8,8),y:p.y+rnd(-8,8),k:'cash',v:(rnd(2,12)|0)*10});
 if(byPlayer&&p.gang){gainXP(25,'Gang member');if(Math.random()<.4)addWanted(.3)}else if(byPlayer){addWanted(P.wanted<1?1:.5);scare(p.x,p.y,260)}}
function scare(x,y,r){for(const q of peds)if(q.st==='walk'&&dist(q.x,q.y,x,y)<r){q.st='flee';q.t=180;q.fx=x;q.fy=y}}
function spawnCop(x,y){const s=findWalk(x+rnd(-40,40),y+rnd(-40,40));cops.push({x:s.x,y:s.y,a:0,hp:3,cd:rnd(30,90),step:0})}
function moveFoot(o,dx,dy,swimOk){const nx=o.x+dx,ny=o.y+dy;const ok=(x,y)=>{const t=tileAt(x,y);return t!==BLD&&(swimOk||t!==SEA)};
 if(ok(nx,ny)){o.x=nx;o.y=ny;return true}if(ok(nx,o.y)){o.x=nx;return true}if(ok(o.x,ny)){o.y=ny;return true}return false}

