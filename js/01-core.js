const T=THREE,V=T.Vector3,$=i=>document.getElementById(i);
const R=new T.WebGLRenderer({powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(R.domElement);
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();console.warn('[HD] WebGL context lost')});
R.domElement.addEventListener('webglcontextrestored',()=>{console.info('[HD] WebGL context restored');if(typeof size==='function')size()});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.5,2000),U={time:{value:0},sunC:{value:new T.Color()},sunV:{value:new V()},sunD:{value:new V()}};

// procedural noise
const hash=(x,y)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y,p=1e9)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),m=n=>(n%p+p)%p,h=(a,b)=>hash(m(a),m(b));return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1,y*2.1)*.3+noise(x*4.3,y*4.3)*.15;
const sm=(v,a,b)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const trackProfile=window.HD_TRACK.profiles.find(profile=>profile.id===window.HD_TRACK.activeId)||window.HD_TRACK.profiles[0];
const rr=a=>trackProfile.radius(a),ry=a=>trackProfile.elevation(a);
function raw(x,z){const r=Math.hypot(x,z),a=Math.atan2(z,x),s=r-rr(a),b=ry(a),n=fbm(x*.012,z*.012);
const nat=s<0?mix(b,-7,sm(-s,25,90))+(n-.5)*4:b+(n-.35)*60*sm(s,14,130);return mix(b,nat,sm(Math.abs(s),9,30))}
// hydraulic erosion on a heightfield
const G=321,S=1000/(G-1),H=new Float32Array(G*G),TX=320,TZ=-320;
for(let j=0;j<G;j++)for(let i=0;i<G;i++)H[j*G+i]=raw(i*S-500,j*S-500);
const bil=(x,y)=>{const i=Math.min(G-2,Math.max(0,x|0)),j=Math.min(G-2,Math.max(0,y|0)),u=Math.min(1,Math.max(0,x-i)),v=Math.min(1,Math.max(0,y-j)),p=j*G+i;return mix(mix(H[p],H[p+1],u),mix(H[p+G],H[p+G+1],u),v)};
for(let k=0;k<50000;k++){let x=hash(k,7)*(G-2),y=hash(k,8)*(G-2),dx=0,dy=0,v=1,w=1,sed=0;
for(let n=0;n<30;n++){const i=x|0,j=y|0,u=x-i,t=y-j,p=j*G+i,a=H[p],b=H[p+1],c=H[p+G],d=H[p+G+1],h=bil(x,y);
dx=dx*.2-((b-a)*(1-t)+(d-c)*t)*.8;dy=dy*.2-((c-a)*(1-u)+(d-b)*u)*.8;const l=Math.hypot(dx,dy);if(!l)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<0||y<0||x>=G-1||y>=G-1)break;
const dh=bil(x,y)-h,cap=Math.max(-dh,.01)*v*w*3,q=dh>0?-Math.min(dh,sed):sed>cap?-(sed-cap)*.3:Math.min((cap-sed)*.3,-dh);sed+=q;
H[p]-=q*(1-u)*(1-t);H[p+1]-=q*u*(1-t);H[p+G]-=q*(1-u)*t;H[p+G+1]-=q*u*t;v=Math.sqrt(Math.max(v*v-dh*4,0));w*=.97}}
for(let j=0;j<G;j++)for(let i=0;i<G;i++){const x=i*S-500,z=j*S-500,p=j*G+i,road=sm(Math.abs(Math.hypot(x,z)-rr(Math.atan2(z,x))),10,22);
H[p]=mix(5,mix(raw(x,z),H[p],road),sm(Math.max(Math.abs(x-TX),Math.abs(z-TZ)),80,130))}
function height(x,z){return bil((x+500)/S,(z+500)/S)}

// textures: albedo, normal map, roughness map from one noise field
function tex(base,amp,rep,road){const N=256,mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return[c,c.getContext('2d')]},maps=[mk(),mk(),mk()],d=maps.map(m=>m[1].createImageData(N,N));
const h=(x,y)=>noise(x/4,y/4,64)*.6+noise(x/16,y/16,16)*.4;
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,n=h(x,y);let col=base.map(c=>c*(1+(n-.5)*amp));
if(road){const u=x/N;if(Math.abs(u-.06)<.012||Math.abs(u-.94)<.012)col=[215,215,205];if(Math.abs(u-.5)<.012&&y<140)col=[235,180,40]}
const dx=(h((x+1)%N,y)-h((x+N-1)%N,y))*3,dy=(h(x,(y+1)%N)-h(x,(y+N-1)%N))*3,l=Math.hypot(dx,dy,1),ro=road?90+noise(x/32,y/32,8)*150:200+n*55;
[col,[128-dx/l*127,128+dy/l*127,128+127/l],[ro,ro,ro]].forEach((c,k)=>d[k].data.set([...c,255],i))}
const out=maps.map((m,k)=>{m[1].putImageData(d[k],0,0);const t=new T.CanvasTexture(m[0]);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep);t.anisotropy=8;return t});
out[0].encoding=T.sRGBEncoding;return{map:out[0],normalMap:out[1],roughnessMap:out[2]}}

