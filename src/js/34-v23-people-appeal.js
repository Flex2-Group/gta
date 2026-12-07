/* ================= v23: people upgrade (texture-painted Rocketbox variants), street girls, sex appeal, fitting room, camera zoom ================= */
var CAMZ=1;
function camKeys(){if(!started||menuOpen||mapOpen||DANCE)return;const l=K.ArrowLeft?1:0,r=K.ArrowRight?1:0,u=K.ArrowUp?1:0,d=K.ArrowDown?1:0;if(l||r||u||d){camYaw+=(r-l)*.045;camPitch=clamp(camPitch+(d-u)*.025,.04,1);lastLook=frame}}
addEventListener('wheel',e=>{if(!started||menuOpen||mapOpen)return;CAMZ=clamp(CAMZ*(e.deltaY>0?1.12:.89),.4,2.8)},{passive:true});
addEventListener('keydown',e=>{if(!started||menuOpen)return;if(e.code==='BracketRight'||e.code==='PageDown')CAMZ=clamp(CAMZ*1.15,.4,2.8);if(e.code==='BracketLeft'||e.code==='PageUp')CAMZ=clamp(CAMZ/1.15,.4,2.8)});

/* ---- persistent extras ---- */
var V23=(()=>{try{return Object.assign({ht:0,props:[],inv:[],watch:0,hr:-1},JSON.parse(localStorage.getItem('pattz-v23')||'{}'))}catch(e){return{ht:0,props:[],inv:[],watch:0,hr:-1}}})();
function v23Save(){try{localStorage.setItem('pattz-v23',JSON.stringify(V23))}catch(e){}}
var APPEAL=0;

/* ---- texture painter: re-colours Rocketbox body/head maps (skin tone, outfits) ---- */
const RBP={src:new Map(),cache:new Map()};
const TONE={th:[214,166,124],th2:[192,142,102],ru:[240,208,190],eu:[228,186,160],ng:[112,72,50],ng2:[84,54,38],it:[206,160,122],ie:[244,206,190]};
function rbSrc(img,S){let e=RBP.src.get(img);if(!e){e={};RBP.src.set(img,e)}if(!e[S]){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,S,S);e[S]=g.getImageData(0,0,S,S)}return e[S]}
const isSkin=(r,g,b)=>{const mx=r,mn=Math.min(g,b);return r>70&&r>g&&g>=b-6&&r-b>20&&r-g>8&&r-g<100&&(mx-mn)/mx>.12&&(mx-mn)/mx<.66};
const hexRGB=h=>{const c=new THREE.Color(h);return[c.r*255,c.g*255,c.b*255]};
/* female outfits: top/bottom colours + finish, leg style, skirt cut (fraction of leg from ankle), sleeves */
const FO={
 pvc:{n:'Black PVC mini-dress',top:'#0c0c10',tf:'pvc',bot:'#0c0c10',bf:'pvc',legs:'fish',cut:.62,sl:0,shoe:'#08080a'},
 leather:{n:'Red leather corset & black skirt',top:'#86101a',tf:'leather',bot:'#141414',bf:'leather',legs:'stock',cut:.64,sl:0,shoe:'#140808'},
 latex:{n:'Red latex catsuit',top:'#c4101e',tf:'latex',bot:'#c4101e',bf:'latex',legs:'pants',sl:1,shoe:'#111111'},
 nurse:{n:'Naughty nurse uniform',top:'#f6f6f8',tf:'satin',bot:'#f6f6f8',bf:'satin',legs:'white',cut:.66,sl:0,shoe:'#f2f2f2'},
 cop:{n:'Sexy cop uniform',top:'#1d2c4e',tf:'cotton',bot:'#10131c',bf:'leather',legs:'stock',cut:.66,sl:0,shoe:'#0a0a0a'},
 flight:{n:'Flight attendant',top:'#6a1d7e',tf:'satin',bot:'#6a1d7e',bf:'satin',legs:'sheer',cut:.6,sl:1,shoe:'#1a0f1e'},
 maid:{n:'French maid',top:'#0e0e12',tf:'satin',bot:'#0e0e12',bf:'satin',legs:'thigh',cut:.67,sl:0,shoe:'#0a0a0a'},
 sequinG:{n:'Gold sequin mini',top:'#d6a632',tf:'sequin',bot:'#d6a632',bf:'sequin',legs:'bare',cut:.62,sl:0,shoe:'#d6a632'},
 sequinP:{n:'Pink sequin mini',top:'#ff3fa4',tf:'sequin',bot:'#ff3fa4',bf:'sequin',legs:'sheer',cut:.62,sl:0,shoe:'#ff3fa4'},
 bodycon:{n:'Neon bodycon dress',top:'#16d8f4',tf:'satin',bot:'#16d8f4',bf:'satin',legs:'bare',cut:.6,sl:0,shoe:'#ffffff'},
 boots:{n:'Leather mini & thigh-high boots',top:'#2b1b12',tf:'leather',bot:'#2b1b12',bf:'leather',legs:'boots',boot:'#0a0a0a',cut:.62,sl:0,shoe:'#0a0a0a'},
 hotpants:{n:'Crop top & denim hot pants',top:'#ffffff',tf:'cotton',bot:'#3e5d8f',bf:'cotton',legs:'bare',cut:.8,sl:0,shoe:'#ff4fd8'},
 fishnet:{n:'Fishnet top & PVC shorts',top:'#111111',tf:'lace',bot:'#0b0b0e',bf:'pvc',legs:'fish',cut:.8,sl:0,shoe:'#c40018'},
 lace:{n:'Red lace dress & stockings',top:'#a3001b',tf:'lace',bot:'#a3001b',bf:'lace',legs:'thigh',cut:.6,sl:0,shoe:'#a3001b'},
 pvcRed:{n:'Red PVC dress & boots',top:'#b0000f',tf:'pvc',bot:'#b0000f',bf:'pvc',legs:'boots',boot:'#b0000f',cut:.62,sl:0,shoe:'#b0000f'},
 satinBk:{n:'Black satin slip & heels',top:'#16121a',tf:'satin',bot:'#16121a',bf:'satin',legs:'sheer',cut:.58,sl:0,shoe:'#16121a'}};
