// ---- Definitive Upgrade port (additive only): cinematic opening, soundtrack, detailing ----
// Wraps extras() (same pattern as 08-engine-smoke) — never replaces upstream systems:
// HD_AUDIO sampled engines, mission-board campaign and garage remain authoritative.
(()=>{
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* styles (injected to avoid colliding with upstream css) */
const st=document.createElement('style');
st.textContent=`
#hd-cine-fade{position:fixed;inset:0;background:#000;z-index:60;pointer-events:none;transition:opacity .5s}
#hd-cine-skip{position:fixed;right:22px;bottom:132px;z-index:61;background:none;border:1px solid #ffffff66;color:#fff;padding:9px 18px;font:italic 700 16px "Saira Condensed",sans-serif;letter-spacing:.22em;cursor:pointer;pointer-events:auto}
#hd-cine-title{position:fixed;inset:0;z-index:59;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;pointer-events:none;background:radial-gradient(ellipse at center,#0000,#000a)}
#hd-cine-title[hidden]{display:none}
#hd-cine-title img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.94}
#hd-cine-title .t{position:absolute;bottom:6%;left:0;right:0;text-align:center;letter-spacing:.4em;color:#f1f0ed;font-size:15px;text-shadow:0 2px 12px #000}
.story-panel .hd-brand-logo{width:100%;max-width:520px;display:block;margin:0 auto 10px}
#hd-music-btn{position:fixed;right:128px;top:142px;z-index:35;background:#0b0d11cc;color:#fff;border:1px solid #ffffff33;padding:6px 12px;font:italic 700 14px "Saira Condensed",sans-serif;letter-spacing:.12em;cursor:pointer}
#hd-obj-chip{position:fixed;z-index:34;top:calc(10px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);background:#0b0d11d9;border-bottom:2px solid #d71920;padding:7px 16px;color:#f1f0ed;letter-spacing:.08em;text-align:center;max-width:92vw}
#hd-obj-chip[hidden]{display:none}`;
document.head.appendChild(st);

/* brand logo into the upstream story panel */
try{const panel=document.querySelector('.story-panel');
 if(panel&&!panel.querySelector('.hd-brand-logo')){const img=document.createElement('img');img.className='hd-brand-logo';img.src='assets/brand/logo.png';img.alt='Horizon Drift';panel.prepend(img)}}catch(_){}

/* ---------- soundtrack: The Last Horizon (element bus, follows upstream mute/gate state) ---------- */
let music=null,musicOn=true;try{musicOn=localStorage.getItem('hd-music')!=='0'}catch(_){}
const mBtn=document.createElement('button');mBtn.id='hd-music-btn';mBtn.type='button';
mBtn.textContent=musicOn?'MUSIC ON':'MUSIC OFF';mBtn.setAttribute('aria-pressed',String(musicOn));document.body.appendChild(mBtn);
mBtn.addEventListener('click',()=>{musicOn=!musicOn;mBtn.textContent=musicOn?'MUSIC ON':'MUSIC OFF';mBtn.setAttribute('aria-pressed',String(musicOn));try{localStorage.setItem('hd-music',musicOn?'1':'0')}catch(_){} if(musicOn)initMusic()});
function initMusic(){
 if(music)return;
 try{music=new Audio('sounds/music/the-last-horizon.mp3');music.preload='auto';music.volume=0;
  music.addEventListener('error',()=>console.warn('[HD] Soundtrack unavailable'));
  music.addEventListener('ended',()=>setTimeout(()=>{if(music&&!document.hidden){music.currentTime=0;music.play().catch(()=>{})}},1200));
 }catch(_){music=null}
}
const gesture=()=>{initMusic();if(music&&document.visibilityState=='visible')music.play().catch(()=>{})};
addEventListener('pointerdown',gesture);addEventListener('keydown',gesture);
document.addEventListener('visibilitychange',()=>{if(!music)return;if(document.hidden)music.pause();else if(musicOn)music.play().catch(()=>{})});
function musicTick(){
 if(!music)return;
 const muted=(window.HD_AUDIO&&window.HD_AUDIO.muted)||!musicOn||document.hidden;
 const gate=document.body.classList.contains('gate-open');
 const board=$('mission-board'),boardOn=board&&!board.hidden;
 const spd=typeof vel!='undefined'?Math.hypot(vel.x,vel.z):0;
 let tv=0;
 if(!muted)tv=(gate?.5:boardOn?.34:(spd>4?0:.22))*(typeof musicVolFactor!='undefined'?musicVolFactor:1);
 music.volume+=(tv-music.volume)*.05;
 if(tv>0&&music.paused)music.play().catch(()=>{});
 if(tv==0&&music.volume<.02&&!music.paused)music.pause();
}

/* ---------- cinematic opening (Sequences A–E), then upstream story panel ---------- */
const intro=$('story-intro');
const fade=document.createElement('div');fade.id='hd-cine-fade';document.body.appendChild(fade);
const skipBtn=document.createElement('button');skipBtn.id='hd-cine-skip';skipBtn.type='button';skipBtn.textContent='SKIP ▸▸';skipBtn.hidden=true;document.body.appendChild(skipBtn);
const title2=document.createElement('div');title2.id='hd-cine-title';title2.hidden=true;
title2.innerHTML='<img src="assets/brand/poster.jpg" alt="Horizon Drift"><div class="t">THE FACTORY’S FINAL LAP</div>';document.body.appendChild(title2);
let cineActive=false,cineT0=performance.now(),wasLocked=false;
try{let gLoop=0;while(typeof tod!='undefined'&&tod!=2&&gLoop++<3){dispatchEvent(new KeyboardEvent('keydown',{key:'t'}));dispatchEvent(new KeyboardEvent('keyup',{key:'t'}))}}catch(_){}
let savedRed=false;try{savedRed=!!JSON.parse(localStorage.getItem('hd-menu-settings')||'{}').reduced}catch(_){}
if(intro&&!reduced&&!savedRed){cineActive=true;try{wasLocked=locked;locked=true}catch(_){}intro.style.display='none';fade.style.opacity='.97';skipBtn.hidden=false}
else{fade.remove();skipBtn.remove()}
function endCine(){
 if(!cineActive)return;cineActive=false;title2.hidden=true;skipBtn.hidden=true;
 fade.style.opacity='0';fade.style.pointerEvents='none';
 setTimeout(()=>fade.remove(),650);
 if(intro)intro.style.display='none';
 try{locked=true;for(const k in K)K[k]=false}catch(_){}
 enterMainMenu();
}
skipBtn.addEventListener('pointerdown',e=>{e.stopPropagation();endCine()});
skipBtn.addEventListener('click',()=>endCine());
addEventListener('keydown',e=>{if(cineActive&&performance.now()-cineT0>700&&!e.metaKey&&!e.ctrlKey&&!e.altKey)endCine()});
const gy=(x,z)=>height(x,z);
function cineFrame(now){
 if(!cineActive)return;
 const t=(now-cineT0)/1000;
 if(t<3.5){fade.style.opacity=String(.97-t*.045);const f=t/3.5;const an=2.5+f*.18;cam.position.set(TX+Math.sin(an)*215,gy(TX,TZ)+54,TZ+Math.cos(an)*215);cam.lookAt(TX,gy(TX,TZ)+12,TZ)}
 else if(t<8){const f=(t-3.5)/4.5;const an=2.68+f*.38;cam.position.set(TX+Math.sin(an)*(215-f*55),gy(TX,TZ)+54-f*16,TZ+Math.cos(an)*(215-f*55));cam.lookAt(TX,gy(TX,TZ)+11,TZ);fade.style.opacity='0'}
 else if(t<12.5){const an=.9+(t-8)*.24;cam.position.set(pos.x+Math.sin(an)*7.6,pos.y+1.5,pos.z+Math.cos(an)*7.6);cam.lookAt(pos.x,pos.y+.8,pos.z)}
 else if(t<15.5){const k=Math.floor(20+(t-12.5)*5)%600,p=pts[k],q=pts[(k+24)%600];cam.position.set(p.x+14,p.y+17,p.z+8);cam.lookAt(q.x,q.y+1,q.z)}
 else if(t<17.5){title2.hidden=false;const p=pts[42],q=pts[66];cam.position.set(p.x+12,p.y+15,p.z+7);cam.lookAt(q.x,q.y+1,q.z)}
 else{endCine();return}
 cam.fov=52;cam.updateProjectionMatrix();cam.updateMatrixWorld();
}

/* ---------- visible detailing: Plant 4 sign, Bay 7, chimneys+smoke, flags, decals, brake boards ---------- */
let smokePuffs=[];
try{
 const signTex=paintTex(1024,160,g=>{g.fillStyle='#14181d';g.fillRect(0,0,1024,160);g.fillStyle='#d71920';g.fillRect(0,132,1024,10);
  g.fillStyle='#e8e9ea';g.font='700 60px sans-serif';g.textAlign='center';g.fillText('VANGUARD MOTORS — PLANT 4',512,72);
  g.fillStyle='#9aa3ad';g.font='28px sans-serif';g.fillText('PROJECT KESTREL · FINAL EVALUATION',512,112)});
 const sx=TX-92,sy=height(sx,TZ);
 const sign=new T.Mesh(new T.PlaneGeometry(30,4.7),new T.MeshStandardMaterial({map:signTex,roughness:.7,metalness:.3,side:2}));
 sign.position.set(sx,sy+7.5,TZ);sign.rotation.y=-Math.PI/2;scene.add(sign);
 for(const dz of[-11,11]){const pole=new T.Mesh(new T.CylinderGeometry(.18,.22,7.5,8),std(0x2a2f36,.8,.4));pole.position.set(sx,sy+3.75,TZ+dz);scene.add(pole)}
 // chimneys with drifting smoke
 const puffC=document.createElement('canvas');puffC.width=puffC.height=64;{const g=puffC.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'#ffffffcc');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,64,64)}
 const puffTex=new T.CanvasTexture(puffC);
 const chimMat=std(0x3a3f45,.6,.7),bandMat=std(0x8c161a,.5,.6);
 [[-38,-46],[24,-58],[-6,52]].forEach(([ox,oz],ci)=>{
  const cx=TX+ox,cz=TZ+oz,cy=height(cx,cz),h=24+ci*3;
  const ch=new T.Mesh(new T.CylinderGeometry(1.15,1.5,h,12),chimMat);ch.position.set(cx,cy+h/2,cz);ch.castShadow=true;scene.add(ch);
  const band=new T.Mesh(new T.CylinderGeometry(1.22,1.22,2.2,12),bandMat);band.position.set(cx,cy+h-1.6,cz);scene.add(band);
  for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffTex,transparent:true,opacity:0,depthWrite:false,color:0xbfc5cb}));
   s.userData={x:cx,y:cy+h,z:cz,ph:i/14,ci};scene.add(s);smokePuffs.push(s)}
 });
 // Bay 7 work area by the start gantry
 const p0=pts[16],n0=pts[17],d0=n0.clone().sub(p0).normalize(),bx=p0.x+d0.z*15,bz=p0.z-d0.x*15;
 const grp=new T.Group();grp.position.set(bx,height(bx,bz),bz);grp.rotation.y=Math.atan2(d0.x,d0.z);scene.add(grp);
 const steel=std(0x394048,.7,.45),redM=std(0x8c161a,.4,.5),darkM=std(0x17191c,.5,.6);
 const add=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;grp.add(o);return o};
 add(new T.BoxGeometry(4.4,.12,1.2),steel,0,.95,0);for(const x of[-2,2])add(new T.BoxGeometry(.12,.9,1),darkM,x,.45,0);
 add(new T.BoxGeometry(1.1,1.7,.7),redM,-3.1,.85,.2);add(new T.BoxGeometry(1.1,1.7,.7),steel,3.1,.85,-.2);
 for(let i=0;i<3;i++)add(new T.TorusGeometry(.42,.16,10,20).rotateX(Math.PI/2),darkM,2.2,.18+i*.34,1.3);
 add(new T.BoxGeometry(.7,.25,.3),glow(3.2,2.6,1.6),0,4.4,0);add(new T.CylinderGeometry(.07,.09,4.4,8),steel,0,2.2,-.5);
 // cloth flags on the gantry
 const flagTex=paintTex(512,96,g=>{const cols=['#0b3d91','#e8e8e8','#c4161c','#f2a900','#15181d'];cols.forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*103,0,103,96)});g.fillStyle='#fff';g.font='italic bold 42px sans-serif';g.textAlign='center';g.fillText('HORIZON DRIFT',256,62)});
 const flagMat=new T.MeshStandardMaterial({map:flagTex,side:2,roughness:.85});
 flagMat.onBeforeCompile=q=>{q.uniforms.time=U.time;q.vertexShader='uniform float time;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fl=(position.x+3.)/6.;transformed.z+=sin(time*5.+position.x*1.7+position.y)*.16*fl;transformed.y+=sin(time*3.9+position.x*2.2)*.05*fl;')};
 flagMat.customProgramCacheKey=()=>'hd-flag-main';
 [[16,0,9.3],[16,-8,7.4],[16,8,7.4]].forEach(([k,off,y])=>{const p=pts[k],n=pts[(k+1)%600],d=n.clone().sub(p).normalize();
  const f=new T.Mesh(new T.PlaneGeometry(6,1.15,20,4),flagMat);f.position.set(p.x+d.z*off,p.y+y,p.z-d.x*off);f.rotation.y=Math.atan2(d.x,d.z);scene.add(f)});
}catch(err){console.warn('[HD] Plant4/Bay7 dressing skipped',err)}
try{ // Kestrel #04 roundels + centre stripe decals (children of body, scale with garage picks)
 const roundel=paintTex(256,256,g=>{g.clearRect(0,0,256,256);g.beginPath();g.arc(128,128,112,0,7);g.fillStyle='#e8e9ea';g.fill();
  g.lineWidth=10;g.strokeStyle='#14181d';g.stroke();g.fillStyle='#14181d';g.font='italic 800 118px sans-serif';g.textAlign='center';g.fillText('04',128,168)});
 roundel.encoding=T.sRGBEncoding;
 const rMat=new T.MeshStandardMaterial({map:roundel,transparent:true,roughness:.5,metalness:.2,polygonOffset:true,polygonOffsetFactor:-2});
 for(const sx of[-1,1]){const d=new T.Mesh(new T.PlaneGeometry(.48,.48),rMat);d.position.set(sx*1.13,.66,-.95);d.rotation.y=sx*Math.PI/2;body.add(d)}
}catch(err){console.warn('[HD] decals skipped',err)}
try{ // braking-zone boards ahead of the sharpest corners (curvature-scanned)
 const scored=[];
 for(let k=20;k<600;k+=10){const a=pts[k-15],b=pts[k],c=pts[k+15];
  const v1=b.clone().sub(a).normalize(),v2=c.clone().sub(b).normalize();scored.push({k,ang:v1.angleTo(v2)})}
 scored.sort((x,y)=>y.ang-x.ang);
 const mkBoard=(txt)=>paintTex(256,128,g=>{g.fillStyle='#14181d';g.fillRect(0,0,256,128);g.fillStyle='#d71920';g.fillRect(0,0,256,14);
  g.fillStyle='#f1f0ed';g.font='italic 800 52px sans-serif';g.textAlign='center';g.fillText(txt,128,86)});
 scored.slice(0,6).forEach((s,i)=>{const bk=(s.k-32+600)%600,p=pts[bk],n=pts[(bk+1)%600],d=n.clone().sub(p).normalize(),sd=i%2?1:-1;
  const x=p.x+d.z*9.8*sd,z=p.z-d.x*9.8*sd,y=height(x,z);
  const pole=new T.Mesh(new T.CylinderGeometry(.07,.09,2.6,8),std(0x2a2f36,.8,.4));pole.position.set(x,y+1.3,z);scene.add(pole);
  const bd=new T.Mesh(new T.PlaneGeometry(2.4,1.2),new T.MeshStandardMaterial({map:mkBoard(i<2?'BRAKE 120':'BRAKE 60'),roughness:.6,side:2}));
  bd.position.set(x,y+2.9,z);bd.rotation.y=Math.atan2(d.x,d.z);scene.add(bd)});
}catch(err){console.warn('[HD] brake boards skipped',err)}

