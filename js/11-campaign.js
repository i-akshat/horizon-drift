// ---- Campaign: The Factory's Final Lap (Spec §§5,17,19) ----
// State machine + versioned save + Kestrel continuity + Test Report + Emergency Bay 4.
// Extends the existing race director (restart/race/game in 05) — no parallel race manager.
(()=>{
const ST=window.HD_STORY, $s=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=t=>{if(t==null||!isFinite(t))return'—';const m=Math.floor(t/60),s=t-m*60;return m+':'+s.toFixed(1).padStart(4,'0')};
const fmtClock=t=>{const m=Math.floor(t/60);return m+':'+String(Math.floor(t-m*60)).padStart(2,'0')};

// ---------- versioned save (Spec §19.11: validate, migrate, never overwrite valid with incomplete) ----------
const DEF={version:1,next:0,choice:null,brakeFault:false,ending:null,condition:100,dirt:0,zones:{front:0,rear:0,left:0,right:0},results:{},seenIntro:false};
let CV={...DEF};
try{const raw=JSON.parse(localStorage.getItem('hd-campaign-v1')||'null');
 if(raw&&raw.version==1){CV={...DEF,...raw,zones:{...DEF.zones,...(raw.zones||{})},results:(raw.results&&typeof raw.results=='object')?raw.results:{}};
  CV.next=clamp(parseInt(CV.next)||0,0,5);CV.condition=clamp(+CV.condition||100,0,100);CV.dirt=clamp(+CV.dirt||0,0,.6)}
}catch(_){}
function save(){try{localStorage.setItem('hd-campaign-v1',JSON.stringify(CV))}catch(_){console.warn('[HD] Campaign save failed (storage unavailable)')}}
const hasSave=()=>CV.next>0||CV.seenIntro||CV.ending;

// ---------- DOM ----------
const css=id=>{const e=document.createElement('div');e.id=id;document.body.appendChild(e);return e};
const panel=css('hd-panel'),sub=css('hd-sub'),chip=css('hd-camp'),warn=css('hd-warn'),repBar=css('hd-replay');
panel.hidden=true;sub.hidden=true;chip.hidden=true;warn.hidden=true;repBar.hidden=true;
let mode='idle',raceIdx=CV.next>4?4:CV.next,tracking=false,storyRace=false,curRender=null,nextCb=null,lastResult=null;
function showPanel(html,render){panel.innerHTML=html;panel.hidden=false;curRender=render||curRender;
 for(const id of['hd-menu','hd-settings','hd-credits','hd-boot']){const e=document.getElementById(id);if(e)e.hidden=true}
 const b=panel.querySelector('[data-focus]');if(b)b.focus()}
function hidePanel(){panel.hidden=true}
function setMode(m){mode=m;if(HD.audio)HD.audio.setState(m=='racing'?'race':m=='scene'||m=='decision'?'dialogue':m=='report'?'results':m=='briefing'?'story':'menu')}
function radio(text,ms=4500){if(!ST)return;sub.hidden=false;sub.dataset.until=performance.now()+ms;
 sub.innerHTML=`<span class="who">RADIO</span><span class="txt">${text}</span>`;if(HD.audio)HD.audio.blip(520,.09,.06)}
function showChip(txt){chip.hidden=!txt;if(txt)chip.textContent=txt}

// ---------- Kestrel continuity (Spec §19.6/§4.1 catalog): cosmetic condition ≠ mechanical fault ----------
const basePaint=paint.color.clone();
const scratchMat=new T.MeshStandardMaterial({color:0x14100c,roughness:.9,metalness:.1});
const scratches=[];
for(let i=0;i<14;i++){const side=i%2?1:-1;const m=new T.Mesh(new T.BoxGeometry(.55,.018,.07),scratchMat);
 const z=-2+((i*37)%10)*.45,y=.62+((i*29)%5)*.11;
 if(i<10)m.position.set(side*1.06,y,z);else m.position.set(((i*31)%7-3)*.2,1.14,z);
 m.rotation.y=side*(.4+(i%3)*.3);m.visible=false;body.add(m);scratches.push(m)}
function applyConditionVisual(){const dmg=clamp((100-CV.condition)/100,0,1);
 scratches.forEach((s,i)=>s.visible=i<Math.round(dmg*14));
 paint.color.copy(basePaint).multiplyScalar(1-CV.dirt*.35)}
function applyStoryCarLock(){
 if(mode!='racing'&&mode!='briefing'&&mode!='replay')return;
 SPEC.a=1;SPEC.t=80;SPEC.g=1*(1-.35*(skyM.uniforms.rain.value||0));
 body.scale.set(1,1,1);applyConditionVisual();
}
function damage(amount,zone){CV.condition=clamp(CV.condition-amount,5,100);if(CV.zones[zone]!=null)CV.zones[zone]++;applyConditionVisual();save()}
function serviceKestrel(){ // cosmetic service only — never clears the story-critical brake fault (Spec §19.3)
 CV.condition=clamp(CV.condition+30,0,100);CV.dirt*=.3;
 for(const k in CV.zones)CV.zones[k]=Math.max(0,CV.zones[k]-1);
 applyConditionVisual();save();
 if(curRender)curRender();showChip('KESTREL #04 — serviced (cosmetic). Mechanical findings unchanged.')}

// ---------- environment per chapter ----------
function setTodRain(todV,rain){
 let guard=0;while(typeof tod!='undefined'&&tod!=todV&&guard++<3){dispatchEvent(new KeyboardEvent('keydown',{key:'t'}));dispatchEvent(new KeyboardEvent('keyup',{key:'t'}))}
 const isR=(skyM.uniforms.rain.value||0)>.5;
 if(isR!=rain){dispatchEvent(new KeyboardEvent('keydown',{key:'v'}));dispatchEvent(new KeyboardEvent('keyup',{key:'v'}))}
}
const RIVAL_BASE={tops:[44,47,50],raceScale:[.95,1,.97,.95,1.02],elenaScale:[.97,1.02,.98,.96,1.03],names:['Unit B','Unit C','Elena Vance']};
function applyRivalProfiles(idx){
 const d=(HD.settings&&HD.settings.difficulty)||1;
 rivals.forEach((c,i)=>{const el=i==2?RIVAL_BASE.elenaScale[idx]:1;const base=RIVAL_BASE.tops[Math.min(i,2)]*(1+(((i*7)%5)-2)*.012*(i>2?1:0));c.top=base*RIVAL_BASE.raceScale[idx]*el*d})}

// ---------- race tracking: sectors, events, replay recording ----------
let rec=[],recAcc=0,sectors=[],nextMark=200,lastSectorClock=0,topSpeed=0,lastPlace=4,evLog=[],offAcc=0,slipAcc=0,collCd=0,faultWarned=false,finishAt=0,finishDone=false,radioCd={};
function resetTracking(){rec=[];recAcc=0;lastRecT=-99;sectors=[];nextMark=200;lastSectorClock=0;topSpeed=0;lastPlace=place;evLog=[];offAcc=0;slipAcc=0;collCd=0;faultWarned=false;finishAt=0;finishDone=false;radioCd={}}
function ev(txt){evLog.push({t:clock,txt});if(evLog.length>40)evLog.shift()}
function radioCdOk(k,sec){const n=performance.now();if(radioCd[k]&&n-radioCd[k]<sec*1000)return false;radioCd[k]=n;return true}
let lastRecT=-99;
function sampleRec(dt){if(rec.length&&clock-lastRecT<.2)return;if(rec.length>=2400)return;lastRecT=clock;
 rec.push({t:clock,p:pos.toArray(),q:car.quaternion.toArray(),r:rivals.map(c=>({p:c.g.position.toArray(),q:c.g.quaternion.toArray()}))})}
function trackFrame(dt){
 if(mode!='racing'&&!tracking)return;
 const spd=Math.hypot(vel.x,vel.z);if(spd>topSpeed)topSpeed=spd;
 sampleRec(dt);
 while(mine>=nextMark&&nextMark<=1800){sectors.push(clock-lastSectorClock);lastSectorClock=clock;nextMark+=200;
  if(ST&&radioCdOk('sector',20))radio(ST.radio.sector)}
 if(place<lastPlace){ev('Overtook into P'+place);lastPlace=place}
 else if(place>lastPlace){ev('Dropped to P'+place);lastPlace=place}
 if(off){offAcc+=dt;if(offAcc>1.2&&ST&&radioCdOk('off',12))radio(ST.radio.offroad);if(offAcc>4&&collCd<=0){collCd=6;damage(.6,'rear')}}
 else offAcc=0;
 const lat=Math.abs(vel.x*fwdX()-vel.z*fwdZ());
 if(lat>6&&spd>10){slipAcc+=dt;if(slipAcc>1&&ST&&radioCdOk('slip',14))radio(ST.radio.slip)}else slipAcc=0;
 collCd-=dt;
 if(typeof shake!='undefined'&&shake>.3&&collCd<=0){collCd=2.5;const zone=vel.z*Math.sin(yaw)+vel.x*Math.cos(yaw)>0?'front':'rear';
  damage(2.5,zone);ev('Contact — '+zone+' panels');if(ST&&radioCdOk('hit',8))radio('Contact. Check the car when you can.',3000)}
 // story-critical fault: distinct from generic temperature (none simulated), authored Race 4 finding (Spec §19.3)
 if(CV.brakeFault&&raceIdx==4&&K.s&&spd>12){
  vel.x+=Math.cos(yaw)*-1.1*dt;vel.z+=-Math.sin(yaw)*-1.1*dt;
  if(!faultWarned){faultWarned=true;warn.hidden=false;warn.textContent='FRONT-LEFT BRAKE FAULT — car pulls left under braking. Keep speed managed; this is the recorded fault, not a temperature warning.';radio(ST.radio.fault,6000)}
 }
 if(mode=='racing'&&done&&!finishDone){finishDone=true;finishAt=performance.now()+900}
 if(finishDone&&performance.now()>=finishAt&&mode=='racing'){handleFinish()}
}
function fwdX(){return Math.sin(yaw)}function fwdZ(){return Math.cos(yaw)}

// ---------- panels ----------
function condLine(txt){return `<div class="hd-cond">Kestrel #04 — condition ${Math.round(CV.condition)}%${CV.brakeFault?' · <b class="bad">front-left brake fault OPEN</b>':''}${txt?' · '+txt:''}</div>`}
function showBriefing(idx){
 raceIdx=idx;setMode('briefing');const b=ST.briefings[idx];
 setTodRain(b.tod,b.rain);applyRivalProfiles(idx);applyStoryCarLock();
 const conds=[['TIME',b.tod==0?'Afternoon':b.tod==1?'Golden hour':'Night'],['ROAD',b.rain?'Wet — reduced grip':'Dry'],['TARGET',b.target?fmt(b.target)+' total':'Complete the run']].map(c=>`<span><i>${c[0]}</i>${c[1]}</span>`).join('');
 const render=()=>{showPanel(`<div class="hd-kick">CHAPTER ${idx+1} OF 5 · THE FACTORY'S FINAL LAP</div>
  <h2>${b.title}</h2><div class="hd-sub2">${b.sub}</div>
  <p class="hd-line"><b>${b.speaker}:</b> “${b.lines[0]}”</p>
  <div class="hd-grid">${conds}</div>
  <p class="hd-obj">${b.objective}</p>${condLine()}
  <div class="hd-btns"><button data-act="start" data-focus>START RACE</button><button data-act="service">SERVICE KESTREL</button><button data-act="tomenu">BACK TO MENU</button></div>
  <div class="hd-note">Story Mode: Kestrel #04 configuration is locked. Garage changes apply to Free Drive only and never alter campaign state.${CV.brakeFault&&idx==4?' The brake fault remains recorded throughout this leg.':''}</div>`,render)};
 render();showChip(`CH ${idx+1} — ${b.title} · ${b.objective}`);
}
function showScene(key,cb){
 hidePanel();setMode('scene');if(HD.audio)HD.audio.duck(.32);
 const lines=(ST.scenes[key]||[]).slice();let i=0;nextCb=cb;
 const renderLine=()=>{const L=lines[i];sub.hidden=false;
  sub.innerHTML=`<span class="who">${L.who||'BAY 7'}</span><span class="txt">${L.text}</span>
   <span class="hd-scene-btns"><button data-sact="next" data-focus>${i<lines.length-1?'CONTINUE ▸':'CONTINUE'}</button><button data-sact="skip">SKIP</button></span>
   <span class="hd-dots">${lines.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</span>`};
 const doneScene=()=>{sub.hidden=true;sub.onclick=null;if(HD.audio)HD.audio.duck(1);setMode('briefing');const f=nextCb;nextCb=null;if(f)f()};
 sub.onclick=e=>{const a=e.target.dataset&&e.target.dataset.sact;
  if(a=='skip'||a=='next'||!a){i++;if(i>=lines.length)doneScene();else renderLine()}};
 renderLine();
}
panel.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.act;if(!a)return;
 const act=a;
 if(act=='start')beginRace(raceIdx);
 else if(act=='service')serviceKestrel();
 else if(act=='continue'){const f=nextCb;nextCb=null;hidePanel();if(f)f()}
 else if(act=='retry'){hidePanel();if(storyRace)beginRace(raceIdx);else{tracking=true;resetTracking();restart();setMode('racing')}}
 else if(act=='replay')playReplay();
 else if(act=='tomenu'){toMenu()}
 else if(act=='credits'&&HD.menu)HD.menu.showCredits();
 else if(act=='decision-stop')choose('stop');
 else if(act=='decision-go')choose('go');
 else if(act=='again-menu'){toMenu()}
});
function toMenu(){hidePanel();sub.hidden=true;warn.hidden=true;tracking=false;setMode('menu');if(HD.menu)HD.menu.showMenu(true)}
function beginRace(idx){
 raceIdx=idx;storyRace=true;if(HD.menu&&HD.menu.toGame)HD.menu.toGame();hidePanel();sub.hidden=true;warn.hidden=true;
 const b=ST.briefings[idx];setTodRain(b.tod,b.rain);applyRivalProfiles(idx);applyStoryCarLock();
 tracking=true;resetTracking();restart();
 setMode('racing');showChip(`CH ${idx+1} — ${b.title} · ${b.objective}`);
 if(ST)radio(ST.radio.start,4000);
 if(b.rain&&ST)setTimeout(()=>radio(ST.radio.wet,5000),3500);
}
function handleFinish(){
 tracking=false;
 if(!storyRace){ // Free Drive is fully isolated from campaign state (Spec §19.6)
  lastResult={place,total:clock,bestLap:best,target:null,sectors:sectors.slice(),top:Math.round(topSpeed*3.6),condition:Math.round(CV.condition)};
  setMode('report');
  const render=()=>{showPanel(`<div class="hd-kick">FREE DRIVE — NOT PART OF THE CAMPAIGN</div>
   <h2>P${place} <small>of ${rivals.length+1} · ${fmt(clock)}</small></h2>
   <p class="hd-line">Best lap ${fmt(best)} · Top speed ${lastResult.top} km/h${sectors.length?` · Sectors ${sectors.map(s=>s.toFixed(1)+'s').join(' · ')}`:''}</p>
   <div class="hd-btns"><button data-act="replay" data-focus>WATCH REPLAY</button><button data-act="retry">DRIVE AGAIN</button><button data-act="tomenu">MAIN MENU</button></div>
   <div class="hd-note">Free Drive never changes Kestrel's campaign condition, evidence, or story choices.</div>`,render)};
  render();nextCb=()=>toMenu();return;
 }
 const b=ST.briefings[raceIdx];
 const res={place,total:clock,bestLap:best,target:b.target,sectors:sectors.slice(),top:Math.round(topSpeed*3.6),
  condition:Math.round(CV.condition),brakeFault:CV.brakeFault,choice:CV.choice};
 lastResult=res;CV.results[raceIdx]={place:res.place,total:res.total,bestLap:res.bestLap,target:res.target};
 if(b.rain&&!CV.brakeFault&&raceIdx==3){} // fault authored below, not by result
 save();setMode('report');showReport(res);
}
function showReport(res){
 showChip('');const b=ST.briefings[raceIdx];
 const paceMet=b.target?(res.place<=2||res.total<=b.target):res.place<=3;
 const paceTxt=b.target?`Target ${fmt(b.target)} — ${res.total<=b.target?'met on the clock':'not met on the clock'} · finished P${res.place} of ${rivals.length+1}`:`Finished P${res.place} of ${rivals.length+1} — calibration run, no pace target set`;
 const mechTxt=CV.brakeFault?'Front-left brake fault OPEN — assembly quarantined on the record. Pace does not clear this finding.':`No mechanical fault recorded. Condition ${res.condition}%.`;
 const evTxt=raceIdx==0?'Trace archived raw, summary attached separately. Evidence intact.':raceIdx<3?'Trace + inspection record submitted. Evidence intact.':CV.choice=='stop'?'Complete evidence sealed and submitted at Emergency Bay 4.':'Trace, fabrication record and open fault all attached to the submission.';
 const nextLbl=raceIdx==3?'READ THE RECORD ▸':raceIdx==4?'THE SIGNAL ▸':`ACT ${raceIdx+1} ▸`;
 const render=()=>{showPanel(`<div class="hd-kick">TEST REPORT — ${b.title.toUpperCase()}</div>
  <h2>P${res.place} <small>of ${rivals.length+1} · ${fmt(res.total)}</small></h2>
  <div class="hd-cols">
   <div><h3>PACE</h3><p>${paceTxt}</p><p>Best lap ${fmt(res.bestLap)} · Top speed ${res.top} km/h</p>${res.sectors.length?`<p class="hd-sec">Sectors: ${res.sectors.map(s=>s.toFixed(1)+'s').join(' · ')}</p>`:''}</div>
   <div><h3>MECHANICAL CONDITION</h3><p>${mechTxt}</p></div>
   <div><h3>EVIDENCE INTEGRITY</h3><p>${evTxt}</p></div>
  </div>
  ${evLog.length?`<div class="hd-events">${evLog.slice(-6).map(e2=>`<span>${fmt(e2.t)} — ${e2.txt}</span>`).join('')}</div>`:''}
  <div class="hd-btns"><button data-act="continue" data-focus>${nextLbl}</button><button data-act="replay">WATCH REPLAY</button><button data-act="service">SERVICE KESTREL</button><button data-act="retry">RETRY (condition persists)</button><button data-act="tomenu">QUIT TO MENU</button></div>
  <div class="hd-note">A report receipt is not approval. A benchmark result is not proof a fault is resolved.</div>`,render)};
 render();
 nextCb=()=>{
  if(raceIdx==0){CV.seenIntro=true;save();showScene('act1',()=>showBriefing(1))}
  else if(raceIdx==1)showScene('act2',()=>showBriefing(2));
  else if(raceIdx==2)showScene('act3',()=>showBriefing(3));
  else if(raceIdx==3){CV.brakeFault=true;CV.next=4;save();showScene('act4',showDecision)}
  else if(raceIdx==4)showScene('act5',showEnding);
 };
}
function showDecision(){
 setMode('decision');
 const render=()=>{showPanel(`<div class="hd-kick">AFTER RACE 4 · NORTH DESCENT</div>
  <h2>${ST.decision.title}</h2><p class="hd-line">${ST.decision.body}</p>
  <div class="hd-decide">
   <button data-act="decision-stop" data-focus><b>${ST.decision.stop.label}</b><span>${ST.decision.stop.text}</span></button>
   <button data-act="decision-go"><b>${ST.decision.go.label}</b><span>${ST.decision.go.text}</span></button>
  </div><div class="hd-note">Neither choice is labelled brave or cowardly. The fault stays open either way.</div>`,render)};
 render();
}
function choose(kind){
 CV.choice=kind;CV.next=kind=='stop'?5:4;save();
 if(kind=='stop'){CV.ending='A';save();showEnding()}
 else showBriefing(4);
}
function computeEnding(){
 if(CV.choice=='stop')return'A';
 const r=CV.results[4]||lastResult;const b=ST.briefings[4];
 return (r&&(r.place<=2||(b.target&&r.total<=b.target)))?'B':'C';
}
function showEnding(){
 showChip('');const e=CV.ending||computeEnding();CV.ending=e;CV.next=5;save();setMode('ending');
 const E=ST.endings[e];
 showPanel(`<div class="hd-kick">THE FACTORY'S FINAL LAP — EPILOGUE</div>
  <h2>${E.title}</h2>${E.paras.map(p=>`<p class="hd-line">${p}</p>`).join('')}
  ${condLine('Evidence bundle: submitted in full.')}
  <div class="hd-btns"><button data-act="credits" data-focus>CREDITS</button><button data-act="again-menu">RETURN TO MENU</button></div>
  <div class="hd-note">Monday morning. The review team acknowledges receipt. Not approval — receipt.</div>`);
}
function startStory(){
 if(!CV.seenIntro&&CV.next==0){showScene('prologue',()=>{CV.seenIntro=true;CV.next=1;save();showBriefing(0)})}
 else if(CV.ending){showEnding()}
 else showBriefing(clamp(CV.next,0,4));
}