const FO_SEXY=Object.keys(FO);
function rbVariant(a,spec){const key=a.n+'|'+spec.k;let v=RBP.cache.get(key);if(v)return v;
 const hiK=!!spec.hi;RBP.n=RBP.n||{h:0,p:0};if(RBP.n[hiK?'h':'p']>=(hiK?(LOW?12:48):(LOW?16:72))){let alt=null;for(const[k2,v2]of RBP.cache){if(k2.startsWith(a.n+'|')&&(!alt||k2.includes(spec.k.split('|')[0])))alt=v2}return alt}RBP.n[hiK?'h':'p']++;
 let bodyM=null,headM=null;a.s.traverse(o=>{if(o.isMesh){const m=o.material;if(/_body/.test(m.name))bodyM=m;else if(/_head/.test(m.name))headM=m}});
 if(!bodyM||!bodyM.map||!bodyM.map.image)return null;
 const S=spec.hq?1024:512,src=rbSrc(bodyM.map.image,S),d=src.data,out=new ImageData(S,S),o=out.data,RS=S/4,rd=new ImageData(RS,RS),ro=rd.data;
 let hr=0,hg=0,hb=0,hn=0,ar=0,ag=0,ab=0,an=0,gl=0,gn=0;
 for(let y=0;y<S;y+=2)for(let x=0;x<S;x+=2){const i=(y*S+x)*4,r=d[i],g=d[i+1],b=d[i+2];if(isSkin(r,g,b)){ar+=r;ag+=g;ab+=b;an++;const u=x/S,w=y/S;if(w>.74&&(u<.17||u>.83)){hr+=r;hg+=g;hb+=b;hn++}}else{gl+=r*.3+g*.59+b*.11;gn++}}
 const SK=hn>40?[hr/hn,hg/hn,hb/hn]:an>0?[ar/an,ag/an,ab/an]:[220,170,140],T=spec.tone?TONE[spec.tone]:SK,kr=T[0]/SK[0],kg=T[1]/SK[1],kb=T[2]/SK[2],GL=Math.max(20,gn?gl/gn:90),SL=SK[0]*.3+SK[1]*.59+SK[2]*.11;
 const arm=spec.arm?hexRGB(spec.arm):null,top=spec.top?hexRGB(spec.top):null,bot=spec.bot?hexRGB(spec.bot):null,shoe=spec.shoe?hexRGB(spec.shoe):null,boot=spec.boot?hexRGB(spec.boot):null,net=Math.max(5,S/110),RF={cotton:.85,pvc:.12,latex:.1,leather:.36,satin:.3,sequin:.22,lace:.6};
 const fin=(c,f,l,x,y,i)=>{const s=spec.flat?clamp(.72+l/GL*.28,.65,1.3):clamp(l/GL,.2,2.2);let r,g,b;
  if(f==='pvc'||f==='latex'){const k=.3+.7*Math.pow(s,1.4),h=Math.pow(Math.max(0,s-1),1.4)*210;r=c[0]*k+h;g=c[1]*k+h;b=c[2]*k+h}
  else if(f==='leather'){const k=.5+.5*s,n=(((x*7+y*13)^(x*3))%9)-4,h=Math.max(0,s-1.15)*120;r=c[0]*k+n+h;g=c[1]*k+n+h;b=c[2]*k+n+h}
  else if(f==='sequin'){const k=.55+.45*s,sp=((x*73856093^y*19349663)>>>0)%100<9?140:0;r=c[0]*k+sp;g=c[1]*k+sp;b=c[2]*k+sp}
  else if(f==='satin'){const k=.5+.5*s,h=Math.max(0,s-1)*90;r=c[0]*k+h;g=c[1]*k+h;b=c[2]*k+h}
  else{const k=.42+.58*s;r=c[0]*k;g=c[1]*k;b=c[2]*k}
  o[i]=r;o[i+1]=g;o[i+2]=b};
 const skin=(r,g,b,i,damp)=>{if(damp){const l=r*.3+g*.59+b*.11,s=1+(clamp(l/SL,.4,1.6)-1)*.3;o[i]=T[0]*s;o[i+1]=T[1]*s;o[i+2]=T[2]*s}else{o[i]=r*kr;o[i+1]=g*kg;o[i+2]=b*kb}};
 for(let y=0;y<S;y++){const w=y/S;for(let x=0;x<S;x++){const i=(y*S+x)*4,r=d[i],g=d[i+1],b=d[i+2],u=x/S,l=r*.3+g*.59+b*.11,sk=isSkin(r,g,b);o[i+3]=255;let rf=sk?.55:.82;
  const reg=a.f?(w<.47&&(u<.31||u>.69)?'L':w>.74&&(u<.17||u>.83)?'H':w>.72&&(u<.34||u>.66)?'S':w>=.47&&w<=.76&&(u<.31||u>.69)?'A':'T'):(w<.32&&(u>.21&&u<.4||u>.6&&u<.79)?'S':u<.29||u>.71?(w>.56?'L':w<.1?'H':'A'):'T');
  if(reg==='L'&&bot){const lt=a.f?w/.47:1-(w-.56)/.44;
   if(spec.legs==='pants'||spec.legs==='shorts'&&lt>.5){if(sk)skin(r,g,b,i);else{fin(bot,spec.bf||'cotton',l,x,y,i);rf=RF[spec.bf]||.85}}
   else if(spec.legs!=='shorts'&&lt>spec.cut){fin(bot,spec.bf||'cotton',l,x,y,i);rf=RF[spec.bf]||.85}
   else{skin(r,g,b,i,1);const lg=spec.legs;
    if(lg==='boots'&&lt<.4&&boot){fin(boot,'pvc',l,x,y,i);rf=.14}
    else if(lg==='stock'||lg==='sheer'||lg==='white'||lg==='thigh'&&lt<.56){const k=lg==='sheer'?.42:lg==='white'?.68:.66,c=lg==='white'?250:12;if(lg==='thigh'&&lt>.5){o[i]=o[i+1]=o[i+2]=10}else{o[i]=o[i]*(1-k)+c*k;o[i+1]=o[i+1]*(1-k)+c*k;o[i+2]=o[i+2]*(1-k)+c*k}rf=.4}
    else if(lg==='fish'){const a1=((x+y)%net)<net*.16,a2=((x-y+S*4)%net)<net*.16;if(a1||a2){o[i]=o[i+1]=o[i+2]=8;rf=.5}}}}
  else if(reg==='S'&&shoe&&!sk){fin(shoe,'pvc',l,x,y,i);rf=.12}
  else if((reg==='A'||reg==='T')&&top&&!sk&&spec.tf==='bare')skin(r,g,b,i,1);
  else if(reg==='A'&&top&&(!sk||spec.sl===3)){if(spec.sl===0)skin(r,g,b,i,1);else if(spec.sl===1||spec.sl===3){fin(top,spec.tf,l,x,y,i);rf=RF[spec.tf]||.85}else{fin(arm||top,spec.tf,l,x,y,i);rf=RF[spec.tf]||.85}}
  else if(reg==='T'&&top&&!sk){if(spec.tf==='lace'&&(((x>>2)+(y>>2))%3===0)){skin(SK[0],SK[1],SK[2],i,0)}else fin(top,spec.tf,l,x,y,i);rf=RF[spec.tf]||.85}
  else if(sk)skin(r,g,b,i);else{o[i]=r;o[i+1]=g;o[i+2]=b}
  if((x&3)===0&&(y&3)===0){const j=((y>>2)*RS+(x>>2))*4;ro[j]=ro[j+1]=ro[j+2]=rf*255;ro[j+3]=255}}}
 const mk=(id,s)=>{const c=document.createElement('canvas');c.width=c.height=s;c.getContext('2d').putImageData(id,0,0);const t=new THREE.CanvasTexture(c);t.flipY=false;t.anisotropy=4;return t};
 const map=mk(out,S);map.colorSpace=THREE.SRGBColorSpace;const body=bodyM.clone();body.map=map;body.roughnessMap=mk(rd,RS);body.roughness=1;body.envMapIntensity=.9;
 let head=null;if(spec.tone&&headM&&headM.map&&headM.map.image){const HS=spec.hq?1024:512,hs=rbSrc(headM.map.image,HS),hd=hs.data,ho=new ImageData(HS,HS),hq=ho.data;
  for(let i=0;i<hd.length;i+=4){const r=hd[i],g=hd[i+1],b=hd[i+2];if(spec.bald&&(()=>{const q=i>>2,u=(q%HS)/HS,w=((q/HS)|0)/HS,eu=(u-.5)/.19,ew=(w-.47)/.2;return w>.22&&eu*eu+ew*ew>1&&(w>.7||!isSkin(r,g,b)||Math.max(r,g,b)-Math.min(r,g,b)<60||r*.3+g*.59+b*.11>SL*1.12)})()){const q=i>>2,u=(q%HS)/HS,w=((q/HS)|0)/HS,n=.97+.03*Math.sin(u*31)*Math.sin(w*27);hq[i]=T[0]*n;hq[i+1]=T[1]*n*.98;hq[i+2]=T[2]*n*.98}else if(isSkin(r,g,b)){hq[i]=r*kr;hq[i+1]=g*kg;hq[i+2]=b*kb}else{hq[i]=r;hq[i+1]=g;hq[i+2]=b}hq[i+3]=255}
  head=headM.clone();head.map=mk(ho,HS);head.map.colorSpace=THREE.SRGBColorSpace}
 v={body,head,bald:!!spec.bald};RBP.cache.set(key,v);return v}
