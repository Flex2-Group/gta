/* ================= renderer & scene ================= */
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:!LOW,powerPreference:'high-performance'})}catch(e){$('err').style.display='flex';$('err').textContent='GTA: Pattaya needs WebGL, which this browser or device has turned off.';throw e}
renderer.setPixelRatio(Math.min(LOW?1.2:1.6,window.devicePixelRatio||1));renderer.setSize(VW,VH);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xbfd9e6,900,4200);
const camera=new THREE.PerspectiveCamera(62,VW/VH,2,8000);
let composer=null,bloom=null,gtao=null,smaa=null,grade=null;
const GFX_L=['low','high','ultra'],GFX_SET=localStorage.getItem('pattz-gfx');let GFX=GFX_L.includes(GFX_SET)?GFX_SET:(LOW?'low':'ultra');
const GradeShader={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.34},uSat:{value:1.12},uCon:{value:1.07},uCA:{value:.0016},uGrain:{value:.028}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uVig,uSat,uCon,uCA,uGrain;varying vec2 vUv;
 void main(){vec2 d=vUv-.5;vec2 o=d*uCA*length(d)*4.;vec3 c=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=(c-.5)*uCon+.5;
 c+=mix(vec3(-.012,.004,.022),vec3(.026,.012,-.016),smoothstep(.15,.85,l));
 c*=mix(1.-uVig,1.,smoothstep(.95,.25,length(d)*1.3));
 c+=(fract(sin(dot(vUv*vec2(1733.,977.)+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*uGrain;
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`};
function setupGfx(){composer=null;bloom=gtao=smaa=grade=null;
 const dpr=window.devicePixelRatio||1,pr=GFX==='ultra'?Math.min(2,dpr):GFX==='high'?Math.min(1.5,dpr):Math.min(1.1,dpr);renderer.setPixelRatio(pr);renderer.setSize(VW,VH);
 const sm=GFX==='ultra'?4096:GFX==='high'?2048:1024;if(sun.shadow.mapSize.x!==sm){sun.shadow.mapSize.set(sm,sm);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 const fr=GFX==='ultra'?800:650;sc.left=-fr;sc.right=fr;sc.top=fr;sc.bottom=-fr;sc.updateProjectionMatrix();
 if(GFX==='low')return;
 composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
 if(GFX==='ultra'){gtao=new GTAOPass(scene,camera,VW,VH);{const ov=gtao.overrideVisibility.bind(gtao);gtao.overrideVisibility=function(){ov();this.scene.traverse(o=>{if(o.userData.noAO)o.visible=false})}}gtao.output=GTAOPass.OUTPUT.Default;gtao.blendIntensity=.9;
  gtao.updateGtaoMaterial({radius:9,distanceExponent:1.6,thickness:5,scale:1.1,samples:12,distanceFallOff:1,screenSpaceRadius:false});gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:12});composer.addPass(gtao)}
 bloom=new UnrealBloomPass(new THREE.Vector2(VW/2,VH/2),.5,.45,.86);composer.addPass(bloom);composer.addPass(new OutputPass());
 grade=new ShaderPass(GradeShader);composer.addPass(grade);smaa=new SMAAPass(VW*pr,VH*pr);composer.addPass(smaa);composer.setSize(VW,VH);bloom.setSize(VW/2,VH/2)}
function cycleGfx(){GFX=GFX_L[(GFX_L.indexOf(GFX)+1)%3];localStorage.setItem('pattz-gfx',GFX);setupGfx();toast(`Graphics: ${GFX==='ultra'?'Ultra (ambient occlusion, 4K shadows)':GFX==='high'?'High':'Low (fastest)'}. Press G to change.`,180)}
let perfN=0,perfT=0;function perfWatch(dt){if(GFX!=='ultra'||GFX_SET||perfN<0||!started||paused||menuOpen)return;perfN++;if(perfN>60)perfT+=dt;if(perfN>=660){if(perfT/600>40){GFX='high';setupGfx();toast('Switched graphics to High to keep things smooth. Press G to change.',220)}perfN=-1}}
function resize(){VW=innerWidth;VH=innerHeight;renderer.setSize(VW,VH);camera.aspect=VW/VH;camera.updateProjectionMatrix();if(composer){composer.setSize(VW,VH);bloom.setSize(VW/2,VH/2)}const b=$('bm');b.width=VW*devicePixelRatio|0;b.height=VH*devicePixelRatio|0}
addEventListener('resize',resize);
const srgb=(hex)=>new THREE.Color(hex);
/* sky */
const skyU={top:{value:srgb('#3d8fd6')},hor:{value:srgb('#bfe3f2')},sunDir:{value:new THREE.Vector3(0,1,0)},sunCol:{value:srgb('#fff2d0')},moonDir:{value:new THREE.Vector3(0,1,0)},night:{value:0},time:{value:0},cloudCol:{value:srgb('#ffffff')}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(10000,32,16),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
 fragmentShader:`uniform vec3 top,hor,sunDir,sunCol,moonDir,cloudCol;uniform float night,time;varying vec3 vD;
 float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
 float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
 void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(hor,top,pow(clamp(d.y*1.6,0.,1.),.5));
  float s=max(dot(d,sunDir),0.),day=1.-night;
  c+=sunCol*(pow(s,6.)*.22+pow(s,48.)*.4)*day;c=mix(c,hor*1.06,exp(-y*14.)*.45);
  if(d.y>0.&&night>.02){vec2 sp=d.xz/(d.y+.35)*260.;vec2 g=floor(sp);float r=h21(g);float st=step(.982,r)*smoothstep(.45,0.,length(fract(sp)-.5))*(.55+.45*sin(time*2.5+r*80.));c+=vec3(.9,.95,1.)*st*night*1.6*smoothstep(0.,.2,d.y);}
  float m=max(dot(d,moonDir),0.);c+=vec3(.92,.94,1.)*(smoothstep(.99955,.9998,m)*1.8+pow(m,300.)*.25+pow(m,12.)*.04)*night;
  c+=sunCol*smoothstep(.99935,.99975,s)*9.*day;
  if(d.y>0.){vec2 uv=d.xz/(d.y+.09)*1.3+vec2(time*.0035,time*.0012);float n=fbm(uv),cov=smoothstep(.5,.8,n),dn=fbm(uv*2.3+7.);
   vec3 lit=cloudCol,sh=cloudCol*mix(.55,.8,day)*vec3(.92,.95,1.03);vec3 cc=mix(sh,lit,smoothstep(.25,.8,dn));cc+=sunCol*pow(s,5.)*.7*day*(1.-cov*.5);
   c=mix(c,cc,cov*smoothstep(0.,.14,d.y)*.93);}
  if(d.y<0.)c=hor*.85;
  gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-1;scene.add(sky);
const hemi=new THREE.HemisphereLight(0xcfe8ff,0x5b5040,.9);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d6,2.4);sun.castShadow=true;sun.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);
const sc=sun.shadow.camera;sc.left=-650;sc.right=650;sc.top=650;sc.bottom=-650;sc.near=10;sc.far=4000;sun.shadow.bias=-.0004;sun.shadow.normalBias=1.5;
scene.add(sun);scene.add(sun.target);
/* environment for reflections */
const pmGen=new THREE.PMREMGenerator(renderer);let envRT=null,envFrame=-1e9;
function refreshEnv(){const s2=new THREE.Scene(),k=sky.clone();k.position.set(0,0,0);s2.add(k);const rt=pmGen.fromScene(s2,.04);if(envRT)envRT.dispose();envRT=rt;scene.environment=rt.texture}
refreshEnv();setupGfx();

