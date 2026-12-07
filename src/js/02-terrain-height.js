/* ================= terrain height ================= */
function baseH(x,y){
 const s=x-coastX(y);let h=s<0?Math.max(-26,-2+s*.035):Math.min(1.5,s/100);
 for(const i of islands){const q=Math.sqrt(((x-i.cx)/i.rx)**2+((y-i.cy)/i.ry)**2);if(q<1.25){const hi=q<.8?2+i.peak*(Math.cos(q/.8*Math.PI)+1)/2:q<1?2*(1-q)/.2:-2-(q-1)*40;h=Math.max(h,hi)}}
 const dx=(x-2150)/700,dy=(y-5900)/560,d=Math.sqrt(dx*dx+dy*dy);if(d<1&&s>0)h+=135*Math.pow((Math.cos(d*Math.PI)+1)/2,1.25)*Math.min(1,s/120);
 if(x>SUK+150)h+=(8+8*Math.sin(x/420)*Math.sin(y/530))*Math.min(1,(x-SUK-150)/400);
 h+=hillH(x,y);if(x>7000){const q=inLake(x,y);if(q<1.1){const k=clamp((1.1-q)/.1,0,1);h=h*(1-k)+(-4-12*clamp(1-q,0,1))*k}}
 return h}
const HC=new Float32Array((MW+1)*(MH+1));
for(let j=0;j<=MH;j++)for(let i=0;i<=MW;i++)HC[j*(MW+1)+i]=baseH(i*T,j*T);
{const W1=MW+1,tmp=new Float32Array(HC.length);for(let pass=0;pass<3;pass++){tmp.set(HC);for(let j=1;j<MH;j++)for(let i=1;i<MW;i++){const k=j*W1+i;let ok=true,sm=0,w=0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const hh=tmp[k+dj*W1+di];if(hh<.4)ok=false;const ww=(di?1:2)*(dj?1:2);sm+=hh*ww;w+=ww}if(ok)HC[k]=sm/w}}}
const PIERH=3,CURB=0;
function hAt(x,y){const t=tileAt(x,y);if(t===PIER)return PIERH;const fx=clamp(x/T,0,MW-.001),fy=clamp(y/T,0,MH-.001),i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*(MW+1)+i;
 return(HC[k]*(1-u)+HC[k+1]*u)*(1-v)+(HC[k+MW+1]*(1-u)+HC[k+MW+2]*u)*v+(t===SIDE?CURB:0)}

