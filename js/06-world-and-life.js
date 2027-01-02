// road writes a reflectivity mask into alpha for SSR
road.material.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a=.5;')};road.material.customProgramCacheKey=()=>'wetroad';road.material.needsUpdate=true;
// grass subsurface translucency
{const base=grM.onBeforeCompile;grM.onBeforeCompile=q=>{base(q);q.uniforms.sunC=U.sunC;q.uniforms.sunV=U.sunV;q.fragmentShader='uniform vec3 sunC,sunV;\n'+q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*sunC*pow(max(dot(-normalize(vViewPosition),sunV),0.),3.)*1.1;')};grM.customProgramCacheKey=()=>'grass-sss';grM.needsUpdate=true}
const inst=(g,m,n,shadow=true)=>{const x=new T.InstancedMesh(g,m,n);x.castShadow=x.receiveShadow=shadow;x.frustumCulled=false;scene.add(x);return x};
const D=new T.Object3D(),Y=new V(0,1,0),Z=new V(0,0,1),put=(mesh,i,p,q,sx=1,sy=1,sz=1)=>{D.position.copy(p);D.quaternion.copy(q);D.scale.set(sx,sy,sz);D.updateMatrix();mesh.setMatrixAt(i,D.matrix)},Q0=new T.Quaternion();
// modular roofs: cornice, plant units, mast beacons
const nb=blocks.length,cor=inst(new T.BoxGeometry(13.8,.6,13.8),std(0x55504a,.1,.8),nb*2),unit=inst(new T.BoxGeometry(2.4,1.4,2.4),std(0x8a9096,.7,.4),nb*3),mast=inst(new T.CylinderGeometry(.08,.14,5,6),std(0x333333,.8,.4),nb),bea=inst(new T.SphereGeometry(.28,8,6),glow(6,.3,.2),nb,false);
blocks.forEach(([x,z],i)=>{const k=cells.findIndex((c,j)=>TX+(j%n-3.5)*18==x&&TZ+((j/n|0)-3.5)*18==z),top=5+10+hash(k,5)*28;
put(cor,i*2,new V(x,top,z),Q0);put(cor,i*2+1,new V(x,8.4,z),Q0);for(let j=0;j<3;j++)put(unit,i*3+j,new V(x+(hash(i,j+70)-.5)*9,top+1,z+(hash(i,j+80)-.5)*9),Q0,.6+hash(i,j+90),1,1);
put(mast,i,new V(x+4,top+2.8,z-4),Q0);put(bea,i,new V(x+4,top+5.4,z-4),Q0)});
// spline traffic on a boulevard around the town
const ring=new T.CatmullRomCurve3([[-78,-60],[-60,-78],[60,-78],[78,-60],[78,60],[60,78],[-60,78],[-78,60]].map(([x,z])=>new V(TX+x,0,TZ+z)),true,'centripetal');
const onG=p=>{p.y=Math.max(height(p.x,p.z),5)+.12;return p};
{const p=[],ix=[],M2=240;for(let i=0;i<=M2;i++){const c=ring.getPointAt(i/M2%1),t=ring.getTangentAt(i/M2%1),sx=t.z*4,sz=-t.x*4;for(const k of[-1,1]){const w=onG(new V(c.x+sx*k,0,c.z+sz*k));p.push(w.x,w.y,w.z)}if(i<M2){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const m=inst(g,new T.MeshStandardMaterial({color:0x0b0b0d,roughness:.8,side:2}),1,false);m.receiveShadow=true;m.setMatrixAt(0,new T.Matrix4())}
const TC=28,coat=new T.MeshPhysicalMaterial({roughness:.35,metalness:.5,clearcoat:1}),tb=inst(new T.BoxGeometry(1.9,.7,4.2).translate(0,.7,0),coat,TC),tc=inst(new T.BoxGeometry(1.7,.6,2).translate(0,1.3,-.2),std(0x0a1018,.9,.1),TC),
th=inst(new T.BoxGeometry(1.6,.15,.1).translate(0,.75,2.14),glow(4,4,3.5),TC,false),tt=inst(new T.BoxGeometry(1.6,.15,.1).translate(0,.75,-2.14),glow(3,.1,0),TC,false);
for(let i=0;i<TC;i++)tb.setColorAt(i,new T.Color().setHSL(hash(i,31),.6,.35));
// procedural spectator & audience textures
const jacketTex=paintTex(128,128,(g,w,h)=>{
  g.fillStyle='#ffffff';g.fillRect(0,0,w,h);
  // subtle fabric weave
  g.fillStyle='rgba(0,0,0,0.05)';for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1);
  // collar & shoulder yoke
  g.fillStyle='rgba(15,20,30,0.35)';g.fillRect(0,0,w,18);
  // chest racing stripe & center zipper
  g.fillStyle='rgba(255,255,255,0.45)';g.fillRect(0,38,w,12);
  g.fillStyle='rgba(10,14,22,0.45)';g.fillRect(w/2-2,14,4,h-22);
  // pockets & hem rib
  g.fillStyle='rgba(0,0,0,0.18)';g.fillRect(14,76,28,20);g.fillRect(w-42,76,28,20);
  g.fillRect(0,h-14,w,14);
});
const jacketBump=paintTex(128,128,(g,w,h)=>{
  g.fillStyle='#808080';g.fillRect(0,0,w,h);
  g.fillStyle='#969696';for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1);
  g.fillStyle='#484848';g.fillRect(w/2-2,14,4,h-22);g.fillRect(14,76,28,2);g.fillRect(w-42,76,28,2);
});
const denimTex=paintTex(64,64,(g,w,h)=>{
  g.fillStyle='#243044';g.fillRect(0,0,w,h);
  g.fillStyle='rgba(255,255,255,0.06)';for(let i=-w;i<w*2;i+=4){g.beginPath();g.moveTo(i,0);g.lineTo(i+w,h);g.stroke()}
  // center leg split & shoes
  g.fillStyle='#0c1018';g.fillRect(w/2-3,8,6,h-8);
  g.fillStyle='#141820';g.fillRect(0,h-12,w,12);
  g.fillStyle='#d8dde6';g.fillRect(0,h-4,w,4);
});
const faceTex=paintTex(64,64,(g,w,h)=>{
  g.fillStyle='#ffffff';g.fillRect(0,0,w,h);
  // stylized eyes, brows & mouth on front face
  g.fillStyle='rgba(22,18,16,0.75)';g.fillRect(21,26,5,4);g.fillRect(38,26,5,4);
  g.fillStyle='rgba(35,24,18,0.55)';g.fillRect(20,21,7,2);g.fillRect(37,21,7,2);
  g.fillStyle='rgba(120,65,55,0.35)';g.fillRect(28,39,8,3);
});
const hairTex=paintTex(64,64,(g,w,h)=>{
  g.fillStyle='#ffffff';g.fillRect(0,0,w,h);
  g.fillStyle='rgba(0,0,0,0.18)';for(let x=0;x<w;x+=3)g.fillRect(x,0,1,h);
});
const crowdPalette=[0xd9482b,0x2563eb,0x1e293b,0xeab308,0x0f766e,0xe2e8f0,0xf97316,0x475569,0x991b1b,0x0284c7];
const skinTones=[0x6b4432,0x8d5a3b,0xb07a55,0xc99274,0xe0b08f];
// crowd with steering: arrive at home, separate, flee the car
const PN=160,ppl=inst(new T.CylinderGeometry(.21,.17,.64,12).translate(0,.92,0),new T.MeshStandardMaterial({color:0xffffff,map:jacketTex,bumpMap:jacketBump,bumpScale:.012,roughness:.78,metalness:.05}),PN),hd=inst(new T.SphereGeometry(.175,14,10).translate(0,1.44,0),new T.MeshStandardMaterial({color:0xffffff,map:faceTex,roughness:.62,metalness:.02}),PN);
for(let i=0;i<PN;i++)hd.setColorAt(i,new T.Color(skinTones[hash(i,68)*5|0]));
const crowd=[...Array(PN)].map((_,i)=>{const k=2+(i%40)*.55|0,a=pts[k],d=pts[k+1].clone().sub(a).normalize(),side=i&1?1:-1,off=11+hash(i,61)*5,h=new V(a.x+d.z*off*side,0,a.z-d.x*off*side);h.x+=(hash(i,62)-.5)*3;h.z+=(hash(i,63)-.5)*3;const yaw=Math.atan2(-d.z*side,-d.x*side);ppl.setColorAt(i,new T.Color(crowdPalette[hash(i,64)*crowdPalette.length|0]));return{h,p:h.clone(),v:new V(),yaw}});
let et=U.time.value,tr=0;const tq=new T.Quaternion(),f=new V(),sep=new V();
function ext(){const dt=Math.min(.05,Math.max(0,U.time.value-et));et=U.time.value;tr+=dt*.022;
for(let i=0;i<TC;i++){const u=(tr+i/TC)%1,p=onG(ring.getPointAt(u)),t=ring.getTangentAt(u);put(tb,i,p,tq.setFromUnitVectors(Z,t));for(const m of[tc,th,tt])m.setMatrixAt(i,D.matrix)}
crowd.forEach((c,i)=>{f.copy(c.h).sub(c.p).setY(0).multiplyScalar(2);sep.copy(c.p).sub(pos).setY(0);const d=sep.length();if(d<9)f.addScaledVector(sep,(9-d)*3/(d+.1));
for(const o of crowd){if(o===c)continue;const x=c.p.x-o.p.x,z=c.p.z-o.p.z,q=x*x+z*z;if(q<.8&&q>1e-4){f.x+=x*3/q*.4;f.z+=z*3/q*.4}}
c.v.addScaledVector(f,dt).multiplyScalar(1-2*dt).clampLength(0,6);c.p.addScaledVector(c.v,dt);c.p.y=height(c.p.x,c.p.z);
const hop=c.v.lengthSq()<.3?Math.max(0,Math.sin(U.time.value*6+i))*.12:0;D.position.copy(c.p);D.position.y+=hop;D.quaternion.setFromAxisAngle(Y,c.yaw);D.scale.set(.92+hash(i,66)*.24,.88+hash(i,67)*.24,.92+hash(i,66)*.24);D.updateMatrix();ppl.setMatrixAt(i,D.matrix);hd.setMatrixAt(i,D.matrix)});
for(const m of[tb,tc,th,tt,ppl,hd])m.instanceMatrix.needsUpdate=true}
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),u=fog.uniforms;if(k=='f')u.wet.value=u.wet.value?0:.5;if(k=='x')u.hq.value=1-u.hq.value});
{const t=document.body.appendChild(document.createElement('div'));t.hidden=true;t.textContent='O photo mode, B cinematic TV cameras, J timelapse, V rain, F wet road, X reflections and GI quality';t.style.cssText='position:fixed;bottom:4px;left:8px;color:#fff9;font:11px sans-serif;pointer-events:none;white-space:nowrap'}

