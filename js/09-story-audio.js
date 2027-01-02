// Engine recordings, per-engine tuning, shift cuts, turbo BOV, tyre scrub, wind, impact FX, and rival audio.
(()=>{
const samples={valkyrie:'valkyrie',f1:'f1-gtr',m4:'m4-gt3',jesko:'jesko',s1:'s1-pikes-peak',s15:'s15-2jz',huayra:'huayra-r'};
const profiles={
  'valkyrie':      {label:'V12 NA',       base:.68, span:.68, fBase:860, fRev:2300, fTh:1400, q:1.05, gain:.115, gainTh:.10},
  'f1-gtr':        {label:'V12 RACE',     base:.66, span:.64, fBase:820, fRev:2150, fTh:1300, q:.95,  gain:.11,  gainTh:.095},
  'm4-gt3':        {label:'GT3 STRAIGHT', base:.62, span:.56, fBase:660, fRev:1750, fTh:1150, q:.8,   gain:.115, gainTh:.10},
  'jesko':         {label:'V8 TWIN-TURBO',base:.64, span:.62, fBase:720, fRev:2050, fTh:1350, q:.9,   gain:.11,  gainTh:.10},
  's1-pikes-peak': {label:'I5 TURBO',     base:.63, span:.58, fBase:690, fRev:1850, fTh:1250, q:.95,  gain:.11,  gainTh:.095},
  's15-2jz':       {label:'I6 2JZ TURBO', base:.60, span:.58, fBase:640, fRev:1800, fTh:1250, q:.9,   gain:.11,  gainTh:.10},
  'huayra-r':      {label:'V12 CORSA',    base:.67, span:.66, fBase:840, fRev:2250, fTh:1380, q:1.0,  gain:.115, gainTh:.10}
};
const sampleFor=c=>samples[c?.snd]||samples.m4;
const profileFor=key=>profiles[key]||profiles['m4-gt3'];
const referenceFor=c=>{
  const key=sampleFor(c),p=profileFor(key);
  const rpm=c?.rpm?` · ${Number(c.rpm).toLocaleString('en-US')} RPM`:'';
  return `ENGINE · ${p.label}${rpm}`;
};
const savedVol=()=>{try{const v=parseFloat(localStorage.getItem('hd-vol'));return Number.isFinite(v)&&v>=0&&v<=1?v:.82}catch(_){return .82}};
let muted=false;try{muted=localStorage.getItem('hd-muted')==='1'}catch(_){}
let ctx=null,master=null,compressor=null,engine=null,rival=null,rivalLoading=false,rivalFailed=false;
let tireGain=null,tireFilter=null,tireSource=null,windGain=null,windFilter=null,windSource=null;
let bovBuf=null,manualPause=false,chosen='m4-gt3',chosenTurbo=false,loadId=0,userVol=savedVol();
let lastGear=0,shiftCutUntil=0,lastThrottle=0,lastRev=0,bovCooldown=0,revTimer=null;
const buffers=new Map(),bufferLoads=new Map();
const safeNum=(v,fb=0)=>Number.isFinite(v)?v:fb;
const setLevel=(param,v,t=.07)=>{if(!ctx||!param)return;param.setTargetAtTime(Math.max(0,safeNum(v,0)),ctx.currentTime,t)};
function syncToggleBtn(){const b=document.getElementById('audio-toggle');if(b){b.textContent=muted?'AUDIO OFF':'AUDIO ON';b.setAttribute('aria-pressed',String(!muted))}}
function makeNoise(smooth=.72){const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;last=last*smooth+w*(1-smooth);d[i]=last}return b}
function init(){
  if(ctx)return;
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  ctx=new C({latencyHint:'interactive'});
  master=ctx.createGain();master.gain.value=muted?0:userVol;
  compressor=ctx.createDynamicsCompressor();
  compressor.threshold.value=-16;compressor.knee.value=18;compressor.ratio.value=3.2;compressor.attack.value=.006;compressor.release.value=.16;
  master.connect(compressor);compressor.connect(ctx.destination);

  // Separate uncorrelated noise buffers eliminate phase comb-filtering between tyre scrub and wind.
  tireSource=ctx.createBufferSource();tireSource.buffer=makeNoise(.64);tireSource.loop=true;
  tireFilter=ctx.createBiquadFilter();tireFilter.type='bandpass';tireFilter.frequency.value=1200;tireFilter.Q.value=.75;
  tireGain=ctx.createGain();tireGain.gain.value=0;
  tireSource.connect(tireFilter);tireFilter.connect(tireGain);tireGain.connect(master);tireSource.start();

  windSource=ctx.createBufferSource();windSource.buffer=makeNoise(.84);windSource.loop=true;
  windFilter=ctx.createBiquadFilter();windFilter.type='lowpass';windFilter.frequency.value=480;
  windGain=ctx.createGain();windGain.gain.value=0;
  windSource.connect(windFilter);windFilter.connect(windGain);windGain.connect(master);windSource.start();

  bovBuf=makeNoise(.35);
}
async function getBuffer(key){
  if(buffers.has(key))return buffers.get(key);
  if(bufferLoads.has(key))return bufferLoads.get(key);
  const pending=(async()=>{
    const res=await fetch(`sounds/engines/${key}.ogg`);
    if(!res.ok)throw new Error(`engine sample unavailable: ${key}`);
    const buffer=await ctx.decodeAudioData(await res.arrayBuffer());
    buffers.set(key,buffer);
    return buffer;
  })();
  bufferLoads.set(key,pending);
  try{return await pending}finally{bufferLoads.delete(key)}
}
async function loadEngine(key){
  init();if(!ctx)return;
  if(engine?.key===key)return;
  const id=++loadId;let buffer;
  try{buffer=await getBuffer(key)}catch(e){console.warn('Could not load engine sample:',key,e);return}
  if(id!==loadId||!ctx||ctx.state==='closed')return;
  const prof=profileFor(key);
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  source.buffer=buffer;source.loop=true;
  // Trim tiny OGG Vorbis encoder padding so loop wraps stay seamless without clicks/pops.
  const padStart=Math.min(.04,buffer.duration*.04),padEnd=Math.max(padStart+.15,buffer.duration-.06);
  source.loopStart=padStart;source.loopEnd=padEnd;
  source.playbackRate.value=prof.base;
  filter.type='lowpass';filter.frequency.value=prof.fBase;filter.Q.value=prof.q;
  gain.gain.value=0;
  source.connect(filter);filter.connect(gain);gain.connect(master);
  source.start(0,padStart);
  const now=ctx.currentTime,old=engine;
  engine={key,source,filter,gain,prof};
  if(!muted)gain.gain.setTargetAtTime(prof.gain,now,.09);
  if(old){old.gain.gain.setTargetAtTime(0,now,.045);setTimeout(()=>{try{if(ctx&&ctx.state!=='closed')old.source.stop()}catch(_){ }},220)}
}
function playTurboBov(strength=1){
  if(!ctx||muted||!bovBuf||ctx.state!=='running')return;
  const now=ctx.currentTime;if(now<bovCooldown)return;bovCooldown=now+.55;
  const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();
  src.buffer=bovBuf;bp.type='bandpass';bp.Q.value=2.4;
  bp.frequency.setValueAtTime(2600,now);bp.frequency.exponentialRampToValueAtTime(920,now+.22);
  g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(Math.min(.075,.045*strength),now+.018);g.gain.exponentialRampToValueAtTime(.0001,now+.24);
  src.connect(bp);bp.connect(g);g.connect(master);src.start(now);src.stop(now+.26);
}
function playShiftPop(){
  if(!ctx||muted||!bovBuf||ctx.state!=='running')return;
  const now=ctx.currentTime;
  const src=ctx.createBufferSource(),lp=ctx.createBiquadFilter(),g=ctx.createGain();
  src.buffer=bovBuf;lp.type='lowpass';lp.frequency.setValueAtTime(420,now);lp.frequency.exponentialRampToValueAtTime(110,now+.11);
  g.gain.setValueAtTime(.09,now);g.gain.exponentialRampToValueAtTime(.0001,now+.12);
  src.connect(lp);lp.connect(g);g.connect(master);src.start(now);src.stop(now+.14);
}
async function startRival(){
  if(!ctx||rival||rivalLoading||rivalFailed)return;
  rivalLoading=true;
  try{
    const buffer=await getBuffer(samples.m4);
    if(!ctx||ctx.state==='closed'||rival)return;
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createStereoPanner();
    source.buffer=buffer;source.loop=true;
    source.loopStart=Math.min(.04,buffer.duration*.04);source.loopEnd=Math.max(.2,buffer.duration-.06);
    source.playbackRate.value=.82;filter.type='lowpass';filter.frequency.value=900;gain.gain.value=0;
    source.connect(filter);filter.connect(gain);gain.connect(pan);pan.connect(master);source.start(0,source.loopStart);
    rival={source,filter,gain,pan};
  }catch(e){rivalFailed=true;console.warn('Could not load rival engine recording:',e)}
  finally{rivalLoading=false}
}
function updateRival({speed=0,distance=100,pan=0}={}){
  if(!ctx||ctx.state==='closed')return;
  if(!rival){startRival();return}
  const t=ctx.currentTime,sp=Math.max(0,safeNum(speed,0)),dist=Math.max(0,safeNum(distance,100)),pn=Math.max(-1,Math.min(1,safeNum(pan,0)));
  const rev=Math.max(.7,Math.min(1.28,.76+sp/220));
  rival.source.playbackRate.setTargetAtTime(rev,t,.16);
  rival.filter.frequency.setTargetAtTime(620+sp*10,t,.2);
  rival.gain.gain.setTargetAtTime(muted?0:Math.max(0,.072*Math.exp(-dist/42)),t,.2);
  rival.pan.pan.setTargetAtTime(pn,t,.2);
}
function start(){
  init();if(!ctx)return null;
  if(!manualPause&&!document.hidden&&ctx.state==='suspended')ctx.resume().catch(()=>{});
  loadEngine(chosen);
  return ctx;
}
function select(car){
  chosen=sampleFor(car);chosenTurbo=!!car?.turbo;
  lastGear=0;
  if(ctx)loadEngine(chosen);
}
function update({speed=0,throttle=0,slip=0,steer=0}={}){
  if(!ctx||!engine||ctx.state==='closed')return;
  const v=Math.max(0,safeNum(speed,0)),th=Math.max(0,Math.min(1,safeNum(throttle,0))),sl=Math.max(0,Math.min(1,safeNum(slip,0)));
  const gear=Math.max(0,Math.min(5,Math.floor(v/17))),rev=Math.max(0,Math.min(1,v/17-gear));
  const t=ctx.currentTime,p=engine.prof;

  // Detect upshift under load for realistic momentary torque-cut + exhaust pop.
  if(gear>lastGear&&v>14&&th>.3){shiftCutUntil=t+.075;playShiftPop()}
  // Turbo blow-off valve chirp when lifting off throttle at high RPM.
  if(chosenTurbo&&lastThrottle>.5&&th<.1&&lastRev>.6&&v>14)playTurboBov(lastRev);
  lastGear=gear;lastThrottle=th;lastRev=rev;

  const cutting=t<shiftCutUntil;
  const rpm=p.base+rev*p.span+th*.14-(cutting?.08:0);
  engine.source.playbackRate.setTargetAtTime(Math.max(.55,Math.min(1.62,rpm)),t,cutting?.025:.055);
  engine.filter.frequency.setTargetAtTime(p.fBase+rev*p.fRev+th*p.fTh,t,.075);
  const engGain=muted?0:((p.gain+th*p.gainTh+Math.min(.025,v*.0006))*(cutting?.48:1));
  setLevel(engine.gain.gain,engGain,cutting?.02:.07);
  const rainAmt=(typeof skyM!=='undefined'&&skyM.uniforms?.rain)?Math.max(0,Math.min(1,skyM.uniforms.rain.value)):0;
  const wetAmt=(typeof fog!=='undefined'&&fog.uniforms?.wet)?Math.max(0,Math.min(1,fog.uniforms.wet.value)):0;
  const wetSpray=Math.min(1,wetAmt*Math.min(1,v/28))*.026+rainAmt*.014;
  setLevel(tireGain.gain,muted?0:Math.min(.06,sl*.034+wetSpray));
  tireFilter.frequency.setTargetAtTime(850+v*10+wetAmt*700,t,.12);
  windFilter.frequency.setTargetAtTime(260+v*13+rainAmt*380,t,.18);
  setLevel(windGain.gain,muted?0:Math.min(.054,v*.00042+rainAmt*.018));
}
async function rev(){
  start();pause(false);
  if(revTimer){clearInterval(revTimer);revTimer=null}
  await loadEngine(chosen);
  let t=0;
  revTimer=setInterval(()=>{
    t+=.045;
    const up=t<.48,rpmSim=up?t*135:Math.max(0,(1-t)*110);
    update({speed:rpmSim,throttle:up?1:0,slip:0,steer:0});
    if(t>=1.0){clearInterval(revTimer);revTimer=null;update({speed:0,throttle:0,slip:0,steer:0})}
  },40);
}
function beep(frequency,duration=.18,type='sine',peak=.045){
  if(!ctx||muted||ctx.state!=='running')return;
  const f=Math.max(30,safeNum(frequency,440)),d=Math.max(.04,Math.min(1.5,safeNum(duration,.18))),p=Math.max(.005,Math.min(.35,safeNum(peak,.045)));
  const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime;
  osc.type=['sine','square','sawtooth','triangle'].includes(type)?type:'sine';
  osc.frequency.setValueAtTime(f,t);
  if(type==='sawtooth'&&f<140)osc.frequency.exponentialRampToValueAtTime(Math.max(24,f*.45),t+d);
  gain.gain.setValueAtTime(p,t);gain.gain.exponentialRampToValueAtTime(.0001,t+d);
  osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+d);
}
function setVolume(v){const nv=Math.max(0,Math.min(1,safeNum(v,.82)));userVol=nv;try{localStorage.setItem('hd-vol',String(nv))}catch(_){}if(master&&!muted)setLevel(master.gain,userVol,.05);return userVol}
function toggleMute(){muted=!muted;try{localStorage.setItem('hd-muted',muted?'1':'0')}catch(_){}syncToggleBtn();if(master)setLevel(master.gain,muted?0:userVol,.05);window.dispatchEvent(new CustomEvent('hd:mute-change',{detail:muted}));return muted}
function pause(on){manualPause=!!on;if(!ctx||ctx.state==='closed')return;if(on){if(revTimer){clearInterval(revTimer);revTimer=null}ctx.suspend().catch(()=>{})}else if(!document.hidden)ctx.resume().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!ctx||ctx.state==='closed')return;if(document.hidden)ctx.suspend().catch(()=>{});else if(!manualPause)ctx.resume().catch(()=>{})});
window.HD_AUDIO={start,select,update,updateRival,rev,beep,setVolume,toggleMute,pause,referenceFor,get context(){return ctx},get output(){return master},get muted(){return muted},get volume(){return userVol}};
window.addEventListener('hd:car-change',e=>select(e.detail));if(window.CAR)select(window.CAR);
syncToggleBtn();
document.getElementById('audio-toggle')?.addEventListener('click',()=>{start();toggleMute()});
})();
