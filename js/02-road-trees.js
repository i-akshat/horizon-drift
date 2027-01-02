// road ribbon
const pts=[],rp=[],ruv=[],ri=[];let len=0;
for(let i=0;i<=600;i++){const a=i/600*Math.PI*2,p=new V(Math.cos(a)*rr(a),ry(a)+.12,Math.sin(a)*rr(a));if(i)len+=p.distanceTo(pts[i-1]);pts.push(p)
;const b=a+.001,t=new V(Math.cos(b)*rr(b),0,Math.sin(b)*rr(b)).sub(new V(p.x,0,p.z)).normalize();
for(const s of[-1,1]){rp.push(p.x-t.z*s*6.5,p.y,p.z+t.x*s*6.5);ruv.push((s+1)/2,len/14)}if(i<600){const k=i*2;ri.push(k,k+1,k+2,k+1,k+3,k+2)}}
const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(rp,3));rg.setAttribute('uv',new T.Float32BufferAttribute(ruv,2));rg.setIndex(ri);rg.computeVertexNormals();
const road=new T.Mesh(rg,new T.MeshStandardMaterial({...tex([62,62,68],.5,[1,1],true),side:2,polygonOffset:true,polygonOffsetFactor:-4}));road.receiveShadow=true;scene.add(road);
// detailed asphalt PBR maps and weathered kerbs
function paintTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;if(srgb)t.encoding=T.sRGBEncoding;return t}
road.material.map?.dispose?.();
road.material.map=paintTex(1024,1024,g=>{let k=0;const q=()=>hash(k++,31);g.fillStyle='#24272e';g.fillRect(0,0,1024,1024);
// Rich high-frequency mineral aggregate
for(let i=0;i<56000;i++){const v=26+q()*32|0;g.fillStyle=`rgb(${v},${v+1},${v+5})`;g.fillRect(q()*1024,q()*1024,1+q()*2.6,1+q()*2.6)}
// Soft darker shoulder gradient for depth & clear edge reading
const shL=g.createLinearGradient(0,0,140,0);shL.addColorStop(0,'rgba(8,10,14,.55)');shL.addColorStop(1,'rgba(8,10,14,0)');g.fillStyle=shL;g.fillRect(0,0,140,1024);
const shR=g.createLinearGradient(1024,0,884,0);shR.addColorStop(0,'rgba(8,10,14,.55)');shR.addColorStop(1,'rgba(8,10,14,0)');g.fillStyle=shR;g.fillRect(884,0,140,1024);
// Worn rubbered racing line tracks (graduated dark sheen)
for(const x of[196,356,608,768]){const lg=g.createLinearGradient(x-48,0,x+48,0);lg.addColorStop(0,'rgba(8,9,12,0)');lg.addColorStop(.5,'rgba(8,9,12,.34)');lg.addColorStop(1,'rgba(8,9,12,0)');g.fillStyle=lg;g.fillRect(x-48,0,96,1024)}
// Subtle patched tarmac repairs
for(let i=0;i<14;i++){g.fillStyle=`rgba(18,20,25,${.12+q()*.14})`;g.fillRect(q()*820+40,q()*900,45+q()*110,55+q()*140)}
// Tar crack seams
g.strokeStyle='rgba(10,11,15,.85)';for(let i=0;i<26;i++){let x=q()*1024,y=q()*1024;g.lineWidth=1.2+q()*2.4;g.beginPath();g.moveTo(x,y);for(let j=0;j<10;j++)g.lineTo(x+=q()*48-24,y+=q()*36);g.stroke()}
// High-contrast crisp edge lines & amber dashed centerline with realistic tire wear
g.fillStyle='#f0ede4';g.fillRect(48,0,22,1024);g.fillRect(954,0,22,1024);
g.fillStyle='#f4b41a';for(let y=0;y<1024;y+=256)g.fillRect(500,y,24,148);
for(let i=0;i<4200;i++){g.fillStyle='rgba(36,39,46,.72)';g.fillRect([48,500,954][i%3]+q()*22,q()*1024,3,3)}});
road.material.roughnessMap?.dispose?.();
road.material.roughnessMap=paintTex(512,512,g=>{g.fillStyle='#b0b0b0';g.fillRect(0,0,512,512);
// Glossy damp tire grooves catch dramatic dusk/headlight reflections
for(const x of[98,178,304,384]){const lg=g.createLinearGradient(x-28,0,x+28,0);lg.addColorStop(0,'rgba(110,110,110,0)');lg.addColorStop(.5,'#525252');lg.addColorStop(1,'rgba(110,110,110,0)');g.fillStyle=lg;g.fillRect(x-28,0,56,512)}
for(let i=0;i<6000;i++){const v=96+hash(i,91)*115|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(hash(i,92)*512,hash(i,93)*512,2,2)}},false);
road.material.roughness=.78;road.material.metalness=.08;road.material.envMapIntensity=1.25;
const kerb=paintTex(128,256,g=>{g.fillStyle='#cf1f1c';g.fillRect(0,0,128,128);g.fillStyle='#f2efe6';g.fillRect(0,128,128,128);g.fillStyle='rgba(0,0,0,.32)';g.fillRect(0,122,128,8);g.fillRect(0,250,128,6);for(let i=0;i<1100;i++){g.fillStyle='rgba(12,12,15,.26)';g.fillRect(hash(i,41)*128,hash(i,42)*256,2+hash(i,43)*5,2)}});
for(const side of[0,1]){const p=[],uv=[],ix=[];for(let i=0;i<=600;i++){const e=new V().fromArray(rp,(i*2+side)*3),o=new V().fromArray(rp,(i*2+1-side)*3),out=e.clone().sub(o).normalize().multiplyScalar(1.1).add(e);
p.push(e.x,e.y+.03,e.z,out.x,out.y+.06,out.z);uv.push(0,i/3,1,i/3);if(i<600){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
const m=new T.Mesh(g,new T.MeshStandardMaterial({map:kerb,side:2,roughness:.7}));m.receiveShadow=true;scene.add(m)}

// procedural trees: needle and leaf cards, bark, wind, subsurface scattering
function sprite(pine){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=k=>hash(k,pine?11:12);
for(let i=0;i<(pine?520:150);i++){const v=165+q(i)*90|0;g.fillStyle=g.strokeStyle=`rgb(${v*.85|0},${v},${v*.7|0})`;
if(pine){const x=8+q(i+999)*235,side=i%2?1:-1,L=(20+q(i+555)*45)*(1-x/330);g.lineWidth=3;g.beginPath();g.moveTo(x,128);g.lineTo(x+L*.7,128+side*L);g.stroke()}
else{const an=q(i+999)*6.28,d=Math.sqrt(q(i+555))*105;g.beginPath();g.ellipse(128+Math.cos(an)*d,128+Math.sin(an)*d,19,9,q(i+333)*6.28,0,7);g.fill()}}
const t=new T.CanvasTexture(c);t.anisotropy=8;return t}
function crown(pine){const p=[],nm=[],uv=[],ix=[],q=k=>hash(k,pine?21:22);
const card=(c,ax,ay,out)=>{const k=p.length/3;out.normalize();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,v])=>{p.push(...c.clone().addScaledVector(ax,u).addScaledVector(ay,v).toArray());nm.push(...out.toArray());uv.push((u+1)/2,(v+1)/2)});ix.push(k,k+1,k+2,k,k+2,k+3)};
if(pine){for(let t=0;t<10;t++)for(let j=0;j<7;j++){const a=j*.898+t*.7+q(t*7+j)*.4,d=new V(Math.cos(a),0,Math.sin(a)),r=3.1*(1-t/11),h=3+t*.72;
card(d.clone().multiplyScalar(r*.5).setY(h),d.clone().multiplyScalar(r*.62).setY(-r*.22),new V(-d.z,.15,d.x).multiplyScalar(r*.42),d.clone().setY(.7))}
for(const d of[new V(1,0,0),new V(0,0,1)])card(new V(0,9.7,0),new V(0,1.1,0),d.multiplyScalar(.6),new V(d.z,1,d.x))}
else for(let i=0;i<90;i++){const o=new V(q(i)-.5,q(i+100)-.5,q(i+200)-.5).normalize().multiplyScalar(.45+.55*q(i+300)),ax=new V(q(i+400)-.5,q(i+500)-.5,q(i+600)-.5).normalize(),ay=ax.clone().cross(new V(q(i+700)-.5,1,q(i+800)-.5)).normalize();
card(new V(o.x*2.9,6+o.y*2.4,o.z*2.9),ax.multiplyScalar(1.1),ay.multiplyScalar(1.1),o.clone().setY(o.y+.35))}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nm,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);return g}
const N=1100,o=new T.Object3D(),trees=[],bark=new T.MeshStandardMaterial(tex([96,70,50],1,[2,3]));
const kinds=[true,false].map(pine=>{const map=sprite(pine),m=patch(new T.MeshStandardMaterial({map,alphaTest:.45,side:2,roughness:.85}),`totalEmissiveRadiance+=diffuseColor.rgb*sunC*(pow(max(dot(-E,sunV),0.),3.)*1.2+.05);`);
const base=m.onBeforeCompile;m.onBeforeCompile=q=>{base(q);q.vertexShader='uniform float time;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(time*1.7+instanceMatrix[3].x*.13+position.y*.7)*.028*max(position.y-2.,0.);');
q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};
const leaf=new T.InstancedMesh(crown(pine),m,N),trunk=new T.InstancedMesh(new T.CylinderGeometry(pine?.08:.22,.45,pine?8:6,9).translate(0,pine?4:3,0),bark,N);
leaf.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map,alphaTest:.45});
for(const x of[leaf,trunk]){x.castShadow=x.receiveShadow=true;x.frustumCulled=false;x.count=0;scene.add(x)}return{leaf,trunk}});
for(let k=0;trees.length<N&&k<20000;k++){const x=(hash(k,1)-.5)*900,z=(hash(k,2)-.5)*900,y=height(x,z);if(y<1.5||y>26||Math.max(Math.abs(x-TX),Math.abs(z-TZ))<90||Math.abs(Math.hypot(x,z)-rr(Math.atan2(z,x)))<13)continue;
const pine=noise(x*.015,z*.015)+y*.01>.55,K0=kinds[pine?0:1],i=K0.leaf.count,w=.7+hash(k,3)*.7;
o.position.set(x,y-.3,z);o.scale.set(w,w*(.85+hash(k,6)*.4),w);o.rotation.y=hash(k,9)*6.28;o.updateMatrix();K0.leaf.setMatrixAt(i,o.matrix);K0.trunk.setMatrixAt(i,o.matrix);
K0.leaf.setColorAt(i,new T.Color().setHSL(pine?.31+hash(k,5)*.06:hash(k,4)<.1?.08:.23+hash(k,5)*.09,.48,pine?.12:.17));K0.leaf.count++;K0.trunk.count++;trees.push([x,z])}
// Basalt rock outcrops & roadside shrub clusters for Deccan Ridge depth
{const RN=420,rocks=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({...tex([90,86,82],.8,[2,2]),roughness:.92}),RN);
rocks.castShadow=true;rocks.receiveShadow=true;let rc=0;
for(let k=0;rc<RN&&k<9000;k++){const x=(hash(k,71)-.5)*880,z=(hash(k,72)-.5)*880,y=height(x,z);
 if(y<.6||y>36||Math.max(Math.abs(x-TX),Math.abs(z-TZ))<88||Math.abs(Math.hypot(x,z)-rr(Math.atan2(z,x)))<12.5)continue;
 const sc=.65+hash(k,73)*2.1;o.position.set(x,y-.25*sc,z);o.scale.set(sc*(.9+hash(k,74)*.6),sc*(.55+hash(k,75)*.5),sc*(.9+hash(k,76)*.5));
 o.rotation.set(hash(k,77)*3,hash(k,78)*6.28,hash(k,79)*3);o.updateMatrix();rocks.setMatrixAt(rc,o.matrix);
 rocks.setColorAt(rc,new T.Color().setHSL(.08,.08,.28+hash(k,80)*.22));rc++}
rocks.count=rc;scene.add(rocks)}
{const SN=520,shrubs=new T.InstancedMesh(new T.DodecahedronGeometry(.55,0),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),SN);
shrubs.receiveShadow=true;let sc=0;
for(let k=0;sc<SN&&k<6000;k++){const i=k%600,a=pts[i],d=pts[(i+1)%600].clone().sub(a).setY(0).normalize(),sd=k&1?1:-1,off=9.8+hash(k,81)*7.5;
 const x=a.x+d.z*off*sd,z=a.z-d.x*off*sd,y=height(x,z);
 if(y<.4||Math.max(Math.abs(x-TX),Math.abs(z-TZ))<85)continue;
 const s=.6+hash(k,82)*.85;o.position.set(x,y+.18*s,z);o.scale.set(s*1.2,s*.75,s*1.2);o.rotation.y=hash(k,83)*6.28;o.updateMatrix();shrubs.setMatrixAt(sc,o.matrix);
 shrubs.setColorAt(sc,new T.Color().setHSL(.22+hash(k,84)*.1,.45,.16+hash(k,85)*.14));sc++}
shrubs.count=sc;scene.add(shrubs)}