// material patch: world position + extra emissive (caustics, SSS, rim)
function patch(m,code){m.customProgramCacheKey=()=>code;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvW=(modelMatrix*q).xyz;');
s.fragmentShader='varying vec3 vW;uniform float time;uniform vec3 sunC,sunV;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nvec3 E=normalize(vViewPosition);'+code)};return m}

const BUMP=k=>`{float hb=dot(diffuseColor.rgb,vec3(3.));vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt_=dot(sx,r1);
normal=normalize(abs(dt_)*normal-sign(dt_)*(dFdx(hb)*r1+dFdy(hb)*r2)*${k.toFixed(2)});}`;
// geometry clipmap terrain with high-detail texture splatting
const splat=(c,a)=>{const t=tex(c,a,[1,1]).map;t.encoding=T.LinearEncoding;return{value:t}};
const palette=trackProfile.terrain;
const layers={tg:splat(palette.grass,.85),ts:splat(palette.soil,.45),tr:splat(palette.rock,1.05),tw:splat(palette.highland,.2)};
const gm=patch(new T.MeshStandardMaterial({vertexColors:true,normalMap:tex([128,128,128],0,[1,1]).normalMap,normalScale:new T.Vector2(1.85,1.85),roughness:.9}),
BUMP(.14)+`if(vW.y<0.){vec2 p=vW.xz*.55;for(int i=1;i<4;i++)p+=vec2(sin(p.y+time*.8),cos(p.x+time*.7))*.7;
totalEmissiveRadiance+=sunC*pow(1.-abs(sin(p.x)*sin(p.y)),7.)*.35*smoothstep(-7.,-.2,vW.y);}`);
const base=gm.onBeforeCompile;gm.onBeforeCompile=q=>{base(q);Object.assign(q.uniforms,layers);
q.fragmentShader='uniform sampler2D tg,ts,tr,tw;\n'+q.fragmentShader.replace('#include <map_fragment>',`vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float sl=1.-abs(fn.y);
vec3 grassC=mix(texture2D(tg,vUv*.9).rgb,texture2D(tg,vUv*.16).rgb,.5)*vec3(.66,.78,.56);
vec3 soilC=texture2D(ts,vUv*1.15).rgb*vec3(.78,.60,.44);
float strata=.74+.26*sin(vW.y*1.35+texture2D(tr,vUv*.22).r*4.5);
vec3 rockC=texture2D(tr,vUv*.68).rgb*vec3(.52,.50,.48)*strata;
vec3 ridgeC=texture2D(tw,vUv*.55).rgb*vec3(.42,.48,.38);
vec3 g=mix(grassC,soilC,1.-smoothstep(.6,3.2,vW.y));
g=mix(g,rockC,smoothstep(.12,.38,sl));
g=mix(g,mix(ridgeC,rockC,.68),smoothstep(18.,38.,vW.y));
g=mix(g,soilC*.72,smoothstep(.54,.68,texture2D(tr,vUv*.09).r)*.62);
float vergeAo=.78+.22*smoothstep(0.,.45,texture2D(tr,vUv*4.8).r);
g*=vergeAo;diffuseColor.rgb*=pow(max(g,vec3(.02)),vec3(2.2));`)};
const M=64,levels=[2,4,8,16].map(c=>{const g=new T.PlaneGeometry(1,1,M,M);g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array((M+1)**2*3),3));
const m=new T.Mesh(g,gm);m.frustumCulled=false;m.receiveShadow=true;scene.add(m);return{c,g,key:''}});
function clip(px,pz){let inner=null;for(const L of levels){const{c,g}=L,x0=Math.round(px/(2*c))*2*c,z0=Math.round(pz/(2*c))*2*c,h=M*c/2,key=[x0,z0,inner&&inner.x,inner&&inner.z].join();
if(key!=L.key){L.key=key;const A=g.attributes,ix=[];
for(let j=0;j<=M;j++)for(let i=0;i<=M;i++){const k=j*(M+1)+i,x=x0-h+i*c,z=z0-h+j*c;let y=height(x,z);
if((i==0||i==M)&&j%2)y=(height(x,z-c)+height(x,z+c))/2;if((j==0||j==M)&&i%2)y=(height(x-c,z)+height(x+c,z))/2;
const w=height(x-c,z),e=height(x+c,z),n=height(x,z-c),so=height(x,z+c),l=Math.hypot(w-e,2*c,n-so),ao=1-Math.min(.5,Math.max(0,(w+e+n+so)/4-y)*.8/c);
A.position.setXYZ(k,x,y,z);A.normal.setXYZ(k,(w-e)/l,2*c/l,(n-so)/l);A.uv.setXY(k,x/9,z/9);A.color.setXYZ(k,ao,ao,ao);
if(i<M&&j<M&&!(inner&&Math.abs(x+c/2-inner.x)<inner.h&&Math.abs(z+c/2-inner.z)<inner.h))ix.push(k,k+M+1,k+1,k+M+1,k+M+2,k+1)}
g.setIndex(ix);for(const n in A)A[n].needsUpdate=true}inner={x:x0,z:z0,h}}}

