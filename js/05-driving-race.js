// input and driving
const K={},alias={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'},hudModes=['engineer','visor','minimal'],hudLabels=['ENGINEER HUD','VISOR HUD','MINIMAL HUD'];let view=0,hudMode=0,hudTimer=0;
try{const savedHud=localStorage.getItem('hd-hud'),savedMode=hudModes.indexOf(savedHud);if(savedMode>=0)hudMode=savedMode}catch(_){}
if(hudMode)document.body.dataset.hud=hudModes[hudMode];
function cycleHud(){hudMode=(hudMode+1)%3;const el=document.getElementById('hud-mode');if(hudMode)document.body.dataset.hud=hudModes[hudMode];else delete document.body.dataset.hud;try{localStorage.setItem('hd-hud',hudModes[hudMode])}catch(_){}if(el){el.textContent=hudLabels[hudMode];el.classList.add('show');clearTimeout(hudTimer);hudTimer=setTimeout(()=>el.classList.remove('show'),1400)}}
let camSnap=false,toastT=0;const toastEl=document.body.appendChild(document.createElement('div'));
toastEl.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);padding:6px 14px;background:#000a;color:#fff;font:600 13px monospace;letter-spacing:2px;pointer-events:none;z-index:60;display:none';
function camToast(t){toastEl.textContent=t;toastEl.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>toastEl.style.display='none',1200)}
function key(k,on){k=alias[k]||k;if(on&&!K[k]){if(k=='t'&&!window.HD_STORY_MODE){tod=(tod+1)%3;setTime()}if(k=='c'){dispatchEvent(new Event('hd:camkey'));camSnap=true;view=(view+1)%4;camToast(['LOW CHASE','FAR CHASE','HOOD CAM','ROOF CAM'][view]);oy=op=0;dragT=performance.now()}if(k=='u')cycleHud();if(k=='r'&&!paused)reset();if(k=='g'){pos.set(TX-95,5,TZ);yaw=Math.PI/2;camYaw=yaw;vel.set(0,0,0)}if(k>='1'&&k<='3')respondToBendCall(Number(k)-1);if(k=='k'&&on&&window.HD_RACE_ACTIVE&&!window.HD_STORY_MODE)toggleGhost()}K[k]=on}
onkeydown=ev=>{if(document.body.classList.contains('gate-open')){if(ev.key==='Enter')document.getElementById('story-start')?.click();return}if(ev.key.startsWith('Arrow')||ev.key==' ')ev.preventDefault();key(ev.key.toLowerCase(),true)};onkeyup=ev=>key(ev.key.toLowerCase(),false);onblur=()=>{for(const k in K)K[k]=false};
for(const n of document.querySelectorAll('[data-k]')){n.onpointerdown=e=>{e.preventDefault();n.setPointerCapture?.(e.pointerId);key(n.dataset.k,true)};n.onpointerup=e=>{e.preventDefault();key(n.dataset.k,false);if(n.hasPointerCapture?.(e.pointerId))n.releasePointerCapture(e.pointerId)};n.onpointercancel=()=>key(n.dataset.k,false);n.onlostpointercapture=()=>key(n.dataset.k,false)}
let place=1,pos=new V(),yaw=0,camYaw=0,camFov=65,vel=new V(),steer=0,next=0,start=0,drift=0,best=0,tireTemp=24,brakeTemp=24,frontLeftBrakeFailed=false;
const brakes=window.HD_SIM.createFourCornerBrakes();
let driftCombo=window.HD_SIM.createDriftCombo(),driftImpact=false;
function resetDriftCombo(){driftCombo=window.HD_SIM.createDriftCombo();driftImpact=false}
function resetBrakes(keepFault=false){for(const k of['fl','fr','rl','rr']){brakes[k].temp=24;brakes[k].wear=0;brakes[k].fade=0;brakes[k].pressure=1;if(!keepFault)brakes[k].fault=false;}if(!keepFault)frontLeftBrakeFailed=false;brakeTemp=24;}
const COURSE_RECORDS_KEY='hd-records-v1';
function activeCourseId(){return window.HD_TRACK?.activeId||'deccan-ridge'}
let courseRecords={};
try{courseRecords=window.HD_STORAGE?.parseCourseRecords?window.HD_STORAGE.parseCourseRecords(localStorage.getItem(COURSE_RECORDS_KEY)):{}}catch(_){courseRecords={}}
function persistCourseRecords(){try{localStorage.setItem(COURSE_RECORDS_KEY,JSON.stringify(courseRecords))}catch(_){}}
function updateCourseRecord(courseId,patch){if(!courseId||!patch)return null;const next={...(courseRecords[courseId]||{}),...patch};courseRecords[courseId]=next;persistCourseRecords();try{window.dispatchEvent(new CustomEvent('hd:records-change',{detail:{courseId,record:{...next}}}))}catch(_){}return next}
function bestLapForCourse(courseId){const record=courseRecords[courseId];return record&&typeof record.lap==='number'&&record.lap>0?record.lap:0}
function bestDriftForCourse(courseId){const record=courseRecords[courseId];return record&&typeof record.drift==='number'&&record.drift>0?record.drift:0}
(function migrateLegacyBest(){if(Object.keys(courseRecords).length)return;try{const legacy=window.HD_STORAGE?.parseBestLap?window.HD_STORAGE.parseBestLap(localStorage.getItem('hd-best')):0;if(legacy>0){courseRecords[activeCourseId()]={lap:legacy};persistCourseRecords()}}catch(_){}})();
best=bestLapForCourse(activeCourseId());
let ghostRecorder=null,ghostLap=courseRecords[activeCourseId()]?.ghost||null,ghostEnabled=true,ghostTimeline=null,ghostTimelineLap=null;
try{ghostEnabled=localStorage.getItem('hd-ghost')!=='off'}catch(_){}
function currentCarName(){return (window.CAR&&window.CAR.name)||''}
function ghostDuration(){return ghostLap&&ghostLap.samples&&ghostLap.samples.length>1?ghostLap.samples[ghostLap.samples.length-1][0]:0}
function toggleGhost(){ghostEnabled=!ghostEnabled;try{localStorage.setItem('hd-ghost',ghostEnabled?'on':'off')}catch(_){}if(!ghostEnabled)hideGhost();camToast(ghostEnabled?'GHOST ON':'GHOST OFF');return ghostEnabled}
let pS=0,pY=0,pit=0,pv=0,rol=0,rv=0;
function reset(){let k=0,m=1e9;pts.forEach((p,i)=>{const d=p.distanceToSquared(pos);if(d<m){m=d;k=i}});pos.copy(pts[k]);const n=pts[(k+2)%600];yaw=Math.atan2(n.x-pos.x,n.z-pos.z);vel.set(0,0,0);steer=0;pS=0;pY=yaw;pit=pv=rol=rv=0;body.rotation.set(0,0,0);resetDriftCombo()}
pos.copy(pts[10]);reset();camYaw=yaw;cam.position.copy(pos).add(new V(0,3.8,-10));
const SPEC={a:1,t:80,g:1,g0:1,tempGrip:1};
let physAcc=0;const FIXED_DT=1/120;
function driveStep(dt){const f=new V(Math.sin(yaw),0,Math.cos(yaw)),r=new V(f.z,0,-f.x);let s=vel.dot(f),l=vel.dot(r);
const off=Math.abs(Math.hypot(pos.x,pos.z)-rr(Math.atan2(pos.z,pos.x)))>7,wet=height(pos.x,pos.z)<-.4;
const speed0=Math.abs(s),gripHeat=Math.min(2.1,speed0*.045+Math.abs(l)*.06);tireTemp=T.MathUtils.clamp(tireTemp+dt*(gripHeat-Math.max(0,tireTemp-23)*.035),20,145);
const rainNow=typeof skyM!='undefined'?skyM.uniforms.rain.value:0,braking=!!(K.s&&s>1);
const{totalEfficiency:totalBrakeEff,maxTemp:maxBTemp}=window.HD_SIM.stepBrakes(brakes,{dt,speed:speed0,lateralVel:l,braking,wet,rain:rainNow,frontLeftFault:!!frontLeftBrakeFailed});
brakeTemp=maxBTemp;
SPEC.tempGrip=window.HD_SIM.computeTireGripFactor(tireTemp);
const canDrive=!window.HD_ENGINE_OFF&&!window.HD_ON_FOOT;
if(canDrive&&K.w)s+=(s<0?40:24*SPEC.a*(1-Math.max(0,s)/SPEC.t))*dt;const boost=canDrive&&K.shift&&K.w&&!wet&&!locked&&nitro>.02;nitro=Math.max(0,Math.min(1,nitro+dt*(boost?-.3:.05+(Math.abs(l)>4?.2:0))));if(boost)s+=24*Math.max(0,1-s/(SPEC.t+30))*dt;if(canDrive&&K.s){s-=(s>0?40:12)*dt*T.MathUtils.clamp(totalBrakeEff,.35,1);if(frontLeftBrakeFailed&&s>0){l+=dt*1.9;yaw-=dt*.34*T.MathUtils.clamp(s/35,0,1)}}
s*=Math.exp(-dt*(wet?2.5:off?.45:.1));l*=window.HD_SIM.computeLateralVelocityRetention(dt,SPEC.g,SPEC.tempGrip,!!K[' ']&&canDrive,off);
steer+=(((canDrive&&K.a?1:0)-(canDrive&&K.d?1:0))-steer)*Math.min(1,dt*(canDrive&&(K.a||K.d)?5.5:11));
yaw+=steer*dt*Math.max(-1,Math.min(1,s/12))*(K[' ']?2.5:1.7)*SPEC.tempGrip/(1+Math.abs(s)/55);
vel.copy(f).multiplyScalar(s).addScaledVector(r,l);move(dt);
pos.x=T.MathUtils.clamp(pos.x,-490,490);pos.z=T.MathUtils.clamp(pos.z,-490,490);{const gy=Math.max(height(pos.x,pos.z),-1)+.12,ny=pos.y+(vy-=25*dt)*dt;if(ny<=gy){if(vy<-9){shake=.5;driftImpact=true}vy=Math.max(-2,Math.min(12,(gy-pos.y)/dt));pos.y=gy}else pos.y=ny}
{const rawDrift=window.HD_SIM.computeDriftPoints(l,s,dt);const comboStep=window.HD_SIM.stepDriftCombo(driftCombo,rawDrift,dt,driftImpact);driftImpact=false;drift+=comboStep.awarded}
return{s,l,boost};
}
const _spdNumEl=document.querySelector('#spd b'),_rA=new V(),_rB=new V(),_rP=new V(),_rD=new V(),_rS=new V(),_rD2=new V(),_rT=new V();
function drive(dt,now){physAcc=Math.min(physAcc+dt,FIXED_DT*4);let res={s:0,l:0,boost:false};while(physAcc>=FIXED_DT){res=driveStep(FIXED_DT);physAcc-=FIXED_DT}const{s,l,boost}=res;
const f=new V(Math.sin(yaw),0,Math.cos(yaw));
const hg=(x,z)=>height(pos.x+x*2,pos.z+z*2),nf=new V(Math.sin(yaw),0,Math.cos(yaw));
const up0=new V(0,1,0),nm=new V(height(pos.x-2,pos.z)-height(pos.x+2,pos.z),4,height(pos.x,pos.z-2)-height(pos.x,pos.z+2)).normalize();
const tq=new T.Quaternion().setFromUnitVectors(up0,nm).multiply(new T.Quaternion().setFromAxisAngle(up0,yaw));
car.position.copy(pos);car.quaternion.slerp(tq,1-Math.exp(-dt*12));car.updateMatrixWorld();
for(const o of flames){o.visible=!!boost;o.scale.z=.85+Math.random()*.3}vapor.visible=s>68;
for(const x of[-1,1]){const p=new V(x*.95,1.4,-2.2).applyMatrix4(car.matrixWorld);if(s<30)p.y=-999;p.x+=Math.cos(now*.03*x)*.15;p.y+=Math.sin(now*.03)*.15;p.toArray(vp,vi*3);vi=(vi+1)%(TN*2)}vg.attributes.position.needsUpdate=true;
body.rotation.z=l*.006;for(const w of wheels){w.w.rotation.x+=s*dt/.45;if(w.front)w.h.rotation.y=steer*.4}
disc.emissiveIntensity+=((K.s&&Math.abs(s)>5?2.5:0)-disc.emissiveIntensity)*Math.min(1,dt*3);for(const w of wheels){const bk=brakes[(w.front?'f':'r')+(w.side<0?'l':'r')],failed=bk.fault,target=failed?3.4:T.MathUtils.clamp((bk.temp-145)/110,0,1.5);w.brake.emissiveIntensity+=(target-w.brake.emissiveIntensity)*Math.min(1,dt*3);if(failed)w.brake.emissive.setRGB(2.8,.14,.015);else w.brake.emissive.setRGB(.95,.12,.025)}
if(_spdNumEl)_spdNumEl.textContent=Math.round(Math.abs(s)*3.6);
if(!window.HD_ON_FOOT){if(!drag&&now-dragT>1800){oy*=Math.exp(-dt*3.2);op*=Math.exp(-dt*3.2)}
const lookBack=!drag&&!!K.z&&window.HD_RACE_ACTIVE!==false&&!window.HD_PRESENTATION_ACTIVE?.();
const speed=Math.abs(s),targetYaw=yaw+oy+(lookBack?Math.PI:0),yawDelta=Math.atan2(Math.sin(targetYaw-camYaw),Math.cos(targetYaw-camYaw));camYaw+=yawDelta*(1-Math.exp(-dt*(lookBack?22:view>=2?18:drag?10:5.5)));
const cf=new V(Math.sin(camYaw),0,Math.cos(camYaw)),cr=new V(cf.z,0,-cf.x);
const baseDist=[6.6,13.5,-0.35,1.6][view],dist=(view===0?baseDist+Math.min(2.2,speed*.025):baseDist)*(view<2?zoom:1),up=[2.25,5.4,1.38,2.15][view],lookAhead=[12,8,24,18][view],lookY=[.95,1.15,1.18,1.35][view];
const latSwing=view<2?T.MathUtils.clamp(-l*.055,-1.1,1.1):0;
const want=pos.clone().addScaledVector(cf,-dist*Math.cos(op)).addScaledVector(cr,latSwing);
want.y=Math.max(pos.y+up+dist*Math.sin(op),height(want.x,want.z)+1.3,.75);
cam.position.lerp(want,camSnap||view>=2?1:1-Math.exp(-dt*(drag?9:7.5)));camSnap=false;
cam.up.set(0,1,0);cam.lookAt(pos.clone().addScaledVector(cf,lookAhead).add(new V(0,lookY-(view>=2?op*5:0),0)));
if(view===0)cam.rotateZ(T.MathUtils.clamp(-steer*.018-l*.0015,-.045,.045));
if(Math.abs(cam.fov-camFov)>8)camFov=cam.fov;const targetFov=62+Math.min(speed,92)*.24+(boost?6.5:0);camFov+=(targetFov-camFov)*(1-Math.exp(-dt*4.2));if(Math.abs(cam.fov-camFov)>.15){cam.fov=camFov;cam.updateProjectionMatrix()}}}

