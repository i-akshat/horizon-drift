// Visual only (no collision): reflector bollards, Armco guardrails, tire walls, chevron turn signs & articulated lamp poles.
{const n=pts.length,V3=T.Vector3,up=new V3(0,1,0),o=new T.Object3D();
const near=(p,i)=>pts.some((q,j)=>Math.min(Math.abs(i-j),n-Math.abs(i-j))>n*.06&&Math.hypot(p.x-q.x,p.z-q.z)<9.2);
const spots=(every,off)=>{const out=[];for(let i=0;i<n;i+=every){const a=pts[i],d=pts[(i+1)%n].clone().sub(a).setY(0).normalize();
 for(const s of[-1,1]){const p=new V3(a.x+d.z*off*s,0,a.z-d.x*off*s);p.y=height(p.x,p.z);if(p.y>-.4&&!near(p,i))out.push({p,s,d,i})}}return out};
const place=(geo,mat,list,lift,reach=0,sx=1,sy=1,sz=1,shadows=true)=>{if(!list.length)return null;const m=new T.InstancedMesh(geo,mat,list.length);list.forEach(({p,s,d},i)=>{
 o.position.set(p.x-d.z*reach*s,p.y+lift,p.z+d.x*reach*s);o.quaternion.setFromAxisAngle(up,Math.atan2(d.x,d.z));o.scale.set(sx,sy,sz);o.updateMatrix();m.setMatrixAt(i,o.matrix)});
 m.castShadow=shadows;m.receiveShadow=shadows;scene.add(m);return m};
const std=(color,roughness,metalness,ex={})=>new T.MeshStandardMaterial({color,roughness,metalness,...ex});
const glow=(r,g,b)=>{const m=new T.MeshBasicMaterial();m.color.setRGB(r,g,b);return m};
const mkTex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};

const railTex=mkTex(128,64,(g,w,h)=>{g.fillStyle='#9aa3ad';g.fillRect(0,0,w,h);g.fillStyle='#6c7580';g.fillRect(0,10,w,12);g.fillRect(0,42,w,12);g.fillStyle='#cbd5e1';g.fillRect(0,26,w,12)});
const chevTex=mkTex(128,128,(g,w,h)=>{g.fillStyle='#0c1017';g.fillRect(0,0,w,h);g.fillStyle='#ff9f1c';for(let x=-64;x<w+64;x+=52){g.beginPath();g.moveTo(x,10);g.lineTo(x+26,10);g.lineTo(x+54,h/2);g.lineTo(x+26,h-10);g.lineTo(x,h-10);g.lineTo(x+28,h/2);g.closePath();g.fill()}g.strokeStyle='#ff5733';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6)});

