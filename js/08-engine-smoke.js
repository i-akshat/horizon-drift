// Tire smoke and wet-weather grip. Engine audio is handled by HD_AUDIO using the supplied recordings.
{
const puff=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'#fffc');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const smoke=Array.from({length:70},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;s.life=0;scene.add(s);return s});
let si=0,tick=0,prev=performance.now();const base=extras;
extras=function(){base();const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;const C=window.CAR;if(!C)return;
SPEC.g=(SPEC.g0||C.g)*(1-.35*Math.min(1,skyM.uniforms.rain.value))*(SPEC.tempGrip||1);
const fw=new V(Math.sin(yaw),0,Math.cos(yaw)),sv=vel.dot(fw),v=Math.abs(sv),lat=Math.abs(vel.x*fw.z-vel.z*fw.x),slip=(lat>3.5||(K[' ']&&v>12)||(K.w&&v>1&&v<9))&&!locked;
if(slip&&(tick+=dt)>.035){tick=0;for(const x of[-1,1]){const s=smoke[si=(si+1)%smoke.length];s.position.set(x*.98,.3,-1.55).applyMatrix4(car.matrixWorld);s.life=1;s.visible=true}}
for(const s of smoke)if(s.life>0){s.life-=dt*.9;s.position.y+=dt*.9;s.scale.setScalar(.6+(1-s.life)*3);s.material.opacity=Math.max(0,s.life)*.28;s.material.color.setScalar(night.value?.25:.8);if(s.life<=0)s.visible=false}
};
}