// grass tufts that follow the car
const blades=paintTex(128,128,g=>{for(let i=0;i<60;i++){const x=10+hash(i,51)*108,v=110+hash(i,52)*130|0;g.fillStyle=`rgb(${v*.66|0},${v*.82|0},${v*.34|0})`;g.beginPath();g.moveTo(x-4,128);g.lineTo(x+(hash(i,53)-.5)*40,10+hash(i,54)*70);g.lineTo(x+4,128);g.fill()}});
const qa=new T.PlaneGeometry(1.5,.9).translate(0,.42,0),qb=qa.clone().rotateY(Math.PI/2),gp=[],gu=[],gi=[];
[qa,qb].forEach((g,k)=>{gp.push(...g.attributes.position.array);gu.push(...g.attributes.uv.array);gi.push(...[...g.index.array].map(i=>i+k*4))});
const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gp,3));gg.setAttribute('uv',new T.Float32BufferAttribute(gu,2));gg.setAttribute('normal',new T.Float32BufferAttribute(Array(8).fill([0,1,0]).flat(),3));gg.setIndex(gi);
const grM=new T.MeshStandardMaterial({map:blades,alphaTest:.5,side:2,roughness:1});grM.onBeforeCompile=q=>{q.uniforms.time=U.time;
q.vertexShader='uniform float time;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(time*2.+instanceMatrix[3].x*.4+instanceMatrix[3].z*.3)*.18*position.y;');
q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};
const GN=76,grass=new T.InstancedMesh(gg,grM,GN*GN),go=new T.Object3D();grass.frustumCulled=false;grass.receiveShadow=true;scene.add(grass);let gkey='';
function nearRoad(x,z){for(let i=0;i<600;i+=3){const dx=x-pts[i].x,dz=z-pts[i].z;if(dx*dx+dz*dz<81)return true}return false}
function sow(){const cx=Math.round(pos.x/8)*8,cz=Math.round(pos.z/8)*8;if(gkey==cx+','+cz)return;gkey=cx+','+cz;let k=0;
for(let i=0;i<GN;i++)for(let j=0;j<GN;j++){const a=Math.round(cx/1.6)+i-GN/2,b=Math.round(cz/1.6)+j-GN/2,x=(a+hash(a,b))*1.6,z=(b+hash(b,a+9))*1.6,y=height(x,z);
const ok=y>1.4&&y<23&&Math.abs(Math.hypot(x,z)-rr(Math.atan2(z,x)))>8.5&&!nearRoad(x,z)&&Math.max(Math.abs(x-TX),Math.abs(z-TZ))>84;
go.position.set(x,y-.08,z);go.rotation.y=hash(a,b+3)*3;go.scale.setScalar(ok?.5+hash(a+5,b)*.8:0);go.updateMatrix();grass.setMatrixAt(k++,go.matrix)}grass.instanceMatrix.needsUpdate=true}
// rocks
const rk=new T.IcosahedronGeometry(1,3),ra=rk.attributes.position;for(let i=0;i<ra.count;i++){const v=new V().fromBufferAttribute(ra,i);v.multiplyScalar(.6+fbm(v.x*2+v.z,v.y*2-v.z)*.8);ra.setXYZ(i,v.x,v.y*.7,v.z)}rk.computeVertexNormals();
const rocks=new T.InstancedMesh(rk,new T.MeshStandardMaterial(tex([120,112,100],.5,[2,1])),700);rocks.frustumCulled=false;rocks.castShadow=rocks.receiveShadow=true;scene.add(rocks);
for(let i=0,k=0;i<700&&k<9000;k++){const x=(hash(k,61)-.5)*800,z=(hash(k,62)-.5)*800,y=height(x,z);if(y<-3||Math.abs(Math.hypot(x,z)-rr(Math.atan2(z,x)))<10||Math.max(Math.abs(x-TX),Math.abs(z-TZ))<75)continue;
go.position.set(x,y,z);go.rotation.set(0,k,0);go.scale.setScalar(.3+hash(k,63)**3*2.5);go.updateMatrix();rocks.setMatrixAt(i++,go.matrix)}
// skid marks
const SN=900,sg=new T.BufferGeometry(),sp=new Float32Array(SN*18);sg.setAttribute('position',new T.BufferAttribute(sp,3));
const skid=new T.Mesh(sg,new T.MeshBasicMaterial({color:0,transparent:true,opacity:.45,depthWrite:false,side:2,polygonOffset:true,polygonOffsetFactor:-8}));skid.frustumCulled=false;scene.add(skid);let si=0,prev=[];
// Recorded engine loops, tyre scrub, and wind respond to the live vehicle telemetry.
let au=null,mute=false;
function sound(){if(window.HD_AUDIO)au=window.HD_AUDIO.start();return au}
addEventListener('keydown',e=>{if(document.body.classList.contains('gate-open'))return;sound();if(e.key.toLowerCase()=='m')mute=window.HD_AUDIO?window.HD_AUDIO.toggleMute():!mute});
addEventListener('pointerdown',e=>{if(!e.target.closest('#story-intro'))sound()});
const _exFw=new V(),_exC=new V(),_exSide=new V();
function extras(){sow();_exFw.set(Math.sin(yaw),0,Math.cos(yaw));const sv=vel.dot(_exFw),lat=Math.abs(vel.x*_exFw.z-vel.z*_exFw.x),slip=lat>3.5||(K.s&&sv>15);
for(let i=0;i<2;i++){const x=i?1:-1;_exC.set(x*.98,.02,-1.4).applyMatrix4(car.matrixWorld);_exSide.set(_exFw.z*.18,0,-_exFw.x*.18);const n0=_exC.clone().add(_exSide),n1=_exC.clone().sub(_exSide),o=prev[i];
if(slip&&o&&o[0].distanceTo(n0)<5){o[0].toArray(sp,si*18);o[1].toArray(sp,si*18+3);n0.toArray(sp,si*18+6);o[1].toArray(sp,si*18+9);n1.toArray(sp,si*18+12);n0.toArray(sp,si*18+15);si=(si+1)%SN;sg.attributes.position.needsUpdate=true}prev[i]=slip?[n0,n1]:null}
if(au&&window.HD_AUDIO)window.HD_AUDIO.update({speed:Math.abs(sv),throttle:K.w?1:0,slip:slip?1:0,steer});}
// rivals, race position, suspension, speed blur, adaptive resolution
const merged=(()=>{body.updateMatrixWorld(true);const inv=body.matrixWorld.clone().invert(),by=new Map();
body.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.visible)return;const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld));if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(g)});
const out=new T.Group();by.forEach((list,m)=>{const g=new T.BufferGeometry();for(const[k,z]of[['position',3],['normal',3],['uv',2],['color',3]]){const a=[];for(const q of list){const at=q.attributes[k],n=q.attributes.position.count;for(let i=0;i<n*z;i++)a.push(at?at.array[i]:k=='color'?1:0)}g.setAttribute(k,new T.Float32BufferAttribute(a,z))}const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;out.add(x)});return out})();
const rivals=[0xd8d8d8,0xc77d0a,0x3d1a78,0x8c0f12,0x0d4f2b,0x123a7a,0x222428,0xb8b09a,0x0b6e78,0x7a3410,0x5b6470].map((color,i)=>{const g=new T.Group();g.add(merged.clone());g.scale.set(.95+hash(i,201)*.1,.93+hash(i,202)*.14,.95+hash(i,203)*.1);wheels.forEach(w=>g.add(w.h.clone()));
const m=new T.MeshPhysicalMaterial({color:new T.Color(color).convertSRGBToLinear(),metalness:.6,roughness:.3,clearcoat:1,vertexColors:true});
g.traverse(o=>{if(o.material===paint)o.material=m});scene.add(g);const profile=window.HD_SIM.rivalProfiles[i];return{g,k:new V(),kv:new V(),dir:new V(0,0,1),i:16+i*3.5,v:0,top:44+i*1.5,off:i%2?-3:3,profile}});
const rivalTraffic=Array.from({length:rivals.length},()=>({gap:0,laneOffset:0,speed:0}));
const ghostMat=new T.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:.42,depthWrite:false});
const ghostCar=merged.clone(true);ghostCar.traverse(o=>{if(o.isMesh){o.material=ghostMat;o.castShadow=false;o.receiveShadow=false}});ghostCar.visible=false;ghostCar.renderOrder=2;scene.add(ghostCar);
const nearest=()=>{let k=0,m=1e9;for(let i=0;i<600;i++){const d=(pts[i].x-pos.x)**2+(pts[i].z-pos.z)**2;if(d<m){m=d;k=i}}return k};
let go_=false,mine=nearest(),lastK=mine,frames=0,since=performance.now(),raceMode='circuit';const maxR=R.getPixelRatio();pY=yaw;
function race(dt,now){go_=!locked;const k=nearest();let d=k-lastK;if(d>300)d-=600;if(d<-300)d+=600;off=Math.hypot(pos.x-pts[k].x,pos.z-pts[k].z)>24||Math.abs(d)>40;if(!off){mine+=d;lastK=k}place=1;const solo=!window.HD_STORY_MODE&&(raceMode==='time'||raceMode==='drift');
const playerIndex=((mine%600)+600)%600|0,playerPoint=pts[playerIndex];_rA.subVectors(pts[playerIndex+1],playerPoint).setY(0).normalize();_rB.copy(pos).sub(playerPoint);_rS.set(_rA.z,0,-_rA.x);const playerLane=_rB.dot(_rS),playerSpeed=vel.length();
for(const c of rivals){if(solo){c.g.visible=false;continue}c.g.visible=true;if(go_){const gap=mine-c.i;const h0=c.i|0;_rA.subVectors(pts[(h0%600)+1],pts[h0%600]).normalize();_rB.subVectors(pts[((h0+22)%600)+1],pts[(h0+22)%600]).normalize();const bend=_rA.angleTo(_rB);const want=window.HD_SIM.rivalTargetSpeed(c.top,c.profile,gap,bend,typeof skyM!=='undefined'?skyM.uniforms.rain.value:0,gap>0);c.v+=(want-c.v)*Math.min(1,dt*c.profile.reaction*.9);c.i+=c.v*dt/(len/600);
let trafficIndex=0;for(const other of rivals){if(other===c)continue;const sample=rivalTraffic[trafficIndex++];sample.gap=other.i-c.i;sample.laneOffset=other.off;sample.speed=other.v}
const playerTraffic=rivalTraffic[trafficIndex];playerTraffic.gap=mine-c.i;playerTraffic.laneOffset=playerLane;playerTraffic.speed=playerSpeed;
const targetLane=window.HD_SIM.rivalLaneOffset(c.profile,c.i,c.profile.laneBias*3,c.v,rivalTraffic);c.off+=(targetLane-c.off)*Math.min(1,dt*2.4)}
c.kv.addScaledVector(c.k,-5*dt).multiplyScalar(Math.exp(-3*dt));c.k.addScaledVector(c.kv,dt);const j=((c.i%600)+600)%600,n=j|0,a=pts[n],b=pts[n+1];_rP.lerpVectors(a,b,j-n);_rD.subVectors(b,a).normalize();_rS.set(_rD.z,0,-_rD.x);_rP.addScaledVector(_rS,c.off).add(c.k);
c.g.position.copy(_rP);c.g.lookAt(_rT.copy(_rP).add(_rD));if(c.i>mine)place++;
c.dir.copy(_rD);
if(go_&&!done&&!paused){if(c.nmCd>0)c.nmCd-=dt;else if(playerSpeed>=18){const ndx=pos.x-_rP.x,ndz=pos.z-_rP.z,nd=Math.hypot(ndx,ndz);if(nd>2.25&&nd<4.5){c.nmCd=4;nitro=Math.min(1,nitro+.18);beep(880,.09,'sine',.055);camToast('NEAR MISS · +18% NITRO')}}}}
if(!solo)for(const a of rivals)for(const b of rivals)if(a!==b){_rD2.subVectors(a.g.position,b.g.position);const l=_rD2.length();if(l<3.4&&l>0)a.kv.addScaledVector(_rD2,(3.4-l)/l*12*dt)}
const sv=vel.x*Math.sin(yaw)+vel.z*Math.cos(yaw),cl=T.MathUtils.clamp,h=Math.max(dt,.001);
pv+=((cl(-(sv-pS)/h*.0018,-.05,.05)-pit)*70-pv*9)*dt;pit=cl(pit+pv*dt,-.08,.08);rv+=((cl((yaw-pY)/h*sv*.0016,-.07,.07)-rol)*60-rv*8)*dt;rol=cl(rol+rv*dt,-.09,.09);pS=sv;pY=yaw;body.rotation.set(pit,0,rol);
comp.uniforms.spd.value=cl((Math.abs(sv)-30)*.00018,0,.013);
frames++;if(now-since>2000){const fps=frames*1000/(now-since),pr=R.getPixelRatio(),cap=window.HD_PR_CAP||maxR,nx=fps<42?Math.max(Math.min(.75,cap),pr-.15):fps>57?Math.min(cap,pr+.1):pr;if(nx!==pr){R.setPixelRatio(nx);size()}frames=0;since=now}}
// solids, race flow, particles, mouse camera
let prevV=0,nitro=1,vy=0,shake=0,locked=true,paused=false,count=3.99,shown=0,begin=0,drag=null,dragT=0,oy=0,op=0,zoom=1;
const solids=trees.map(([x,z])=>[x,z,.55]),mt=new T.Matrix4(),sc=new V(),at=new V(),qq=new T.Quaternion();
for(let i=0;i<700;i++){rocks.getMatrixAt(i,mt);mt.decompose(at,qq,sc);if(sc.x>.01&&at.lengthSq()>1)solids.push([at.x,at.z,sc.x*.95])}
patch(rocks.material,BUMP(.1));road.material.normalScale.set(.25,.25);road.material.roughness=.95;
const pole=std(0x22262c,.8,.35),lamp=glow(5,3.6,1.6);
{const lpList=[];for(let i=25;i<600;i+=20){const p=pts[i],d=pts[i+1].clone().sub(p).normalize(),x=p.x+d.z*9,z=p.z-d.x*9,y=height(x,z);lpList.push([x,y,z]);solids.push([x,z,.22])}
const pm=new T.InstancedMesh(new T.CylinderGeometry(.14,.22,7,8),pole,lpList.length),lm=new T.InstancedMesh(new T.SphereGeometry(.35,12,8),lamp,lpList.length),o=new T.Object3D();
lpList.forEach(([x,y,z],i)=>{o.position.set(x,y+3.5,z);o.updateMatrix();pm.setMatrixAt(i,o.matrix);o.position.set(x,y+7.1,z);o.updateMatrix();lm.setMatrixAt(i,o.matrix)});
pm.castShadow=true;scene.add(pm,lm)}
for(const g of gates)for(const k of[-8,8])solids.push([g.position.x+Math.cos(g.rotation.y)*k,g.position.z-Math.sin(g.rotation.y)*k,.35]);
function beep(fq,d,type,peak){if(window.HD_AUDIO)window.HD_AUDIO.beep(fq,d,type,peak)}
const FN=300,fg=new T.BufferGeometry(),fp=new Float32Array(FN*3).fill(-999),fc=new Float32Array(FN*3),fv=[...Array(FN)].map(()=>new V());fg.setAttribute('position',new T.BufferAttribute(fp,3));fg.setAttribute('color',new T.BufferAttribute(fc,3));
const fx_=new T.Points(fg,new T.PointsMaterial({size:.4,vertexColors:true,transparent:true,opacity:.6,depthWrite:false}));fx_.frustumCulled=false;scene.add(fx_);let fi=0;
function emit(p,col,n,sp){while(n--){p.toArray(fp,fi*3);fc.set(col,fi*3);fv[fi].set(Math.random()-.5,Math.random()*.6,Math.random()-.5).multiplyScalar(sp);fi=(fi+1)%FN}}
function move(dt){if(locked)vel.set(0,0,0);const n=Math.max(1,Math.ceil(vel.length()*dt/.4)),fw=new V(Math.sin(yaw),0,Math.cos(yaw));
const hit=(nx,nz,depth,bounce=1.35)=>{pos.x+=nx*depth;pos.z+=nz*depth;const vn=vel.x*nx+vel.z*nz;if(vn<0){vel.x-=nx*vn*bounce;vel.z-=nz*vn*bounce;if(vn<-7){driftImpact=true;shake=Math.min(1,-vn/30);emit(pos.clone().add(new V(-nx,.7,-nz)),[4,2.2,.5],30,12);beep(70,.3,'sawtooth',.25)}}};
for(let st=0;st<n;st++){pos.addScaledVector(vel,dt/n);
// Armco guardrail & circuit corridor containment (disabled during Open-World Free Roam)
if(!window.HD_FREE_ROAM&&Math.max(Math.abs(pos.x-TX),Math.abs(pos.z-TZ))>95){
 const nk=nearest(),pA=pts[nk],pB=pts[(nk+1)%600],td=pB.clone().sub(pA).setY(0).normalize();
 const rx=td.z,rz=-td.x,lat=(pos.x-pA.x)*rx+(pos.z-pA.z)*rz;
 if(Math.abs(lat)>7.85){const sgn=Math.sign(lat);hit(-rx*sgn,-rz*sgn,Math.abs(lat)-7.85,1.12)}
}
for(const k of[1.3,-1.3]){
for(const c of rivals)if(c.g.visible)for(const k2 of[1.3,-1.3]){const q=c.g.position,dx=pos.x+fw.x*k-q.x-c.dir.x*k2,dz=pos.z+fw.z*k-q.z-c.dir.z*k2,d=Math.hypot(dx,dz);
if(d<2.2&&d>0){const nx=dx/d,nz=dz/d,depth=2.2-d,vn=(vel.x-c.dir.x*c.v)*nx+(vel.z-c.dir.z*c.v)*nz,away=new V(-nx,0,-nz);
pos.x+=nx*depth*.6;pos.z+=nz*depth*.6;c.k.addScaledVector(away,depth*.4);q.addScaledVector(away,depth*.4);
if(vn<0){const J=-vn*.65;vel.x+=nx*J;vel.z+=nz*J;c.v-=J*(nx*c.dir.x+nz*c.dir.z);c.kv.addScaledVector(away,J);if(vn<-7){shake=Math.min(1,-vn/30);emit(pos.clone().add(away).setY(pos.y+.7),[4,2.2,.5],30,12);beep(90,.3,'sawtooth',.25)}}}}
for(const[x,z,rad]of solids){const dx=pos.x+fw.x*k-x,dz=pos.z+fw.z*k-z,m=rad+1;if(Math.abs(dx)<m&&Math.abs(dz)<m){const d=Math.hypot(dx,dz);if(d<m&&d>0)hit(dx/d,dz/d,m-d)}}
for(const[x,z]of blocks){const dx=pos.x+fw.x*k-x,dz=pos.z+fw.z*k-z,ox=7.5-Math.abs(dx),oz=7.5-Math.abs(dz);if(ox>0&&oz>0)ox<oz?hit(Math.sign(dx),0,ox):hit(0,Math.sign(dz),oz)}}}}
const msg=document.body.appendChild(document.createElement('div'));msg.id='hd-game-message';msg.style.cssText='position:fixed;top:24%;width:100%;text-align:center;font:italic 800 84px "Saira Condensed",sans-serif;text-shadow:0 3px 14px #000;pointer-events:none;white-space:pre-line';
function restart(){pos.copy(pts[10]);reset();drift=0;resetBrakes(false);resetDriftCombo();mine=lastK=nearest();begin=mine;pS=0;pY=yaw;pit=pv=rol=rv=0;body.rotation.set(0,0,0);rivals.forEach((c,i)=>{c.i=16+i*3.5;c.v=0;c.nmCd=0;c.k.set(0,0,0);c.kv.set(0,0,0)});count=3.99;shown=0;storyStage=-1;locked=true;nitro=1;oy=op=0}
const cv=R.domElement;cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=()=>{drag=null;dragT=performance.now()};
cv.onpointermove=e=>{if(!drag)return;oy-=(e.clientX-drag[0])*.006;op=T.MathUtils.clamp(op+(e.clientY-drag[1])*.004,-.2,1.1);drag=[e.clientX,e.clientY]};
addEventListener('wheel',e=>{zoom=T.MathUtils.clamp(zoom+e.deltaY*.001,.6,2.5)});
addEventListener('keydown',e=>{if(document.body.classList.contains('gate-open'))return;const k=e.key.toLowerCase();if((k=='p'||k=='escape')&&!e.repeat&&canPause())setPause(!paused);if(k=='enter'&&!window.HD_RACE_ACTIVE&&!window.HD_PRESENTATION_ACTIVE?.())window.HD_RACE?.startPractice();if(k=='h'){const n=$('help');n.style.display=n.style.display?'':'none'}});
// Pause only a live run: never over results, menus, cutscenes, the garage or an open dialog.
function canPause(){return window.HD_RACE_ACTIVE!==false&&!done&&!window.HD_PRESENTATION_ACTIVE?.()&&$('garage')?.hidden!==false&&$('hd-modal-panel')?.hidden!==false}
function setPause(on){paused=on;msg.textContent=on?'Paused':'';if(on)hideGhost();if(au&&window.HD_AUDIO)window.HD_AUDIO.pause(on)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(typeof K!=='undefined')for(const k in K)K[k]=false;if(!paused&&canPause())setPause(true)}});
let done='',clock=0,lapT=0,laps=0,off=false,storyStage=-1,campaignMission=-1,missionLaps=1,missionCleared=false,brakePrecisionRun=null,bendCallRun=null,inspectionRun=null,bendFeedback='',displayedCall=-1,displayedCallLanguage='',newLapBest=false,newDriftBest=false;const fmt=t=>(t/60|0)+':'+(t%60).toFixed(1).padStart(4,'0');
const missionObjective=document.createElement('div');missionObjective.id='hd-mission-objective';missionObjective.hidden=true;
const callStatus=document.createElement('span');callStatus.className='hd-objective-copy';callStatus.setAttribute('role','status');callStatus.setAttribute('aria-live','polite');const callChoices=document.createElement('div');callChoices.className='hd-bend-call-choices';callChoices.hidden=true;callChoices.addEventListener('click',event=>{const button=event.target.closest('[data-call-choice]');if(button)respondToBendCall(Number(button.dataset.callChoice))});missionObjective.append(callStatus,callChoices);document.body.appendChild(missionObjective);const inspectionVisuals=new T.Group();scene.add(inspectionVisuals);function showInspectionStations(grid){inspectionVisuals.children.forEach(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()});inspectionVisuals.clear();[96,286,476].forEach((offset,index)=>{const i=(grid+offset)%pts.length,p=pts[i],n=pts[(i+1)%pts.length],yaw=Math.atan2(n.x-p.x,n.z-p.z),material=new T.MeshBasicMaterial({color:index===1?0x47d7ff:0xffb451,transparent:true,opacity:.92,depthWrite:false}),ring=new T.Mesh(new T.TorusGeometry(2.7,.11,10,40),material);ring.position.set(p.x,Math.max(height(p.x,p.z),-1)+2.75,p.z);ring.rotation.y=yaw;inspectionVisuals.add(ring);const marker=new T.Mesh(new T.TorusGeometry(1.45,.07,8,32),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false}));marker.position.copy(ring.position);marker.rotation.y=yaw;inspectionVisuals.add(marker)})}showInspectionStations(10);inspectionVisuals.visible=false;
function renderBendCallChoices(callIndex){const call=window.HD_WATERLINE?.bendCalls?.[callIndex];if(!call)return;callChoices.replaceChildren(...call.choices.map((choice,index)=>{const button=document.createElement('button');button.type='button';button.className='hd-bend-call-choice';button.dataset.callChoice=String(index);button.setAttribute('aria-label',`${index+1}. ${choice.label}`);button.innerHTML=`<kbd>${index+1}</kbd><span>${choice.label}</span>`;return button}));displayedCall=callIndex;displayedCallLanguage='en'}
function respondToBendCall(choiceIndex){if(!bendCallRun||bendCallRun.active<0||paused||!window.HD_RACE_ACTIVE||$('hd-modal-panel')?.hidden===false)return;const active=bendCallRun.active,call=window.HD_WATERLINE?.bendCalls?.[active],right=choiceIndex===bendCallRun.correctChoices[active];bendCallRun=window.HD_SIM.answerBendCall(bendCallRun,choiceIndex);bendFeedback=right?`BALA: THAT’S IT — ${call?.name||'THE BEND'}.`:'BALA: NO. I’VE LEFT THE NOTE UNMARKED.';beep(right?720:190,right?.14:.24);displayedCall=-1;callChoices.hidden=true;updateMissionObjective(mine-begin)}
function setObjectiveText(node,text){if(node.textContent!==text)node.textContent=text}
function updateMissionObjective(run){if(window.HD_STORY_MODE&&campaignMission===6&&brakePrecisionRun){brakePrecisionRun=window.HD_SIM.recordBrakePrecisionProgress(brakePrecisionRun,run,brakeTemp);missionObjective.hidden=false;setObjectiveText(callStatus,`BRAKE PRECISION · ${brakePrecisionRun.clean}/3 CLEAN · KEEP EACH MARK BELOW 310°C`);callChoices.hidden=true;return}if(window.HD_STORY_MODE&&campaignMission===8&&inspectionRun){const previousMisses=inspectionRun.missed;inspectionRun=window.HD_SIM.stepInspectionRun(inspectionRun,run,vel.length());missionObjective.hidden=false;callChoices.hidden=true;const names=['WORKSHOP ACCESS','POWER LINE','ROAD & WATER'];const done=inspectionRun.next>=inspectionRun.checkpoints.length;const missed=inspectionRun.missed>previousMisses;const state=done?'SURVEY COMPLETE':missed?'SITE MISSED · KEEP GOING':inspectionRun.active?'SLOW DOWN · INSPECTION IN RANGE':'NEXT INSPECTION';setObjectiveText(callStatus,done?`${state} · ${inspectionRun.inspected}/3`:`${state} · ${names[Math.min(inspectionRun.next,2)]} · ${inspectionRun.inspected}/3`);return}if(window.HD_STORY_MODE&&campaignMission===5&&bendCallRun){const previousMisses=bendCallRun.missed;bendCallRun=window.HD_SIM.stepBendCallRun(bendCallRun,run);missionObjective.hidden=false;const active=bendCallRun.active>=0;if(bendCallRun.missed>previousMisses){bendFeedback='BALA: THE BEND PASSED. THE NOTE STAYS BLANK.';displayedCall=-1}if(active){bendFeedback='';setObjectiveText(callStatus,`BALA · WHICH BEND? · ${bendCallRun.called+bendCallRun.missed+1}/3`);if(displayedCall!==bendCallRun.active||displayedCallLanguage!=='en')renderBendCallChoices(bendCallRun.active);callChoices.hidden=false}else{setObjectiveText(callStatus,bendFeedback||`RADIO CALLS · ${bendCallRun.correct}/3 CORRECT`);callChoices.hidden=true;displayedCall=-1}return}missionObjective.hidden=true;callChoices.hidden=true;displayedCall=-1}
window.HD_RACE={preparePractice(){window.HD_STORY_MODE=false;window.HD_FREE_ROAM=false;window.HD_ON_FOOT=false;window.HD_ENGINE_OFF=false;window.HD_WEATHER_LOCK?.(false);brakePrecisionRun=null;bendCallRun=null;inspectionRun=null;inspectionVisuals.visible=false;missionObjective.hidden=true;ghostRecorder=null;hideGhost();newLapBest=false;newDriftBest=false;resetBrakes(false);resetDriftCombo();tireTemp=24;pos.copy(pts[10]);pos.y=Math.max(height(pos.x,pos.z),-1)+.12;const np=pts[11];yaw=Math.atan2(np.x-pos.x,np.z-pos.z);camYaw=yaw;oy=op=0;zoom=1;vel.set(0,0,0);steer=0;mine=lastK=10;pS=0;pY=yaw;pit=pv=rol=rv=0;body.rotation.set(0,0,0);car.position.copy(pos);car.rotation.set(0,yaw,0);paused=true;locked=true;count=-1;done='';begin=mine;campaignMission=-1;missionCleared=false;window.HD_RACE_ACTIVE=false;window.HD_AUDIO?.pause(true)},startPractice(mode='circuit'){window.HD_STORY_MODE=false;window.HD_FREE_ROAM=false;window.HD_ON_FOOT=false;window.HD_ENGINE_OFF=false;window.HD_WEATHER_LOCK?.(false);brakePrecisionRun=null;bendCallRun=null;inspectionRun=null;missionObjective.hidden=true;raceMode=['circuit','time','drift'].includes(mode)?mode:'circuit';drift=0;best=bestLapForCourse(activeCourseId());ghostLap=courseRecords[activeCourseId()]?.ghost||null;ghostTimelineLap=null;ghostRecorder=raceMode==='drift'?null:window.HD_SIM.createGhostRecorder();hideGhost();newLapBest=false;newDriftBest=false;resetDriftCombo();tireTemp=24;resetBrakes(false);done='';campaignMission=-1;missionCleared=false;begin=mine;count=3.99;shown=0;clock=lapT=laps=0;locked=true;paused=false;window.HD_RACE_ACTIVE=true;window.HD_GARAGE?.setRaceActive(true);window.HD_AUDIO?.pause(false)},startFreeRoam(){window.HD_STORY_MODE=false;window.HD_FREE_ROAM=true;window.HD_ON_FOOT=false;window.HD_ENGINE_OFF=false;window.HD_WEATHER_LOCK?.(false);brakePrecisionRun=null;bendCallRun=null;inspectionRun=null;inspectionVisuals.visible=false;missionObjective.hidden=true;raceMode='free';drift=0;ghostRecorder=null;hideGhost();newLapBest=false;newDriftBest=false;resetDriftCombo();tireTemp=24;resetBrakes(false);pos.copy(pts[10]);pos.y=Math.max(height(pos.x,pos.z),-1)+.12;const np=pts[11];yaw=Math.atan2(np.x-pos.x,np.z-pos.z);camYaw=yaw;oy=op=0;zoom=1;vel.set(0,0,0);steer=0;mine=lastK=10;done='';campaignMission=-1;missionCleared=false;begin=mine;count=-1;shown=0;clock=lapT=laps=0;msg.textContent='';locked=false;paused=false;window.HD_RACE_ACTIVE=true;window.HD_GARAGE?.setRaceActive(false);window.HD_AUDIO?.pause(false)},startWaterlineMission(idx,mCfg,sCfg){window.HD_STORY_MODE=true;window.HD_FREE_ROAM=false;window.HD_ON_FOOT=false;window.HD_ENGINE_OFF=false;window.HD_WEATHER_LOCK?.(true);raceMode=mCfg?.mode==='drift'?'drift':mCfg?.mode==='circuit'?'circuit':'time';missionLaps=Math.max(1,mCfg?.laps||1);drift=0;ghostRecorder=null;hideGhost();newLapBest=false;newDriftBest=false;resetDriftCombo();tireTemp=24;resetBrakes(false);const grid=sCfg?.grid??10;pos.copy(pts[grid%pts.length]);pos.y=Math.max(height(pos.x,pos.z),-1)+.12;const np=pts[(grid+1)%pts.length];yaw=Math.atan2(np.x-pos.x,np.z-pos.z);camYaw=yaw;oy=op=0;zoom=1;vel.set(0,0,0);steer=0;mine=lastK=grid;rivals.forEach((c,n)=>{c.i=grid+16+n*3.5;c.v=0;c.k.set(0,0,0);c.kv.set(0,0,0)});car.position.copy(pos);car.rotation.set(0,yaw,0);pS=0;pY=yaw;pit=pv=rol=rv=0;body.rotation.set(0,0,0);if(sCfg&&window.HD_WEATHER)window.HD_WEATHER(sCfg.tod??0,sCfg.rain??0,true);campaignMission=idx;inspectionVisuals.visible=idx===8;if(idx===8)showInspectionStations(grid);brakePrecisionRun=idx===6?window.HD_SIM.createBrakePrecisionRun(window.HD_SIM.buildBrakePrecisionCheckpoints(pts,grid)):null;const calls=window.HD_WATERLINE?.bendCalls||[];bendCallRun=idx===5?window.HD_SIM.createBendCallRun(calls.map(call=>call.callAt),calls.map(call=>call.choices.findIndex(choice=>choice.id===call.correctChoice))):null;inspectionRun=idx===8?window.HD_SIM.createInspectionRun([96,286,476]):null;missionCleared=false;done='';begin=mine;count=3.99;shown=0;clock=lapT=laps=0;locked=true;paused=false;window.HD_RACE_ACTIVE=true;window.HD_GARAGE?.setRaceActive(true);window.HD_AUDIO?.pause(false)},getDriftCombo(){return driftCombo},getGhost(){return{visible:!!ghostCar.visible,enabled:ghostEnabled,hasGhost:!!(ghostLap&&ghostLap.samples&&ghostLap.samples.length>1),samples:ghostLap?.samples?.length||0,duration:ghostDuration(),recording:!!ghostRecorder}}};
{const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d');for(let i=0;i<c.width;i+=64)for(let j=0;j<c.height;j+=32){g.fillStyle=((i/64+j/32)&1)?'#20252b':'#e5e7e6';g.fillRect(i,j,64,32)}
const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());const m=new T.Mesh(new T.PlaneGeometry(12.6,2.1).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:t,roughness:.72,metalness:.06,polygonOffset:true,polygonOffsetFactor:-12,polygonOffsetUnits:-4})),d=pts[11].clone().sub(pts[10]);
m.position.copy(pts[10]);m.position.y+=.006;m.rotation.y=Math.atan2(d.x,d.z);m.receiveShadow=true;scene.add(m)}
msg.onclick=()=>{if(done&&!window.HD_STORY_MODE)window.HD_RACE?.startPractice()};
function hideGhost(){if(ghostCar.visible)ghostCar.visible=false}
function syncGhost(lapTime,allowShow){if(!ghostEnabled||!allowShow||!ghostLap||!ghostLap.samples||ghostLap.samples.length<2){hideGhost();return}const pose=window.HD_SIM.sampleGhostAt(ghostLap,lapTime);if(!pose){hideGhost();return}ghostCar.position.set(pose.x,pose.y,pose.z);ghostCar.rotation.y=pose.yaw;ghostCar.scale.copy(body.scale);ghostCar.visible=true}
function ghostDeltaNow(lapTime,progress){if(!ghostLap||!window.HD_SIM.buildGhostTimeline||!window.HD_SIM.ghostDeltaAt)return null;if(ghostTimelineLap!==ghostLap){ghostTimeline=window.HD_SIM.buildGhostTimeline(ghostLap,pts);ghostTimelineLap=ghostLap}return window.HD_SIM.ghostDeltaAt(ghostTimeline,progress,lapTime)}
function clearAllCourseRecords(){courseRecords={};try{localStorage.removeItem(COURSE_RECORDS_KEY);localStorage.removeItem('hd-best')}catch(_){}best=0;ghostLap=null;ghostTimeline=null;ghostTimelineLap=null;ghostRecorder=null;newLapBest=false;newDriftBest=false;hideGhost();try{window.dispatchEvent(new CustomEvent('hd:records-change',{detail:{courseId:activeCourseId(),record:null,cleared:true}}))}catch(_){}}
window.HD_RECORDS={activeCourseId,get(courseId=activeCourseId()){const record=courseRecords[courseId];return record?JSON.parse(JSON.stringify(record)):null},bestLap:bestLapForCourse,bestDrift:bestDriftForCourse,bestDriftMultiplier(courseId){const record=courseRecords[courseId];return record&&typeof record.driftMultiplier==='number'?record.driftMultiplier:1},hasRecords(){return Object.keys(courseRecords).length>0},saveCourseRecord:updateCourseRecord,clearAll:clearAllCourseRecords};
const _lapEl=$('lap'),_subEl=$('sub');let _lastLapHtml='',_lastSubHtml='';
function game(dt){if(window.HD_FREE_ROAM){clock+=dt;msg.textContent='';return}if(!au){msg.style.fontSize='40px';msg.textContent='Press a key or tap to start'}else if(count>-1){msg.style.fontSize='84px';count-=dt;if(count<=0)$('help').style.display='none';const n=Math.ceil(count);if(n!==shown&&n>=0){shown=n;beep(n?440:880,n?.2:.7)}locked=count>0;msg.textContent=count>2?'Ready':count>0?'Set':count>-1?'Go!':'';done='';clock=lapT=laps=0}
if(!locked&&au&&!done){clock+=dt;lapT+=dt;if(ghostRecorder&&!window.HD_STORY_MODE&&raceMode!=='drift')window.HD_SIM.recordGhostSample(ghostRecorder,lapT,pos.x,pos.y,pos.z,yaw)}
const run=mine-begin;
if((run/600|0)>laps){laps=run/600|0;if(raceMode!=='drift'){const lapTime=lapT;if(!best||lapTime<best){best=lapTime;newLapBest=true;try{localStorage.setItem('hd-best',best)}catch(_){}let snapshot=null;if(ghostRecorder&&!window.HD_STORY_MODE){window.HD_SIM.recordGhostSample(ghostRecorder,lapTime,pos.x,pos.y,pos.z,yaw,true);snapshot=window.HD_SIM.snapshotGhostLap(ghostRecorder)}const patch={lap:lapTime};const carName=currentCarName();if(carName)patch.car=carName;if(snapshot){patch.ghost=snapshot;ghostLap=snapshot}updateCourseRecord(activeCourseId(),patch)}}lapT=0;ghostRecorder=window.HD_SIM.createGhostRecorder()}
const ghostBest=ghostDuration();
const showGhostDelta=ghostEnabled&&ghostBest>0&&!window.HD_STORY_MODE&&window.HD_RACE_ACTIVE&&raceMode!=='drift'&&!locked&&!done&&!!au;
const lapProgress=Math.max(0,Math.min(599.99,run-laps*600));
const ghostDelta=showGhostDelta?ghostDeltaNow(lapT,lapProgress):null;
syncGhost(lapT,showGhostDelta);
const nextLapHtml='Race '+fmt(clock)+'<br>Lap '+fmt(lapT)+(best?'<br>Best '+fmt(best):'')+(ghostDelta!==null?`<br><span class="hd-ghost-delta ${ghostDelta<=0?'ahead':'behind'}"><span>GHOST</span> ${ghostDelta<=0?'−':'+'}${Math.abs(ghostDelta).toFixed(2)}s</span>`:'')+(off?'<br>Go back to where you left the road':'');
if(_lapEl&&nextLapHtml!==_lastLapHtml){_lastLapHtml=nextLapHtml;_lapEl.innerHTML=nextLapHtml}msg.style.pointerEvents=done?'auto':'none';
const lap=Math.min(missionLaps,Math.max(1,1+(run/600|0))),eventDistance=window.HD_STORY_MODE?missionLaps*600:(raceMode==='circuit'?1800:600);
updateMissionObjective(run);
if(window.HD_RACE_ACTIVE&&window.HD_STORY_MODE&&campaignMission>=0&&run>=eventDistance&&!missionCleared){if(campaignMission===5)bendCallRun=window.HD_SIM.finishBendCallRun(bendCallRun);if(campaignMission===8)inspectionRun=window.HD_SIM.finishInspectionRun(inspectionRun);missionCleared=true;done=`${window.HD_WATERLINE?.missions?.[campaignMission]?.id||'MISSION'} COMPLETE`;msg.style.fontSize='38px';msg.textContent=done;paused=true;locked=true;window.HD_RACE_ACTIVE=false;window.HD_GARAGE?.setRaceActive(false);window.HD_AUDIO?.pause(true);window.dispatchEvent(new CustomEvent('hd:waterline-complete',{detail:{index:campaignMission,place,elapsed:clock,drift:drift|0,objective:campaignMission===6?{clean:brakePrecisionRun.clean,checked:brakePrecisionRun.checked,peakTemperature:brakePrecisionRun.peakTemperature,grade:window.HD_SIM.brakePrecisionGrade(brakePrecisionRun)}:campaignMission===5?{called:bendCallRun.called,correct:bendCallRun.correct,wrong:bendCallRun.wrong,total:bendCallRun.checkpoints.length,missed:bendCallRun.missed}:campaignMission===8?{inspected:inspectionRun.inspected,missed:inspectionRun.missed,total:inspectionRun.checkpoints.length}:null}}))}
if(window.HD_RACE_ACTIVE&&!window.HD_STORY_MODE&&run>=eventDistance&&!done){const courseId=activeCourseId();let driftRecordBest=bestDriftForCourse(courseId);if(raceMode==='drift'){const score=drift|0,multiplier=Math.max(1,Math.round(driftCombo.bestMultiplier||1));if(score>driftRecordBest){newDriftBest=true;driftRecordBest=score;const patch={drift:score};if(multiplier>1)patch.driftMultiplier=multiplier;const carName=currentCarName();if(carName)patch.car=carName;updateCourseRecord(courseId,patch)}}const courseProfile=window.HD_TRACK?.profiles?.find(profile=>profile.id===courseId);const courseLabel=courseProfile?.label||courseId;const ghostSaved=!!(courseRecords[courseId]?.ghost);done=raceMode==='drift'?`DRIFT TEST COMPLETE · ${drift|0} POINTS${driftCombo.bestMultiplier>1?` · x${driftCombo.bestMultiplier} BEST`:''}`:raceMode==='time'?`TIME ATTACK COMPLETE · ${fmt(clock)}`:`CIRCUIT COMPLETE · ${place} OF ${rivals.length+1}`;msg.style.fontSize='38px';msg.textContent=done;paused=true;hideGhost();window.HD_RACE_ACTIVE=false;window.HD_GARAGE?.setRaceActive(false);window.HD_AUDIO?.pause(true);window.dispatchEvent(new CustomEvent('hd:practice-complete',{detail:{mode:raceMode,place,elapsed:clock,drift:drift|0,best,bestMultiplier:driftCombo.bestMultiplier,totalCars:rivals.length+1,courseId,courseLabel,newLapBest,newDriftBest,ghostSaved,bestDrift:driftRecordBest}}))}
const v=Math.abs(vel.x*Math.sin(yaw)+vel.z*Math.cos(yaw)),gear=Math.min(6,1+(v/17|0)),rpm=Math.min(1,v/17-(gear-1));
const bar=(x,c)=>`<div style="width:160px;height:8px;margin:4px 0 0 auto;background:#0008"><div style="height:8px;width:${x*100|0}%;background:${c}"></div></div>`;
const nextSubHtml=`Gear ${gear}, ${raceMode==='circuit'?`CIRCUIT · LAP ${lap} / 3`:raceMode==='time'?'TIME ATTACK · 1 LAP':'DRIFT TEST · 1 LAP'}<br>${raceMode==='drift'?'SCORE':'DRIFT'} ${drift|0} · TYRE ${tireTemp|0}°C · BRAKE ${brakeTemp|0}°C`+bar(rpm,rpm>.85?'#f33':'#fff')+bar(nitro,'#3cf');
if(_subEl&&nextSubHtml!==_lastSubHtml){_lastSubHtml=nextSubHtml;_subEl.innerHTML=nextSubHtml}
for(const x of[-1,1])if(v>8&&Math.abs(Math.hypot(pos.x,pos.z)-rr(Math.atan2(pos.z,pos.x)))>8){emit(new V(x,.1,-1.5).applyMatrix4(car.matrixWorld),height(pos.x,pos.z)<-.4?[.7,.85,1]:[.35,.26,.15],1,3)}
if(skyM.uniforms.rain.value>.3&&v>12&&pos.y<=height(pos.x,pos.z)+.25){for(const x of[-.85,.85])emit(new V(x,.15,-1.7).applyMatrix4(car.matrixWorld),[.55,.62,.7],v>35?2:1,2+v*.04)}
const _tailTgt=(K.s&&v>1)||prevV-v>dt*9?9:(typeof tod!=='undefined'&&tod===2?2.4:1.6);tail.color.setRGB(tail.color.r+(_tailTgt-tail.color.r)*Math.min(1,dt*14),0,0);prevV=v;
for(let i=0;i<FN;i++){fv[i].y-=6*dt;fp[i*3]+=fv[i].x*dt;fp[i*3+1]+=fv[i].y*dt;fp[i*3+2]+=fv[i].z*dt}fg.attributes.position.needsUpdate=fg.attributes.color.needsUpdate=true;
if(shake>.01){cam.position.x+=(Math.random()-.5)*shake*(window.HD_SHAKE??1);cam.position.y+=(Math.random()-.5)*shake*(window.HD_SHAKE??1);shake*=Math.exp(-dt*6)}}
const mx=$('map').getContext('2d'),dot=(p,c,r)=>{mx.fillStyle=c;mx.beginPath();mx.arc(130+p.x*.36,130+p.z*.36,r,0,7);mx.fill()};


// Free drive: clear the controls card 10 s after the first throttle press (H brings it back)
{const hide=e=>{if(!/^(w|arrowup)$/i.test(e.key))return;removeEventListener('keydown',hide);setTimeout(()=>$('help').style.display='none',10000)};addEventListener('keydown',hide)}