const ext2=(()=>{
sky.renderOrder=-1;
const up=new V(0,1,0),qy=a=>new T.Quaternion().setFromAxisAngle(up,a),col=new T.Color(),hsl=(h,s,l)=>col.setHSL(h,s,l);
const M=(g,m,n,sh)=>{const x=inst(g,m,n,sh);x.count=0;return x},add=(x,p,q,sx,sy,sz,c)=>{const i=x.count++;put(x,i,p,q,sx,sy,sz);if(c)x.setColorAt(i,c)};
const side=(k,off)=>{const a=pts[k%600],d=pts[(k+1)%600].clone().sub(a).normalize(),p=new V(a.x+d.z*off,0,a.z-d.x*off);p.y=height(p.x,p.z);return{p,yaw:Math.atan2(d.x,d.z)}};
const white=std(0xffffff,0,.75),box=(w,h,d)=>new T.BoxGeometry(w,h,d);
// Five authored landmarks give each continuous race leg its own readable place.
const landmark=(k,off)=>{const{p,yaw}=side(k,off),root=new T.Group();root.position.copy(p);root.rotation.y=yaw;scene.add(root);const mat=(c,metal=.25,rough=.7)=>std(c,metal,rough),steel=mat(0x46515a,.82,.34),rust=mat(0x80543e,.62,.53),rock=mat(0x514c46,.08,.96),cream=mat(0xa4a299,.2,.8),amber=glow(3.8,1.2,.35),part=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 if(k===190){for(let i=0;i<3;i++){part(box(9,5.4,7),mat([0x343a3d,0x4a403b,0x3d4846][i],.5,.65),-9+i*9,2.7,-2);part(box(9.3,.25,7.3),steel,-9+i*9,5.5,-2)}for(const x of[-13,13]){part(new T.CylinderGeometry(.35,.48,10,12),steel,x,5,4);part(new T.SphereGeometry(.45,12,8),amber,x,10.3,4)}}
 if(k===550){for(let i=0;i<3;i++){const x=-8+i*8;part(new T.CylinderGeometry(.22,.34,15,8),steel,x,7.5,-1);part(box(17,.22,.22),steel,0,12.8,-1);part(box(.3,2,.3),rust,x,15,-1).rotation.z=-.3;part(box(2,.75,.08),amber,x+1,15,-1)}}
 if(k===310){for(let i=0;i<8;i++){const x=-18+i*5.2;part(box(.55,10,.65),cream,x,5,-3);part(box(5,.5,1),steel,x,10.2,-3)}part(box(40,.6,2.4),steel,0,10.7,-3)}
 if(k===70){for(let i=0;i<4;i++){const x=-12+i*8,y=2+i*1.45;const face=part(new T.IcosahedronGeometry(1.2,1),rock,x,y,-5);face.scale.set(4.4,1.4,2.1)}part(box(12,.8,19),steel,11,7,-1).rotation.z=-.26;for(const z of[-8,7])part(new T.CylinderGeometry(.34,.5,11,10),rust,11,5.5,z)}
 if(k===430){for(const x of[-11,11])part(box(.7,12,.7),steel,x,6,-2);part(box(23,.65,.9),steel,0,11.6,-2);for(let x=-9;x<=9;x+=3)part(box(.18,2.3,.18),rust,x,10.1,-2).rotation.z=x*.025;part(box(12,1.5,.25),mat(0x151a1e,.5,.32),0,8.8,-2);for(let x=-4;x<=4;x+=2)part(box(.75,.7,.2),amber,x,8.8,-2)}
 return root};[190,550,310,70,430].forEach((k,i)=>landmark(k,i===2?22:26));
const routeFeature=(index,offset,kind)=>{const{p,yaw}=side(index,offset),root=new T.Group();root.name=`route-${kind}-${index}`;root.position.copy(p);root.rotation.y=yaw;scene.add(root);
 const part=(g,m,x,y,z)=>{const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);return mesh};
 const concrete=std(0x777c7a,.18,.78),steel=std(0x3b454c,.78,.42),water=glow(.12,.62,1.15),amber=glow(2.5,.78,.22);
 if(kind==='spillway'){part(box(30,6,2.6),concrete,0,3,-5);part(box(27,.38,.28),water,0,5.2,-3.5);for(const x of[-13,-7,0,7,13]){part(box(.48,8,2.2),steel,x,4,-2);part(box(1.5,.18,.45),amber,x,8.3,-1.8)}part(box(13,3.4,7),concrete,0,1.7,5);part(box(14,.3,7.5),steel,0,3.55,5)}
 if(kind==='ferry'){part(box(19,.8,14),concrete,0,.6,-5);for(const x of[-7,7]){part(new T.CylinderGeometry(.3,.42,11,10),steel,x,5.9,-7);part(new T.SphereGeometry(.46,12,8),water,x,11.7,-7)}for(let x=-8;x<=8;x+=4)part(box(.25,1.1,.25),steel,x,1.45,-9);part(box(17,.14,.32),water,0,2.1,-8.8)}
 if(kind==='tunnel'){const arch=part(new T.TorusGeometry(10.7,.8,9,48,Math.PI),steel,0,.4,0);arch.castShadow=true;for(const x of[-10.7,10.7])part(box(1.6,9.5,4.2),concrete,x,4.75,0);part(box(23,.9,5),concrete,0,10.7,0);part(box(20,.15,.24),amber,0,9.8,2.25);for(const x of[-8,-4,0,4,8])part(box(.2,.15,.18),water,x,9.2,2.3)}
 if(kind==='weather'){part(box(5,.8,5),concrete,0,.4,-2);part(new T.CylinderGeometry(.24,.42,15,10),steel,0,8,-2);part(new T.CylinderGeometry(.12,.26,4.6,8),water,0,16.8,-2);for(const x of[-2.5,2.5]){part(new T.CylinderGeometry(.08,.14,7,8),steel,x,3.5,-2);part(new T.BoxGeometry(1.5,.12,.1),amber,x,7.1,-2)}for(let x=-2;x<=2;x+=2)part(box(.32,1.1,.18),water,x,10.8,-1.7)}
};
if(window.HD_TRACK.activeId==='reservoir-loop'){routeFeature(142,28,'spillway');routeFeature(418,32,'ferry')}
if(window.HD_TRACK.activeId==='monsoon-ascent'){routeFeature(236,0,'tunnel');routeFeature(448,25,'weather')}
// grandstands with seated audience
const step=M(box(3,1,12),std(0x777d85,.2,.8),80),roof=M(box(11,.25,12.5),std(0xb3261e,.5,.4),20),post=M(box(.25,8,.25),std(0x222222,.8,.3),40),
sit=M(box(.48,.62,.36),new T.MeshStandardMaterial({color:0xffffff,map:jacketTex,bumpMap:jacketBump,bumpScale:.01,roughness:.8}),900),
sh=M(new T.SphereGeometry(.17,12,8),new T.MeshStandardMaterial({color:0xffffff,map:faceTex,roughness:.65}),900),
shair=M(new T.SphereGeometry(.182,10,6,0,6.283,0,1.6),new T.MeshStandardMaterial({color:0xffffff,map:hairTex,roughness:.88}),900);
const lamps=M(box(.3,.15,11),glow(5,4.6,3.8),8,false),ledFascia=M(box(.14,.14,12.2),glow(3.8,.16,.18),20,false);
[6,18,30,42].forEach((k,j)=>{const sd=j&1?1:-1,{p,yaw}=side(k,sd*21),q=qy(yaw),o=new V(sd*Math.cos(yaw),0,-sd*Math.sin(yaw));
for(let t=0;t<4;t++){const c=p.clone().addScaledVector(o,t*2.4);add(step,c.clone().setY(p.y+t*.9),q,.8,1+t*.2,1);
for(let i=0;i<22;i++){const z=(i-10.5)*.52,h=c.clone().add(new V(Math.sin(yaw)*z,t*.9+1+t*.1,Math.cos(yaw)*z));add(sit,h,q,1,1,1,new T.Color(crowdPalette[hash(i+j*40,t+7)*crowdPalette.length|0]));add(sh,h.clone().setY(h.y+.52),q,1,1,1,new T.Color(skinTones[hash(i+j*17,t+3)*skinTones.length|0]));add(shair,h.clone().setY(h.y+.54),q,1,1,1,hsl(.06+hash(i+j*13,t+11)*.08,.55,.06+hash(i,t+19)*.35))}}
add(roof,p.clone().addScaledVector(o,3.6).setY(p.y+8),q,1,1,1);add(lamps,p.clone().addScaledVector(o,1).setY(p.y+7.7),q,1,1,1);add(ledFascia,p.clone().addScaledVector(o,-1.45).setY(p.y+7.85),q,1,1,1);for(const z of[-6,6])add(post,p.clone().addScaledVector(o,8).add(new V(Math.sin(yaw)*z,4,Math.cos(yaw)*z)),q,1,1,1);
for(let z=-4;z<=4;z+=4)solids.push([p.x+Math.sin(yaw)*z+o.x*3,p.z+Math.cos(yaw)*z+o.z*3,3.5])});
// sponsor boards, marker posts, reflectors
const words=['HORIZON','DRIFT','APEX FUEL','NITRO'],boards=words.map((w,i)=>M(box(.2,1.1,6),new T.MeshStandardMaterial({map:paintTex(384,64,g=>{g.fillStyle=['#0b3d91','#c4161c','#f2a900','#111'][i];g.fillRect(0,0,384,64);g.fillStyle='#fff';g.font='italic bold 40px sans-serif';g.textAlign='center';g.fillText(w,192,46)}),roughness:.5}),40));
for(let k=0,i=0;k<600;k+=8,i++){const{p,yaw}=side(k,(i&1?1:-1)*9.6);if(p.y>.5)add(boards[i%4],p.clone().setY(p.y+.7),qy(yaw),1,1,1)}
const mk=M(box(.14,1,.14),white,300),rf=M(box(.18,.16,.06),glow(3,1.4,.1),300,false);
for(let k=0;k<600;k+=4)for(const sd of[-8.4,8.4]){const{p,yaw}=side(k,sd);add(mk,p.clone().setY(p.y+.5),qy(yaw),1,1,1);add(rf,p.clone().setY(p.y+.9),qy(yaw),1,1,1)}
// undergrowth: bushes, flowers, pebbles
const lump=new T.IcosahedronGeometry(1,2),a=lump.attributes.position,t=new V();for(let i=0;i<a.count;i++){t.fromBufferAttribute(a,i);t.multiplyScalar(.75+.5*noise(t.x*3+t.z*2,t.y*3));a.setXYZ(i,t.x,t.y,t.z)}lump.computeVertexNormals();
const bush=M(lump,std(0xffffff,0,.95),1600),flo=M(new T.OctahedronGeometry(.16),white,5000,false),peb=M(lump,std(0x6d665c,0,1),1500,false);
for(let i=0;i<9000;i++){const k=hash(i,101)*600|0,off=(hash(i,102)<.5?-1:1)*(10.5+hash(i,103)**2*45),{p}=side(k,off);p.x+=hash(i,104)*4-2;p.z+=hash(i,105)*4-2;p.y=height(p.x,p.z);
if(p.y<1||p.y>24||Math.abs(Math.hypot(p.x,p.z)-rr(Math.atan2(p.z,p.x)))<10||Math.max(Math.abs(p.x-TX),Math.abs(p.z-TZ))<84)continue;const w=.3+hash(i,106)*.8,q=qy(i);
if(i%6==0&&bush.count<1600)add(bush,p,q,w,w*.7,w,hsl(.22+hash(i,107)*.12,.55,.14));else if(i%7==0&&peb.count<1500)add(peb,p,q,w*.35,w*.2,w*.3);
else for(let j=0;j<3&&flo.count<5000;j++){const f=p.clone().add(new V(hash(i,j+110)*2-1,0,hash(i,j+120)*2-1));f.y=height(f.x,f.z)+.3;add(flo,f,q,1,.7,1,hsl([0,.13,.8,.6][i%4],.9,.6))}}
// two layers of Deccan Ridge / Western Ghats volcanic basalt escarpments
[[640,95,.0],[780,155,7]].forEach(([R0,H,o],li)=>{const p=[],c=[],ix=[],N=360,L=6;for(let i=0;i<=N;i++){const an=i/N*6.2832,x=Math.cos(an),z=Math.sin(an),h=H*(.28+fbm(x*7+o+9,z*7+9)**1.8*1.35);
for(let j=0;j<L;j++){const f=j/(L-1),y=-10+h*f+(j&&j<L-1?(noise(i*.4,j*3+o)-.5)*14:0),r=R0+f*85+(noise(i*.2+o,j*5)-.5)*28;p.push(x*r,y,z*r);
const strata=.78+.22*Math.sin(y*.16+noise(i*.5,j)*2.2),rock=sm(f,.32,.86),mist=li*.12;
c.push(mix(.08,.16,rock)*strata+mist*.08,mix(.12,.15,rock)*strata+mist*.09,mix(.08,.18,rock)*strata+mist*.14);
if(i<N&&j<L-1){const k=i*L+j;ix.push(k,k+L,k+1,k+1,k+L,k+L+1)}}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:false,roughness:.96,metalness:.02,side:2}));m.frustumCulled=false;scene.add(m)});
// hot-air balloons, birds, windmills, sailboats
const balloons=[0,1,2,3,4,5].map(i=>{const g=new T.Group(),e=new T.Mesh(new T.SphereGeometry(6,24,16),std(hsl(i/6,.8,.5).getHex(),.1,.6));e.scale.y=1.2;const b=new T.Mesh(box(2,1.5,2),std(0x6b4420,0,1));b.position.y=-10;g.add(e,b);g.userData={a:i*1.05,r:120+i*40,y:55+hash(i,130)*40};scene.add(g);return g});
const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute([0,0,.3,-1.3,.5,-.2,0,0,-.3,0,0,.3,0,0,-.3,1.3,.5,-.2],3));wg.computeVertexNormals();
const birds=M(wg,new T.MeshBasicMaterial({color:0x111418,side:2}),60,false);birds.count=60;
const mills=[75,225,330,480,555].map((k,i)=>{const{p,yaw}=side(k,(i&1?1:-1)*48),tw=new T.Mesh(new T.CylinderGeometry(.5,1.2,22,12),white);tw.position.copy(p).y+=11;tw.castShadow=true;
const hub=new T.Group();hub.position.copy(p).y+=22;hub.rotation.y=yaw;for(let j=0;j<3;j++){const arm=new T.Group();arm.rotation.z=j*2.094;const bl=new T.Mesh(box(.7,11,.15),white);bl.position.set(0,5.5,1);bl.castShadow=true;arm.add(bl);hub.add(arm)}scene.add(tw,hub);solids.push([p.x,p.z,1.3]);return hub});
const sail=new T.BufferGeometry();sail.setAttribute('position',new T.Float32BufferAttribute([0,.6,1.6,0,6,0,0,.6,-1.4],3));sail.computeVertexNormals();
const hull=M(box(1.4,.6,4),std(0x7a3b1d,.2,.5),14),sails=M(sail,std(0xf4efe4,0,.8,{side:2}),14);hull.count=sails.count=14;
// cheering arms, camera flashes, night fireworks and fireflies
const arms=M(new T.CylinderGeometry(.048,.068,.5,8).translate(0,.25,0),new T.MeshStandardMaterial({color:0xffffff,map:jacketTex,roughness:.8}),crowd.length*2,false);arms.count=crowd.length*2;{const c=new T.Color();for(let i=0;i<arms.count;i++){ppl.getColorAt(i>>1,c);arms.setColorAt(i,c)}}
const flash=M(new T.SphereGeometry(.09,6,4),glow(14,14,16),12,false);flash.count=12;
const pts3=(n,size)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3).fill(-999);g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({size,color:0xffffff,map:paintTex(64,64,c=>{const q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.35,'#fffa');q.addColorStop(1,'#fff0');c.fillStyle=q;c.fillRect(0,0,64,64)}),blending:T.AdditiveBlending,transparent:true,depthWrite:false}),o=new T.Points(g,m);o.frustumCulled=false;scene.add(o);return{g,p,m,o}};
const fw=pts3(240,2.2),ff=pts3(160,.07),home=side(20,0).p;ff.m.color.setRGB(3,4,.6);
let fr=0,t0=0,auto=true;addEventListener('keydown',e=>{if(e.key.toLowerCase()=='x')auto=false});
const _v2=new V(),_qArm=new T.Quaternion(),_qRoll=new T.Quaternion();
return()=>{const t=U.time.value,v=_v2;if(auto){const now=performance.now();if(!t0)t0=now;if(++fr>=20&&now-t0>4000){if(fr*1000/(now-t0)<32)fog.uniforms.hq.value=0;auto=false}}
balloons.forEach(g=>{const d=g.userData,an=d.a+t*.008;g.position.set(Math.cos(an)*d.r,d.y+Math.sin(t*.3+d.a)*3,Math.sin(an)*d.r)});
for(let i=0;i<60;i++){const f=i/20|0,an=t*(.09+f*.02)+f*2+hash(i,140)*.5,r=90+f*55+hash(i,141)*18;v.set(Math.cos(an)*r,34+f*9+hash(i,142)*6+Math.sin(t+i),Math.sin(an)*r);put(birds,i,v,qy(-an),1,Math.sin(t*8+i)*1.6,1)}
mills.forEach((h,i)=>h.children.forEach((c,j)=>c.rotation.z=j*2.094+t*.8+i));
for(let i=0;i<14;i++){const an=i*.45+t*.006*(1+i%3),r=60+(i%5)*24;v.set(Math.cos(an)*r,.15+Math.sin(t*1.5+i)*.08,Math.sin(an)*r);put(hull,i,v,qy(-an),1,1,1);put(sails,i,v,qy(-an),1,1,1)}
crowd.forEach((c,i)=>{const cheer=c.p.distanceTo(pos)<35?1:.25,cx=Math.cos(c.yaw),sx=Math.sin(c.yaw);for(const sd of[-1,1]){v.copy(c.p);v.x+=cx*sd*.21;v.z-=sx*sd*.21;v.y+=1.14;_qArm.setFromAxisAngle(Y,c.yaw).multiply(_qRoll.setFromAxisAngle(Z,-sd*(2.6-cheer*2.1+Math.sin(t*9+i)*.4*cheer)));put(arms,i*2+(sd>0),v,_qArm,1,1,1)}});
for(let i=0;i<12;i++){const k=(t*8|0)*12+i,c=crowd[hash(k,150)*crowd.length|0];v.copy(c.p).y+=1.6;const on=hash(k,151)<.2?1:0;put(flash,i,v,Q0,on,on,on)}
for(const x of[arms,flash,birds,hull,sails])x.instanceMatrix.needsUpdate=true;
fw.o.visible=ff.o.visible=night.value>0;if(!night.value)return;
const cyc=t/1.6|0,age=t/1.6-cyc;fw.m.color.setHSL(hash(cyc,160),1,.6).multiplyScalar(5*(1-age));
for(let i=0;i<240;i++){const u=hash(i,161)*2-1,an=hash(i,162)*6.283,r=Math.sqrt(1-u*u),R1=26*(1-(1-age)**3);fw.p.set([home.x+hash(cyc,163)*60-30+r*Math.cos(an)*R1,home.y+45+u*R1-age*age*9,home.z+hash(cyc,164)*60-30+r*Math.sin(an)*R1],i*3)}
for(let i=0;i<160;i++){const x=pos.x+((hash(i,170)*80-pos.x)%80+80)%80-40,z=pos.z+((hash(i,171)*80-pos.z)%80+80)%80-40;ff.p.set([x+Math.sin(t+i),height(x,z)+1+Math.sin(t*1.7+i)*.6,z+Math.cos(t*.8+i)],i*3)}
fw.g.attributes.position.needsUpdate=ff.g.attributes.position.needsUpdate=true}})();

