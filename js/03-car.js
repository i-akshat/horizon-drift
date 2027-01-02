// original hypercar: lofted body, procedural flake, carbon and tread textures
const car=new T.Group(),body=new T.Group();car.add(body);
function dtex(fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);
for(let y=0;y<256;y++)for(let x=0;x<256;x++)d.data.set([...fn(x,y),255],(y*256+x)*4);g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.repeat.set(rx,ry);t.anisotropy=8;return t}
const gray=v=>[v,v,v];
const flakeN=dtex((x,y)=>[128+(hash(x,y)-.5)*90,128+(hash(y,x+7)-.5)*90,245]),flakeR=dtex((x,y)=>gray(65+noise(x/16,y/16,16)*35));
const weave=(x,y)=>((x>>3)+(y>>3))%4<2,carbon=new T.MeshStandardMaterial({metalness:.5,roughness:1,map:dtex((x,y)=>gray(weave(x,y)?34:16),3,3),
roughnessMap:dtex((x,y)=>gray(weave(x,y)?60:120),3,3),normalMap:dtex((x,y)=>weave(x,y)?[128+((x&7)-3.5)*18,128,235]:[128,128+((y&7)-3.5)*18,235],3,3)});
carbon.map.encoding=T.sRGBEncoding;
const paint=patch(new T.MeshPhysicalMaterial({color:new T.Color(0x00889a).convertSRGBToLinear(),metalness:.84,roughness:1,roughnessMap:flakeR,normalMap:flakeN,normalScale:new T.Vector2(.09,.09),clearcoat:1,clearcoatRoughness:.035,vertexColors:true}),
`float rv=fract(vUv.y/6.),sf=min(rv,1.-rv);diffuseColor.rgb*=.92+.16*fract(sin(dot(floor(vUv*760.),vec2(12.9,78.2)))*43758.5);
if(sf>.34)diffuseColor.rgb=vec3(.018,.021,.026)+.008*mod(floor(vUv.x*32.)+floor(vUv.y*32.),2.);
float fr=pow(1.-abs(dot(normalize(normal),E)),3.4);
totalEmissiveRadiance+=(sunC*.26+vec3(.09,.17,.34))*fr*.36;`);
const std=(color,metalness,roughness,x={})=>new T.MeshStandardMaterial({color,metalness,roughness,...x});
const dark=std(0x030405,.4,.5),chrome=std(0xbfc6cc,1,.18,{roughnessMap:flakeR}),orange=std(0xff5a00,.3,.4),
glass=new T.MeshPhysicalMaterial({color:0x061018,metalness:.3,roughness:.03,transparent:true,opacity:.3,clearcoat:1,side:2});
function add(g,m,x,y,z,p=body){const n=new T.Mesh(g,m);n.position.set(x,y,z);n.castShadow=n.receiveShadow=true;p.add(n);return n}
const box=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function loft(st,ring,m){const p=[],uv=[],col=[],ix=[],n=64,R2=49,last=st.length-1;
for(let i=0;i<=n;i++){const q=i/n*last,k=Math.min(last-1,q|0),v=st[0].map((_,j)=>cr(st[Math.max(0,k-1)][j],st[k][j],st[k+1][j],st[Math.min(last,k+2)][j],q-k)),z=v[0];
new T.CatmullRomCurve3(ring(v).map(([x,y])=>new V(x,y,0)),true,'catmullrom',.4).getPoints(48).forEach((c,j)=>{let y=c.y;
for(const wz of[1.4,-1.4]){const d=.56**2-(z-wz)**2;if(d>0&&Math.abs(c.x)>v[1]*.6)y=Math.max(y,.45+Math.sqrt(d))}
p.push(c.x,y,z);uv.push(z*2,j/48*6);const ao=.3+.7*sm(y,.25,.85);col.push(ao,ao,ao);
if(i<n&&j<48){const e=i*R2+j;ix.push(e,e+R2,e+1,e+1,e+R2,e+R2+1)}})}
for(const[row,dir]of[[0,1],[n,-1]]){const base=p.length/3;let cy=0;for(let j=0;j<48;j++)cy+=p[(row*R2+j)*3+1]/48;
for(let j=0;j<R2;j++){const e=(row*R2+j)*3;p.push(p[e],p[e+1],p[e+2]);uv.push(0,3);col.push(.4,.4,.4)}
p.push(0,cy,p[row*R2*3+2]);uv.push(0,3);col.push(.4,.4,.4);for(let j=0;j<48;j++)dir>0?ix.push(base+R2,base+j,base+j+1):ix.push(base+R2,base+j+1,base+j)}
const g=new T.BufferGeometry();for(const[k,a,c]of[['position',p,3],['uv',uv,2],['color',col,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,c));g.setIndex(ix);g.computeVertexNormals();return add(g,m,0,0,0)}
const sym=h=>h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y]));
// Each class gets its own lofted silhouette, wheelbase and roofline. Paint and
// material detail stay shared; the proportions and surfacing do the identity work.
const shellStations={
 coupe:[[-2.35,.9,.9,.94],[-1.9,1.07,1.02,1.08],[-1.4,1.11,1.03,1.14],[-.6,.95,1,.88],[.1,.92,.98,.8],[.8,1.02,.92,.92],[1.4,1.09,.76,1.05],[1.95,.98,.63,.82],[2.45,.74,.46,.48]],
 hyper:[[-2.55,.8,.82,.91],[-2,.98,.96,1.02],[-1.35,1.08,1,.98],[-.45,.83,.92,.78],[.35,.8,.9,.75],[1.15,.94,.86,.9],[1.75,1,.72,.98],[2.25,.87,.57,.72],[2.62,.62,.43,.46]],
 track:[[-2.25,1,.79,.9],[-1.8,1.16,.88,1.04],[-1.2,1.2,.88,1.1],[-.55,1.04,.84,.85],[.2,1.02,.84,.82],[.85,1.12,.8,.96],[1.4,1.2,.67,1.12],[1.95,1.08,.55,.85],[2.4,.78,.4,.5]],
 roadster:[[-2.3,.9,.83,.92],[-1.85,1.08,.93,1.05],[-1.3,1.12,.9,1.12],[-.55,.96,.84,.9],[.15,.94,.78,.83],[.85,1.04,.8,.96],[1.4,1.11,.68,1.06],[1.95,1,.54,.8],[2.4,.75,.4,.48]],
 rally:[[-2.25,.92,.98,1.02],[-1.8,1.12,1.05,1.16],[-1.25,1.16,1.08,1.2],[-.5,1,1.02,.97],[.2,.98,.98,.93],[.9,1.08,.96,1.05],[1.45,1.15,.82,1.15],[1.98,1.02,.68,.9],[2.4,.78,.5,.55]],
 drift:[[-2.35,.95,.85,1],[-1.85,1.18,.95,1.18],[-1.25,1.22,.94,1.2],[-.55,1.02,.9,.9],[.15,1,.88,.85],[.85,1.1,.84,1],[1.45,1.2,.7,1.18],[1.98,1.08,.58,.9],[2.42,.78,.42,.52]]
};
const shellShape=([z,w,t,h])=>sym([[0,t],[w*.45,t-.04],[w*.74,h],[w,h-.16],[w*.97,.5],[w*.82,.28],[0,.28]]);
const styleShells=Object.fromEntries(Object.entries(shellStations).map(([style,stations])=>[style,loft(stations,shellShape,paint)]));
let modelShell=null;
function individualStations(style,variant){const src=shellStations[style]||shellStations.coupe,form=variant%6,wide=[-.025,.035,.012,-.04,.025,.005][form],nose=[.07,-.035,.025,.105,-.055,-.01][form],tail=[-.045,.075,.11,-.02,.055,-.075][form],cabin=[.065,-.035,.025,-.06,.08,-.015][form],r=(salt)=>hash(variant+1,salt)-.5;
 return src.map(([z,w,c,h],j)=>{const front=Math.max(0,(3-j)/3),roof=Math.max(0,1-Math.abs(j-4)/3),rear=Math.max(0,(j-5)/3);return[z*(1+nose*front+tail*rear+r(80+j)*.018),w*(1+wide+nose*front*.2+tail*rear*.22+r(120+j)*.035),c*(1+cabin*roof+r(160+j)*.018),h*(1+wide*.45+cabin*roof*.7+r(200+j)*.025)]})}