function applyVariant(m,v){if(!v)return m;m.traverse(o=>{if(o.isMesh){if(v.bald&&/_opacity/.test(o.material.name)){o.visible=false;return}if(/_body/.test(o.material.name))o.material=v.body;else if(v.head&&/_head/.test(o.material.name))o.material=v.head}});return m}
function rbAv(n){return RB.av.find(a=>a.n===n)}
function realVar(n,spec,fem){const a=rbAv(n)||pick(RB.av.filter(x=>!!x.f===!!fem))||RB.av[0];const m=makeReal({n:a.n});m.userData.ph=Math.random()*6;applyVariant(m,rbVariant(a,spec));return m}
function sexySpec(id,tone,hi){const f=FO[id]||FO.pvc;return Object.assign({k:id+'|'+tone+(hi?'|h':''),tone,hi},f)}
const FAV={th:['Female_Adult_03','Female_Adult_05','Female_Adult_11','Female_Adult_12','Female_Adult_08'],ru:['Female_Adult_01','Female_Adult_04','Female_Adult_13','Female_Adult_17'],ng:['Female_Adult_05','Female_Adult_08','Female_Adult_12','Female_Adult_03']};
const favOK=e=>{const l=FAV[e].filter(n=>rbAv(n));return l.length?l:RB.av.filter(a=>a.f).map(a=>a.n)};
function toneFromHex(h){const c=hexRGB(h),l=(c[0]*.3+c[1]*.59+c[2]*.11)/255;return l>.76?'eu':l>.62?'th':l>.48?'th2':'ng'}
/* generic upgrade for every procedural NPC: same call signature as makePerson */
function personReal(shirt,skin,pants,hat,cap,o={}){const fem=!!(o.outfit||o.heels||o.hair===1||o.hair===3);const tone=toneFromHex(skin||'#d9a37a');
 if(fem){const om={bikini:['fishnet','hotpants','sequinP','bodycon'],sequin:['sequinG','sequinP','pvc'],dress:['bodycon','lace','pvc','leather','flight','satinBk','pvcRed'],top:['hotpants','boots','cop','nurse','maid','fishnet']}[o.outfit];
  if(om)return realVar(pick(favOK(tone==='ng'?'ng':tone==='eu'?'ru':'th')),sexySpec(pick(om),tone==='eu'?'ru':tone),1);
  const sp={k:'c|'+shirt+pants+tone,tone,top:shirt,tf:'cotton',bot:pants,bf:'cotton',legs:o.shorts?'shorts':'pants',sl:-1};return realVar(pick(favOK('th')),sp,1)}
 const bare=shirt===skin,sp={k:'m|'+shirt+pants+tone+(o.shorts?1:0)+(bare?1:0),tone,top:bare?null:shirt,tf:'cotton',bot:pants,bf:'cotton',legs:o.shorts?'shorts':'pants',sl:-1};
 if(bare)sp.top='#000',sp.tf='bare';const males=RB.av.filter(a=>!a.f);const m=realVar(pick(males).n,sp,0);if(cap&&shirt==='#6b4a2e')addAcc(m,'capc');return m}