const ext3=(()=>{
const soft=paintTex(64,64,c=>{const q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(1,'#fff0');c.fillStyle=q;c.fillRect(0,0,64,64)});
for(const m of[fx_.material,vort.material]){m.map=soft;m.needsUpdate=true}
// start gantry with countdown lamps
const a=pts[16],d=pts[17].clone().sub(a).normalize(),g=new T.Group();g.position.copy(a);g.rotation.y=Math.atan2(d.x,d.z);scene.add(g);
const steel=std(0x2a2f36,.85,.35),part=(w,h,dp,m,x,y,z=0)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,dp),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
for(const x of[-9.8,9.8]){part(.5,9,.5,steel,x,4.5);solids.push([a.x+d.z*x,a.z-d.x*x,.5])}
part(20.2,.35,.6,steel,0,9);part(20.2,.35,.6,steel,0,7.2);for(let x=-9;x<=9;x+=1.5)part(.15,2.2,.15,steel,x,8.1).rotation.z=(x%3?1:-1)*.6;
const gantryTex=paintTex(512,80,c=>{c.fillStyle='#10131a';c.fillRect(0,0,512,80);c.fillStyle='#ff5733';c.fillRect(0,70,512,10);c.fillStyle='#fff';c.font='italic bold 52px sans-serif';c.textAlign='center';c.fillText('HORIZON DRIFT',256,56)});
const gantryMat=new T.MeshStandardMaterial({map:gantryTex,roughness:.55,metalness:.2});
part(11,1.6,.14,gantryMat,0,8.1,-.62).rotation.y=Math.PI;
part(11,1.6,.14,gantryMat,0,8.1,.62);
const lamps=[-2,0,2].map(x=>part(.8,.8,.2,glow(.05,.05,.05),x,6.4,-.3));
// rain
const RN=1800,rg=new T.BufferGeometry(),rp=new Float32Array(RN*6);rg.setAttribute('position',new T.BufferAttribute(rp,3));
const drops=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xaec4e0,transparent:true,opacity:.35,depthWrite:false}));drops.frustumCulled=false;drops.visible=false;scene.add(drops);
const wrap=(v,c,w)=>c+(((v-c)%w+w*1.5)%w)-w/2;
return()=>{const t=U.time.value,green=count<=0,raining=skyM.uniforms.rain.value>.3;drops.visible=raining;
lamps.forEach((l,i)=>l.material.color.setRGB(...(green?[.2,5,.4]:count<3-i?[6,.15,.05]:[.05,.05,.05])));
sun.intensity=[2.4,2.2,.6][tod]*(raining?.35:1);
const w=comp.uniforms;w.sp.value.copy(fog.uniforms.sp.value);if(raining)w.sp.value.z=0;w.fast.value=Math.min(1,Math.max(0,(Math.hypot(vel.x,vel.z)-35)/40));
if(!raining)return;const c=cam.position;for(let i=0;i<RN;i++){const x=wrap(hash(i,180)*50,c.x,50),z=wrap(hash(i,181)*50,c.z,50),y=wrap(hash(i,182)*24-t*26,c.y,24);rp.set([x,y,z,x+.12,y+.9,z],i*6)}rg.attributes.position.needsUpdate=true}})();

