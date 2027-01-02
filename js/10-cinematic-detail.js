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
let music=null,musicOn=true,musicPlayCd=0,musicLastT=performance.now();
try{musicOn=localStorage.getItem('hd-music')!=='0'}catch(_){}
const mBtn=document.createElement('button');mBtn.id='hd-music-btn';mBtn.type='button';
mBtn.textContent=musicOn?'MUSIC ON':'MUSIC OFF';mBtn.setAttribute('aria-pressed',String(musicOn));document.body.appendChild(mBtn);
function tryPlayMusic(){
 if(!music||!musicOn||document.hidden||(window.HD_AUDIO&&window.HD_AUDIO.muted))return;
 const now=performance.now();if(now<musicPlayCd)return;
 musicPlayCd=now+1200;
 if(music.paused)music.play().catch(()=>{});
}
mBtn.addEventListener('click',()=>{
 musicOn=!musicOn;
 mBtn.textContent=musicOn?'MUSIC ON':'MUSIC OFF';
 mBtn.setAttribute('aria-pressed',String(musicOn));
 try{localStorage.setItem('hd-music',musicOn?'1':'0')}catch(_){}
 if(musicOn){initMusic();musicPlayCd=0;tryPlayMusic()}
 else if(music){music.pause()}
});
function initMusic(){
 if(music)return;
 try{music=new Audio('sounds/music/the-last-horizon.mp3');music.preload='none';music.loop=true;music.volume=0;
  music.addEventListener('error',()=>console.warn('[HD] Soundtrack unavailable'));
 }catch(_){music=null}
}
const gesture=()=>{initMusic();if(musicOn&&!document.hidden&&!(window.HD_AUDIO&&window.HD_AUDIO.muted))tryPlayMusic()};
addEventListener('pointerdown',gesture,{passive:true});addEventListener('keydown',gesture);
document.addEventListener('visibilitychange',()=>{if(!music)return;if(document.hidden)music.pause();else if(musicOn&&!(window.HD_AUDIO&&window.HD_AUDIO.muted)){musicPlayCd=0;tryPlayMusic()}});
window.addEventListener('hd:mute-change',e=>{if(!music)return;if(e.detail)music.pause();else if(musicOn){musicPlayCd=0;tryPlayMusic()}});
function musicTick(){
 if(!music)return;
 const now=performance.now(),dt=Math.min(.25,Math.max(.001,(now-musicLastT)/1000));musicLastT=now;
 const muted=(window.HD_AUDIO&&window.HD_AUDIO.muted)||!musicOn||document.hidden;
 const inMenu=window.HD_PRESENTATION_ACTIVE&&window.HD_PRESENTATION_ACTIVE();
 const board=$('mission-board'),boardOn=board&&!board.hidden;
 const garage=$('garage'),garageOn=garage&&!garage.hidden;
 const spd=typeof vel!='undefined'?Math.hypot(vel.x,vel.z):0;
 const isPaused=typeof paused!='undefined'&&paused;
 let tv=0;
 if(!muted){
  const base=inMenu?.42:boardOn?.34:garageOn?.3:isPaused?.24:(spd>4?.2:.26);
  tv=clamp(base*(typeof musicVolFactor!='undefined'?musicVolFactor:1),0,1);
 }
 const k=1-Math.exp(-dt*4.5);
 music.volume=clamp(music.volume+(tv-music.volume)*k,0,1);
 if(tv>0.01&&music.paused)tryPlayMusic();
 if(tv<=0.005&&music.volume<.015&&!music.paused){music.volume=0;music.pause()}
}
setInterval(musicTick,80);

