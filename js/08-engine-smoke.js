// Tire smoke and wet-weather grip. Engine audio is handled by HD_AUDIO using the supplied recordings.
{
const puff=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'#fffc');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const smoke=Array.from({length:70},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;s.life=0;s.userData={vx:0,vy:0,vz:0};scene.add(s);return s});
let si=0,tick=0,prev=performance.now();const _smFw=new V(),base=extras;
extras=function(){base();const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;const C=window.CAR;if(!C)return;
const rainNow=Math.min(1,skyM.uniforms.rain.value);
SPEC.g=(SPEC.g0||C.g)*(1-.35*rainNow)*(SPEC.tempGrip||1);
_smFw.set(Math.sin(yaw),0,Math.cos(yaw));const sv=vel.dot(_smFw),v=Math.abs(sv),lat=Math.abs(vel.x*_smFw.z-vel.z*_smFw.x),slip=(lat>3.5||(K[' ']&&v>12)||(K.w&&v>1&&v<9))&&!locked;
if(slip&&(tick+=dt)>.035){tick=0;for(const x of[-1,1]){const s=smoke[si=(si+1)%smoke.length];s.position.set(x*.98,.3,-1.55).applyMatrix4(car.matrixWorld);s.userData.vx=-vel.x*.12+(Math.random()-.5)*1.4;s.userData.vy=.85+Math.random()*.45;s.userData.vz=-vel.z*.12+(Math.random()-.5)*1.4;s.life=1;s.visible=true}}
for(const s of smoke)if(s.life>0){s.life-=dt*.9;const u=s.userData;s.position.x+=u.vx*dt;s.position.y+=u.vy*dt;s.position.z+=u.vz*dt;u.vx*=1-dt*1.8;u.vz*=1-dt*1.8;const fade=Math.max(0,s.life);s.scale.setScalar(.6+(1-fade)*3.2);s.material.opacity=fade*(rainNow>.25?.22:.3);if(rainNow>.25)s.material.color.setRGB(.62,.74,.86).multiplyScalar(night.value?.38:.95);else s.material.color.setScalar(night.value?.25:.84);if(s.life<=0)s.visible=false}
};
}