function pedReal(p){const r=Math.random(),fem=r<.45;let tone=Math.random()<.62?pick(['th','th2']):pick(['eu','ru','eu','ng','it']);
 if(fem){const night=darkness()>.3,sexy=night&&Math.random()<.25;if(sexy)return realVar(pick(favOK(tone==='ng'?'ng':tone==='eu'||tone==='ru'?'ru':'th')),sexySpec(pick(FO_SEXY),tone),1);
  const li=Math.random()*6|0,tc=['#ffffff','#ff8fab','#f1c40f','#3498db','#9b59b6','#222222'][li],bc=['#1f2a44','#f2f2f2','#3e5d8f','#222222','#8a6a4a','#c0392b'][li],leg=['pants','bare','shorts','pants','bare','shorts'][li];tone=tone==='th2'?'th':tone==='eu'||tone==='it'?'ru':tone;
  return realVar(pick(RB.av.filter(a=>a.f)).n,{k:'f|'+li+tone,tone,top:tc,tf:pick(['cotton','satin']),bot:bc,bf:'cotton',legs:leg,cut:.55,sl:-1,shoe:pick(['#ffffff','#111111','#c08060'])},1)}
 const li=Math.random()*5|0,tc=['#e74c3c','#3498db','#ffffff','#2ecc71','#222222'][li],bc=['#22324a','#c8b48a','#3b3b3b','#1d1d1d','#6b5a45'][li],t2=tone==='th2'?'th':tone==='eu'||tone==='it'?'ru':tone;return realVar(pick(RB.av.filter(a=>!a.f)).n,{k:'p|'+li+t2,tone:t2,top:tc,tf:'cotton',bot:bc,bf:'cotton',legs:li%2?'shorts':'pants',sl:-1},0)}
/* bone poses for real people standing in for the procedural rig */
function rPose(m,mode,t=0,k=0){const u=m.userData,s=m.children[0];if(!u.bn){u.bn={};for(const n of['L_UpperArm','R_UpperArm','L_Forearm','R_Forearm','L_Thigh','R_Thigh','L_Calf','R_Calf','Spine1','Head','Pelvis'])u.bn[n]=s.getObjectByName('Bip01_'+n)}
 m.updateMatrixWorld(true);const B=u.bn,lat=new THREE.Vector3(0,0,1).applyQuaternion(m.getWorldQuaternion(new THREE.Quaternion())),up=new THREE.Vector3(0,1,0);
 if(mode==='sit'){for(const sd of['L','R']){boneRot(B[sd+'_Thigh'],lat,1.5);boneRot(B[sd+'_Calf'],lat,-1.45);boneRot(B[sd+'_UpperArm'],lat,.35);boneRot(B[sd+'_Forearm'],lat,.75)}}
 else if(mode==='lounge'){for(const sd of['L','R']){boneRot(B[sd+'_Thigh'],lat,1.2);boneRot(B[sd+'_Calf'],lat,-.6);boneRot(B[sd+'_UpperArm'],lat,-.1);boneRot(B[sd+'_Forearm'],lat,.3)}boneRot(B.Spine1,lat,.85);boneRot(B.Head,lat,.12+Math.sin(t*.02)*.08)}
 else if(mode==='ride'){for(const sd of['L','R']){boneRot(B[sd+'_Thigh'],lat,1.35);boneRot(B[sd+'_Calf'],lat,-1.2);boneRot(B[sd+'_UpperArm'],lat,.95);boneRot(B[sd+'_Forearm'],lat,.35)}}
 else if(mode==='dance'){const a=Math.sin(t*.09),b=Math.cos(t*.09);boneRot(B.Spine1,up,a*.35);boneRot(B.L_UpperArm,lat,1.2+b*.6);boneRot(B.R_UpperArm,lat,1.2-b*.6);boneRot(B.L_Forearm,lat,.8);boneRot(B.R_Forearm,lat,.8);boneRot(B.L_Thigh,lat,Math.max(0,a)*.5);boneRot(B.R_Thigh,lat,Math.max(0,-a)*.5)}
 else if(mode==='guard'){const p=k>0?1:k<0?-.3:0;for(const sd of['L','R']){boneRot(B[sd+'_UpperArm'],lat,.9+(sd==='L'?p*.7:0));boneRot(B[sd+'_Forearm'],lat,(sd==='L'?1.9*(1-Math.max(0,p)):1.9))}boneRot(B.Spine1,up,Math.sin(t*.05)*.1)}
 else if(mode==='arms'){for(const sd of['L','R']){boneRot(B[sd+'_UpperArm'],lat,.45);boneRot(B[sd+'_Forearm'],lat,1.6)}}}