const gap=Math.max(1,Math.round(n/160)),posts=spots(gap,8.4),lamps=spots(gap*10,10.6);
// Sleek dark reflector bollards with amber/red top lenses (no shadow pass on emissive caps)
place(new T.BoxGeometry(.14,.78,.14),std(0x1f2630,.55,.25),posts,.39);
place(new T.BoxGeometry(.15,.12,.15),glow(2.6,.75,.18),posts,.72,0,1,1,1,false);
// Articulated tapered streetlights with concrete footings + warm volumetric pools
place(new T.CylinderGeometry(.24,.28,.45,8),std(0x646c75,.9,.05),lamps,.22);
place(new T.CylinderGeometry(.065,.13,6.4,8),std(0x2f3742,.42,.82),lamps,3.2);
place(new T.BoxGeometry(1.65,.1,.14),std(0x2f3742,.42,.82),lamps,6.35,.78);
place(new T.BoxGeometry(.55,.12,.32),glow(3.4,2.45,1.45),lamps,6.27,1.5,1,1,1,false);
const lampConeMat=new T.MeshBasicMaterial({color:0xffb86c,transparent:true,opacity:.048,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
place(new T.ConeGeometry(4.2,6.2,12,1,true),lampConeMat,lamps,3.15,1.5,1,1,1,false);

// Continuous Armco steel guardrails + H-posts along circuit edges
const railSpots=[];
for(let i=0;i<n;i+=2){const a=pts[i],b=pts[(i+2)%n],d=b.clone().sub(a).setY(0);const segLen=d.length();if(segLen<.1)continue;d.normalize();
 for(const s of[-1,1]){const p=new V3(a.x+d.z*8.85*s,0,a.z-d.x*8.85*s);p.y=height(p.x,p.z);const p2=new V3(b.x+d.z*8.85*s,0,b.z-d.x*8.85*s);p2.y=height(p2.x,p2.z);
  if(p.y>-.3&&p2.y>-.3&&!near(p,i)&&!near(p2,(i+2)%n))railSpots.push({p,p2,s,d,len:p.distanceTo(p2)})}}
if(railSpots.length){
 const rGeo=new T.BoxGeometry(.12,.36,1),rMat=std(0xffffff,.38,.78,{map:railTex}),rMesh=new T.InstancedMesh(rGeo,rMat,railSpots.length);
 const hpGeo=new T.BoxGeometry(.12,.82,.12),hpMat=std(0x475569,.5,.75),hpMesh=new T.InstancedMesh(hpGeo,hpMat,railSpots.length);
 railSpots.forEach(({p,p2,d,len},i)=>{
  const mid=p.clone().add(p2).multiplyScalar(.5);o.position.set(mid.x,mid.y+.54,mid.z);
  o.quaternion.setFromUnitVectors(new V3(0,0,1),p2.clone().sub(p).normalize());o.scale.set(1,1,len*1.04);o.updateMatrix();rMesh.setMatrixAt(i,o.matrix);
  o.position.set(p.x,p.y+.41,p.z);o.quaternion.setFromAxisAngle(up,Math.atan2(d.x,d.z));o.scale.set(1,1,1);o.updateMatrix();hpMesh.setMatrixAt(i,o.matrix);
 });
 rMesh.castShadow=rMesh.receiveShadow=hpMesh.castShadow=true;scene.add(rMesh,hpMesh);
}

// High-curvature outer corner chevron signs & red/white tire-wall stacks
const chevSpots=[],tireSpots=[];
for(let i=0;i<n;i+=4){
 const a=pts[(i-8+n)%n],b=pts[i],c=pts[(i+8)%n];
 const v1=b.clone().sub(a).setY(0).normalize(),v2=c.clone().sub(b).setY(0).normalize();
 const cross=v1.x*v2.z-v1.z*v2.x,ang=v1.angleTo(v2);
 if(ang>.22){
  const outerSide=cross>0?1:-1,p=new V3(b.x+v1.z*9.6*outerSide,0,b.z-v1.x*9.6*outerSide);p.y=height(p.x,p.z);
  if(p.y>-.3&&!near(p,i)){
   if(i%8===0)chevSpots.push({p,s:outerSide,d:v1});
   tireSpots.push({p:new V3(b.x+v1.z*8.3*outerSide,p.y,b.z-v1.x*8.3*outerSide),s:outerSide,d:v1});
  }
 }
}
if(chevSpots.length){
 place(new T.CylinderGeometry(.05,.06,2.1,6),std(0x2a313a,.6,.7),chevSpots,1.05);
 place(new T.BoxGeometry(1.2,.88,.08),new T.MeshStandardMaterial({map:chevTex,emissive:0xff8a1a,emissiveMap:chevTex,emissiveIntensity:.85,roughness:.35,metalness:.25}),chevSpots,2.05);
}
if(tireSpots.length){
 const tGeo=new T.TorusGeometry(.34,.15,8,14).rotateX(Math.PI/2);
 const tRed=new T.InstancedMesh(tGeo,std(0xd71920,.78,.05),tireSpots.length);
 const tWht=new T.InstancedMesh(tGeo,std(0xe8e4da,.78,.05),tireSpots.length);
 tireSpots.forEach(({p},i)=>{
  o.scale.set(1,1,1);o.quaternion.identity();
  o.position.set(p.x,p.y+.18,p.z);o.updateMatrix();tRed.setMatrixAt(i,o.matrix);
  o.position.set(p.x,p.y+.48,p.z);o.updateMatrix();tWht.setMatrixAt(i,o.matrix);
 });
 tRed.castShadow=tWht.castShadow=true;scene.add(tRed,tWht);
}}