/* objective chip (campaign clarity while racing) */
const chip=document.createElement('div');chip.id='hd-obj-chip';chip.hidden=true;document.body.appendChild(chip);
let chipCd=0;
function chipTick(){
 chip.hidden=true;
}

/* gamepad (centralized poll; keyboard state untouched when no pad) */
let gpPrev=[];
function pollPad(){
 let gp=null;try{const gs=navigator.getGamepads?navigator.getGamepads():[];for(const g of gs)if(g&&g.connected){gp=g;break}}catch(_){}
 if(!gp||typeof K=='undefined')return;
 const dz=.18,ax=gp.axes[0]||0,btn=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),val=i=>gp.buttons[i]?gp.buttons[i].value:0;
 K.a=ax<-dz;K.d=ax>dz;K.w=btn(7)||val(7)>.3;K.s=btn(6)||val(6)>.3;K[' ']=btn(0);K.shift=btn(2)||btn(5);
 if(btn(3)&&!gpPrev[3])key('c',true),key('c',false);
 if(btn(9)&&!gpPrev[9])dispatchEvent(new KeyboardEvent('keydown',{key:'p'}));
 gpPrev=gp.buttons.map(b=>b.pressed);
}

/* smoke + per-frame work via extras wrapper */
let lastT=performance.now();
const baseExtras=extras;
extras=function(){
 baseExtras();
 const now=performance.now(),dt=clamp((now-lastT)/1000,.0005,.05);lastT=now;
 if(cineActive)cineFrame(now);else if(menuState=='menu')menuOrbit(now);
 try{const ge=document.getElementById('garage');if(ge&&ge.hidden)car.visible=true}catch(_){}
 if(optReduced){try{shake=0;comp.uniforms.spd.value=0}catch(_){}}
 else if(typeof opt!='undefined'&&opt.shake!=1){try{shake=Math.min(1,shake*opt.shake)}catch(_){}}
 pauseBtnTick();
 musicTick();
 try{const ge=document.getElementById('garage');if(ge&&!ge.hidden)comp.uniforms.spd.value=0}catch(_){}
 pollPad();
 if(++chipCd>20){chipCd=0;chipTick()}
 if(smokePuffs.length){const t=now/1000;
  for(const s of smokePuffs){const u=s.userData;let ph=(u.ph+t*.028*(1+u.ci*.15))%1;
   s.position.set(u.x+ph*10+Math.sin(t*.5+u.ph*20)*1.2,u.y+ph*13,u.z+ph*4);
   const sc=1.6+ph*5.5;s.scale.set(sc,sc,1);s.material.opacity=.18*Math.sin(ph*Math.PI)}}
};
/* ---------- MAIN MENU (hub over upstream story gate; all buttons wired to real upstream flows) ---------- */
let menuState='cine';
let opt={musicVol:1,quality:'high',shake:1,reduced:false};
try{const raw=JSON.parse(localStorage.getItem('hd-menu-settings')||'null');if(raw)opt={...opt,...raw}}catch(_){}
let optReduced=!!opt.reduced;
function saveOpt(){try{localStorage.setItem('hd-menu-settings',JSON.stringify(opt))}catch(_){}}
const mst=document.createElement('style');
mst.textContent=`
#hd-main-menu{position:fixed;z-index:55;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,400px);background:#0b0d11e8;border:1px solid #ffffff24;border-left:3px solid #d71920;padding:20px 24px;text-align:center;color:#f1f0ed;box-shadow:0 24px 60px #000c}
#hd-main-menu[hidden],#hd-set-panel[hidden],#hd-cred-panel[hidden],#hd-to-menu[hidden]{display:none!important}
#hd-main-menu img{width:100%;margin-bottom:12px}
.hd-mb{display:flex;flex-direction:column;gap:8px}
.hd-mb button,#hd-set-panel button,#hd-cred-panel button,#hd-to-menu{background:#171b20;color:#f1f0ed;border:1px solid #ffffff2a;padding:11px 16px;font:italic 700 18px "Saira Condensed",sans-serif;letter-spacing:.14em;cursor:pointer}
.hd-mb button:hover:not(:disabled),#hd-set-panel button:hover,#hd-to-menu:hover{background:#232a33;border-color:#d71920}
.hd-mb button:disabled{opacity:.38;cursor:not-allowed}
#hd-main-menu button:focus-visible,#hd-set-panel button:focus-visible,#hd-set-panel input:focus-visible,#hd-set-panel select:focus-visible{outline:2px solid #d71920;outline-offset:2px}
#hd-set-panel,#hd-cred-panel{position:fixed;z-index:56;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,540px);max-height:88vh;overflow:auto;background:#0b0d11f2;border:1px solid #ffffff24;border-left:3px solid #d71920;padding:22px 26px;color:#f1f0ed}
#hd-set-panel label{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:9px 0}
#hd-set-panel input[type=range]{width:180px;accent-color:#d71920}
#hd-set-panel select{background:#171b20;color:#fff;border:1px solid #ffffff33;padding:5px 8px;font:inherit}
#hd-cred-panel p{line-height:1.5;color:#d8dade}
#hd-to-menu{position:fixed;left:16px;top:190px;z-index:57}
.hd-menu-foot{margin-top:14px;color:#858d96;font-size:12px;letter-spacing:.16em}
#hd-main-menu{max-height:94vh;overflow:auto}
#hd-main-menu img{max-height:34vh;object-fit:cover}`;
document.head.appendChild(mst);
function mkDiv(id,html){const e=document.createElement('div');e.id=id;e.innerHTML=html;e.hidden=true;document.body.appendChild(e);return e}
const mMenu=mkDiv('hd-main-menu',`<img src="assets/brand/poster.jpg" alt="Horizon Drift" style="width:100%;border-radius:6px;margin-bottom:12px">
 <div class="hd-mb">
  <button data-mm="continue" id="hd-mm-continue">CONTINUE</button>
  <button data-mm="story" data-focus>STORY CAMPAIGN</button>
  <button data-mm="free">FREE DRIVE · PRACTICE</button>
  <button data-mm="garage">GARAGE · 46 CARS</button>
  <button data-mm="settings">SETTINGS</button>
  <button data-mm="credits">CREDITS</button>
 </div><div class="hd-menu-foot">VANGUARD MOTORS · PLANT 4 — PROJECT KESTREL #04</div>`);