// wave function collapse town with interior-mapped buildings
const n=8,W=m=>m==0?7:m==5||m==10?4:[1,2,4,8].includes(m)?.1:.8,cells=[...Array(n*n)].map(()=>[...Array(16).keys()]);let seed=1;
for(;;){let c=-1;cells.forEach((o,i)=>{if(o.length>1&&(c<0||o.length<cells[c].length))c=i});if(c<0)break;
let t=hash(seed++,99)*cells[c].reduce((a,m)=>a+W(m),0);cells[c]=[cells[c].find(m=>(t-=W(m))<=0)];const st=[c];
while(st.length){const i=st.pop(),x=i%n,y=i/n|0;[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b],d)=>{const X=x+a,Y=y+b;if(X<0||Y<0||X>=n||Y>=n)return;const j=Y*n+X,
ok=cells[j].filter(m=>cells[i].some(q=>(q>>d&1)==(m>>(d+2)%4&1)));if(ok.length<cells[j].length){cells[j]=ok;st.push(j)}})}}
const night={value:0},bm=new T.ShaderMaterial({uniforms:{night},vertexShader:'varying vec3 w,N;void main(){N=normal;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:`varying vec3 w,N;uniform float night;void main(){if(N.y>.5){gl_FragColor=vec4(vec3(.06),1.);return;}
vec3 sz=vec3(3.5,3.2,3.5),d=normalize(w-cameraPosition),p=w-N*.02,c=floor(p/sz),t=((c+step(0.,d))*sz-p)/d;float m=min(t.x,min(t.y,t.z));
float r=fract(sin(dot(c,vec3(12.9,78.2,37.7)))*43758.5),lit=step(.45,r);
vec3 col=m==t.y?(d.y>0.?vec3(1.,.94,.82):vec3(.24,.13,.06)):m==t.x?vec3(.48,.36,.24):vec3(.28,.38,.48);
vec3 h=fract((p+d*m)/sz);if(m!=t.y&&h.y<.3&&abs(h.x+h.z-1.)<.35)col*=.3;col*=mix(.14,mix(.18,2.35,lit*night),night)+.18*lit;
vec3 f=fract(w/sz);float u=abs(N.x)>.5?f.z:f.x;float mullion=step(.92,fract(u*3.))+step(.92,fract(f.y*2.));if(u<.16||u>.84||f.y<.26||mullion>.5){vec2 bk=vec2(u*9.+floor(f.y*14.)*.5,f.y*14.);float mo=min(step(.9,fract(bk.x))+step(.84,fract(bk.y)),1.),kind=step(.5,fract(sin(dot(floor(w.xz/18.),vec2(3.1,5.7)))*437.));
col=mix(mix(vec3(.22,.07,.04),vec3(.18,.17,.15),kind),vec3(.28),mo)*(.65+.7*fract(sin(dot(floor(bk),vec2(7.1,3.3)))*999.))*mix(1.,.18,night);col=mix(col,mix(mix(vec3(.22,.07,.04),vec3(.18,.17,.15),kind),vec3(.28),.15)*mix(1.,.18,night),smoothstep(.25,.8,fwidth(f.y*14.)));}gl_FragColor=vec4(col,1.);}`}),
blocks=[],asphalt=new T.MeshStandardMaterial({color:0x08080a,roughness:.7});
cells.forEach(([m],i)=>{const x=TX+(i%n-3.5)*18,z=TZ+((i/n|0)-3.5)*18;
const put=(g,mt,dx,y,dz)=>{const o=new T.Mesh(g,mt);o.position.set(x+dx,y,z+dz);o.receiveShadow=true;scene.add(o);return o};
if(!m){const h=10+hash(i,5)*28;put(new T.BoxGeometry(13,h,13),bm,0,5+h/2,0).castShadow=true;blocks.push([x,z])}
else{put(new T.BoxGeometry(8,.1,8),asphalt,0,5.05,0);[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b],d)=>{if(m>>d&1)put(new T.BoxGeometry(a?5:8,.1,b?5:8),asphalt,a*6.5,5.05,b*6.5)})}});

