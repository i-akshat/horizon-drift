// ---- Landing, cinematic opening, main menu, settings, accessibility (Spec §§3,8,10,19.10) ----
// Sequences A–F built from the live scene (no video). Camera ownership: this module
// writes cam transforms only while appState is landing/cinematic/menu; drive() owns
// the camera in game. ext7() is called from the loop after ext5 (07-garage.js).
(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function mk(id,html){const e=document.createElement('div');e.id=id;if(html)e.innerHTML=html;document.body.appendChild(e);return e}
const fade=mk('hd-fade'),boot=mk('hd-boot'),title2=mk('hd-title'),menu=mk('hd-menu'),setP=mk('hd-settings'),cred=mk('hd-credits'),dbg=mk('hd-debug'),backB=mk('hd-back');
boot.innerHTML=`<img src="assets/brand/logo.png" alt="Horizon Drift"><div class="hd-tag">THE FACTORY'S FINAL LAP</div>
 <button id="hd-start" data-focus>START EXPERIENCE</button><div class="hd-hint">Sound on recommended · any key skips the opening</div>`;
title2.innerHTML=`<img src="assets/brand/logo.png" alt="Horizon Drift"><div class="hd-tag">THE FACTORY'S FINAL LAP</div>`;
fade.innerHTML=`<button id="hd-skip">SKIP ▸▸</button>`;
menu.innerHTML=`<img src="assets/brand/logo.png" alt="Horizon Drift" class="hd-menu-logo">
 <div class="hd-mbtns">
  <button data-m="continue" id="hd-continue">CONTINUE</button>
  <button data-m="story" data-focus>STORY CAMPAIGN</button>
  <button data-m="free">FREE DRIVE</button>
  <button data-m="garage">GARAGE</button>
  <button data-m="settings">SETTINGS</button>
  <button data-m="credits">CREDITS</button>
 </div><div class="hd-foot">VANGUARD MOTORS · PLANT 4 — PROJECT KESTREL #04 <button data-m="replay" class="hd-link">REPLAY OPENING</button></div>`;
cred.innerHTML=`<img src="assets/brand/logo.png" alt="Horizon Drift" class="hd-menu-logo">
 <p>HORIZON DRIFT — THE FACTORY'S FINAL LAP</p>
 <p>Built with Three.js (r147) on original procedural systems: terrain, town, vehicles, weather, rivals and synthesised audio.</p>
 <p>Music: “The Last Horizon” — supplied for this project. Confirm licensing before any commercial release.</p>
 <p>Typography: Saira Condensed &amp; Inter (Google Fonts). Brand mark: project-supplied artwork (raster master; vector refinement pending per brand handoff).</p>
 <p>All cinematics are real-time 3D. No AI-generated video was used anywhere in this game.</p>
 <button data-m="back" data-focus>BACK</button>`;
backB.innerHTML=`<button data-m="back">▸ BACK TO MENU</button>`;
setP.innerHTML=`<h2>SETTINGS</h2>
 <label>Master volume <input type="range" id="hd-s-master" min="0" max="1.5" step=".05"></label>
 <label>Music volume <input type="range" id="hd-s-music" min="0" max="1.5" step=".05"></label>
 <label>Engine volume <input type="range" id="hd-s-engine" min="0" max="1.5" step=".05"></label>
 <label>Radio/dialogue volume <input type="range" id="hd-s-dialogue" min="0" max="1.5" step=".05"></label>
 <label>Camera shake <input type="range" id="hd-s-shake" min="0" max="1.5" step=".1"></label>
 <label class="hd-check"><input type="checkbox" id="hd-s-muted"> Mute all audio</label>
 <label class="hd-check"><input type="checkbox" id="hd-s-reduced"> Reduced motion (calmer camera, no speed blur/shake)</label>
 <label class="hd-check"><input type="checkbox" id="hd-s-debug"> Developer AI telemetry</label>
 <label>Difficulty <select id="hd-s-diff"><option value="0.92">Fair</option><option value="1">Standard</option><option value="1.06">Expert</option></select></label>
 <label>Graphics quality <select id="hd-s-q"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label>
 <label>Subtitle size <select id="hd-s-sub"><option>15</option><option>18</option><option>22</option><option>26</option></select></label>
 <div class="hd-btns"><button id="hd-full">FULLSCREEN</button><button id="hd-replay2">REPLAY OPENING</button><button id="hd-reset">RESET CAMPAIGN PROGRESS</button></div>
 <button data-m="back" data-focus>BACK</button>
 <div class="hd-note">Settings and campaign progress are stored separately and survive reloads. Story discoveries are never reset by cosmetic choices.</div>`;
menu.hidden=setP.hidden=cred.hidden=dbg.hidden=backB.hidden=true;title2.hidden=true;

let appState='landing',cineT0=0,startedAt=0,last7=performance.now(),gpPrev=[];
const S=HD.settings;
function setTod(target){let g=0;while(typeof tod!='undefined'&&tod!=target&&g++<3){dispatchEvent(new KeyboardEvent('keydown',{key:'t'}));dispatchEvent(new KeyboardEvent('keyup',{key:'t'}))}}
setTod(2); // menu opening at night: factory windows + practicals read best (Sequences A–B)
fade.style.opacity='.97';

function startCinematic(){
 appState='cinematic';cineT0=performance.now();setTod(2);
 boot.hidden=true;menu.hidden=true;setP.hidden=true;cred.hidden=true;backB.hidden=true;title2.hidden=true;
 fade.hidden=false;fade.style.opacity=S.reducedMotion?'0':'.97';fade.style.pointerEvents='auto';
 if(HD.audio){HD.audio.init();HD.audio.setState('menu')}
}
function enterMenu(){
 appState='menu';fade.style.opacity='0';fade.style.pointerEvents='none';title2.hidden=true;
 menu.hidden=false;setP.hidden=true;cred.hidden=true;backB.hidden=true;
 const c=mkContinue();if(HD.audio)HD.audio.setState('menu');
 const f=menu.querySelector('[data-focus]');if(f)f.focus();
}
function mkContinue(){const b=document.getElementById('hd-continue');const has=HD.campaign&&HD.campaign.hasSave();
 b.disabled=!has;b.title=has?'':'No saved campaign yet — start Story Campaign first';return b}
function toGame(){
 appState='game';menu.hidden=true;setP.hidden=true;cred.hidden=true;boot.hidden=true;backB.hidden=true;
 fade.style.opacity='0';fade.style.pointerEvents='none';title2.hidden=true;
}
function startExperience(){
 if(appState!='landing')return;startedAt=performance.now();
 if(HD.audio)HD.audio.init();startCinematic();
}
document.getElementById('hd-start').addEventListener('click',startExperience);
function skipCine(){if(appState=='cinematic'&&performance.now()-startedAt>700)enterMenu()}
const skipH=e=>{if(e.target.id=='hd-skip'||e.target==fade)skipCine()};
fade.addEventListener('pointerdown',skipH);fade.addEventListener('click',skipH);
addEventListener('keydown',e=>{
 if(appState=='landing'&&(e.key=='Enter'||e.key==' ')){startExperience();return}
 if(appState=='cinematic'&&performance.now()-startedAt>700&&!e.metaKey&&!e.ctrlKey&&!e.altKey)skipCine();
});
function showPanel(which){ // which: menu|settings|credits|garage
 menu.hidden=which!='menu';setP.hidden=which!='settings';cred.hidden=which!='credits';
 backB.hidden=which!='garage';
 if(which=='settings')syncSettingsUI();
 if(which=='credits'&&HD.audio)HD.audio.setState('garage');
 const p=which=='settings'?setP:which=='credits'?cred:menu;const f=p.querySelector('[data-focus]');if(f)f.focus();
}
function syncSettingsUI(){
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v};
 set('hd-s-master',S.master);set('hd-s-music',S.music);set('hd-s-engine',S.engine);set('hd-s-dialogue',S.dialogue);set('hd-s-shake',S.shake);
 document.getElementById('hd-s-muted').checked=!!S.muted;
 document.getElementById('hd-s-reduced').checked=!!S.reducedMotion;
 document.getElementById('hd-s-debug').checked=!!S.debugAI;
 document.getElementById('hd-s-diff').value=String(S.difficulty);
 document.getElementById('hd-s-q').value=S.quality;
 document.getElementById('hd-s-sub').value=String(S.subtitleSize);
}
function bind(id,fn){const e=document.getElementById(id);if(e)e.addEventListener('input',e2=>fn(e2.target))}
bind('hd-s-master',t=>HD.saveSettings({master:+t.value}));
bind('hd-s-music',t=>HD.saveSettings({music:+t.value}));
bind('hd-s-engine',t=>HD.saveSettings({engine:+t.value}));
bind('hd-s-dialogue',t=>HD.saveSettings({dialogue:+t.value}));
bind('hd-s-shake',t=>HD.saveSettings({shake:+t.value}));
document.getElementById('hd-s-muted').addEventListener('change',e=>HD.saveSettings({muted:e.target.checked}));
document.getElementById('hd-s-reduced').addEventListener('change',e=>HD.saveSettings({reducedMotion:e.target.checked}));
document.getElementById('hd-s-debug').addEventListener('change',e=>{HD.saveSettings({debugAI:e.target.checked});dbg.hidden=!e.target.checked});
document.getElementById('hd-s-diff').addEventListener('change',e=>{HD.saveSettings({difficulty:+e.target.value});
 if(HD.campaign)HD.campaign.applyProfilesNow&&HD.campaign.applyProfilesNow()});
