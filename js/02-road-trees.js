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
road.material.map=paintTex(512,1024,g=>{let k=0;const q=()=>hash(k++,31);g.fillStyle='#35373d';g.fillRect(0,0,512,1024);
for(let i=0;i<22000;i++){const v=44+q()*28|0;g.fillStyle=`rgb(${v},${v},${v+5})`;g.fillRect(q()*512,q()*1024,1+q()*2.5,1+q()*2.5)}
// worn racing tire grooves
g.fillStyle='rgba(12,14,18,.18)';for(const x of[96,178,302,384])g.fillRect(x,0,36,1024);
for(let i=0;i<10;i++)g.fillRect(q()*400,q()*900,35+q()*85,45+q()*110);
// tar crack seams
g.strokeStyle='#14161b';for(let i=0;i<22;i++){let x=q()*512,y=q()*1024;g.lineWidth=1+q()*2.2;g.beginPath();g.moveTo(x,y);for(let j=0;j<10;j++)g.lineTo(x+=q()*36-18,y+=q()*26);g.stroke()}
// crisp edge lines & dashed centerlines with wear
g.fillStyle='#e6e4dc';g.fillRect(24,0,11,1024);g.fillRect(477,0,11,1024);g.fillStyle='#eab308';for(let y=0;y<1024;y+=256)g.fillRect(250,y,12,144);
for(let i=0;i<3200;i++){g.fillStyle='rgba(52,54,60,.82)';g.fillRect([24,250,477][i%3]+q()*11,q()*1024,3,3)}});
road.material.roughnessMap?.dispose?.();
road.material.roughnessMap=paintTex(256,512,g=>{g.fillStyle='#b8b8b8';g.fillRect(0,0,256,512);g.fillStyle='#787878';for(const x of[48,89,151,192])g.fillRect(x,0,18,512);for(let i=0;i<3000;i++){const v=120+hash(i,91)*90|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(hash(i,92)*256,hash(i,93)*512,2,2)}},false);
const kerb=paintTex(128,256,g=>{g.fillStyle='#c41e16';g.fillRect(0,0,128,128);g.fillStyle='#ebe7dd';g.fillRect(0,128,128,128);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,124,128,8);g.fillRect(0,252,128,4);for(let i=0;i<900;i++){g.fillStyle='rgba(15,15,18,.28)';g.fillRect(hash(i,41)*128,hash(i,42)*256,2+hash(i,43)*4,2)}});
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
K0.leaf.setColorAt(i,new T.Color().setHSL(pine?.3+hash(k,5)*.07:hash(k,4)<.12?.07:.2+hash(k,5)*.08,.65,pine?.11:.19));K0.leaf.count++;K0.trunk.count++;trees.push([x,z])}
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

