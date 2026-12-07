/* ================= UI helpers ================= */
let toastT=0,msgT=0;
function toast(s,t=180){$('toast').textContent=s;$('toast').style.display='block';toastT=t}
function msg(s,t=150){$('msg').textContent=s;$('msg').style.display=s?'block':'none';msgT=t}
function addMoney(n,why){if(why&&/Fare/.test(why)&&P.fareBonus>0){n+=50;P.fareBonus--}if(n>0&&P.amulet&&why&&/Fare|Delivery|Coconuts/.test(why))n=Math.round(n*1.25);if(n>0&&why&&/Fare|Delivery|Coconuts/.test(why))n=jobPay(n);if(n>0&&!addMoney.nx&&why&&!/Prize|wheel|Shell|Scratch|Arm|jackpot|Win|Bet|Roulette|Slot|Blackjack|Lottery|Cash|income|stash|Bonus|Jackpot|Withdraw/i.test(why))setTimeout(()=>gainXP(Math.max(3,n/25)),0);P.money=Math.max(0,P.money+n);if(n>0){cash();toast(`+฿${n.toLocaleString()}  ${why||''}`)}save()}
function addWanted(n){const o=P.wanted;P.wanted=clamp(P.wanted+n,0,5);P.cool=0;P.ls={x:P.x,y:P.y};P.seen=true;if((P.wanted|0)>(o|0))tone(660,.15,'square',.03)}