function riderReal(g,x,y,col,o){const sk=pick(['#d9a37a','#b9825a','#f1c9a5']),m=personReal(col,sk,pick(PANTS),false,false,{shorts:Math.random()<.4});m.position.set(x,y-1.2,0);m.userData.mx.update(0);rPose(m,'ride');m.userData.frozen=1;g.add(m);return m}

/* ---- street girls: Thai (mostly), Russian, Nigerian, plus ladyboys you only discover by talking ---- */
const GNAMES={ru:['Natasha','Olga','Svetlana','Katya','Irina','Anastasia','Yulia','Daria','Polina','Vika','Masha','Alina','Oksana','Lena'],ng:['Blessing','Chioma','Ngozi','Precious','Adaeze','Funmi','Amaka','Favour','Tolu','Ify','Peace','Gift']};
const GLINE={
 th:{call:['Hello handsome man! Where you go?','You look like Brad Pitt! Little bit. From far away.','Sexy man! Come, I no bite. Only little bit.','Hey you! You have girlfriend? Now you have!','Where you stay? I give you good price, same same family price.','You very handsome. Also you have money? Two handsome!','Massage? Drink? Marry me? Up to you!','Mister! Mister! I love you long time... or short time, you choose.'],
  chat:['My buffalo is sick, but tonight I happy because I see you.','I have three jobs: bar, massage, and looking at you.','You know Thai food? I am Thai food. Spicy!','Yesterday one farang say he love me. Today he go home Germany. Same same.','I learn English from Netflix. Is very good, yes? Bloody hell!','My mama say find man with good heart. Good wallet also okay.','You want to know my age? Same same you, but younger.','In Isaan we have no beach. Here I have beach and you. Lucky me!','I no like Tinder. I like real man, standing here, buying drink.','You dance? No? Good. Me neither. We drink.'],
  hi:['Aww, you so sweet. My heart go boom boom.','You come back tomorrow? I wait you. Maybe.','You the best customer. I mean boyfriend. Same same!']},
 ru:{call:['Hey, you. Yes, you. You look like man who needs vodka and company.','In Russia it is minus thirty. Here is hot. You also hot.','Come here, I do not bite. Unless you are paying extra, joke!','I am Natasha. Of course I am Natasha. Everybody is Natasha.'],
  chat:['Thai beer is like water. Russian men drink it like water. Very confusing.','My grandmother killed a bear with spoon. I am softer. Little bit.','Pattaya is like Sochi but people smile. Strange.','Is ok, you can look. Looking is free. Touching has price list.','I came for two weeks holiday. That was four years ago.','You want romance? Buy roses. You want honesty? Buy vodka.'],
  hi:['Okay. You are not so bad. For tourist.','I will let you buy me dinner. This is great honour.']},
 ng:{call:['Hello my darling! Come and see me, I don\'t bite oh!','Fine boy! Where you dey go? Come here!','You be ladies man, I can see it! Come chop life with me.','Handsome! Your face is shining like new Toyota!'],
  chat:['My mama call every day. I tell her I work in hotel. Is true, I visit many hotel.','Thai food is sweet. Nigerian food will make you cry, but in a good way.','You think this is hot? Lagos in March would cook you like suya.','God don bless you with fine face. Now bless me with drink.','Last week one man promise me Range Rover. He give me tuk-tuk ride. I laughed.','I am very honest woman. I will honestly finish your wallet, joke oh!'],
  hi:['Ah! You are my favourite customer now. Don\'t tell the others.','My darling, you get sense and money. Rare combo!']},
 lb:{tell:['Darling... before we go, I tell you something. I am ladyboy. Born Somchai, upgrade to Fon. Still want?','Hey, you very nice so I be honest: I am ladyboy na. Best of both worlds, ka!','Okay handsome, small surprise: I am ladyboy. Same same but different!'],
  ok:['You not run away! You very cool man. Respect.','Pattaya man! Nothing surprise you anymore.'],no:['No problem ka! Still friends. I find you a real girl, my cousin. Maybe.','Up to you na! I still love you. Little bit.']}};
