// Visual only (no collision): reflector posts and lamp poles beside the circuit.
{const n=pts.length,V3=T.Vector3,up=new V3(0,1,0),o=new T.Object3D();
const near=(p,i)=>pts.some((q,j)=>Math.min(Math.abs(i-j),n-Math.abs(i-j))>n*.06&&Math.hypot(p.x-q.x,p.z-q.z)<9);
const spots=(every,off)=>{const out=[];for(let i=0;i<n;i+=every){const a=pts[i],d=pts[(i+1)%n].clone().sub(a).setY(0).normalize();
 for(const s of[-1,1]){const p=new V3(a.x+d.z*off*s,0,a.z-d.x*off*s);p.y=height(p.x,p.z);if(p.y>-.4&&!near(p,i))out.push({p,s,d})}}return out};
const place=(geo,mat,list,lift,reach=0)=>{const m=new T.InstancedMesh(geo,mat,list.length);list.forEach(({p,s,d},i)=>{
 o.position.set(p.x-d.z*reach*s,p.y+lift,p.z+d.x*reach*s);o.quaternion.setFromAxisAngle(up,Math.atan2(d.x,d.z));o.updateMatrix();m.setMatrixAt(i,o.matrix)});
 m.castShadow=true;scene.add(m);return m};
const std=(color,roughness,metalness)=>new T.MeshStandardMaterial({color,roughness,metalness});
const glow=(r,g,b)=>{const m=new T.MeshBasicMaterial();m.color.setRGB(r,g,b);return m};
const gap=Math.max(1,Math.round(n/160)),posts=spots(gap,8.4),lamps=spots(gap*10,10.5);
place(new T.BoxGeometry(.12,.8,.12),std(0xe8e4da,.6,.1),posts,.4);
place(new T.BoxGeometry(.14,.14,.14),glow(2.4,.7,.15),posts,.74);
place(new T.CylinderGeometry(.07,.12,6,8),std(0x39424d,.45,.8),lamps,3);
place(new T.BoxGeometry(1.5,.1,.14),std(0x39424d,.45,.8),lamps,6,.7);
place(new T.BoxGeometry(.5,.12,.3),glow(3,2.3,1.4),lamps,5.92,1.4);}