let RF=0;const ext4=(()=>{
const hair=inst(new T.SphereGeometry(.188,12,8,0,6.283,0,1.65).translate(0,1.46,0),new T.MeshStandardMaterial({color:0xffffff,map:hairTex,roughness:.88}),PN),caps=inst(new T.CylinderGeometry(.185,.19,.085,12).translate(0,1.56,0),std(0xffffff,0,.7),PN),legs=inst(new T.CylinderGeometry(.16,.14,.58,10).translate(0,.29,0),new T.MeshStandardMaterial({color:0xffffff,map:denimTex,roughness:.86}),PN),c=new T.Color(),m=new T.Matrix4(),m0=new T.Matrix4().makeScale(0,0,0);
for(let i=0;i<PN;i++){hair.setColorAt(i,c.setHSL(.06+hash(i,190)*.05,.6,.04+hash(i,191)**2*.38));caps.setColorAt(i,c.setHex(crowdPalette[hash(i,192)*crowdPalette.length|0]));legs.setColorAt(i,c.setHSL(.6,0.15,0.65+hash(i,193)*0.3))}
let tidy=false,touched=false;addEventListener('keydown',e=>{if(e.isTrusted&&e.key.toLowerCase()=='h')touched=true});
return()=>{for(let i=0;i<PN;i++){hd.getMatrixAt(i,m);hair.setMatrixAt(i,m);legs.setMatrixAt(i,m);caps.setMatrixAt(i,(i%3===0)?m:m0)}hair.instanceMatrix.needsUpdate=caps.instanceMatrix.needsUpdate=legs.instanceMatrix.needsUpdate=true;
if(!tidy&&!touched&&Math.hypot(vel.x,vel.z)>18){tidy=true;$('help').style.display='none'}}})();

