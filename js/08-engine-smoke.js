// per-car engine voices, tyre smoke, wet-road grip (wraps extras, leaves the other files alone)
{const puff=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'#fffc');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const smoke=Array.from({length:70},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;s.life=0;scene.add(s);return s});
let si2=0,tick=0,fx=null,wasGas=false,lastGear=0;
function setup(){const c=au.c,w=c.createOscillator(),wg=c.createGain();w.type='sine';wg.gain.value=0;w.connect(wg);wg.connect(c.destination);w.start();
const n=c.createBuffer(1,c.sampleRate/2,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;fx={w,wg,n,waves:{},cyl:0}}
// harmonic mix by cylinder count: fewer cylinders = rougher low orders, more = smoother highs
const MIX={3:[1,.9,.3,.5,.1,.2],4:[1,.7,.5,.2,.2],6:[1,.5,.6,.3,.25,.15],8:[1,.9,.35,.55,.2,.3,.1],10:[.7,1,.7,.4,.45,.2,.2],12:[.6,1,.5,.75,.35,.45,.2,.25],16:[1,.6,.7,.3,.4,.15,.25,.1]};
function burst(freq,dur,vol,delay=0){const c=au.c,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+delay;s.buffer=fx.n;f.type='bandpass';f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+dur)}
const base=extras;let prev=performance.now();
extras=function(){base();const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;const C=window.CAR;if(!C)return;
SPEC.g=C.g*(1-.35*Math.min(1,skyM.uniforms.rain.value));
const fw=new V(Math.sin(yaw),0,Math.cos(yaw)),sv=vel.dot(fw),v=Math.abs(sv),lat=Math.abs(vel.x*fw.z-vel.z*fw.x),slip=(lat>3.5||(K[' ']&&v>12)||(K.w&&v>1&&v<9))&&!locked;
if(slip&&(tick+=dt)>.035){tick=0;for(const x of[-1,1]){const s=smoke[si2=(si2+1)%smoke.length];s.position.set(x*.98,.3,-1.55).applyMatrix4(car.matrixWorld);s.life=1;s.visible=true}}
for(const s of smoke)if(s.life>0){s.life-=dt*.9;s.position.y+=dt*.9;s.scale.setScalar(.6+(1-s.life)*3);s.material.opacity=Math.max(0,s.life)*.28;s.material.color.setScalar(night.value?.25:.8);if(s.life<=0)s.visible=false}
if(!au)return;if(!fx)setup();const c=au.c,t=c.currentTime,gear=Math.min(6,v/(C.t/6.2)|0),rev=Math.min(1,v/(C.t/6.2)-gear),rpm=1100+(C.rpm-1100)*(gear?.45+.55*rev:(K.w?Math.max(.25,rev):rev)),fq=rpm/60*C.cyl/2;
if(fx.cyl!==C.cyl){fx.cyl=C.cyl;const m=MIX[C.cyl],im=new Float32Array(m.length+1);m.forEach((a,i)=>im[i+1]=a);au.os[0].setPeriodicWave(fx.waves[C.cyl]||=c.createPeriodicWave(new Float32Array(m.length+1),im))}
au.os[0].frequency.setTargetAtTime(fq,t,.04);au.os[1].frequency.setTargetAtTime(fq*(C.cyl==8?.25:.5),t,.04);au.lp.frequency.setTargetAtTime(350+fq*(K.w?6:2.5),t,.05);
au.gain.gain.value=mute||paused?0:K.w?.09:.045;
fx.w.frequency.setTargetAtTime(1800+rpm*.55,t,.1);fx.wg.gain.setTargetAtTime(!mute&&!paused&&C.turbo&&K.w&&v>8?.012:0,t,.2);
if(!mute&&!paused){if(wasGas&&!K.w&&rpm>C.rpm*.6){if(C.turbo)burst(2600,.35,.12);else for(let i=0;i<5;i++)burst(500+Math.random()*900,.05,.22,i*.07+Math.random()*.04)}if(gear>lastGear&&K.w)burst(220,.09,.25)}
wasGas=!!K.w;lastGear=gear}}