const mSet=mkDiv('hd-set-panel',`<h2 style="margin-top:0;letter-spacing:.12em">SETTINGS</h2>
 <label>Music volume <input type="range" id="hd-o-music" min="0" max="1" step=".05"></label>
 <label>Camera shake <input type="range" id="hd-o-shake" min="0" max="1.5" step=".1"></label>
 <label>Graphics quality <select id="hd-o-q"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label>
 <label style="justify-content:flex-start"><input type="checkbox" id="hd-o-reduced"> Reduced motion (skip opening, calmer camera)</label>
 <button data-mm="back">BACK</button><p style="color:#858d96;font-size:13px">Engine audio uses the AUDIO ON/OFF toggle (top right). Settings persist locally.</p>`);
const mCred=mkDiv('hd-cred-panel',`<img src="assets/brand/logo.png" alt="Horizon Drift" style="width:100%">
 <p>HORIZON DRIFT — five linked sectors on the Deccan Ridge before Plant 4 closes at six.</p>
 <p>Built with Three.js on original procedural systems. Engine recordings supplied for this project (see sounds/engines/README.txt). Soundtrack: "The Last Horizon" — confirm licensing before commercial release.</p>
 <p>Brand mark: project-supplied artwork, palette deep black / graphite / steel / signal red. All cinematics are real-time 3D — no video cutscenes.</p>
 <button data-mm="back" data-focus>BACK</button>`);