/* ---------- visible detailing: track gantry, chimneys+smoke, flags, decals, brake boards ---------- */
let smokePuffs=[];
try{
 const signTex=paintTex(1024,160,g=>{g.fillStyle='#14181d';g.fillRect(0,0,1024,160);g.fillStyle='#d71920';g.fillRect(0,132,1024,10);
  g.fillStyle='#e8e9ea';g.font='700 60px sans-serif';g.textAlign='center';g.fillText('HORIZON DRIFT — DECCAN RIDGE',512,72);
  g.fillStyle='#9aa3ad';g.font='28px sans-serif';g.fillText('MOUNTAIN CIRCUIT · TIME & WEATHER TRIAL',512,112)});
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
 // Trackside service bay + 3D Start/Finish Truss Bridge by the start gantry
 const p0=pts[16],n0=pts[17],d0=n0.clone().sub(p0).normalize(),bx=p0.x+d0.z*15,bz=p0.z-d0.x*15;
 const grp=new T.Group();grp.position.set(bx,height(bx,bz),bz);grp.rotation.y=Math.atan2(d0.x,d0.z);scene.add(grp);
 const steel=std(0x394048,.7,.45),redM=std(0x8c161a,.4,.5),darkM=std(0x17191c,.5,.6),canopyM=std(0x1e293b,.75,.15);
 const add=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;grp.add(o);return o};
 add(new T.BoxGeometry(4.4,.12,1.2),steel,0,.95,0);for(const x of[-2,2])add(new T.BoxGeometry(.12,.9,1),darkM,x,.45,0);
 add(new T.BoxGeometry(1.1,1.7,.7),redM,-3.1,.85,.2);add(new T.BoxGeometry(1.1,1.7,.7),steel,3.1,.85,-.2);
 // Paddock canopy tent & fuel drums
 add(new T.BoxGeometry(7.2,.14,4.2),canopyM,0,3.25,-1.2);
 for(const cx of[-3.3,3.3])for(const cz of[-3.1,.7])add(new T.CylinderGeometry(.06,.07,3.25,8),steel,cx,1.62,cz);
 for(let i=0;i<2;i++)add(new T.CylinderGeometry(.32,.32,.95,12),i?redM:std(0xd97706,.45,.35),-4.2,.48,-1.5+i*.85);
 for(let i=0;i<3;i++)add(new T.TorusGeometry(.42,.16,10,20).rotateX(Math.PI/2),darkM,2.2,.18+i*.34,1.3);
 add(new T.BoxGeometry(.7,.25,.3),glow(3.2,2.6,1.6),0,4.4,0);add(new T.CylinderGeometry(.07,.09,4.4,8),steel,0,2.2,-.5);
 // 3D Steel Truss Start/Finish Bridge across pts[16]
 const br=new T.Group();br.position.set(p0.x,p0.y,p0.z);br.rotation.y=Math.atan2(d0.x,d0.z);scene.add(br);
 const bAdd=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;br.add(o);return o};
 for(const sx of[-9.2,9.2]){
  bAdd(new T.BoxGeometry(.9,.5,.9),std(0x475569,.85,.1),sx,.25,0);
  bAdd(new T.BoxGeometry(.55,8.2,.55),steel,sx,4.1,0);
 }
 bAdd(new T.BoxGeometry(19.4,1.15,.95),steel,0,7.9,0);
 bAdd(new T.BoxGeometry(18.6,.12,1.05),redM,0,7.32,0);
 // 5-light starting gantry pods
 const lightPodMat=glow(2.8,.18,.12);
 for(let li=-2;li<=2;li++){
  bAdd(new T.BoxGeometry(.58,.58,.24),darkM,li*.95,6.85,.5);
  bAdd(new T.CylinderGeometry(.14,.14,.08,12).rotateX(Math.PI/2),lightPodMat,li*.95,6.85,.62);
 }
 // Gantry cloth banners are placed by 06-world-and-life.js (ext6) to avoid z-fighting duplicates.
}catch(err){console.warn('[HD] Plant4/Bay7 dressing skipped',err)}
try{ // Car number roundels + centre stripe decals (children of body, scale with garage picks)
 const roundel=paintTex(256,256,g=>{g.clearRect(0,0,256,256);g.beginPath();g.arc(128,128,112,0,7);g.fillStyle='#e8e9ea';g.fill();
  g.lineWidth=10;g.strokeStyle='#14181d';g.stroke();g.fillStyle='#14181d';g.font='italic 800 118px sans-serif';g.textAlign='center';g.fillText('04',128,168)});
 roundel.encoding=T.sRGBEncoding;
 const rMat=new T.MeshStandardMaterial({map:roundel,transparent:true,roughness:.5,metalness:.2,polygonOffset:true,polygonOffsetFactor:-2});
 for(const sx of[-1,1]){const d=new T.Mesh(new T.PlaneGeometry(.48,.48),rMat);d.position.set(sx*1.13,.66,-.95);d.rotation.y=sx*Math.PI/2;body.add(d)}
}catch(err){console.warn('[HD] decals skipped',err)}
try{ // braking-zone boards ahead of the sharpest corners (curvature-scanned)
 const scored=[];
 for(let k=20;k<600;k+=10){const a=pts[(k-15+600)%600],b=pts[k],c=pts[(k+15)%600];
  const v1=b.clone().sub(a).normalize(),v2=c.clone().sub(b).normalize();scored.push({k,ang:v1.angleTo(v2)})}
 scored.sort((x,y)=>y.ang-x.ang);
 const mkBoard=(txt)=>paintTex(256,128,g=>{g.fillStyle='#0e1218';g.fillRect(0,0,256,128);g.fillStyle='#ff5733';g.fillRect(0,0,256,14);g.fillRect(0,114,256,14);g.strokeStyle='#ffb703';g.lineWidth=6;g.strokeRect(5,16,246,96);
  g.fillStyle='#f8fafc';g.font='italic 800 50px sans-serif';g.textAlign='center';g.fillText(txt,128,82)});
 scored.slice(0,6).forEach((s,i)=>{const bk=(s.k-32+600)%600,p=pts[bk],n=pts[(bk+1)%600],d=n.clone().sub(p).normalize(),sd=i%2?1:-1;
  const x=p.x+d.z*9.8*sd,z=p.z-d.x*9.8*sd,y=height(x,z);
  const pole=new T.Mesh(new T.CylinderGeometry(.07,.09,2.6,8),std(0x2a2f36,.8,.4));pole.position.set(x,y+1.3,z);scene.add(pole);
  const bd=new T.Mesh(new T.PlaneGeometry(2.4,1.2),new T.MeshStandardMaterial({map:mkBoard(i<2?'BRAKE 120':'BRAKE 60'),roughness:.6,side:2}));
  bd.position.set(x,y+2.9,z);bd.rotation.y=Math.atan2(d.x,d.z)+Math.PI;scene.add(bd)});
}catch(err){console.warn('[HD] brake boards skipped',err)}