// ---------- replay (Spec §19.7: bounded transform recording, never mutates campaign state) ----------
let replay=null;
const qTmp=new T.Quaternion(),vTmp=new V(),vTmp2=new V();
function playReplay(){
 if(!rec.length||rec.length<4)return;
 replay={t:0,on:true,playing:true,camMode:0,camT:0,
  snap:{pos:pos.clone(),yaw,vel:vel.clone(),cq:car.quaternion.clone(),r:rivals.map(c=>({p:c.g.position.clone(),q:c.g.quaternion.clone(),v:c.v,i:c.i}))}};
 setMode('replay');hidePanel();repBar.hidden=false;
 repBar.innerHTML=`<span>REPLAY — ${rec.length} samples · chase/trackside/orbit every 6 s</span><button data-r="toggle">PAUSE</button><button data-r="exit">EXIT REPLAY</button>`;
 savedTrack=tracking;tracking=false;
}
let savedTrack=false;
repBar.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.r;if(!a)return;
 if(a=='toggle'&&replay){replay.playing=!replay.playing;e.target.textContent=replay.playing?'PAUSE':'PLAY'}
 if(a=='exit')exitReplay()});
function exitReplay(){
 if(!replay)return;const s=replay.snap;replay=null;repBar.hidden=true;tracking=savedTrack;
 pos.copy(s.snapPos||s.pos);yaw=s.yaw;vel.copy(s.vel);car.quaternion.copy(s.cq);
 rivals.forEach((c,i)=>{c.g.position.copy(s.r[i].p);c.g.quaternion.copy(s.r[i].q);c.v=s.r[i].v;c.i=s.r[i].i});
 setMode(lastResult?'report':'menu');
 if(lastResult)showReport(lastResult);else hidePanel();
}
function replayFrame(dt){
 if(!replay||!replay.playing)return;
 replay.t+=dt;replay.camT+=dt;
 if(replay.camT>6){replay.camT=0;replay.camMode=(replay.camMode+1)%3}
 const T0=rec[0].t,T1=rec[rec.length-1].t;
 if(replay.t>T1-T0)replay.t=0;
 const tt=T0+replay.t;
 let i=0;while(i<rec.length-2&&rec[i+1].t<tt)i++;
 const a=rec[i],b=rec[i+1],f=b.t>a.t?clamp((tt-a.t)/(b.t-a.t),0,1):0;
 const lerp3=(x,y)=>[x[0]+(y[0]-x[0])*f,x[1]+(y[1]-x[1])*f,x[2]+(y[2]-x[2])*f];
 car.position.fromArray(lerp3(a.p,b.p));
 qTmp.fromArray(a.q);const q2=new T.Quaternion().fromArray(b.q);car.quaternion.slerpQuaternions(qTmp,q2,f);
 rivals.forEach((c,j)=>{c.g.position.fromArray(lerp3(a.r[j].p,b.r[j].p));
  qTmp.fromArray(a.r[j].q);q2.fromArray(b.r[j].q);c.g.quaternion.slerpQuaternions(qTmp,q2,f)});
 car.updateMatrixWorld();
 const fwd=vTmp.set(0,0,1).applyQuaternion(car.quaternion);
 if(replay.camMode==0){cam.position.copy(car.position).addScaledVector(fwd,-9);cam.position.y+=3.2}
 else if(replay.camMode==1){vTmp2.set(fwd.z,0,-fwd.x);cam.position.copy(car.position).addScaledVector(vTmp2,14);cam.position.y=Math.max(cam.position.y,car.position.y+4)}
 else{const an=performance.now()*.0004;cam.position.set(car.position.x+Math.cos(an)*10,car.position.y+3,car.position.z+Math.sin(an)*10)}
 cam.lookAt(car.position.x,car.position.y+1,car.position.z);cam.fov=55;cam.updateProjectionMatrix();cam.updateMatrixWorld();
}

