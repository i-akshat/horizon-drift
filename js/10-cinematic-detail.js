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
#hd-cine-skip{position:absolute;right:22px;bottom:22px;background:none;border:1px solid #ffffff66;color:#fff;padding:9px 18px;font:italic 700 16px "Saira Condensed",sans-serif;letter-spacing:.22em;cursor:pointer;pointer-events:auto}
#hd-cine-title{position:fixed;inset:0;z-index:59;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;pointer-events:none;background:radial-gradient(ellipse at center,#0000,#000a)}
#hd-cine-title[hidden]{display:none}
#hd-cine-title img{width:min(80vw,720px);filter:drop-shadow(0 18px 36px #000d)}
#hd-cine-title .t{letter-spacing:.4em;color:#c7cbd0;font-size:15px}
.story-panel .hd-brand-logo{width:100%;max-width:520px;display:block;margin:0 auto 10px}
#hd-music-btn{position:fixed;right:16px;top:58px;z-index:35;background:#0b0d11cc;color:#fff;border:1px solid #ffffff33;padding:6px 12px;font:italic 700 14px "Saira Condensed",sans-serif;letter-spacing:.12em;cursor:pointer}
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
 if(!muted)tv=gate?.5:boardOn?.34:(spd>4?0:.22);
 music.volume+=(tv-music.volume)*.05;
 if(tv>0&&music.paused)music.play().catch(()=>{});
 if(tv==0&&music.volume<.02&&!music.paused)music.pause();
}

/* ---------- cinematic opening (Sequences A–E), then upstream story panel ---------- */
const intro=$('story-intro');
const fade=document.createElement('div');fade.id='hd-cine-fade';fade.innerHTML='<button id="hd-cine-skip" type="button">SKIP ▸▸</button>';document.body.appendChild(fade);
const title2=document.createElement('div');title2.id='hd-cine-title';title2.hidden=true;
title2.innerHTML='<img src="assets/brand/logo.png" alt="Horizon Drift"><div class="t">THE FACTORY’S FINAL LAP</div>';document.body.appendChild(title2);
let cineActive=false,cineT0=performance.now(),wasLocked=false;
try{let gLoop=0;while(typeof tod!='undefined'&&tod!=2&&gLoop++<3){dispatchEvent(new KeyboardEvent('keydown',{key:'t'}));dispatchEvent(new KeyboardEvent('keyup',{key:'t'}))}}catch(_){}
if(intro&&!reduced){cineActive=true;try{wasLocked=locked;locked=true}catch(_){}intro.style.display='none';fade.style.opacity='.97';fade.style.pointerEvents='auto'}
else{fade.remove()}
function endCine(){
 if(!cineActive)return;cineActive=false;title2.hidden=true;
 fade.style.opacity='0';fade.style.pointerEvents='none';
 setTimeout(()=>fade.remove(),650);
 if(intro)intro.style.display='';
 try{locked=wasLocked;for(const k in K)K[k]=false}catch(_){}
}
fade.addEventListener('pointerdown',e=>{if(e.target.id=='hd-cine-skip'||e.target==fade)endCine()});
fade.addEventListener('click',e=>{if(e.target.id=='hd-cine-skip')endCine()});
addEventListener('keydown',e=>{if(cineActive&&performance.now()-cineT0>700&&!e.metaKey&&!e.ctrlKey&&!e.altKey)endCine()});
const gy=(x,z)=>height(x,z);
function cineFrame(now){
 if(!cineActive)return;
 const t=(now-cineT0)/1000;
 if(t<3.5){fade.style.opacity=String(.97-t*.045);const f=t/3.5;cam.position.set(TX-150+f*55,gy(TX,TZ)+16+f*4,TZ+110-f*45);cam.lookAt(TX,gy(TX,TZ)+10,TZ)}
 else if(t<8){const f=(t-3.5)/4.5;cam.position.set(TX-95+f*40,gy(TX,TZ)+11-f*3,TZ+65-f*35);cam.lookAt(TX,gy(TX,TZ)+9,TZ);fade.style.opacity='0'}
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
 for(const sx of[-1,1]){const d=new T.Mesh(new T.PlaneGeometry(.85,.85),rMat);d.position.set(sx*1.14,.78,-.15);d.rotation.y=sx*Math.PI/2;body.add(d)}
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
 const board=$('mission-board'),on=board&&!board.hidden;
 const t=$('mission-title');
 if(window.HD_STORY_MODE&&!on&&t&&t.textContent){chip.hidden=false;const txt=t.textContent.trim();if(chip.textContent!=txt)chip.textContent=txt}
 else chip.hidden=true;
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
 cineFrame(now);
 musicTick();
 pollPad();
 if(++chipCd>20){chipCd=0;chipTick()}
 if(smokePuffs.length){const t=now/1000;
  for(const s of smokePuffs){const u=s.userData;let ph=(u.ph+t*.028*(1+u.ci*.15))%1;
   s.position.set(u.x+ph*10+Math.sin(t*.5+u.ph*20)*1.2,u.y+ph*13,u.z+ph*4);
   const sc=2+ph*9;s.scale.set(sc,sc,1);s.material.opacity=.32*Math.sin(ph*Math.PI)}}
};
window.HD_CINEDETAIL={endCine,get music(){return music}};
})();