document.getElementById('hd-s-q').addEventListener('change',e=>HD.saveSettings({quality:e.target.value}));
document.getElementById('hd-s-sub').addEventListener('change',e=>{HD.saveSettings({subtitleSize:+e.target.value});document.documentElement.style.setProperty('--hd-sub-size',e.target.value+'px')});
document.getElementById('hd-full').addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})});
document.getElementById('hd-reset').addEventListener('click',()=>{
 if(confirm('Reset ALL campaign progress, choices and endings? Settings and best lap are kept.')){
  HD.campaign.resetProgress();syncSettingsUI();alert('Campaign progress reset.')}});
document.getElementById('hd-replay2').addEventListener('click',()=>startCinematic());
document.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{
 const a=b.dataset.m;
 if(a=='continue'||a=='story'){toGame();HD.campaign.startStory()}
 else if(a=='free'){toGame();setTod(0);const r=skyM.uniforms.rain.value>.5;if(r){dispatchEvent(new KeyboardEvent('keydown',{key:'v'}));dispatchEvent(new KeyboardEvent('keyup',{key:'v'}))}HD.campaign.setFreeTracking(true);restart()}
 else if(a=='garage'){document.getElementById('gbtn').click();appState='garage';showPanel('garage');if(HD.audio)HD.audio.setState('garage')}
 else if(a=='settings')showPanel('settings');
 else if(a=='credits')showPanel('credits');
 else if(a=='replay')startCinematic();
 else if(a=='back'){const g=document.getElementById('garage');if(appState=='garage'&&g&&!g.hidden)document.getElementById('gbtn').click();appState='menu';showPanel('menu');if(HD.audio)HD.audio.setState('menu')}
}));
document.documentElement.style.setProperty('--hd-sub-size',(S.subtitleSize||18)+'px');
if(S.debugAI){HD.settings.debugAI=true;dbg.hidden=false}