function free2Init(){const used=new Set();for(const f of FREE){const r=Math.random();f.eth=r<.68?'th':r<.86?'ru':'ng';f.lb=f.eth==='th'&&Math.random()<.15;if(f.eth!=='th')f.name=pick(GNAMES[f.eth]);f.out=pick(FO_SEXY);f.tone=f.eth==='th'?pick(['th','th','th2','eu']):f.eth==='ru'?pick(['ru','eu']):pick(['ng','ng2']);f.chats=0}}
function freeCall(f){const L=GLINE[f.eth]||GLINE.th;if(f.chase)return pick(['Wait for me, handsome!','Hey! Slow down! I wanna come too!','You so sexy I follow you everywhere!','Where you go without me?!']);return pick(L.call)}
function makeGirl(f){if(!f.av){const l=favOK(f.eth||'th');f.av=pick(l)}return realVar(f.av,sexySpec(f.out||'pvc',f.tone||'th',1),1)}
function freePrice(f,lt){const base=(lt?3500:1500)*(f.eth==='ru'?1.4:1);return Math.max(lt?1500:700,Math.round((base-f.hearts*150)*(1-APPEAL/250)/50)*50)}
function freeMenu2(f){const L=GLINE[f.eth]||GLINE.th,flag={th:'🇹🇭',ru:'🇷🇺',ng:'🇳🇬'}[f.eth]||'';
 const freeST=f.hearts>=4&&APPEAL>=60,freeLT=f.hearts>=5&&APPEAL>=75,go=lt=>{const p=lt?(freeLT?0:freePrice(f,1)):(freeST?0:freePrice(f,0));
   const doIt=()=>{if(p&&!pay(p))return;closeMenu();f._hrs=lt?8:pick([2,3]);f.chase=0;f.comp=0;if(p&&nearCop(220)&&Math.random()<.35){addWanted(1);toast('A cop saw the cash change hands!',150)}if(!p)toast(`${f.name} waves away your money. “For you? Free. You too sexy.”`,180);gainXP(lt?25:15,'Night out');roomScene(f)};
   if(f.lb&&!f.rev){f.rev=1;openMenu(`${f.name} ${flag}`,`“${pick(GLINE.lb.tell)}”`,[['No problem, let\'s go!',()=>{f.line=pick(GLINE.lb.ok);doIt()}],['Maybe another time…',()=>{f.line=pick(GLINE.lb.no);freeMenu2(f)}]]);return}doIt()};
 openMenu(`${f.name} ${flag}  ${'♥'.repeat(f.hearts)}${'♡'.repeat(5-f.hearts)}`,`“${f.line||(f.line=pick(L.call))}”`,[
  ['Chat',()=>{f.chats++;if(f.lb&&!f.rev&&f.chats>=2){f.rev=1;f.line=pick(GLINE.lb.tell)}else f.line=f.hearts>=3&&Math.random()<.4?pick(L.hi):pick(L.chat);if(f.hearts<2+(APPEAL>50?1:0)&&Math.random()<.45+APPEAL/250)f.hearts++;freeMenu2(f)}],
  ['Buy her a drink from the beer cart · ฿100',()=>{if(pay(100)){f.hearts=Math.min(5,f.hearts+1);f.line=pick(LINES.thanks);drink(.4);freeMenu2(f)}}],
  [`Short time (2-3 hrs) · ${freeST?'FREE ♥':'฿'+freePrice(f,0).toLocaleString()}`,()=>go(0)],
  [`Long time (all night) · ${freeLT?'FREE ♥':'฿'+freePrice(f,1).toLocaleString()}`,()=>go(1)],
  [f.comp?'Tell her to wait here':`Ask her to tag along${APPEAL<55||f.hearts<3?' (needs appeal 55 & ♥♥♥)':''}`,()=>{if(f.comp){f.comp=0;f.line='Okay... I wait. Don\'t forget me!';freeMenu2(f);return}if(APPEAL<55||f.hearts<3){f.line='Hmm, maybe when I know you better.';freeMenu2(f);return}f.comp=1;f.line='Yay! I come with you. If police come, I handle them!';closeMenu();toast(`${f.name} is tagging along. She'll get in the way of any cops chasing you.`,200)},false],
  ['Say goodbye',()=>{f.line=null;closeMenu()}]])}
/* venue hostesses & dancers: bar fine */
function barFineOpt(n){return['Pay her bar fine & take her out…',()=>bfMenu(n)]}
function bfMenu(n){const fs=n.hearts>=4&&APPEAL>=60,fl=n.hearts>=5&&APPEAL>=75,bf=P.inside&&P.inside.type==='gogo'?1000:700,pr=lt=>Math.max(lt?2000:1000,Math.round(((lt?3500:1500)-n.hearts*150)*(1-APPEAL/250)/50)*50)+bf;
 const go=lt=>{const p=(lt?fl:fs)?0:pr(lt);if(p&&!pay(p))return;closeMenu();const sh={name:n.name,gone:0,m:null,_hrs:lt?8:pick([2,3]),hearts:n.hearts};const i=IN.npcs.indexOf(n);if(i>=0){scene.remove(n.m);disposePerson(n.m);IN.npcs.splice(i,1)}exitVenue();if(!p)toast(`${n.name} pays her own bar fine. “You too sexy, mister!”`,180);gainXP(lt?25:15,'Night out');setTimeout(()=>roomScene(sh),60)};
 openMenu(`${n.name}  ${'♥'.repeat(n.hearts)}${'♡'.repeat(5-n.hearts)}`,APPEAL>=60?'“For you? I go anywhere.”':'“Bar fine first, then we go, na.”',[[`Short time · ${fs?'FREE ♥':'฿'+pr(0).toLocaleString()}`,()=>go(0)],[`Long time · ${fl?'FREE ♥':'฿'+pr(1).toLocaleString()}`,()=>go(1)],['Back',()=>n.role==='dancer'?dancerMenu(n):girlMenu(n)]])}

