/* ================= time & places ================= */
let clock=17.2*60,frame=0,shake=0,boom=0,flash=0;
function darkness(){const h=clock/60%24;if(h>=20||h<5)return .64;if(h>=17)return(h-17)/3*.64;if(h<7)return(1-(h-5)/2)*.64;return 0}
function district(x,y){for(const i of islands)if(((x-i.cx)/(i.rx+60))**2+((y-i.cy)/(i.ry+60))**2<1)return i.name;
 if(x>6000&&inLake(x,y)<1.7)return'Mabprachan Lake';if(GOLF(x,y))return'Siam Country Club';if(x<coastX(y)-20)return y<5300?'Pattaya Bay':'Gulf of Thailand';if(x>8600||(x>SUK+100&&hillH(x,y)>45))return'Khao Talo Hills';if(x>SUK+100)return'East Pattaya';if(y>9700)return'Na Jomtien';if(dist(x,y,SANC.x,SANC.y)<300)return'Sanctuary of Truth';if(y<1200)return'Naklua · Wong Amat';if(y<2400)return'North Pattaya';if(y<4300)return'Central Pattaya';
 if(y<5000)return'South Pattaya';if(y<5360&&x<beachX(y)+240)return'Walking Street';if(y<6400)return'Pratumnak Hill';return'Jomtien'}
let streetName='';function findStreet(){let best='',bd=70;const pts=P.inV||P;for(const r of rasters){const a=r.pts[0],b=r.pts[r.pts.length-1];if(pts.x<Math.min(a[0],b[0])-300||pts.x>Math.max(a[0],b[0])+300||pts.y<Math.min(a[1],b[1])-300||pts.y>Math.max(a[1],b[1])+300)continue;for(let i=0;i<r.pts.length;i+=2){const d=dist(r.pts[i][0],r.pts[i][1],pts.x,pts.y)-r.w/2;if(d<bd){bd=d;best=r.name}}}streetName=best}