/* ---------- world dressing: Plant 4 sign + Bay 7 (Spec §§5,19.5 environmental storytelling) ---------- */
(()=>{try{
 const signTex=paintTex(1024,160,g=>{g.fillStyle='#14181d';g.fillRect(0,0,1024,160);g.fillStyle='#d71920';g.fillRect(0,132,1024,10);
  g.fillStyle='#e8e9ea';g.font='700 62px sans-serif';g.textAlign='center';g.fillText('VANGUARD MOTORS — PLANT 4',512,72);
  g.fillStyle='#9aa3ad';g.font='28px sans-serif';g.fillText('PROJECT KESTREL · FINAL EVALUATION',512,112)});
 const sx=TX-92,sz=TZ,sy=height(sx,sz);
 const sign=new T.Mesh(new T.PlaneGeometry(30,4.7),new T.MeshStandardMaterial({map:signTex,roughness:.7,metalness:.3}));
 sign.position.set(sx,sy+7.5,sz);sign.rotation.y=-Math.PI/2;scene.add(sign);
 for(const dz of[-11,11]){const pole=new T.Mesh(new T.CylinderGeometry(.18,.22,7.5,8),std(0x2a2f36,.8,.4));pole.position.set(sx,sy+3.75,sz+dz);scene.add(pole)}
 const p0=pts[16],n0=pts[17],d0=n0.clone().sub(p0).normalize(),bx=p0.x+d0.z*15,bz=p0.z-d0.x*15,by=height(bx,bz),grp=new T.Group();grp.position.set(bx,by,bz);grp.rotation.y=Math.atan2(d0.x,d0.z);scene.add(grp);
 const steel=std(0x394048,.7,.45),red=std(0x8c161a,.4,.5),dark=std(0x17191c,.5,.6);
 const add=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;grp.add(o);return o};
 add(new T.BoxGeometry(4.4,.12,1.2),steel,0,.95,0);for(const x of[-2,2])add(new T.BoxGeometry(.12,.9,1),dark,x,.45,0);
 add(new T.BoxGeometry(1.1,1.7,.7),red,-3.1,.85,.2);add(new T.BoxGeometry(1.1,1.7,.7),steel,3.1,.85,-.2);
 for(let i=0;i<3;i++){const tyre=add(new T.TorusGeometry(.42,.16,10,20).rotateX(Math.PI/2),dark,2.2,.18+i*.34,1.3)}
 const lampHead=add(new T.BoxGeometry(.7,.25,.3),glow(3.2,2.6,1.6),0,4.4,0);
 add(new T.CylinderGeometry(.07,.09,4.4,8),steel,0,2.2,-.5);
 const lamp2=add(new T.BoxGeometry(.7,.25,.3),glow(2.6,2.2,1.4),-4,3.4,1.6);
 add(new T.CylinderGeometry(.07,.09,3.4,8),steel,-4,1.7,1.6);
}catch(err){console.warn('[HD] world dressing failed',err)}})();