/* ---- sex appeal: outfit + bling + money + hearts won + level ---- */
const HSEEN=new WeakMap();
function heartScan(list){for(const n of list){const h=n.hearts||0,p=HSEEN.get(n)||0;if(h>p){V23.ht+=h-p;v23Save()}if(h!==p)HSEEN.set(n,h)}}
function appealCalc(){const o=OUTFITS.find(x=>x.n===(P.look||'Male_Adult_01')),a=ACCS.find(x=>x.id===P.acc),val=(o?o.p:0)+(a?a.p:0)+(V23.watch||0);
 const dress=32*Math.min(1,Math.sqrt(val/42000)),w=P.money+(P.bank||0)+V23.props.reduce((s,id)=>s+((PROPS.find(p=>p.id===id)||{p:0}).p),0),money=30*clamp((Math.log10(Math.max(1,w))-3)/3.5,0,1),hearts=28*Math.min(1,V23.ht/40),lvl=10*Math.min(1,((P.lvl||1)-1)/20);
 return Math.round(dress+money+hearts+lvl)}
function appealHud(){let e=$('sapw');if(!e){e=document.createElement('div');e.id='sapw';e.innerHTML='<div id="sapl"></div><div class="bar" id="sap"><i></i></div>';const x=$('xpw');x.parentNode.insertBefore(e,x.nextSibling)}
 $('sapl').textContent=`♥ SEX APPEAL ${APPEAL}`;$('sap').firstChild.style.width=APPEAL+'%'}
let v23Last=0;
function v23Frame(){if(!started)return;if(frame-v23Last>=30){v23Last=frame;heartScan(FREE);if(IN)heartScan(IN.npcs);const a=appealCalc();if(a!==APPEAL){const up=a>APPEAL&&Math.floor(a/20)>Math.floor(APPEAL/20)&&APPEAL>0;APPEAL=a;if(up)toast(`♥ Sex appeal up to ${a}! The girls are noticing you.`,160)}appealHud();propTick()}
 if(P.inside||!RB.ok)return;const dt=Math.min(.05,SDT);
 /* chasers & companions */
 let nCh=0;for(const f of FREE){if(f.chase||f.comp)nCh++}
 if(APPEAL>=80&&frame%90===0&&nCh<3&&FREE.near)for(const f of FREE.near){if(!f.chase&&!f.comp&&f.d<220&&f.hearts>=1&&Math.random()<.25){f.chase=1;nCh++;if(toastT<=0)toast(`${f.name}: “${freeCall(f)}”`,140);break}}
 const chaser=cops.length&&P.wanted>0?cops.reduce((b,c)=>{const d=dist(c.x,c.y,P.x,P.y);return d<(b?b.d:260)?{c,d}:b},null):null;
 for(const f of FREE){if(!f.chase&&!f.comp)continue;if(P.inV&&dist(f.x,f.y,P.x,P.y)>500){f.chase=0;if(!f.comp)continue}
  let tx=P.x,ty=P.y,stop=14;if(chaser){tx=P.x+(chaser.c.x-P.x)*.4;ty=P.y+(chaser.c.y-P.y)*.4;stop=4}
  const dx=tx-f.x,dy=ty-f.y,d=Math.hypot(dx,dy);if(d>stop){const sp=Math.min(d-stop,(d>80?62:26)*dt*(P.inV?2:1));f.x+=dx/d*sp;f.y+=dy/d*sp;f.a=Math.atan2(dy,dx)}
  if(chaser)for(const c of cops){const cd=dist(c.x,c.y,f.x,f.y);if(cd<22&&cd>.1){c.x=f.x+(c.x-f.x)/cd*22;c.y=f.y+(c.y-f.y)/cd*22;if(P.bust>0)P.bust=Math.max(0,P.bust-3);if(!f.blk||frame-f.blk>600){f.blk=frame;toast(`${f.name} is getting in the cops' way! “Officer, you so handsome! Selfie?”`,160)}}}
  if(f.chase&&frame%1800===0&&Math.random()<.3)f.chase=0}}

