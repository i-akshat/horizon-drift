// sky, sun, environment
const skyM=new T.ShaderMaterial({side:1,depthWrite:false,uniforms:{...U,rain:{value:0},E:{value:14},top:{value:new T.Color()},hor:{value:new T.Color()}},
vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 sunD;uniform float E,time,rain;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}void main(){vec3 n=normalize(d),br=vec3(.058,.135,.331)*.7;float bm=.025,mu=dot(n,sunD);
vec3 sunT=exp(-(br+bm)/(max(sunD.y,0.)+.12)),ext=exp(-(br+bm)/(max(n.y,0.)+.12));
float pr=.0597*(1.+mu*mu),pm=.0796*.36/pow(1.58-1.52*mu,1.5);
vec3 c=sunT*(br*pr+bm*pm)/(br+bm)*(1.-ext)*E+sunT*pow(max(mu,0.),2500.)*E;vec2 q=n.xz/(abs(n.y)+.12)*1.6+time*.01;float fb=0.,am=.5;for(int i=0;i<5;i++){fb+=am*vn(q);q*=2.1;am*=.5;}
float cv=smoothstep(.42,.78,fb)*smoothstep(0.,.16,n.y);float silver=pow(max(mu,0.),10.)*(1.-fb*.4)*1.9;float warmRim=pow(max(mu,0.),3.5)*smoothstep(.35,.0,n.y)*1.35;c=mix(c,sunT*E*(.085+silver*.048+warmRim*.035)*(1.34-fb)+c*.48+E*.006,cv*.92);c=mix(c,vec3(dot(c,vec3(.33)))*(.32+.5*fb),rain*.85);
float nf=1.-smoothstep(-.12,.12,sunD.y);
vec3 rn=n;float star=step(.9982,fract(sin(dot(floor(rn.xz/(abs(rn.y)+.35)*170.+floor(rn.y*170.)),vec2(12.9,78.2)))*43758.5))*nf*smoothstep(.02,.3,rn.y);
c+=vec3(.75,.85,1.15)*star*(.55+.45*sin(time*3.+rn.x*43.+rn.z*31.));
vec3 moonD=normalize(vec3(-sunD.x,max(.2,-sunD.y),-sunD.z));float md=max(dot(rn,moonD),0.);
c+=vec3(.72,.82,1.05)*(pow(md,1800.)*2.6+pow(md,90.)*.1)*nf;
c+=vec3(.9,.95,1.)*smoothstep(.9993,.9998,md)*nf*1.5;
vec3 anti=normalize(vec3(-sunD.x,.22,-sunD.z));float rb=dot(rn,anti);
float band=(1.-smoothstep(0.,.055,abs(rb-.865)))*rain*smoothstep(.03,.18,sunD.y);
c+=(vec3(.85,.15,.1)+vec3(.05,.55,.1)*smoothstep(.815,.865,rb)+vec3(.1,.15,.85)*smoothstep(.88,.93,rb))*band*.5;
float aur=(1.-rain)*nf*smoothstep(.25,.55,rn.y)*smoothstep(.65,.2,abs(rb));
float ab=sin(rn.x*8.+time*.25+sin(rn.z*13.-time*.18)*2.2)*.5+.5;
c+=mix(vec3(.08,.85,.4),vec3(.4,.18,.8),rn.y)*pow(ab,3.)*aur*.22;
gl_FragColor=vec4(c+vec3(.002,.004,.01),1.);}`});
const sky=new T.Mesh(new T.SphereGeometry(900,32,16),skyM);scene.add(sky);
const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(0xaecbfa,0x2a1f1b);scene.add(sun,sun.target,hemi);
sun.castShadow=true;sun.shadow.mapSize.set(innerWidth>900?4096:2048,innerWidth>900?4096:2048);Object.assign(sun.shadow.camera,{left:-72,right:72,top:72,bottom:-72,far:320});sun.shadow.camera.updateProjectionMatrix();sun.shadow.radius=3.5;sun.shadow.bias=-.00035;sun.shadow.normalBias=.03;
const pm=new T.PMREMGenerator(R);let env,tod=0,fogK;
function setTime(){const[sd,sc,si,top,hor,hi,f]=[[[-.8,.21,.55],[1,.66,.36],3.05,[.06,.13,.38],[.92,.44,.24],.64,.0082],[[.4,.8,.3],[1,.96,.88],2.65,[.05,.24,.68],[.55,.74,.92],.78,.0035],[[.3,.6,-.6],[.32,.45,.78],.85,[.003,.006,.02],[.025,.045,.1],.26,.0075]][tod];
U.sunD.value.set(...sd).normalize();U.sunC.value.setRGB(...sc);sun.color.setRGB(...sc);sun.intensity=si;hemi.intensity=hi;skyM.uniforms.top.value.setRGB(...top);skyM.uniforms.hor.value.setRGB(...hor);fogK=f*(tod===0?.42:.68);skyM.uniforms.E.value=tod==2?.12:14;night.value=tod==2?1:0;beam.intensity=tod==2?3:0;
const s=new T.Scene();s.add(new T.Mesh(sky.geometry,skyM));if(env)env.dispose();env=pm.fromScene(s,0,1,1000);scene.environment=env.texture}

// water: planar reflection + fresnel
const refl=new T.WebGLRenderTarget(innerWidth>900?1024:512,innerWidth>900?1024:512,{type:T.HalfFloatType}),mcam=new T.PerspectiveCamera(),TM=new T.Matrix4();
const water=new T.Mesh(new T.RingGeometry(.1,235,160,96).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,uniforms:{...U,rain:skyM.uniforms.rain,map:{value:refl.texture},tm:{value:TM},hm:{value:(()=>{const d=new Uint8Array(G*G*4);H.forEach((h,i)=>d.set([Math.max(0,Math.min(255,(h+10)*12.75)),0,0,255],i*4));const t=new T.DataTexture(d,G,G);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t})()}},
vertexShader:'uniform mat4 tm;uniform float time;varying vec4 u;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);vec2 q=p.xz;float h=0.;vec2 disp=vec2(0.);for(int i=0;i<6;i++){float fi=float(i);vec2 d=normalize(vec2(sin(fi*2.39+1.7),cos(fi*1.91+.6)));float k=.07+fi*.105;float a=.17/(1.+fi*.65);float ph=dot(d,q)*k+time*(1.05+fi*.33);h+=a*sin(ph);disp+=d*(a*.55*cos(ph));}p.y+=h;p.xz+=disp*.4;w=p.xyz;u=tm*p;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:`uniform sampler2D map,hm;uniform float time,rain;uniform vec3 sunC,sunD;varying vec4 u;varying vec3 w;
float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}
float wh(vec2 p){return vn(p*.35+time*.6)+.5*vn(p*.9-time*.9)+.2*vn(p*2.3+time*1.4);}
void main(){vec2 p=w.xz;float h0=wh(p);vec3 n=normalize(vec3((h0-wh(p+vec2(.3,0)))*.8,1.,(h0-wh(p+vec2(0,.3)))*.8));
vec2 du=vec2(vn(p*3.1+vec2(time*.7,-time*.45))-.5,vn(p*3.1+vec2(-time*.5,time*.65)+7.)-.5);
n=normalize(n+vec3(du.x,0.,du.y)*.4);
if(rain>0.){vec2 cell=floor(p*1.35),fr=fract(p*1.35)-.5;float rh=fract(sin(dot(cell,vec2(12.9,78.2)))*43758.5);float age=fract(time*.85+rh);float dd=length(fr);float ring=(1.-smoothstep(0.,.09,abs(dd-age*.45)))*(1.-age);n=normalize(n+vec3(fr.x,0.,fr.y)/(dd+.06)*ring*.3*rain);}
vec3 v=normalize(cameraPosition-w);float F=.04+.96*pow(1.-max(dot(n,v),0.),5.);vec3 c=texture2D(map,u.xy/u.w+n.xz*.05).rgb;
float s=pow(max(dot(reflect(-v,n),sunD),0.),300.);float dp=max(0.,10.-texture2D(hm,(w.xz+500.)/1000.*(320./321.)+.5/321.).r*20.);vec3 deep=mix(vec3(.07,.3,.27),vec3(.004,.045,.08),1.-exp(-dp*.6));
float ca=pow(abs(sin(p.x*1.6+time*1.15+sin(p.y*1.25-time*.9)))*abs(sin(p.y*1.8-time*1.35+sin(p.x*.9+time*.7))),5.);
deep+=sunC*(ca*.25*(1.-smoothstep(.5,6.,dp))+pow(max(dot(v,sunD),0.),3.)*exp(-dp*.7)*.22);
float foam=smoothstep(.9,0.,dp+(vn(w.xz*1.4+time*.7)-.5)*.7)*smoothstep(.25,.75,vn(w.xz*3.-time)+.35*sin(dp*9.-time*2.5));gl_FragColor=vec4(mix(mix(deep,c,clamp(F*1.6,0.,1.))+sunC*s*5.,vec3(.75)*(sunC*.6+.15),foam),max(clamp(.3+F+dp*.12,0.,.95),foam));}`}));
scene.add(water);
const _reflDir=new V(),_reflClip=[new T.Plane(new V(0,1,0),.2)];
function reflect(){const p=cam.position,d=cam.getWorldDirection(_reflDir);mcam.position.set(p.x,-p.y,p.z);mcam.lookAt(p.x+d.x,-p.y-d.y,p.z+d.z);mcam.projectionMatrix.copy(cam.projectionMatrix);mcam.updateMatrixWorld();
TM.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
water.visible=false;R.clippingPlanes=_reflClip;R.setRenderTarget(refl);R.render(scene,mcam);R.clippingPlanes=[];water.visible=true}

// post: volumetric fog, bloom, ACES
const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
const fx=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
const rt=()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType}),main=rt(),fogRT=rt(),a=rt(),b=rt(),c=rt(),e=rt();main.depthTexture=new T.DepthTexture();main.samples=4;
const fog=fx({...U,col:{value:null},dep:{value:null},inv:{value:new T.Matrix4()},eye:{value:new V()},sp:{value:new V()},k:{value:0},hor:skyM.uniforms.hor,vp:{value:new T.Matrix4()},wet:{value:0},hq:{value:1},rain:skyM.uniforms.rain},
`uniform sampler2D col,dep;uniform mat4 inv;uniform vec3 eye,sunC,sunD,hor;uniform float k,time,wet,hq,rain;uniform vec3 sp;uniform mat4 vp;
vec3 wp(vec2 c){vec4 q=inv*vec4(vec3(c,texture2D(dep,c).x)*2.-1.,1.);return q.xyz/q.w;}
vec3 surface(){vec4 src=texture2D(col,v);vec3 c=src.rgb,P=wp(v);float D=length(P-eye);
vec3 N=normalize(cross(dFdx(P),dFdy(P))),V=normalize(P-eye);if(texture2D(dep,v).x>.99999)return c;
if(hq>.5&&D<70.){float ao=0.,a0=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.28,r=clamp(1.6/D,.006,.09);vec3 gi=vec3(0);
for(int i=0;i<12;i++){float a=a0+float(i)*2.4;vec2 o=v+vec2(cos(a),sin(a))*r*(float(i)+1.)/12.;vec3 d=wp(o)-P;float l=length(d)+1e-4,w=max(dot(N,d/l)-.15,0.)/(1.+l*l*.4);ao+=w;gi+=min(texture2D(col,o).rgb,vec3(3))*w;}
float fade=smoothstep(75.,42.,D);c*=1.-clamp(ao*.21,0.,.65)*fade;c+=gi*(c+.04)*.26*fade;}
if(src.a<.75&&wet>0.&&D<160.){vec2 q=P.xz*1.7;float pn1=sin(P.x*.091+sin(P.z*.053)*1.7)+cos(P.z*.083-sin(P.x*.061)*1.4);float pn2=sin(P.x*.23-P.z*.19+1.3)*cos(P.z*.27+P.x*.14);float pud=smoothstep(-.25,.95,pn1*.7+pn2*.38);
vec3 M=normalize(vec3(sin(q.y*3.+time*7.)*.012,1.,cos(q.x*3.-time*6.)*.012)),Rr;if(rain>0.){vec2 g=floor(P.xz*1.5),f=fract(P.xz*1.5)-.5;float r=fract(sin(dot(g,vec2(12.9,78.2)))*43758.5),a=fract(time*1.4+r),d=length(f);M=normalize(M+vec3(f.x,0.,f.y)/(d+1e-3)*sin((d-a*.5)*55.)*smoothstep(.07,0.,abs(d-a*.5))*(1.-a)*.35);}Rr=reflect(V,M);vec3 p=P+M*.15,hit=hor*.8;float st=.5;
for(int i=0;i<30;i++){p+=Rr*st;vec4 cl=vp*vec4(p,1.);vec2 o=cl.xy/cl.w*.5+.5;if(cl.w<0.||o.x<0.||o.x>1.||o.y<0.||o.y>1.)break;float df=length(p-eye)-length(wp(o)-eye);if(df>0.&&df<st*1.8){hit=texture2D(col,o).rgb;break;}st*=1.12;}
float F=.04+.96*pow(1.-max(dot(-V,M),0.),5.);c=mix(c*(1.-.25*wet*pud),hit,clamp(F*wet*(.35+.9*pud),0.,.85));}
vec3 ex=exp(-vec3(.048,.108,.26)*D*.00175);vec3 ridgeTint=mix(hor*vec3(1.06,.88,.76),vec3(.16,.24,.38),smoothstep(70.,340.,D)*.58);return c*ex+ridgeTint*(1.-ex)*.56;}
float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec4 q=inv*vec4(vec3(v,texture2D(dep,v).x)*2.-1.,1.);vec3 d=q.xyz/q.w-eye;float L=min(length(d),350.),st=L/24.,T=1.;d=normalize(d);
float t=st*h(vec3(v*900.,0.));for(int i=0;i<24;i++){vec3 p=eye+d*t;T*=exp(-k*st*exp(-max(p.y,0.)*.11)*(.2+1.6*n(p*.04+vec3(time*.08,0,0))));t+=st;}
vec3 fc=hor*.8+sunC*pow(max(dot(d,sunD),0.),6.)*.8;float ray=0.,w=1.;vec2 q2=v,dv=(sp.xy-v)/48.;for(int i=0;i<48;i++){q2+=dv;ray+=step(.99999,texture2D(dep,q2).x)*w;w*=.96;}
vec3 g=sunC*ray*.022*sp.z*smoothstep(1.1,0.,length(v-sp.xy));gl_FragColor=vec4(mix(fc,surface(),T)+g,1.);}`);
const blur=fx({t:{value:null},d:{value:new T.Vector2()},th:{value:0}},`uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0);float w[5]=float[](.227,.195,.122,.054,.016);for(int i=-4;i<=4;i++){vec3 x=texture2D(t,v+d*float(i)).rgb;s+=max(x-th,0.)*w[abs(i)];}gl_FragColor=vec4(s,1.);}`);
const comp=fx({spd:{value:0},s:{value:fogRT.texture},p:{value:b.texture},q:{value:e.texture},dep:{value:null},inv:{value:new T.Matrix4()},prev:{value:new T.Matrix4()},eye:{value:new V()},sp:{value:new V()},tint:{value:U.sunC.value},time:U.time,fast:{value:0},lens:skyM.uniforms.rain,lensOn:{value:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1},px:{value:new T.Vector2()},focus:{value:0}},`uniform sampler2D s,p,q,dep;uniform float spd;uniform mat4 inv,prev;uniform vec3 eye,sp,tint;uniform float time,fast,focus,lens,lensOn;uniform vec2 px;
vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec4 h=inv*vec4(vec3(v,texture2D(dep,v).x)*2.-1.,1.);vec3 P=h.xyz/h.w;vec4 o=prev*vec4(P,1.);vec2 m=o.w>0.?(v-(o.xy/o.w*.5+.5))*.55*smoothstep(10.,22.,length(P-eye)):vec2(0);m*=min(1.,.045/(length(m)+1e-5));
vec3 x=vec3(0);for(int i=0;i<8;i++)x+=texture2D(s,v-m*(float(i)/7.-.5)).rgb/8.;if(focus>0.){vec4 z=inv*vec4(vec3(v,texture2D(dep,v).x)*2.-1.,1.);float coc=clamp(abs(length(z.xyz/z.w-eye)-focus)/(focus*3.),0.,1.)*14.;x=vec3(0);for(int i=0;i<32;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/32.)*coc;x+=texture2D(s,v+vec2(cos(a),sin(a))*r*px).rgb/32.;}}
else{vec3 nb=(texture2D(s,v+vec2(px.x,0)).rgb+texture2D(s,v-vec2(px.x,0)).rgb+texture2D(s,v+vec2(0,px.y)).rgb+texture2D(s,v-vec2(0,px.y)).rgb)*.25;x=max(x+clamp(texture2D(s,v).rgb-nb,-.15,.15)*.45*step(length(m),.002),0.);vec2 ca=(v-.5)*dot(v-.5,v-.5)*.0018;x.r+=texture2D(s,v-ca).r-texture2D(s,v).r;x.b+=texture2D(s,v+ca).b-texture2D(s,v).b;x=max(x,0.);}
if(lens*lensOn>.01&&focus<=0.){vec2 A=vec2(px.y/px.x,1.);for(int i=0;i<2;i++){float fi=float(i);vec2 g=v*A*(7.+fi*6.);g.y+=time*(.12+.1*fi+fast*.5);vec2 id=floor(g),f=fract(g)-.5;float r=fract(sin(dot(id+fi*17.,vec2(12.9,78.2)))*43758.5);f-=(vec2(r,fract(r*7.3))-.5)*.5;float d=length(f*vec2(1.,.85)),m=smoothstep(.17,.1,d)*step(.72,r)*lens;x=mix(x,texture2D(s,v-f/A*.09).rgb*1.08+smoothstep(.07,0.,length(f-vec2(-.05,.05)))*.12,m);}}
x+=texture2D(p,v).rgb*.26+texture2D(q,v).rgb*.34;if(sp.z>.5&&sp.x>0.&&sp.x<1.&&sp.y>0.&&sp.y<1.&&texture2D(dep,sp.xy).x>.99999){vec2 asp=vec2(1.78,1.),ax=vec2(.5)-sp.xy;for(int i=1;i<6;i++){float fi=float(i),d=length((v-sp.xy-ax*fi*.45)*asp);x+=tint*(.5+.5*cos(vec3(0,2,4)+fi))*smoothstep(.03+.012*fi,0.,d)*.048;}vec2 q=(v-sp.xy)*asp;x+=tint*exp(-abs(q.y)*90.)*exp(-abs(q.x)*3.)*.14;}
vec2 cq=v-.5;float an=atan(cq.y,cq.x),ln=step(.965,fract(sin(floor(an*90.)*91.7+floor(time*18.)*13.1)*43758.5));x+=ln*smoothstep(.28,.7,length(cq))*fast*.35;
x=aces(x*.98);float luma=dot(x,vec3(.299,.587,.114)),shade=1.-smoothstep(.05,.52,luma);x*=mix(vec3(1.035,.995,.95),vec3(.92,.975,1.055),shade*.55);x+=vec3(.002,.005,.011)*shade;x=mix(vec3(dot(x,vec3(.299,.587,.114))),x,1.14);x=mix(x,x*x*(3.-2.*x),.26);x+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)*.0015*smoothstep(.02,.35,dot(x,vec3(.33)));x=max(x,0.)*(1.-.18*pow(length(v-.5)*1.25,2.8));gl_FragColor=vec4(pow(x,vec3(1./2.2)),1.);}`);
function pass(m,t){quad.material=m;R.setRenderTarget(t);R.render(quad,qc)}
function bl(src,dst,x,y,th){const u=blur.uniforms;u.t.value=src.texture;u.d.value.set(x/dst.width,y/dst.height);u.th.value=th;pass(blur,dst)}
function size(){const w=innerWidth,h=innerHeight,p=R.getPixelRatio();R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();main.setSize(w*p,h*p);fogRT.setSize(w*p,h*p);a.setSize(w/2,h/2);b.setSize(w/2,h/2);c.setSize(w/8,h/8);e.setSize(w/8,h/8)}
addEventListener('resize',size);size();setTime();