const ext5=(()=>{
let photo=false,ang=0,next=4,flash=0;
addEventListener('hd:camkey',()=>{photo=false});
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='o'&&!e.repeat){photo=!photo;ang=yaw+2.4}});
const bg=new T.BufferGeometry(),bp=new Float32Array(60*6);bg.setAttribute('position',new T.BufferAttribute(bp,3));
const bolt=new T.LineSegments(bg,new T.LineBasicMaterial({color:new T.Color(8,9,14)}));bolt.frustumCulled=false;bolt.visible=false;scene.add(bolt);
const strike=()=>{let x=cam.position.x+(Math.random()-.5)*300,y=150,z=cam.position.z+(Math.random()-.5)*300,i=0,fork;const seg=(a,b,c,d,e,f)=>bp.set([a,b,c,d,e,f],6*i++);
for(let k=0;k<30;k++){const nx=x+(Math.random()-.5)*11,ny=y-5,nz=z+(Math.random()-.5)*11;seg(x,y,z,nx,ny,nz);if(k%6==3){let a=nx,b=ny,c=nz;for(let j=0;j<4;j++){const d=a+Math.random()*9-2,f=c+Math.random()*9-4;seg(a,b,c,d,b-4,f);a=d;b-=4;c=f}}x=nx;y=ny;z=nz}
bg.setDrawRange(0,i*2);bg.attributes.position.needsUpdate=true};
const thunder=()=>{if(!au||window.HD_AUDIO?.muted)return;const c=au,n=c.sampleRate*2.5,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){v=(v+(Math.random()*2-1)*.04)*.995;d[i]=v*Math.exp(-i/n*4)}const q=c.createBufferSource(),g=c.createGain();q.buffer=b;g.gain.value=.22;q.connect(g);g.connect(window.HD_AUDIO?.output||c.destination);q.start(c.currentTime+.4+Math.random())};
const _rvRight=new V(),_rvDelta=new V();
let t0=U.time.value;
return()=>{const t=U.time.value,dt=Math.min(.1,Math.max(.001,t-t0));t0=t;
if(skyM.uniforms.rain.value){if((next-=dt)<0){next=3+Math.random()*8;flash=1;strike();thunder()}}else flash=0;
flash=Math.max(0,flash-dt*4);bolt.visible=flash>.3;sun.intensity+=flash*5;hemi.intensity=[.48,.68,.26][tod]+flash*1.5;
// Rival pace-car engine follows the camera in stereo and falls away with distance.
if(au&&rivals[0]?.g.visible&&window.HD_AUDIO?.updateRival){_rvRight.setFromMatrixColumn(cam.matrixWorld,0);_rvDelta.copy(rivals[0].g.position).sub(cam.position);const l=_rvDelta.length()||1;window.HD_AUDIO.updateRival({speed:rivals[0].v,distance:l,pan:_rvDelta.dot(_rvRight)/l})}
const w=comp.uniforms;w.px.value.set(1/fogRT.width,1/fogRT.height);w.focus.value=0;
if(photo){ang+=dt*.25;cam.position.set(pos.x+Math.sin(ang)*7,Math.max(pos.y+1.7,height(pos.x+Math.sin(ang)*7,pos.z+Math.cos(ang)*7)+.8),pos.z+Math.cos(ang)*7);cam.lookAt(pos.x,pos.y+.6,pos.z);cam.updateMatrixWorld();U.sunV.value.copy(U.sunD.value).transformDirection(cam.matrixWorldInverse);sky.position.copy(cam.position);w.focus.value=cam.position.distanceTo(pos)}}})();
let PICKUPS=[];
const ext6=(()=>{
const CL=T.MathUtils.clamp, soft6=paintTex(64,64,c=>{const q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.4,'#fff8');q.addColorStop(1,'#fff0');c.fillStyle=q;c.fillRect(0,0,64,64)});
// ---- continuous day-night cycle, seasons and weather fronts ----
let phase=tod==2?.86:tod==1?.76:.5,lapse=1,days=0,dayF=1,nightF=0,duskF=0,sunElev=1,envDay=-9,envTimer=99,hudT=0;
let wx=0,wxRain=0,wxTgt=0,rainTgt=0,wxTimer=14,wxSeed=3,wetAuto=true,windKmh=6,weatherMissionLock=false;
const sunDir6=new V(),lightDir6=new V(),tmp6=new V(),tmp6b=new V();
const envScene6=new T.Scene();envScene6.add(new T.Mesh(sky.geometry,skyM));
function regenEnv6(){if(env)env.dispose();env=pm.fromScene(envScene6,0,1,1000);scene.environment=env.texture}
let cine=false,cineIdx=0,cineT=0,photo6=false;
addEventListener('hd:camkey',()=>{cine=false;photo6=false});
const cineCams=[];for(let k=0;k<600;k+=30){const p=pts[k],n=pts[(k+1)%600],d=n.clone().sub(p).normalize(),sd=(k/30)%2?1:-1,off=10.5+hash(k,201)*3,cx=p.x+d.z*off*sd,cz=p.z-d.x*off*sd;cineCams.push(new V(cx,height(cx,cz)+3.5+hash(k,202)*2+(hash(k,203)<.3?6:0),cz))}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.repeat)return;
 if(k=='j'&&!window.HD_STORY_MODE)lapse=lapse==1?90:1;
 if(k=='t'&&!window.HD_STORY_MODE)phase=[.5,.72,.86][tod];
 if(k=='b'){cine=!cine;cineT=0;camToast(cine?'TV CAMERAS':'DRIVER CAMERA')}
 if(k=='o')photo6=!photo6;
 if(k=='v'&&!window.HD_STORY_MODE){rainTgt=rainTgt>.5?0:1;wxTgt=Math.max(wxTgt,rainTgt);wxTimer=25}
 if(k=='f'&&!window.HD_STORY_MODE)wetAuto=!wetAuto});
addEventListener('hd:story-beat',e=>{const stages=[16.25,16.75,17.25,17.63,17.87];phase=stages[Math.max(0,Math.min(4,e.detail))]/24;wxTimer=999;if(e.detail<2){wxTgt=0;rainTgt=0}else if(e.detail==2){wxTgt=.5;rainTgt=.08}else{wxTgt=1;rainTgt=e.detail==3?.62:1}});
window.HD_WEATHER=(t,r,lock=false)=>{weatherMissionLock=!!lock;phase=[.72,.5,.86][t];wx=wxTgt=wxRain=rainTgt=r;wxTimer=20;envDay=-9;envTimer=99};
window.HD_WEATHER_LOCK=(lock)=>{weatherMissionLock=!!lock};
// ---- nitro pickups ----
const pickGeoms=[];for(let i=0;i<24;i++){const k=(25+i*25)%600,p=pts[k],n=pts[(k+1)%600],d=n.clone().sub(p).normalize(),off=[-3,0,3][i%3];
 const m=new T.Mesh(new T.TorusGeometry(1.5,.14,10,30),new T.MeshBasicMaterial({color:new T.Color(i%3?.2:.3,2.6,3.2),transparent:true,opacity:.95}));
 const bx=p.x+d.z*off,bz=p.z-d.x*off;m.position.set(bx,p.y+1.7,bz);m.rotation.y=Math.atan2(d.x,d.z);scene.add(m);PICKUPS.push({m,m,x:bx,z:bz,y:p.y+1.7,timer:0,i})}
let pickMsgT=0;
// ---- knockable slalom cones ----
const coneTex6=paintTex(64,128,g=>{g.fillStyle='#e85d04';g.fillRect(0,0,64,128);g.fillStyle='#f5f0e6';g.fillRect(0,44,64,26);g.fillStyle='#c43d00';g.fillRect(0,104,64,24);for(let i=0;i<260;i++){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(Math.random()*64,Math.random()*128,2,2)}});
const coneMat6=new T.MeshStandardMaterial({map:coneTex6,roughness:.65});
const cones6=[];for(let i=0;i<36;i++){const k=(20+i*17)%600,p=pts[k],n=pts[(k+1)%600],d=n.clone().sub(p).normalize(),off=(i%2?1:-1)*5;
 const m=new T.Mesh(new T.ConeGeometry(.3,.8,14).translate(0,.4,0),coneMat6);const bx=p.x+d.z*off,bz=p.z-d.x*off;
 m.position.set(bx,height(bx,bz)+.02,bz);m.castShadow=true;scene.add(m);
 cones6.push({m,bx,bz,fallen:false,ang:0,av:0,rest:0,target:0,axis:new V(1,0,0),slide:new V()})}
// ---- cloth banners ----
const flagTex6=paintTex(512,96,g=>{const cols=['#0b3d91','#e8e8e8','#c4161c','#f2a900','#111111'];cols.forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*103,0,103,96)});g.fillStyle='#fff';g.font='italic bold 44px sans-serif';g.textAlign='center';g.fillText('HORIZON DRIFT',256,62)});
const flagMat6=new T.MeshStandardMaterial({map:flagTex6,side:2,roughness:.85});
flagMat6.onBeforeCompile=q=>{q.uniforms.time=U.time;q.vertexShader='uniform float time;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fl=(position.x+3.)/6.;transformed.z+=sin(time*5.+position.x*1.7+position.y)*.16*fl;transformed.y+=sin(time*3.9+position.x*2.4)*.05*fl;')};
flagMat6.customProgramCacheKey=()=>'cloth6';
for(const [k,off,y] of [[16,-8.6,7.8],[16,8.6,7.8],[590,10,5.2]]){const p=pts[k],n=pts[(k+1)%600],d=n.clone().sub(p).normalize();
 const f=new T.Mesh(new T.PlaneGeometry(6,1.15,20,4),flagMat6);f.position.set(p.x+d.z*off,p.y+y,p.z-d.x*off);f.rotation.y=Math.atan2(d.x,d.z)+Math.PI;f.castShadow=true;scene.add(f)}
// ---- volumetric headlight beams, brake glow, exhaust shock diamonds ----
function beamMat6(len,mode,col){return new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:T.AdditiveBlending,uniforms:{op:{value:0},len:{value:len},mode:{value:mode},col:{value:new T.Color(...col)}},
 vertexShader:'varying vec3 vLp,vN,vV;void main(){vLp=position;vN=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform float op,len,mode;uniform vec3 col;varying vec3 vLp,vN,vV;void main(){float ax=mode<.5?clamp(vLp.z/len,0.,1.):clamp(-vLp.y/len,0.,1.);float nd=abs(dot(normalize(vN),normalize(vV)));float a=op*pow(1.-ax,1.7)*(.25+.75*pow(1.-nd,1.4));gl_FragColor=vec4(col*1.5,a);}'})}