const toMenuBtn=document.createElement('button');toMenuBtn.id='hd-to-menu';toMenuBtn.type='button';toMenuBtn.textContent='MAIN MENU';toMenuBtn.hidden=true;document.body.appendChild(toMenuBtn);
try{const sp=document.querySelector('.story-panel .story-actions');
 if(sp&&!document.getElementById('hd-story-back')){const bb=document.createElement('button');bb.id='hd-story-back';bb.type='button';bb.textContent='← MAIN MENU';
  bb.style.cssText='background:#171b20;color:#f1f0ed;border:1px solid #ffffff2a;padding:11px 16px;font:italic 700 18px "Saira Condensed",sans-serif;letter-spacing:.14em;cursor:pointer';
  bb.addEventListener('click',()=>enterMainMenu());sp.appendChild(bb)}}catch(_){}
function progCount(){try{return +localStorage.getItem('hd-menu-progress')||0}catch(_){return 0}}
addEventListener('hd:mission-complete',()=>{try{localStorage.setItem('hd-menu-progress',String(progCount()+1))}catch(_){}});
function syncContinue(){const b=document.getElementById('hd-mm-continue');if(b){const has=progCount()>0;b.disabled=!has;b.title=has?'':'Finish at least one race first — progress is kept on this device'}}
function showOnly(el){[mMenu,mSet,mCred].forEach(e=>e.hidden=e!==el);if(el){const f=el.querySelector('[data-focus],button');if(f)f.focus()}}
function enterMainMenu(){
 menuState='menu';
 if(intro){intro.style.display='none'}
 document.body.classList.add('gate-open');
 try{locked=true;for(const k in K)K[k]=false}catch(_){}
 syncContinue();showOnly(mMenu);
}
function leaveToStory(){
 menuState='game';showOnly(null);
 if(intro){intro.hidden=false;intro.style.display='';intro.classList.remove('closed')}
 document.body.classList.add('gate-open');
 const s=document.getElementById('story-start');if(s)s.focus();
}
function leaveToPractice(garage){
 menuState='game';showOnly(null);
 const f=document.getElementById('free-drive');if(f)f.click();
}
document.querySelectorAll('[data-mm]').forEach(b=>b.addEventListener('click',()=>{
 const a=b.dataset.mm;
 if(a=='story'||a=='continue')leaveToStory();
 else if(a=='free')leaveToPractice(false);
 else if(a=='garage')leaveToPractice(true);
 else if(a=='settings'){showOnly(mSet)}
 else if(a=='credits'){showOnly(mCred)}
 else if(a=='back'){showOnly(mMenu)}
}));
toMenuBtn.addEventListener('click',()=>{
 try{paused=true;locked=true;if(typeof msg!='undefined'&&msg)msg.textContent='';const mb=$('mission-board');if(mb)mb.hidden=true;const g=$('garage');if(g)g.hidden=true;window.HD_AUDIO?.pause(true)}catch(_){}
 if(window.HD_CINEMATICS?.showMenu)window.HD_CINEMATICS.showMenu();
 else setTimeout(enterMainMenu,80);
});
function pauseBtnTick(){try{const inOvl=document.body.classList.contains('hd-in-menu')||document.body.classList.contains('hd-in-cutscene')||!$('mission-board')?.hidden||!$('garage')?.hidden;toMenuBtn.hidden=!(typeof paused!='undefined'&&paused&&!inOvl)}catch(_){toMenuBtn.hidden=true}}
function menuOrbit(now){
 const an=now*.00008;
 cam.position.set(pos.x+Math.sin(an)*8.5,pos.y+2.2,pos.z+Math.cos(an)*8.5);
 cam.lookAt(pos.x,pos.y+.9,pos.z);cam.fov=52;cam.updateProjectionMatrix();cam.updateMatrixWorld();
}
/* settings wiring */
function applyOpt(){
 try{musicVolFactor=opt.musicVol}catch(_){}
 try{const pr=opt.quality=='high'?Math.min(devicePixelRatio,1.75):opt.quality=='medium'?1.25:.8;R.setPixelRatio(pr);size()}catch(_){}
 try{const sz=opt.quality=='high'?4096:opt.quality=='medium'?2048:1024;if(sun.shadow.mapSize.x!=sz){sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}catch(_){}
 try{fog.uniforms.hq.value=opt.quality=='low'?0:1}catch(_){}
 optReduced=!!opt.reduced;
}
let musicVolFactor=opt.musicVol==null?1:opt.musicVol;
['hd-o-music','hd-o-shake','hd-o-q'].forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener('input',()=>{
 opt.musicVol=+document.getElementById('hd-o-music').value;opt.shake=+document.getElementById('hd-o-shake').value;opt.quality=document.getElementById('hd-o-q').value;saveOpt();applyOpt()})});
