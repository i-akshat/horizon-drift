// ---- Story audio: The Last Horizon soundtrack, mix states, settings (Spec §4, §19.9) ----
// Extends the existing Web Audio engine (au, created on first gesture in 05) with a
// dedicated music path. The composition is played through an <audio> element so it
// also works from file:// (no WebAudio-graph CORS taint); volume states are automated.
(()=>{
const DEF={version:1,master:.9,music:.8,engine:1,dialogue:1,muted:false,quality:'high',reducedMotion:false,shake:1,subtitleSize:18,difficulty:1};
let S={...DEF};
try{const raw=JSON.parse(localStorage.getItem('hd-settings-v1')||'null');
 if(raw&&raw.version==1){S={...DEF,...raw};
  for(const k of['master','music','engine','dialogue','shake'])S[k]=Math.min(1.5,Math.max(0,+S[k]||DEF[k]));
  if(!['high','medium','low'].includes(S.quality))S.quality='high';
  S.subtitleSize=[15,18,22,26].includes(+S.subtitleSize)?+S.subtitleSize:18;
  S.difficulty=[.92,1,1.06].includes(+S.difficulty)?+S.difficulty:1}}catch(_){}
if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!localStorage.getItem('hd-settings-v1'))S.reducedMotion=true;

const FACTOR={menu:.9,garage:.7,story:.62,dialogue:.3,race:0,results:.55,paused:0,replay:.4};
let el=null,state='menu',duckF=1,ready=false,failed=false,wantPlay=false;
function save(){try{localStorage.setItem('hd-settings-v1',JSON.stringify(S))}catch(_){}}
function targetVol(){if(!el)return 0;if(S.muted)return 0;return FACTOR[state]??0*1}
function effVol(){if(!el)return 0;const base=S.muted?0:(FACTOR[state]??0);return Math.min(1,S.master*S.music*base*duckF)}
function init(){
 if(el||failed)return;
 el=new Audio('sounds/music/the-last-horizon.mp3');el.preload='auto';el.loop=false;
 el.addEventListener('error',()=>{failed=true;console.warn('[HD] Soundtrack unavailable, continuing silently')});
 // The file resolves with a fade-out: restart deliberately after a short breath (Spec §4 loop strategy).
 el.addEventListener('ended',()=>{if(state=='race')return;setTimeout(()=>{if(el&&state!='race'&&!getPaused()){el.currentTime=0;el.play().catch(()=>{})}},1200)});
 ready=true;
}
function getPaused(){try{return !!paused}catch(_){return false}}
let timer=setInterval(()=>{
 if(!el)return;
 const p=getPaused();
 if(p){if(!el.paused)el.pause()}
 else if(wantPlay&&state!='race'&&el.paused&&!S.muted){el.play().catch(()=>{})}
 else if(state=='race'&&!el.paused){/* fade first, pause when silent (below) */}
 const tv=effVol(),nv=el.volume+(tv-el.volume)*.35;
 el.volume=Math.max(0,Math.min(1,nv));
 if(state=='race'&&tv==0&&el.volume<.02&&!el.paused)el.pause();
},120);
const gesture=()=>{init();wantPlay=true;if(el&&!getPaused()&&state!='race')el.play().catch(()=>{})};
addEventListener('pointerdown',gesture,{once:false});
addEventListener('keydown',gesture);

function applyQuality(){
 const pr=S.quality=='high'?Math.min(devicePixelRatio,1.75):S.quality=='medium'?1.25:.8;
 try{R.setPixelRatio(pr);size()}catch(_){}
 const sz=S.quality=='high'?4096:S.quality=='medium'?2048:1024;
 try{if(sun.shadow.mapSize.x!=sz){sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}catch(_){}
 try{fog.uniforms.hq.value=S.quality=='low'?0:1}catch(_){}
}
function blip(fq=660,dur=.07,vol=.05,type='sine'){
 if(!au||S.muted)return;try{const c=au.c,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
 o.type=type;o.frequency.value=fq;g.gain.setValueAtTime(vol*S.dialogue*S.master,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.02)}catch(_){}}
window.HD=window.HD||{};
HD.settings=S;
HD.saveSettings=s=>{Object.assign(S,s);save();syncMute();applyQuality()};
HD.applyQuality=applyQuality;
HD.audio={
 init,blip,
 setState(s){state=s;if(s=='race')wantPlay=false;else wantPlay=true;
  if(el&&s!='race'&&!getPaused())el.play().catch(()=>{})},
 getState:()=>state,
 duck(f){duckF=f},
 available:()=>!failed,
 now:()=>el?el.currentTime:0,
 // Called every frame from ext7 (after engine-smoke set absolute gains): post-scale engine bus.
 engineFrame(){try{if(typeof mute!='undefined')mute=!!S.muted}catch(_){}
  try{if(au&&au.gain)au.gain.gain.value*=S.engine*(S.muted?0:S.master)}catch(_){}}
};
syncMuteSafe();
function syncMute(){try{mute=!!S.muted}catch(_){}}
function syncMuteSafe(){syncMute()}
applyQuality();
})();