// Hand-fitted repair plates and fasteners make the story car read as a workshop build.
const repairTex=dtex((x,y)=>{const grain=(hash(x*3,y)-.5)*15;return[150+grain,158+grain,160+grain]},2,1);repairTex.encoding=T.sRGBEncoding;
const repair=new T.MeshPhysicalMaterial({color:0xffffff,metalness:.84,roughness:.34,map:repairTex,metalnessMap:dtex((x,y)=>gray(225+hash(x,y)*25)),roughnessMap:dtex((x,y)=>gray(72+noise(x/8,y/2,32)*42)),clearcoat:.3,clearcoatRoughness:.28}),rivet=std(0x4b5356,.8,.27),repairGroup=new T.Group();body.add(repairGroup);
for(const side of[-1,1])for(const z of[-1.08,-.62,.46]){const x=side*(z<-.8?1.055:.985),panel=box(.026,.135,.34,repair,x,.67,z,repairGroup);panel.rotation.y=side*.06;for(const zz of[z-.135,z+.135])add(new T.SphereGeometry(.022,10,8),rivet,x+side*.016,.67,zz,repairGroup)}
const canopy=loft([[-1.45,.3,1.02],[-.8,.64,1.4],[-.15,.68,1.53],[.4,.62,1.4],[1.1,.46,.96]],([z,w,t])=>sym([[0,t],[w*.6,t-.05],[w,.98],[0,.92]]),glass);
for(const x of[-.3,.3]){box(.32,.42,.12,dark,x,1.14,-.45).rotation.x=-.25;box(.1,.34,.02,orange,x,1.16,-.38).rotation.x=-.25}
// procedural driver & cockpit textures
const mkDrvTex=(sz,fn,srgb=true)=>{const c=document.createElement('canvas');c.width=c.height=sz;fn(c.getContext('2d'),sz);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const suitMap=mkDrvTex(256,(g,s)=>{
  g.fillStyle='#e9edf2';g.fillRect(0,0,s,s);
  // Nomex quilted diamond stitching
  g.strokeStyle='rgba(36,48,66,0.14)';g.lineWidth=1.5;
  for(let i=-s;i<s*2;i+=24){g.beginPath();g.moveTo(i,0);g.lineTo(i+s,s);g.stroke();g.beginPath();g.moveTo(i,s);g.lineTo(i+s,0);g.stroke()}
  // Navy side rib panels & shoulder yoke
  g.fillStyle='#161e2b';g.fillRect(0,0,34,s);g.fillRect(s-34,0,34,s);g.fillRect(0,0,s,32);
  // Racing stripes (orange + cyan)
  g.fillStyle='#ff5a1f';g.fillRect(34,0,12,s);g.fillRect(s-46,0,12,s);
  g.fillStyle='#22d3ee';g.fillRect(48,0,4,s);g.fillRect(s-52,0,4,s);
  // Waist belt & stitched seams
  g.fillStyle='#1b2230';g.fillRect(0,s-44,s,22);
  g.fillStyle='#c4ccd6';g.fillRect(s/2-18,s-42,36,18);
  // Chest emblem & driver number
  g.fillStyle='#111722';g.fillRect(s/2-34,64,68,40);
  g.fillStyle='#ff5a1f';g.fillRect(s/2-34,64,68,5);
  g.fillStyle='#f8fafc';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('04',s/2,95);
});
const suitBump=mkDrvTex(256,(g,s)=>{
  g.fillStyle='#808080';g.fillRect(0,0,s,s);
  g.strokeStyle='#b8b8b8';g.lineWidth=2;
  for(let i=-s;i<s*2;i+=24){g.beginPath();g.moveTo(i,0);g.lineTo(i+s,s);g.stroke();g.beginPath();g.moveTo(i,s);g.lineTo(i+s,0);g.stroke()}
  g.fillStyle='#505050';g.fillRect(34,0,14,s);g.fillRect(s-48,0,14,s);
},false);
const suitRough=mkDrvTex(256,(g,s)=>{
  g.fillStyle='#d8d8d8';g.fillRect(0,0,s,s);
  g.fillStyle='#888888';g.fillRect(34,0,18,s);g.fillRect(s-52,0,18,s);
},false);
const helmetMap=mkDrvTex(256,(g,s)=>{
  g.fillStyle='#f2f5f9';g.fillRect(0,0,s,s);
  // Carbon lower chin band & top aero spine
  g.fillStyle='#141922';g.fillRect(0,s*.68,s,s*.32);
  g.fillStyle='#1c2330';g.fillRect(s/2-24,0,48,s*.5);
  // Bold orange & cyan speed chevrons
  g.fillStyle='#ff5a1f';g.fillRect(0,s*.54,s,18);g.fillRect(s/2-14,0,28,s*.48);
  g.fillStyle='#22d3ee';g.fillRect(0,s*.50,s,6);
  // Side number roundel
  g.fillStyle='#ffffff';g.beginPath();g.arc(s*.22,s*.58,18,0,Math.PI*2);g.fill();
  g.fillStyle='#111722';g.font='bold 16px sans-serif';g.textAlign='center';g.fillText('04',s*.22,s*.60);
});
const gloveMap=mkDrvTex(128,(g,s)=>{
  g.fillStyle='#161b24';g.fillRect(0,0,s,s);
  g.fillStyle='#ff5a1f';g.fillRect(14,24,s-28,22);
  g.strokeStyle='#3a4558';g.lineWidth=3;g.strokeRect(8,8,s-16,s-16);
});
const suit=new T.MeshStandardMaterial({color:0xffffff,map:suitMap,bumpMap:suitBump,bumpScale:.008,roughnessMap:suitRough,roughness:.84,metalness:.08});
const gloveMat=new T.MeshStandardMaterial({color:0xffffff,map:gloveMap,roughness:.7,metalness:.14});
const helmetMat=new T.MeshPhysicalMaterial({color:0xffffff,map:helmetMap,roughness:.18,metalness:.25,clearcoat:.9,clearcoatRoughness:.08});
const visorMat=new T.MeshPhysicalMaterial({color:0x0a1526,roughness:.05,metalness:.65,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6});
const hansMat=std(0x1b2029,.35,.42),buckleMat=std(0xd8dee6,.88,.22);
// GT steering wheel with carbon hub, spokes, 12-o'clock marker & shift LEDs
const wheelM=add(new T.TorusGeometry(.138,.022,10,28),dark,.3,1.14,.3);wheelM.rotation.x=-.3;
add(new T.CylinderGeometry(.044,.048,.034,16),carbon,0,0,0,wheelM).rotation.x=Math.PI/2;
box(.25,.034,.018,carbon,0,0,0,wheelM);box(.034,.11,.018,carbon,0,-.06,0,wheelM);
box(.016,.046,.046,orange,0,.138,0,wheelM);
box(.085,.011,.022,std(0x00e5ff,.2,.2,{emissive:0x00aaff,emissiveIntensity:.95}),0,.038,.012,wheelM);
// driver: Nomex suit, HANS collar, 6-point harness, sculpted arms & racing gloves
const limb=(a,b,w,mat=suit)=>{const d=b.clone().sub(a),m=add(new T.CylinderGeometry(w*.82,w,d.length(),12),mat,0,0,0);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return m};
const _drvStart=body.children.length;
limb(new V(.3,.94,-.36),new V(.3,1.24,-.3),.165);
box(.35,.075,.175,suit,.3,1.20,-.31);
// HANS neck brace & harness straps
const hans=add(new T.TorusGeometry(.108,.022,8,18,Math.PI*1.35),hansMat,.3,1.255,-.295);hans.rotation.set(Math.PI*.48,0,Math.PI*.82);
for(const k of[-1,1]){const st=add(new T.BoxGeometry(.038,.22,.02),hansMat,.3+k*.075,1.13,-.21);st.rotation.set(.32,0,-k*.14)}
add(new T.CylinderGeometry(.028,.028,.018,12),buckleMat,.3,1.03,-.20).rotation.x=Math.PI/2;
for(const k of[-1,1]){
  const sh=new V(.3+k*.185,1.2,-.3),el=new V(.3+k*.235,1.08,-.05),hd=new V(.3+k*.13,1.15,.265);
  limb(sh,el,.062);add(new T.SphereGeometry(.056,10,8),hansMat,el.x,el.y,el.z);
  limb(el,hd,.052);
  add(new T.CylinderGeometry(.044,.048,.04,10),gloveMat,hd.x,hd.y,hd.z-.025).rotation.x=Math.PI/2;
  const glv=add(new T.BoxGeometry(.056,.072,.072),gloveMat,hd.x,hd.y,hd.z);glv.rotation.set(-.25,0,k*.2);
}
// full-face aero helmet with tinted visor, chin guard, vents & rear spoiler
const headM=add(new T.SphereGeometry(.128,28,20),helmetMat,.3,1.365,-.28);headM.scale.set(.96,1.03,1.12);
add(new T.SphereGeometry(.132,24,12,Math.PI*.16,Math.PI*.68,Math.PI*.32,Math.PI*.24),visorMat,0,.005,.006,headM);
const chin=add(new T.CylinderGeometry(.116,.102,.072,16,1,false,-Math.PI*.4,Math.PI*.8),carbon,0,-.065,.02,headM);chin.rotation.x=.12;
box(.11,.022,.055,carbon,0,.095,-.095,headM);
box(.045,.018,.075,hansMat,0,.118,.015,headM);
for(const k of[-1,1])add(new T.CylinderGeometry(.02,.02,.014,10),buckleMat,k*.124,.012,.015,headM).rotation.z=Math.PI/2;
window.HD_DRIVER_MESHES=body.children.slice(_drvStart);
box(1.75,.05,.45,carbon,0,.25,2.3);box(2.02,.05,.45,carbon,0,1.42,-2.15).rotation.x=-.07;
const glow=(r,g,b)=>new T.MeshBasicMaterial({color:new T.Color(r,g,b)}),tail=glow(2,0,0),head=glow(5,6,7);
const mirrorPaint=new T.MeshPhysicalMaterial({color:paint.color.clone(),metalness:.84,roughness:.18,clearcoat:1,clearcoatRoughness:.035});window.HD_MIRROR_PAINT=mirrorPaint;
for(const x of[-1,1]){box(.04,.32,.55,carbon,x*1.02,1.4,-2.15);box(.06,.5,.12,carbon,x*.55,1.15,-2.1);
box(.06,.16,1.5,carbon,x*.99,.34,0);box(.1,.3,.65,dark,x*.9,.68,-.55).rotation.y=x*.18;
box(.28,.04,.06,carbon,x*.92,.95,.75);box(.2,.11,.24,mirrorPaint,x*1.04,.99,.75);
box(.5,.035,.07,head,x*.52,.7,2.12).rotation.set(0,x*.45,x*.16);box(.28,.025,.05,head,x*.6,.57,2.34).rotation.y=x*.5;
box(.42,.16,.12,dark,x*.45,.4,2.42);
add(new T.CylinderGeometry(.16,.16,.16,24,1,true).rotateX(Math.PI/2),chrome,x*.3,.6,-2.4);add(new T.CircleGeometry(.14,24),dark,x*.3,.6,-2.39).rotation.y=Math.PI;
for(const k of[.25,.65])box(.04,.22,.5,carbon,x*k,.3,-2.25)}
box(1.7,.06,.06,tail,0,.86,-2.38);box(1.74,.14,.03,new T.MeshPhysicalMaterial({color:0x550000,emissive:0x440000,transparent:true,opacity:.5,roughness:.05}),0,.86,-2.39);
for(let i=0;i<6;i++)box(1.1-i*.07,.025,.09,carbon,0,1.06,-1.45-i*.13);
// wheels: directional treaded tyre, turbine rim, slotted cross-drilled glowing rotor & 6-piston caliper
const tyreMap=dtex((x,y)=>(y<24||y>232)?[36,39,44]:[20,22,26],6,1);tyreMap.encoding=T.sRGBEncoding;
const tyre=std(0xffffff,.04,.74,{map:tyreMap,normalMap:dtex((x,y)=>[128,(y+Math.abs((x%128)-64)*.65)%28<7?32:128,236],6,1),roughnessMap:dtex((x,y)=>gray((y<24||y>232)?155:210))});
const holes=dtex((x,y)=>{const d=Math.hypot(x%32-16,y%32-16)<5.5,sl=((x+y)%48)<4;return gray(d||sl?24:172)},2,2);
const disc=std(0x8c949e,.92,.35,{map:holes,emissive:0xff4a10,emissiveMap:holes,emissiveIntensity:0});
const prof=[[.3,-.2],[.4,-.2],[.45,-.14],[.45,.14],[.4,.2],[.3,.2]].map(([x,y])=>new T.Vector2(x,y));
const wheels=[];for(const z of[1.4,-1.4])for(const x of[-1,1]){const h=new T.Group(),w=new T.Group(),brake=disc.clone();h.position.set(x*.98,.45,z);h.add(w);car.add(h);
add(new T.LatheGeometry(prof,48).rotateZ(Math.PI/2),tyre,0,0,0,w);add(new T.CylinderGeometry(.25,.25,.038,32).rotateZ(Math.PI/2),brake,0,0,0,w);
add(new T.CylinderGeometry(.125,.135,.046,20).rotateZ(Math.PI/2),dark,x*.01,0,0,w);
add(new T.TorusGeometry(.31,.028,8,48).rotateY(Math.PI/2),chrome,x*.17,0,0,w);add(new T.CylinderGeometry(.08,.08,.1,16).rotateZ(Math.PI/2),orange,x*.19,0,0,w);
for(let i=0;i<11;i++){const q=new T.Group();q.rotation.x=i/11*Math.PI*2;w.add(q);box(.035,.25,.055,chrome,x*.16,.19,0,q).rotation.set(.35*x,x*.5,0)}
box(.095,.155,.22,orange,x*.06,.135,-.155,h);box(.105,.04,.16,dark,x*.06,.135,-.155,h);wheels.push({h,w,front:z>0,side:x,brake})}
window.HD_CAR_SHAPE={canopy,wheels,repairGroup,setStyle(style,variant=-1,shape=[1,1,1]){for(const[k,mesh]of Object.entries(styleShells))mesh.visible=variant<0&&k===style;if(modelShell){body.remove(modelShell);modelShell.geometry.dispose();modelShell=null}if(variant>=0)modelShell=loft(individualStations(style,variant),shellShape,paint);const c={coupe:[1,1,1],hyper:[.9,.86,1.12],track:[.82,.9,1.03],roadster:[.9,.82,1.02],rally:[1.08,1.12,1],drift:[.94,.92,1.04]}[style]||[1,1,1];if(variant>=0){const f=variant%6,wb=[1.12,.94,1.08,.88,1.02,.96][f]+(hash(variant,224)-.5)*.12,tw=[1.02,1.08,1.16,.98,1.12,1.05][f],ride=[.98,.94,.91,1.03,1.1,.96][f];canopy.scale.set(c[0]*(.96+hash(variant,221)*.08),c[1]*(.94+hash(variant,222)*.12),c[2]*(.94+hash(variant,223)*.12));canopy.position.y=(f===0?-.02:f===1?-.05:f===2?-.08:f===3?-.03:f===4?.04:0)+(hash(variant,225)-.5)*.04;for(const w of wheels){w.h.position.x=Math.sign(w.h.position.x)*tw*shape[0];w.h.position.z=(w.front?1.4:-1.4)*wb*shape[2];w.h.position.y=Math.max(.45,.45*ride*shape[1])}}else{canopy.scale.set(...c);canopy.position.y=0;for(const w of wheels){w.h.position.x=Math.sign(w.h.position.x)*.98;w.h.position.y=.45;w.h.position.z=(w.front?1.4:-1.4)}}canopy.visible=style!=='roadster'}};
// detailing pass: wheel hardware, lamp internals, shell-conforming panel gaps
paint.envMapIntensity=1.35;chrome.envMapIntensity=1.4;
const stripe=std(0xb8b8b0,0,.75),led=glow(3,4,5);
for(const{w,side:x}of wheels){
for(const[r,t,m,off]of[[.375,.006,stripe,.146],[.335,.014,dark,.17],[.292,.009,chrome,.19]])add(new T.TorusGeometry(r,t,6,64).rotateY(Math.PI/2),m,x*off,0,0,w);
for(let i=0;i<5;i++){const a=i/5*Math.PI*2;add(new T.CylinderGeometry(.017,.017,.045,6).rotateZ(Math.PI/2),chrome,x*.23,Math.cos(a)*.052,Math.sin(a)*.052,w)}
add(new T.SphereGeometry(.035,12,8),dark,x*.245,0,0,w);box(.02,.07,.015,dark,x*.185,.27,0,w)}
for(const x of[-1,1]){
for(let i=0;i<7;i++)box(.07,.025,.02,tail,x*(.25+i*.095),.93,-2.41);
add(new T.TorusGeometry(.172,.018,8,32),chrome,x*.3,.6,-2.48)}
box(.22,.035,.03,tail,0,1.0,-2.4);
const seam=std(0x010101,.2,.8),gaps=new T.Group();body.add(gaps);
const seamProbeMat=new T.MeshBasicMaterial({side:2}),seamRay=new T.Raycaster();
function seams(){for(const o of[...gaps.children]){o.geometry.dispose();gaps.remove(o)}
const sh=modelShell||Object.values(styleShells).find(m=>m.visible);if(!sh)return;
const probe=new T.Mesh(sh.geometry,seamProbeMat),ray=seamRay;probe.updateMatrixWorld();
const line=(pts2,s)=>{const hit=[];for(let i=0;i<pts2.length-1;i++)for(let j=0;j<8;j++){const[z0,y0]=pts2[i],[z1,y1]=pts2[i+1],t=j/8;ray.set(new V(s*3,y0+(y1-y0)*t,z0+(z1-z0)*t),new V(-s,0,0));const h=ray.intersectObject(probe)[0];if(h&&Math.abs(h.point.x)>.5)hit.push(h.point.clone().setX(h.point.x+s*.004))}
if(hit.length>3)add(new T.TubeGeometry(new T.CatmullRomCurve3(hit),hit.length*2,.006,5),seam,0,0,0,gaps).castShadow=false};
for(const s of[-1,1]){
// lamps and mirror stalks are seated on whichever shell is active
for(const k of[.36,.48,.6]){ray.set(new V(s*k,.62,4),new V(0,0,-1));const h=ray.intersectObject(probe)[0];if(!h)continue;const p=h.point;add(new T.TorusGeometry(.036,.008,8,20),chrome,p.x,p.y,p.z+.012,gaps);add(new T.SphereGeometry(.028,12,8),led,p.x,p.y,p.z+.008,gaps)}
ray.set(new V(s*.86,3,.75),new V(0,-1,0));const m=ray.intersectObject(probe)[0];if(m&&m.point.y<1.07){const a=m.point,b=new V(s*1.02,1.09,.75),d=b.clone().sub(a),st=add(new T.CylinderGeometry(.018,.028,d.length(),8),carbon,0,0,0,gaps);st.position.copy(a).addScaledVector(d,.5);st.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())}
const drl=[];for(let i=0;i<=8;i++){ray.set(new V(s*(.3+i*.05),.69,4),new V(0,0,-1));const h=ray.intersectObject(probe)[0];if(h)drl.push(h.point.clone().setZ(h.point.z+.008))}
if(drl.length>2)add(new T.TubeGeometry(new T.CatmullRomCurve3(drl),24,.012,6),led,0,0,0,gaps).castShadow=false;
line([[.72,.86],[.78,.52],[.62,.4],[-.55,.4],[-.72,.56],[-.66,.88]],s);line([[-.5,.76],[-.3,.76]],s);line([[2.1,.56],[1.95,.68],[1.6,.74]],s);line([[-1.75,.82],[-2.15,.76]],s)}}
// the old flat headlamp bars floated above the nose; seated strips replace them
for(const o of body.children)if(o.material===head)o.visible=false;
const baseStyle=window.HD_CAR_SHAPE.setStyle;window.HD_CAR_SHAPE.setStyle=(...a)=>{baseStyle.apply(window.HD_CAR_SHAPE,a);seams()};seams();
// soft contact occlusion under the car
const blob=add(new T.PlaneGeometry(3.1,5.7).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.78,depthWrite:false,alphaMap:dtex((x,y)=>gray(235*sm(1-Math.hypot(x-128,y-128)/128,0,.55)))}),0,.009,0,car);blob.castShadow=blob.receiveShadow=false;
const beam=new T.SpotLight(0xfff0cc,0,90,.5,.6);beam.position.set(0,1,2);beam.target.position.set(0,0,20);car.add(beam,beam.target);scene.add(car);