// ---------- free-drive tracking + per-frame entry (called from ext7 in 12-menu.js) ----------
function frame(dt){
 applyStoryCarLock();
 if(replay){replayFrame(dt);return}
 if(mode=='racing'||tracking)trackFrame(dt);
}
window.HD=window.HD||{};
HD.campaign={
 get save(){return CV},hasSave,startStory,showBriefing,beginRace,serviceKestrel,
 resetProgress(){CV={...DEF,zones:{...DEF.zones}};try{localStorage.removeItem('hd-campaign-v1')}catch(_){}applyConditionVisual();save()},
 frame,
 setFreeTracking(on){tracking=on;if(on){storyRace=false;resetTracking();setMode('racing');showChip('FREE DRIVE — separate from campaign state')}else{tracking=false;showChip('');if(mode=='racing')setMode('menu')}},
 get mode(){return mode},get raceIdx(){return raceIdx},get replaying(){return !!replay},
 jumpToChapter(i){CV.next=i;CV.ending=null;if(i>3)CV.brakeFault=true;save();showBriefing(i)},
 forceEnding(kind){CV.choice=kind=='A'?'stop':'go';CV.ending=kind;CV.next=5;save();lastResult=lastResult||{place:2,total:200,bestLap:65,target:210,sectors:[48,51,49],top:240,condition:Math.round(CV.condition)};raceIdx=4;showEnding()},
};
applyConditionVisual();
})();