/* objective chip (campaign clarity while racing) */
const chip=document.createElement('div');chip.id='hd-obj-chip';chip.hidden=true;document.body.appendChild(chip);
let chipCd=0;
function chipTick(){
 chip.hidden=true;
}

/* gamepad (centralized poll; clears pad inputs cleanly on disconnect) */
let gpPrev=[],gpWasConnected=false;
function pollPad(){
 let gp=null;try{const gs=navigator.getGamepads?navigator.getGamepads():[];for(const g of gs)if(g&&g.connected){gp=g;break}}catch(_){}
 if(typeof K=='undefined')return;
 if(!gp){
  if(gpWasConnected){K.a=K.d=K.w=K.s=K[' ']=K.shift=false;gpWasConnected=false;gpPrev=[]}
  return;
 }
 gpWasConnected=true;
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
 try{const ge=document.getElementById('garage');if(ge&&ge.hidden)car.visible=true}catch(_){}
 if(optReduced){try{shake=0;comp.uniforms.spd.value=0}catch(_){}}
 else if(typeof opt!='undefined'&&opt.shake!=1){try{shake=Math.min(1,shake*opt.shake)}catch(_){}}
 musicTick();
 try{const ge=document.getElementById('garage');if(ge&&!ge.hidden)comp.uniforms.spd.value=0}catch(_){}
 pollPad();
 if(++chipCd>20){chipCd=0;chipTick()}
 if(smokePuffs.length){const t=now/1000;
  for(const s of smokePuffs){const u=s.userData;let ph=(u.ph+t*.028*(1+u.ci*.15))%1;
   s.position.set(u.x+ph*10+Math.sin(t*.5+u.ph*20)*1.2,u.y+ph*13,u.z+ph*4);
   const sc=1.6+ph*5.5;s.scale.set(sc,sc,1);s.material.opacity=.18*Math.sin(ph*Math.PI)}}
};
/* ---------- authoritative graphics & motion options (UI owned by 11-story-cinematics.js) ---------- */
const DEFAULT_OPT={musicVol:1,quality:'high',shake:1,reduced:false,renderScale:1,reflections:true};
let opt={...DEFAULT_OPT};
try{const raw=JSON.parse(localStorage.getItem('hd-menu-settings')||'null');if(raw)opt={...DEFAULT_OPT,...raw}}catch(_){}
{const storedReduced=localStorage.getItem('hd-reduced');if(storedReduced==='1'||(storedReduced===null&&reduced))opt.reduced=true;}
let optReduced=!!opt.reduced;
function saveOpt(){try{localStorage.setItem('hd-menu-settings',JSON.stringify(opt));localStorage.setItem('hd-reduced',opt.reduced?'1':'0')}catch(_){}}
let musicVolFactor=opt.musicVol==null?1:opt.musicVol;
function applyOpt(){
 try{musicVolFactor=opt.musicVol}catch(_){}
 try{const rs=clamp(Number(opt.renderScale)||1,.6,1);const basePr=opt.quality=='high'?Math.min(devicePixelRatio,1.75):opt.quality=='medium'?1.25:.8;const pr=Math.max(.5,basePr*rs);window.HD_PR_CAP=pr;R.setPixelRatio(pr);size()}catch(_){}
 try{const sz=opt.quality=='high'?4096:opt.quality=='medium'?2048:1024;if(sun.shadow.mapSize.x!=sz){sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}catch(_){}
 try{fog.uniforms.hq.value=(opt.quality=='low'||opt.reflections===false)?0:1}catch(_){}
 optReduced=!!opt.reduced;window.HD_SHAKE=opt.reduced?0:opt.shake??1;
 document.body.classList.toggle('hd-reduced-motion',optReduced);
}
function setOpt(patch){if(!patch||typeof patch!=='object')return;opt={...opt,...patch};saveOpt();applyOpt()}
function resetOpt(){opt={...DEFAULT_OPT};saveOpt();applyOpt();return opt}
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
 }catch(_){}
}
const accentMat=new T.MeshStandardMaterial({color:0x1a2029,metalness:.72,roughness:.34});
try{for(const sx of[-1,1]){const strip=new T.Mesh(new T.BoxGeometry(.032,.068,2.15),accentMat);strip.position.set(sx*1.01,.31,-.08);body.add(strip)}}catch(_){}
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
const _hubTint=new T.Color(0x262d38);
function applyCarIdentity(c){
 if(!c)return;
 try{
  let h=0;const nm=(c.name||'CAR')+'';for(const ch of nm)h=(h*31+ch.charCodeAt(0))>>>0;
  // Tucked dark brushed carbon skirt + anodized gunmetal wheel hub subtly harmonized with the real car paint
  accentMat.color.setHex(0x1a2029);
  if(typeof paint!=='undefined'&&paint.color)_hubTint.setHex(0x262d38).lerp(paint.color,.22);
  else _hubTint.setHex(0x3a4350);
  hubMats.forEach(m=>{m.color.copy(_hubTint)});
  body.position.y=0;
  let num=null;try{const bs=[...document.querySelectorAll('#garage .list button')];const bi=bs.findIndex(b=>b.classList.contains('on'));if(bi>=0)num=String(bi+1).padStart(2,'0')}catch(_){}
  redrawRoundel(num||String(h%46+1).padStart(2,'0'));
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
window.HD_CINEDETAIL={get opt(){return opt},setOpt,resetOpt,applyOpt,get music(){return music},setMusicVol(v){setOpt({musicVol:clamp(Number(v)||0,0,1)})},applyQuality(q){setOpt({quality:['high','medium','low'].includes(q)?q:'high'})},setShake(v){setOpt({shake:clamp(Number(v)||0,0,1.5)})},setReduced(on){setOpt({reduced:!!on})},setRenderScale(v){setOpt({renderScale:clamp(Number(v)||1,.6,1)})},setReflections(on){setOpt({reflections:!!on})}};
})();