/* ---- fitting room preview for clothes shops ---- */
let FIT=null;
function fitInit(){if(FIT)return FIT;const c=document.createElement('canvas');c.width=360;c.height=440;c.style.cssText='width:100%;max-width:300px;height:auto;border-radius:12px;display:block;margin:0 auto 10px;border:1px solid #19D6F2;box-shadow:0 0 24px rgba(255,79,216,.35)';
 const r=new THREE.WebGLRenderer({canvas:c,antialias:true});r.setPixelRatio(1);r.setSize(360,440,false);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;r.shadowMap.enabled=true;
 const sc=new THREE.Scene();sc.background=new THREE.Color('#1c1016');const cam=new THREE.PerspectiveCamera(32,360/440,1,400);cam.position.set(44,12,6);cam.lookAt(0,9.2,0);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o)),add=(g,m,x,y,z,ry=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;sc.add(o);return o};
 add(new THREE.CircleGeometry(40,40).rotateX(-Math.PI/2),M('#3a1f2b',{roughness:.9}),0,0,0);add(new THREE.CylinderGeometry(7,7.6,.8,40),M('#d4af37',{metalness:.9,roughness:.25}),0,.4,0);
 add(new THREE.PlaneGeometry(60,40),M('#2a1620'),-16,20,0,Math.PI/2);
 const cg=new THREE.PlaneGeometry(20,34,60,1),pp=cg.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,Math.sin(pp.getX(i)*1.4)*.9);cg.computeVertexNormals();const cm=M('#8a0f24',{roughness:.75,side:THREE.DoubleSide});
 for(const z of[-1,1])add(cg,cm,-6,17,z*15,z>0?Math.PI:0);
 add(new THREE.BoxGeometry(.6,26,16),M('#d4af37',{metalness:1,roughness:.2}),-15.4,15,0);add(new THREE.BoxGeometry(.5,24,14),M('#aab6c4',{metalness:1,roughness:.04,envMapIntensity:2}),-15,15,0);
 const bm=new THREE.MeshBasicMaterial({color:'#fff3d0'});for(let i=0;i<7;i++){add(new THREE.SphereGeometry(.55,10,8),bm,-14.6,3+i*3.6,-7.6);add(new THREE.SphereGeometry(.55,10,8),bm,-14.6,3+i*3.6,7.6)}
 add(new THREE.CylinderGeometry(.18,.18,30,6).rotateX(Math.PI/2),M('#c0c0c0',{metalness:1,roughness:.3}),-11,33,0);
 sc.add(new THREE.HemisphereLight('#ffe6d6','#2a1020',1.4));const key=new THREE.SpotLight('#fff1dc',2600,0,.55,.6,1.7);key.position.set(32,42,18);key.target.position.set(0,8,0);key.castShadow=true;sc.add(key,key.target);
 const rim=new THREE.PointLight('#ff4fd8',500,80,1.8);rim.position.set(-10,22,-12);sc.add(rim);const rim2=new THREE.PointLight('#19d6f2',500,80,1.8);rim2.position.set(-10,22,12);sc.add(rim2);
 FIT={c,r,sc,cam,m:null,n:null,on:0,t:0,lt:0};return FIT}
function fitShow(n){const F=fitInit();if(F.n===n&&F.m)return;if(F.m){F.sc.remove(F.m);disposePerson(F.m);F.m=null}F.n=n;if(!rbAv(n)){rbOne(n);setTimeout(()=>{if(F.n===n&&menuOpen)fitShow(n)},700);return}
 F.m=makeReal({n});F.m.position.y=.8;F.m.traverse(o=>{if(o.isMesh)o.castShadow=true});if(P.acc)addAcc(F.m,P.acc);F.sc.add(F.m);
 if(!F.on){F.on=1;F.lt=performance.now();const loop=()=>{if(!menuOpen||!F.c.isConnected){F.on=0;return}const nw=performance.now(),dt=Math.min(.05,(nw-F.lt)/1000);F.lt=nw;F.t+=dt;if(F.m){F.m.rotation.y=Math.sin(F.t*.6)*.9;realAnim(F.m,dt,'idle')}F.r.render(F.sc,F.cam);requestAnimationFrame(loop)};requestAnimationFrame(loop)}}
function fitMenu(s,list,i){i=(i+list.length)%list.length;const o=list[i],L=P.lvl||1,have=P.looks||['Male_Adult_01'],own=have.includes(o.n),cur=(P.look||'Male_Adult_01')===o.n;
 const F=fitInit();fitShow(o.n);
 openMenu(`${s.name} · fitting room`,`${o.name}  ${own?(cur?'· wearing now':'· owned'):L<o.l?`· unlocks at level ${o.l}`:'· ฿'+o.p.toLocaleString()}`,[
  [cur?'✓ Wearing this':own?'Wear this':L<o.l?`Locked until level ${o.l}`:`Buy & wear · ฿${o.p.toLocaleString()}`,()=>{if(cur)return;if(!own){if(L<o.l)return;if(!pay(o.p))return;P.looks=[...have,o.n];gainXP(20,'New look')}wearOutfit(o.n);toast(`Now wearing: ${o.name}. Looking sharp!`,150);fitMenu(s,list,i)},cur||(!own&&L<o.l)],
  ['◀ Previous',()=>fitMenu(s,list,i-1)],['Next ▶',()=>fitMenu(s,list,i+1)],['Back to the rails',()=>clothMenu(s)]],F.c)}

/* ---- property, investments (sold by SDBR Properties) ---- */
const PROPS=[{id:'studio',name:'Studio condo · Soi Buakhao',p:45000,r:120},{id:'jcondo',name:'Sea-view condo · Jomtien',p:120000,r:330},{id:'shop',name:'Shophouse · Soi 6',p:220000,r:620},{id:'villa',name:'Pool villa · East Pattaya',p:480000,r:1400},{id:'tower',name:'Penthouse · Wong Amat',p:950000,r:2900},{id:'hotel',name:'Boutique hotel · Beach Road',p:2200000,r:7200}];
function propTick(){const hr=Math.floor(clock/60);if(V23.hr<0){V23.hr=hr;return}if(hr<=V23.hr)return;const n=Math.min(24,hr-V23.hr);V23.hr=hr;let inc=0;for(const id of V23.props){const p=PROPS.find(x=>x.id===id);if(p)inc+=p.r*n}
 for(const iv of V23.inv){const k=iv.risk?rnd(-.06,.09):rnd(-.01,.025);iv.v=Math.max(0,Math.round(iv.v*(1+k*n/2)))}if(inc>0){P.money+=inc;toast(`SDBR Properties: rent collected · +฿${inc.toLocaleString()}`,140)}v23Save()}
free2Init();