const redBox=document.getElementById('hd-o-reduced');if(redBox)redBox.addEventListener('change',()=>{opt.reduced=redBox.checked;saveOpt();applyOpt()});
(function syncOptUI(){const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v};
 set('hd-o-music',opt.musicVol??1);set('hd-o-shake',opt.shake??1);set('hd-o-q',opt.quality||'high');
 const r=document.getElementById('hd-o-reduced');if(r)r.checked=!!opt.reduced})();
applyOpt();
// paint sheen: raise env reflection on the visible story car bodywork
try{body.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshPhysicalMaterial&&o.visible){o.material.envMapIntensity=1.25}})}catch(_){}
/* ---------- garage identity: single visible body variant + per-car livery (fixes overlap glitch) ---------- */
function enforceSingleBody(){
 try{
  const bodies=[];
  body.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry.type=='BufferGeometry'){
   o.geometry.computeBoundingBox();const s=o.geometry.boundingBox.getSize(new T.Vector3());
   if(s.z>4&&s.x>2)bodies.push(o)}});
  const withPaint=bodies.filter(o=>o.material===paint);
  const keep=withPaint.length?withPaint[0]:bodies[bodies.length-1];
  bodies.forEach(o=>{if(o!==keep)o.visible=false});
  // seat the glasshouse canopy onto the kept body (upstream setStyle floats it ~0.7m high on some styles)
  try{const pb=new T.Box3().setFromObject(keep);
   for(let iter=0;iter<2;iter++)
   car.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry.type=='BufferGeometry'&&o.material!==paint&&o.material.transparent){
    const cb=new T.Box3().setFromObject(o);const cc=cb.getCenter(new T.Vector3()),cs=cb.getSize(new T.Vector3());
    if(cs.z>2&&cs.z<3.8&&cs.x>1.2){o.position.y+=(pb.max.y+cs.y/2-.18-cc.y)}}});
  }catch(_){}
 }catch(_){}
}
const accentMat=new T.MeshStandardMaterial({color:0xd71920,metalness:.65,roughness:.32});
try{for(const sx of[-1,1]){const strip=new T.Mesh(new T.BoxGeometry(.05,.11,2.7),accentMat);strip.position.set(sx*1.14,.34,-.1);body.add(strip)}}catch(_){}
const hubMats=[];
try{const wheelList=(window.HD_CAR_SHAPE&&window.HD_CAR_SHAPE.wheels)||(typeof wheels!='undefined'?wheels:[]);
 for(const w of wheelList){const grp=w.w||w;grp.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&o.geometry.parameters&&o.geometry.parameters.radiusTop<.13){
  if(!o.material.userData.hdClone){o.material=o.material.clone();o.material.userData.hdClone=true}hubMats.push(o.material)}})}
}catch(_){}
function redrawRoundel(num){
 try{body.traverse(o=>{if(o.isMesh&&o.geometry.type=='PlaneGeometry'&&o.material.map&&o.material.transparent){
  o.position.y=.60;o.position.z=-.25;o.scale.setScalar(.88);
  const tex=o.material.map,img=tex.image,g=img.getContext('2d');
  g.clearRect(0,0,256,256);g.beginPath();g.arc(128,128,112,0,7);g.fillStyle='#e8e9ea';g.fill();
  g.lineWidth=10;g.strokeStyle='#14181d';g.stroke();g.fillStyle='#14181d';g.font='italic 800 118px sans-serif';g.textAlign='center';g.fillText(num,128,168);
  tex.needsUpdate=true}})}catch(_){}
}
function applyCarIdentity(c){
 if(!c)return;
 try{
  let h=0;const nm=(c.name||'CAR')+'';for(const ch of nm)h=(h*31+ch.charCodeAt(0))>>>0;
  const col=new T.Color().setHSL((h%360)/360,.55,.42);
  accentMat.color.copy(col);
  hubMats.forEach(m=>{m.color.copy(col).lerp(new T.Color(0xffffff),.25)});
  body.position.y=((h%100)/100-.4)*.07;
  let num=null;try{const bs=[...document.querySelectorAll('#garage .list button')];const bi=bs.findIndex(b=>b.classList.contains('on'));if(bi>=0)num=String(bi+1).padStart(2,'0')}catch(_){}
  redrawRoundel(/kestrel/i.test(nm)?'04':(num||String(h%46+1).padStart(2,'0')));
 }catch(_){}
}
addEventListener('hd:car-change',e=>{enforceSingleBody();applyCarIdentity(e.detail||window.CAR)});
// Upstream garage freezes the whole loop (paused=true) which leaves a stale world frame
// behind the panel. The garage only opens at the stationary grid (HD_RACE_ACTIVE guard),
// so keep rendering while it's open: the world car then updates live with each pick.
try{const ge=document.getElementById('garage');
 if(ge)new MutationObserver(()=>{if(!ge.hidden){try{if(typeof locked=='undefined'||locked)paused=false}catch(_){}}}).observe(ge,{attributes:true,childList:true,subtree:true});
}catch(_){}
enforceSingleBody();
if(window.CAR)applyCarIdentity(window.CAR);
window.HD_CINEDETAIL={endCine,enterMainMenu,get music(){return music},get menuState(){return menuState}};
})();