// checkpoints (emissive)
const fxm=(f)=>new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:2,blending:T.AdditiveBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float time;'+f});
const cone=(r0,h,m,z)=>{const o=new T.Mesh(new T.ConeGeometry(r0,h,32,1,true).rotateX(-Math.PI/2),m);o.position.set(0,.7,z);o.visible=false;car.add(o);return o};
const jet=fxm('void main(){float d=pow(abs(cos(v.y*24.-time*3.)),12.),a=(1.-v.y)*(.9+.1*sin(time*60.));gl_FragColor=vec4(mix(vec3(.2,.4,2.),vec3(6.,3.,1.5),d)*a,a);}');
const flames=[-.3,.3].map(x=>{const o=cone(.19,2.8,jet,-3.7);o.position.x=x;o.position.y=.6;return o});
const vapor=cone(3,3.2,fxm('void main(){float s=.6+.4*sin(v.x*90.+sin(v.x*31.+time*9.)*3.);float a=smoothstep(0.,.25,v.y)*smoothstep(.8,.2,v.y)*s*.3;gl_FragColor=vec4(vec3(.8,.9,1.),a);}'),-.3);
const TN=160,vg=new T.BufferGeometry(),vp=new Float32Array(TN*6).fill(-999);vg.setAttribute('position',new T.BufferAttribute(vp,3));let vi=0;
const vort=new T.Points(vg,new T.PointsMaterial({color:0xcfe6ff,size:.22,transparent:true,opacity:.45,depthWrite:false}));vort.frustumCulled=false;scene.add(vort);
const gates=[0,1,2,3].map(i=>{const k=i*150+40,p=pts[k],d=pts[k+1].clone().sub(p),m=new T.Mesh(new T.TorusGeometry(8,.3,8,48,Math.PI),glow(.2,2,4));m.position.copy(p);m.rotation.y=Math.atan2(d.x,d.z);scene.add(m);return m});