const hlMat6=beamMat6(18,0,[1,.82,.55]),hlGeo6=new T.ConeGeometry(3.4,18,24,1,true).translate(0,-9,0).rotateX(-Math.PI/2);
for(const sx of[-1,1]){const hl=new T.Mesh(hlGeo6,hlMat6);hl.position.set(sx*.55,.68,2.05);hl.rotation.x=.06;hl.frustumCulled=false;car.add(hl)}
const brakeSprites=[];for(const sx of[-1,1]){const s=new T.Sprite(new T.SpriteMaterial({map:soft6,color:0xff2211,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));s.position.set(sx*.55,.86,-2.55);s.scale.set(1.7,.55,1);car.add(s);brakeSprites.push(s)}
const diaMat6=new T.MeshBasicMaterial({color:new T.Color(.4,1.8,3.2),transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false});
const diamonds6=[];for(const sx of[-1,1])for(let j=0;j<4;j++){const d=new T.Mesh(new T.TorusGeometry(.09+j*.028,.028,8,20),diaMat6);d.position.set(sx*.3,.6,-2.75-j*.48);d.visible=false;car.add(d);diamonds6.push(d)}
// ---- particle systems: wingtip vortices, wheel spray/dust, ambient motes ----
function points6(N,size,opacity,add){const g=new T.BufferGeometry(),p=new Float32Array(N*3).fill(-999),c=new Float32Array(N*3);
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));
 const m=new T.PointsMaterial({size,map:soft6,transparent:true,opacity,depthWrite:false,vertexColors:true,blending:add?T.AdditiveBlending:T.NormalBlending});
 const o=new T.Points(g,m);o.frustumCulled=false;scene.add(o);return{g,p,c,m,o,v:new Float32Array(N*3),age:new Float32Array(N).fill(99),life:new Float32Array(N).fill(1),ph:new Float32Array(N)}}
const vort6=points6(220,.2,.5,true);let vortHead=0,vortAcc=0;
const spray6=points6(650,.3,.5,false);let sprayHead=0,sprayAcc=0;
const mote6=(()=>{const N=350,g=new T.BufferGeometry(),p=new Float32Array(N*3),off=new Float32Array(N*3);
 for(let i=0;i<N*3;i++)off[i]=(Math.random()-.5)*70;g.setAttribute('position',new T.BufferAttribute(p,3));
 const m=new T.PointsMaterial({size:.07,map:soft6,color:0xcfd8e8,transparent:true,opacity:.12,depthWrite:false,blending:T.AdditiveBlending});
 const o=new T.Points(g,m);o.frustumCulled=false;scene.add(o);return{g,p,off,m}})();
// ---- boids flock ----
const BN6=30,birdGeo6=new T.BufferGeometry();
birdGeo6.setAttribute('position',new T.Float32BufferAttribute([0,0,.75,0,.16,0,-1.35,.1,-.15, 0,0,.75,1.35,.1,-.15,0,.16,0, 0,.1,-.75,-1.35,.1,-.15,0,.16,0, 0,.1,-.75,0,.16,0,1.35,.1,-.15],3));
birdGeo6.computeVertexNormals();
const birdMesh6=new T.InstancedMesh(birdGeo6,new T.MeshBasicMaterial({color:0x161b22,side:2}),BN6);birdMesh6.frustumCulled=false;scene.add(birdMesh6);
const birdP=[],birdV=[],birdPrev=[];const flockC6=[new V(-80,36,-40),new V(130,44,90),new V(0,56,-170)];
for(let i=0;i<BN6;i++){const c=flockC6[i%3];birdP.push(new V(c.x+(Math.random()-.5)*30,c.y+(Math.random()-.5)*10,c.z+(Math.random()-.5)*30));const v=new V(Math.random()-.5,0,Math.random()-.5).normalize().multiplyScalar(12);birdV.push(v);birdPrev.push(v.clone())}
const qb6=new T.Quaternion(),qz6=new T.Quaternion();
// ---- helicopter ----
const heli=new T.Group();scene.add(heli);
{const hm=std(0x24303d,.6,.35),om=std(0xff6a00,.4,.4);
 const bd=new T.Mesh(new T.SphereGeometry(2.1,18,12),hm);bd.scale.set(1,.82,1.65);bd.castShadow=true;heli.add(bd);
 const ck=new T.Mesh(new T.SphereGeometry(1.55,16,10),new T.MeshPhysicalMaterial({color:0x0a1826,metalness:.2,roughness:.05,clearcoat:1}));ck.scale.set(.85,.72,1);ck.position.set(0,.28,1.9);heli.add(ck);
 const stripe=new T.Mesh(new T.SphereGeometry(2.14,18,6,0,6.3,1.15,.5),om);stripe.scale.copy(bd.scale);heli.add(stripe);
 const tail=new T.Mesh(new T.BoxGeometry(.5,.55,7),hm);tail.position.set(0,.45,-5.4);tail.castShadow=true;heli.add(tail);
 const fin=new T.Mesh(new T.BoxGeometry(.14,1.9,1.3),om);fin.position.set(0,1,-8.6);heli.add(fin);
 for(const sx of[-1,1]){const sk=new T.Mesh(new T.CylinderGeometry(.09,.09,4.4,8).rotateX(Math.PI/2),std(0x111111,.8,.4));sk.position.set(sx*1.25,-1.9,.4);heli.add(sk);
  const strut=new T.Mesh(new T.CylinderGeometry(.06,.06,1.6,6),std(0x111111,.8,.4));strut.position.set(sx*1,-1.2,.4);heli.add(strut)}}
const heliRotor=new T.Group();heliRotor.position.y=2.15;heli.add(heliRotor);
{const rm=std(0x15181c,.7,.4);const b1=new T.Mesh(new T.BoxGeometry(12,.07,.5),rm),b2=new T.Mesh(new T.BoxGeometry(.5,.07,12),rm);
 const disc=new T.Mesh(new T.CircleGeometry(6,32).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x0a0d10,transparent:true,opacity:.16,side:2,depthWrite:false}));
 heliRotor.add(b1,b2,disc);const mast=new T.Mesh(new T.CylinderGeometry(.16,.22,1,8),rm);mast.position.y=1.6;heli.add(mast)}
const heliTail=new T.Group();heliTail.position.set(.42,.85,-8.6);heli.add(heliTail);
{const rm=std(0x15181c,.7,.4);const t1=new T.Mesh(new T.BoxGeometry(.07,2.7,.3),rm),t2=new T.Mesh(new T.BoxGeometry(.07,.3,2.7),rm);heliTail.add(t1,t2)}
const heliBeacon=new T.Sprite(new T.SpriteMaterial({map:soft6,color:0xff3020,transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false}));heliBeacon.position.set(0,2.05,0);heliBeacon.scale.setScalar(1.6);heli.add(heliBeacon);
const searchMat6=beamMat6(55,1,[.85,.9,1]);
{const sc=new T.Mesh(new T.ConeGeometry(11,55,20,1,true).translate(0,-27.5,0),searchMat6);sc.position.set(0,-1.8,2.2);sc.rotation.x=.22;sc.frustumCulled=false;heli.add(sc)}
// ---- lake splash rings ----
const splashes6=[];for(let i=0;i<10;i++){const m=new T.Mesh(new T.RingGeometry(.82,1,28).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xbfe3ff,transparent:true,opacity:0,depthWrite:false}));
 m.visible=false;scene.add(m);splashes6.push({m,t:Math.random()*5,delay:2+Math.random()*4})}