/* ---------- gamepad (Spec §19.10: centralized, hot-plug safe, focus-loss safe) ---------- */
function pollPad(){
 let gp=null;try{const gs=navigator.getGamepads?navigator.getGamepads():[];for(const g of gs)if(g&&g.connected){gp=g;break}}catch(_){}
 if(!gp)return;
 const dz=.18,ax=gp.axes[0]||0,btn=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),val=i=>gp.buttons[i]?gp.buttons[i].value:0;
 K.a=ax<-dz;K.d=ax>dz;K.w=btn(7)||val(7)>.3;K.s=btn(6)||val(6)>.3;K[' ']=btn(0);K.shift=btn(2)||btn(5);
 if(btn(3)&&!gpPrev[3])key('c',true),key('c',false);
 if(btn(9)&&!gpPrev[9])dispatchEvent(new KeyboardEvent('keydown',{key:'p'}));
 gpPrev=gp.buttons.map(b=>b.pressed);
}

/* ---------- cinematic camera shots (Sequences A–D) + menu orbit ---------- */
const camTmp=new T.Vector3(),lookTmp=new T.Vector3();
function cineFrame(now){
 const rm=S.reducedMotion;
 let t=(now-cineT0)/1000*(rm?.5:1);
 const gy=(x,z)=>height(x,z);
 if(t<4){ // A darkness → B Plant 4 wide (factory = WFC town at TX,TZ)
  fade.style.opacity=String(rm?.55:.97-t*.1);
  const f=clamp(t/4,0,1);cam.position.set(TX-150+f*55,gy(TX,TZ)+16+f*4,TZ+110-f*45);cam.lookAt(TX,gy(TX,TZ)+10,TZ);
 }else if(t<9){ // B plant push-in
  const f=clamp((t-4)/5,0,1);cam.position.set(TX-95+f*40,gy(TX,TZ)+11-f*3,TZ+65-f*35);cam.lookAt(TX,gy(TX,TZ)+9,TZ);
 }else if(t<15){ // C machine awakens: low hero orbit on the actual car
  const an=rm?2.4:1.1+(t-9)*.22,r=rm?8:7.6;
  cam.position.set(pos.x+Math.sin(an)*r,pos.y+1.5,pos.z+Math.cos(an)*r);cam.lookAt(pos.x,pos.y+.8,pos.z);
 }else if(t<20){ // D the road
  const k=Math.floor(20+(t-15)*4)%600,p=pts[k],q=pts[(k+24)%600];
  cam.position.set(p.x+14,p.y+17,p.z+8);cam.lookAt(q.x,q.y+1,q.z);
 }else if(t<23){ // E title over the road
  title2.hidden=false;const k=42,p=pts[k],q=pts[(k+24)%600];
  cam.position.set(p.x+12,p.y+15,p.z+7);cam.lookAt(q.x,q.y+1,q.z);
 }else{enterMenu();return}
 cam.fov=rm?55:50;cam.updateProjectionMatrix();cam.updateMatrixWorld();
}
function menuOrbit(now){
 const an=now*.00008; // slow orbit, world visible behind UI
 cam.position.set(pos.x+Math.sin(an)*9,pos.y+2.3,pos.z+Math.cos(an)*9);
 cam.lookAt(pos.x,pos.y+.9,pos.z);cam.fov=55;cam.updateProjectionMatrix();cam.updateMatrixWorld();
}