// ---- spring-damper suspension state ----
const suspD=[0,0,0,0],suspVel=[0,0,0,0];
const wheelLocal6=wheels.map((w,i)=>({x:i%2?.98:-.98,z:i<2?1.4:-1.4,front:w.front}));
let last6=U.time.value,windNode=null;
const fwd6=new V(),rgt6=new V(),cent6=new V();
return()=>{
 const t=U.time.value;let dt=Math.min(.05,Math.max(.0005,t-last6));last6=t;
 const speed=Math.hypot(vel.x,vel.z);
 fwd6.set(Math.sin(yaw),0,Math.cos(yaw));rgt6.set(fwd6.z,0,-fwd6.x);
 const speedF=vel.x*fwd6.x+vel.z*fwd6.z,speedL=vel.x*rgt6.x+vel.z*rgt6.z;
 // weather fronts
 const held=window.HD_PRESENTATION_ACTIVE?.();
 if(!weatherMissionLock){wxTimer-=held?0:dt*(lapse>1?5:1);if(wxTimer<0){wxTimer=30+Math.random()*40;const r=Math.random();if(r<.5){wxTgt=0;rainTgt=0}else if(r<.78){wxTgt=.65;rainTgt=0}else{wxTgt=1;rainTgt=1}}}
 wx+=(wxTgt-wx)*Math.min(1,dt*.22);wxRain+=(rainTgt-wxRain)*Math.min(1,dt*.45);
 windKmh=Math.max(0,5+wx*24+Math.sin(t*.6)*3*(1+wx*2)+Math.sin(t*1.7)*wx*4);
 // continuous sun
 phase+=held?0:dt*lapse/300;if(phase>=1){phase-=1;days++}
 const hour=phase*24;sunElev=Math.sin((hour-6)/12*Math.PI);
 const season=Math.sin((days+phase)*.9)*.38,az=(hour-12)/12*Math.PI+season,el=sunElev*1.05;
 sunDir6.set(Math.cos(el)*Math.sin(az),Math.sin(el),-Math.cos(el)*Math.cos(az)*.7-.18).normalize();
 dayF=sm(sunElev,-.06,.22);duskF=Math.exp(-sunElev*sunElev*22);nightF=1-dayF;
 const l3=(nv,dv,dk)=>mix(mix(nv,dv,dayF),dk,duskF*.75*(1-dayF*.4));
 U.sunD.value.copy(sunDir6);U.sunC.value.setRGB(l3(.3,1,1),l3(.42,.93,.42),l3(.68,.8,.14));
 skyM.uniforms.E.value=mix(.12,14,dayF)*(1-wx*.35);skyM.uniforms.rain.value=wxRain;
 night.value=nightF;beam.intensity=nightF*3.2+duskF*1.25*(1-dayF);
 let li=(mix(.3,2.35,dayF)+duskF*.5)*(1-wx*.6);lightDir6.copy(sunDir6);
 if(dayF<.25){lightDir6.set(-sunDir6.x,Math.max(.32,-sunDir6.y),-sunDir6.z).normalize();li=Math.max(li,.24)*(1-wx*.4);sun.color.setRGB(.45,.55,.88)}
 else sun.color.setRGB(U.sunC.value.r,U.sunC.value.g,U.sunC.value.b);
 sun.intensity=li;sun.position.copy(pos).addScaledVector(lightDir6,120);sun.target.position.copy(pos);
 hemi.intensity=mix(.26,.68,dayF)*(1+wx*.2)+duskF*.12;
 // Keep dusk, night and overcast haze atmospheric while preserving far-road and silhouette readability.
 fogK=mix(mix(.0062,.0034,dayF),.0105,wx)+duskF*.0005;
 // Showroom 3-point hero rim/key fill during Landing & Paddock menu (zero shadow cost, off during driving)
 if(!window._hdShowKey){window._hdShowKey=new T.PointLight(0xffd7b0,0,16,1.6);window._hdShowKey.position.set(3.4,2.8,4.2);window._hdShowRim=new T.PointLight(0x7cc8ff,0,14,1.6);window._hdShowRim.position.set(-3.6,2.1,-3.8);car.add(window._hdShowKey,window._hdShowRim)}
 {const showOn=window.HD_PRESENTATION_ACTIVE&&window.HD_PRESENTATION_ACTIVE();const tgtK=showOn?mix(2.6,1.1,dayF):0;const tgtR=showOn?mix(1.7,.65,dayF):0;window._hdShowKey.intensity+=(tgtK-window._hdShowKey.intensity)*.16;window._hdShowRim.intensity+=(tgtR-window._hdShowRim.intensity)*.16}
 if(wetAuto)fog.uniforms.wet.value=CL(.85*wxRain,0,.9);
 sun.shadow.radius=3+(1-dayF)*3+wx*3;
 tod=sunElev>.32?0:sunElev>-.04?1:2;
 envTimer+=dt;if(envTimer>5&&Math.abs(dayF-envDay)>.16){envTimer=0;envDay=dayF;regenEnv6()}
 // HUD weather/clock
 hudT-=dt;if(hudT<0){hudT=.25;const hh=Math.floor(hour),mm=Math.floor((hour-hh)*60);
  const cond=wxRain>.4?'Rain':wx>.45?'Overcast':nightF>.7?'Clear night':duskF>.45?'Golden hour':'Clear';
  const temp=Math.round(mix(16,25,dayF)-wx*4-nightF*2);
  const el=$('wx');if(el)el.textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')} · ${cond} · ${temp}°C · wind ${Math.round(windKmh)} km/h${lapse>1?' · timelapse':''}${cine?' · TV cam':''}`}
 // per-wheel spring suspension (XPBD-lite) + aero squat + Ackermann + differential
 let fSum=0,rSum=0,lSum=0,rSumW=0;
 wheels.forEach((w,i)=>{const L=wheelLocal6[i];tmp6.copy(pos).addScaledVector(fwd6,L.z).addScaledVector(rgt6,L.x);
  const gy=height(tmp6.x,tmp6.z),target=CL(gy+.12-pos.y,-.1,.32);
  const acc=(target-suspD[i])*110-suspVel[i]*13;suspVel[i]+=acc*dt;suspD[i]=CL(suspD[i]+suspVel[i]*dt,-.35,.42);
  w.h.position.y=.45+suspD[i]*.55;if(L.z>0)fSum+=suspD[i];else rSum+=suspD[i];if(L.x<0)lSum+=suspD[i];else rSumW+=suspD[i];
  if(w.front)w.h.rotation.y*= (L.x<0?1+Math.abs(steer)*.3:1-Math.abs(steer)*.3);
  const baseSpin=speedF*dt/.45;w.w.rotation.x+=baseSpin*steer*.18*(L.x>0?1:-1)*(L.front?1:.35)});
 if(!paused){
  body.rotation.x=CL(body.rotation.x+(rSum*.5-fSum*.5)*.22,-.09,.09);
  body.rotation.z=CL(body.rotation.z+(rSumW*.5-lSum*.5)*.2-speedL*.0035,-.09,.09);
 }else{
  body.rotation.x*=.85;body.rotation.z*=.85;
 }
 body.position.y=-Math.min(.06,Math.abs(speedF)*.00035)+((fSum+rSum)/4)*.12;
 // nitro pickups
 if(pickMsgT>0){pickMsgT-=dt;if(pickMsgT<=0)msg.textContent=''}
 for(const pk of PICKUPS){if(pk.timer>0){pk.timer-=dt;pk.m.visible=pk.timer<=0;continue}
  pk.m.rotation.y+=dt*1.6;pk.m.position.y=pk.y+Math.sin(t*2.2+pk.i)*.25;
  const dx=pos.x-pk.x,dz=pos.z-pk.z;if(dx*dx+dz*dz<5.8){pk.timer=9;pk.m.visible=false;nitro=1;drift+=250;
   vel.addScaledVector(fwd6,5);emit(pk.m.position,[.3,2.6,3.2],26,7);beep(990,.16,'sine',.1);pickMsgT=.9;msg.style.fontSize='44px';msg.textContent='+ NITRO'}}
 // cones
 for(const cn of cones6){const dx=pos.x-cn.m.position.x,dz=pos.z-cn.m.position.z;
  if(!cn.fallen&&dx*dx+dz*dz<4.2&&speed>2){cn.fallen=true;cn.target=Math.PI/2;cn.rest=0;
   tmp6.set(vel.x,0,vel.z).normalize();cn.axis.set(tmp6.z,0,-tmp6.x);cn.slide.copy(tmp6).multiplyScalar(speed*.22);cn.av=Math.min(9,speed*.4);beep(280,.07,'square',.05)}
  if(cn.fallen){cn.rest+=dt;if(cn.rest>11)cn.target=0;
   cn.av+=((cn.target-cn.ang)*42-cn.av*7.5)*dt;cn.ang+=cn.av*dt;
   if(cn.ang>Math.PI/2&&cn.av>0){cn.ang=Math.PI/2;cn.av*=-.22}
   if(cn.ang<0){cn.ang=0;cn.av*=-.2}
   cn.m.quaternion.setFromAxisAngle(cn.axis,cn.ang);
   cn.m.position.addScaledVector(cn.slide,dt);cn.slide.multiplyScalar(Math.exp(-3.5*dt));
   cn.m.position.y=height(cn.m.position.x,cn.m.position.z)+.02+Math.cos(cn.ang)*.02;
   if(cn.target==0&&cn.ang<.02&&Math.abs(cn.av)<.2){cn.fallen=false;cn.m.position.set(cn.bx,height(cn.bx,cn.bz)+.02,cn.bz);cn.m.quaternion.identity()}}}
 // wingtip vortex spirals
 vortAcc+=dt*(speed>26?Math.min(130,(speed-20)*3.2):0);
 while(vortAcc>1){vortAcc--;const i=vortHead;vortHead=(vortHead+1)%220;const sx=(i%2?1:-1);
  tmp6.set(sx*1.0,1.42,-2.15).applyMatrix4(car.matrixWorld);tmp6.toArray(vort6.p,i*3);
  vort6.v[i*3]=-fwd6.x*speed*.45+(Math.random()-.5)*.6;vort6.v[i*3+1]=-1.1;vort6.v[i*3+2]=-fwd6.z*speed*.45+(Math.random()-.5)*.6;vort6.age[i]=0;vort6.life[i]=1.4+Math.random()*.8;vort6.ph[i]=Math.random()*6.28}
 for(let i=0;i<220;i++){if(vort6.age[i]>vort6.life[i])continue;vort6.age[i]+=dt;const a=vort6.age[i]/vort6.life[i];if(a>=1){vort6.p[i*3+1]=-999;continue}
  vort6.ph[i]+=dt*9;const sw=.06+a*.3;
  vort6.p[i*3]+=vort6.v[i*3]*dt+Math.cos(vort6.ph[i])*sw*dt*3;vort6.p[i*3+1]+=vort6.v[i*3+1]*dt+Math.sin(vort6.ph[i])*sw*dt*2;vort6.p[i*3+2]+=vort6.v[i*3+2]*dt;
  const f=(1-a)*.75;vort6.c.set([.45*f,.7*f,1.1*f],i*3)}
 vort6.g.attributes.position.needsUpdate=true;vort6.g.attributes.color.needsUpdate=true;
 // wheel spray and dust (curl-ish swirl)
 const roadDist=Math.abs(Math.hypot(pos.x,pos.z)-rr(Math.atan2(pos.z,pos.x)));
 const wetGround=height(pos.x,pos.z)<-.4,offroad=roadDist>7.5;
 sprayAcc+=dt*(speedF>10&&((offroad||wetGround||wxRain>.25)&&!locked)?190:0);
 while(sprayAcc>1){sprayAcc--;const i=sprayHead;sprayHead=(sprayHead+1)%650;const sx=(i%2?1:-1);
  tmp6.set(sx*.98,.12,-1.4).applyMatrix4(car.matrixWorld);tmp6.toArray(spray6.p,i*3);
  const dry=offroad&&!wetGround&&wxRain<.2;
  spray6.v[i*3]=-fwd6.x*speedF*.32+(Math.random()-.5)*3+rgt6.x*(Math.random()-.5)*3;spray6.v[i*3+1]=1.6+Math.random()*3.2;spray6.v[i*3+2]=-fwd6.z*speedF*.32+(Math.random()-.5)*3+rgt6.z*(Math.random()-.5)*3;
  spray6.age[i]=0;spray6.life[i]=.7+Math.random()*.7;spray6.ph[i]=Math.random()*6.28;
  spray6.c.set(dry?[.55,.44,.28]:[.5,.6,.78],i*3)}
 for(let i=0;i<650;i++){if(spray6.age[i]>spray6.life[i])continue;spray6.age[i]+=dt;const a=spray6.age[i]/spray6.life[i];
  if(a>=1){spray6.p[i*3+1]=-999;continue}spray6.ph[i]+=dt*7;
  spray6.v[i*3+1]-=7*dt;const dr=Math.exp(-1.6*dt);spray6.v[i*3]*=dr;spray6.v[i*3+2]*=dr;
  spray6.p[i*3]+=spray6.v[i*3]*dt+Math.sin(spray6.ph[i])*dt*.8;spray6.p[i*3+1]+=spray6.v[i*3+1]*dt;spray6.p[i*3+2]+=spray6.v[i*3+2]*dt+Math.cos(spray6.ph[i])*dt*.8;
  if(spray6.p[i*3+1]<height(spray6.p[i*3],spray6.p[i*3+2]))spray6.p[i*3+1]=height(spray6.p[i*3],spray6.p[i*3+2])+.05}
 spray6.g.attributes.position.needsUpdate=true;spray6.g.attributes.color.needsUpdate=true;
 // ambient dust motes drifting on the wind around the camera
 {const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,wd=(1+wx*3)*dt;
  for(let i=0;i<350;i++){let x=mote6.off[i*3]+t*wd*.6,z=mote6.off[i*3+2]+t*wd*.18;
   x=cx+(((x-cx)%70+105)%70)-35;z=cz+(((z-cz)%70+105)%70)-35;
   const y=cy+(((mote6.off[i*3+1]+Math.sin(t*.5+i)*2-cy)%36+54)%36)-18;
   mote6.p.set([x,Math.max(y,height(x,z)+.4),z],i*3)}
  mote6.g.attributes.position.needsUpdate=true;mote6.m.opacity=.03+dayF*.08+wxRain*.05}
 // headlight beams, brake glow, shock diamonds, vapor cone boost
 hlMat6.uniforms.op.value=nightF*(.07+.15*wxRain+.1*wx)+duskF*(1-dayF)*.04;
 const boostNow=K.shift&&K.w&&nitro>.03&&!locked;
 diamonds6.forEach((d,j)=>{d.visible=boostNow;d.scale.setScalar(.8+.3*Math.sin(t*42-j*1.6))});
 diaMat6.opacity=boostNow?.85:0;
 for(const s of brakeSprites)s.material.opacity=K.s?.95:.4;
 // boids: cohesion, alignment, separation, soaring goal on thermal circles
 for(let i=0;i<BN6;i++){const f=i%3;cent6.set(0,0,0);tmp6.set(0,0,0);let cnt=0;
  for(let j=0;j<BN6;j++){if(j%3!=f)continue;cent6.add(birdP[j]);tmp6.add(birdV[j]);cnt++}
  cent6.multiplyScalar(1/cnt);tmp6.multiplyScalar(1/cnt);
  const fc=flockC6[f],ga=t*.055+f*2.1,goal=tmp6b.set(fc.x+Math.cos(ga)*(55+f*14),fc.y+Math.sin(t*.3+f*2)*5,fc.z+Math.sin(ga)*(55+f*14));
  const v=birdV[i],p=birdP[i];
  v.addScaledVector(cent6.clone().sub(p),.012*dt*60*.016);v.addScaledVector(tmp6.clone().sub(v),.5*dt);
  v.addScaledVector(goal.clone().sub(p),.35*dt);
  for(let j=0;j<BN6;j++){if(j==i)continue;const d=p.distanceToSquared(birdP[j]);if(d<36&&d>.01){tmp6.copy(p).sub(birdP[j]).normalize();v.addScaledVector(tmp6,(6-Math.sqrt(d))*dt*2)}}
  v.y+=(goal.y-p.y)*.5*dt;v.clampLength(9,17);p.addScaledVector(v,dt);
  qb6.setFromUnitVectors(Z,v.clone().normalize());
  const roll=CL((birdPrev[i].x*v.z-birdPrev[i].z*v.x)*2,-.7,.7);qz6.setFromAxisAngle(Z,roll);qb6.multiply(qz6);birdPrev[i].copy(v);
  put(birdMesh6,i,p,qb6,1.35,1,1.35)}
 birdMesh6.instanceMatrix.needsUpdate=true;
 // helicopter traffic circuit with searchlight
 {const a=t*.045,r=215+Math.sin(t*.07)*42;
  heli.position.set(Math.cos(a)*r,88+Math.sin(t*.23)*13,Math.sin(a)*r-40);
  tmp6.set(Math.cos(a+.02)*r,88+Math.sin((t+.45)*.23)*13,Math.sin(a+.02)*r-40);heli.lookAt(tmp6);heli.rotateZ(.28);
  heliRotor.rotation.y=t*27;heliTail.rotation.x=t*42;
  heliBeacon.material.opacity=(Math.sin(t*6)>0?1:.08)*(0.25+nightF*.75);
  searchMat6.uniforms.op.value=nightF*.16*(1-wx*.4)}
 // lake splash rings
 for(const sp of splashes6){sp.t+=dt;let age=sp.t-sp.delay;
  if(age<0){sp.m.visible=false;continue}
  if(age>2.6){sp.t=0;sp.delay=2+Math.random()*4;let ok=false;
   for(let tr=0;tr<8&&!ok;tr++){const an=Math.random()*6.28,rad=30+Math.random()*150,x=Math.cos(an)*rad,z=Math.sin(an)*rad;
    if(height(x,z)<-1.2&&Math.hypot(x,z)<rr(an)-18){sp.m.position.set(x,.28,z);ok=true}}
   if(!ok)sp.m.position.set(0,-99,0);continue}
  sp.m.visible=true;sp.m.scale.setScalar(.6+age*3.2);sp.m.material.opacity=(1-age/2.6)*.45}
 // wind + rain ambience (procedural audio layer)
 if(au&&!windNode){const c=au,buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const src=c.createBufferSource();src.buffer=buf;src.loop=true;
  const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=500;fl.Q.value=.55;
  const g=c.createGain();g.gain.value=0;src.connect(fl);fl.connect(g);g.connect(window.HD_AUDIO?.output||c.destination);src.start();windNode={g,fl}}
 if(windNode&&au){const ct=au.currentTime,tg=(window.HD_AUDIO?.muted||paused)?0:CL(speed*.0015,0,.13)+wxRain*.07+wx*.02;
  windNode.g.gain.setTargetAtTime(tg,ct,.12);windNode.fl.frequency.setTargetAtTime(240+speed*3.4+wx*320,ct,.12)}
 // cinematic broadcast cameras
 if(cine&&!photo6&&!(window.HD_PRESENTATION_ACTIVE&&window.HD_PRESENTATION_ACTIVE())){cineT-=dt;const cd0=cineCams[cineIdx].distanceToSquared(pos);
  if(cineT<0||cd0<180||cd0>4900){const ni=Math.floor(nearest()/30);let best=-1,bd=1e18;
   for(const off of[1,2,0,3,19]){const ci=(ni+off)%cineCams.length,d=cineCams[ci].distanceToSquared(pos);if(d>180&&d<bd){bd=d;best=ci}}
   if(best>=0)cineIdx=best;cineT=4}
  const c=cineCams[cineIdx];cam.position.set(c.x+Math.sin(t*.9)*.3,c.y+Math.sin(t*1.3)*.15,c.z+Math.cos(t*.7)*.3);
  cam.lookAt(pos.x+vel.x*.22,pos.y+.95,pos.z+vel.z*.22);cam.fov=34;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
}})();