/* ---------- per-frame entry: loop calls EXT7() after ext5 ---------- */
let lastT=performance.now();
function ext7(){
 const now=performance.now();const dt=clamp((now-lastT)/1000,.0005,.05);lastT=now;
 if(HD.audio)HD.audio.engineFrame();
 if(appState=='game'){
  pollPad();
  if(HD.campaign)HD.campaign.frame(dt);
  if(S.reducedMotion){try{shake=0;comp.uniforms.spd.value=0}catch(_){}}
  else if(S.shake!=1){try{shake=Math.min(1,shake*S.shake)}catch(_){}}
 }else{
  try{locked=true}catch(_){}
  if(appState=='cinematic')cineFrame(now);
  else if(appState=='menu'||appState=='garage'||appState=='landing')menuOrbit(now);
  if(HD.campaign)HD.campaign.frame(dt);
 }
 if(S.debugAI&&!dbg.hidden){
  dbg.innerHTML=rivals.map((c,i)=>{const st=c.v>c.top*.92?'accel':c.v<c.top*.55?'braking/corner':'cruise';
   return `[${i}] targ ${c.top.toFixed(0)} m/s ·.depth ${c.v.toFixed(0)} · ${st} · prog ${c.i.toFixed(0)}`}).join('<br>');
 }
}
window.EXT7=ext7;
window.HD.menu={
 toGame(){toGame()},
 showMenu(){appState='menu';for(const k in K)K[k]=false;try{vel.set(0,0,0);locked=true}catch(_){}
  boot.hidden=true;title2.hidden=true;fade.style.opacity='0';fade.style.pointerEvents='none';
  if(HD.audio)HD.audio.setState('menu');showPanel('menu')},
 showCredits(){appState='menu';showPanel('credits')},
 get state(){return appState},
};
boot.querySelector('#hd-start').focus();
})();
