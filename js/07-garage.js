// ---- garage: 46 cars, including the seven motors from the supplied sound reference ----
(()=>{
const paints=[0x9c0b10,0xd9a400,0x0d4f2b,0x123a7a,0xd9d9d6,0xc75a00,0x5b6470,0x0b6e78,0x222428];
const kits=['Clean tail','Lip spoiler','GT wing','Shark fin','Roof scoop'];
const forms={coupe:['long bonnet','short deck','fastback roof','notchback tail','raised shoulder','compact wedge'],hyper:['low wedge','teardrop canopy','long rear deck','short nose','central canopy','high tail'],track:['longtail aero','flat-floor nose','wide haunch','short-tail aero','high-downforce deck','low canopy'],roadster:['open deck','low windscreen','long bonnet','short-tail roadster','wide rear deck','compact roadster'],rally:['raised stance','short nose','roof intake','wide track','lamp pod','compact tail'],drift:['long nose','wide rear','low roof','short deck','wide front','extended tail']};
const cars=`Ferrari LaFerrari Aperta,12,9250,0,350,3,0,0
Lamborghini Huracán Coupé,10,8500,0,325,3.2,1,0
Aston Martin DB11,12,7000,1,322,3.9,2,0
Bugatti Chiron,16,6700,1,420,2.4,3,1
Ferrari 812 Superfast,12,8900,0,340,2.9,0,1
Lamborghini Aventador LP 720-4 50° Anniversario,12,8500,0,350,2.9,1,2
Ferrari Portofino,8,7500,1,320,3.5,0,0
Porsche 918 Spyder,8,9150,0,345,2.6,4,4
Bugatti Veyron 16.4,16,6500,1,407,2.5,3,1
Ferrari LaFerrari,12,9250,0,350,3,0,4
McLaren P1,8,8500,1,350,2.8,5,2
Mercedes-AMG GT R Coupé,8,7200,1,318,3.6,6,2
Aston Martin One-77,12,7500,0,354,3.7,2,1
Ferrari FXX K,12,9200,0,350,2.5,0,2
Lamborghini Aventador S Roadster,12,8500,0,350,3,1,1
Nissan GT-R Nismo,6,7100,1,315,2.8,4,2
McLaren 720S,8,8500,1,341,2.9,5,1
Lotus Evora Sport 410,6,7000,0,300,4.2,7,1
Bugatti Veyron Super Sport,16,6500,1,415,2.5,3,1
McLaren 570S Coupé,8,8500,1,328,3.2,5,0
Lamborghini Huracán Performante,10,8500,0,325,2.9,1,2
Honda NSX,6,7500,1,308,2.9,4,1
Ferrari Enzo,12,8200,0,355,3.6,0,4
BMW i8,3,6500,1,250,4.4,4,0
Ferrari F12tdf,12,8900,0,340,2.9,0,2
Aston Martin Vulcan,12,7700,0,360,2.9,2,2
Koenigsegg Regera,8,8250,1,410,2.8,8,1
Ferrari 458 Speciale A,8,9000,0,320,3,0,1
McLaren F1 GTR Longtail,12,7500,0,350,3.2,5,2
Lotus Exige Sport,6,7000,0,285,3.8,7,2
Jaguar F-Type SVR,8,7000,0,322,3.7,7,1
Ferrari F60 America,12,8700,0,340,3.1,0,0
Lamborghini Aventador Miura Homage,12,8500,0,350,2.9,1,0
Pagani Huayra Roadster,12,6700,1,370,2.8,8,1
Porsche 911 GT3 RS,6,9000,0,312,3.2,4,2
Aston Martin V12 Vanquish Zagato,12,7000,0,324,3.5,2,1
Alfa Romeo 4C,4,6500,1,258,4.5,0,0
Aston Martin V12 Vantage GT12,12,7750,0,297,3.5,2,2
Maserati GranTurismo MC Stradale,8,7500,0,303,4.5,6,1
Pagani Zonda Cinque,12,7500,0,350,3.4,8,4
Aston Martin Valkyrie,12,11000,0,402,2.6,2,2
BMW M4 GT3,6,7500,1,290,3.3,6,2
Koenigsegg Jesko,8,8500,1,480,2.8,8,2
Audi S1 Pikes Peak,5,8500,1,239,2.6,3,3
Nissan Silvia S15 2JZ,6,7200,1,300,4,4,2
Pagani Huayra R,12,9000,0,383,2.8,8,2`.split('\n').map((r,i)=>{const[name,...v]=r.split(','),[cyl,rpm,turbo,kmh,z,p,kit]=v.map(Number),h=k=>hash(i,k),n=name.toLowerCase();const style=/pikes peak|rally/.test(n)?'rally':/silvia|2jz|drift/.test(n)?'drift':/roadster|aperta|portofino|america/.test(n)?'roadster':/gt3|gtr|vulcan|fxx|valkyrie|gt12|huayra r|zonda/.test(n)?'track':/chiron|veyron|jesko|regera|laferrari|\bp1\b|918|enzo/.test(n)?'hyper':'coupe';return{name,cyl,form:forms[style][i%6],rpm,turbo,kit,style,paint:paints[p],w:.96+h(211)*.1,h:.9+h(212)*.16,l:.95+h(213)*.11,a:Math.max(.8,Math.min(1.35,1.35-(z-2.4)*.24)),t:kmh/3.6,g:kit==2?1.2:kit==1?1.05:.95}});
const trim=std(0x0b0c0e,.6,.35),kit=new T.Group();body.add(kit);
const piece=(w,h,d,x,y,z,m=trim)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;kit.add(o)};
const kestrel={name:'Project Kestrel #04',cyl:8,rpm:8200,turbo:true,kit:0,paint:0x00889a,w:1,h:1,l:1,a:1.08,t:88,g:1.02};let cur=0,query='',practiceMode='circuit';
const profiles={coupe:{shape:[1,1,1],drive:[1,1,1],label:'ROAD COUPE',note:'Balanced road setup'},hyper:{shape:[1.02,.88,1.12],drive:[1.08,1.18,.94],label:'HYPERCAR',note:'Long gearing · high top speed'},track:{shape:[1.08,.9,1.08],drive:[1.02,1.04,1.18],label:'TRACK SPEC',note:'Aero load · high grip'},roadster:{shape:[1.04,.88,1.02],drive:[.98,.96,.98],label:'ROADSTER',note:'Open cockpit · touring tune'},rally:{shape:[1.06,1.13,.98],drive:[1.1,.86,1.08],label:'RALLY SPEC',note:'Raised stance · short gearing'},drift:{shape:[1.1,.91,1.03],drive:[1.08,1.03,.78],label:'DRIFT SPEC',note:'Loose rear · wide stance'}};
function pick(i){cur=i;const c=cars[i];window.CAR=c;paint.color.set(c.paint).convertSRGBToLinear();const pr=profiles[c.style]||profiles.coupe;SPEC.a=c.a*pr.drive[0];SPEC.t=c.t*pr.drive[1];SPEC.g=c.g*pr.drive[2];SPEC.g0=SPEC.g;body.scale.set(c.w*pr.shape[0],c.h*pr.shape[1],c.l*pr.shape[2]);if(window.HD_CAR_SHAPE){window.HD_CAR_SHAPE.setStyle(c.style,i,pr.shape);window.HD_CAR_SHAPE.repairGroup.visible=false;window.HD_CAR_SHAPE.wheels.forEach(w=>{ w.h.scale.set(1,c.style==='rally'?1.08:1,c.style==='drift'?1.13:1)})}kit.clear();
if(c.style==='track'){piece(2.15,.065,.42,0,1.46,-2.14);for(const x of[-.68,.68])piece(.07,.42,.14,x,1.23,-2.12);piece(.08,.18,2.2,0,.97,-.95);for(const x of[-1,1])piece(.16,.18,1.5,x*.94,.42,.05)}
if(c.style==='hyper'){piece(.15,.35,1.48,0,1.08,-.72);for(const x of[-1,1]){piece(.13,.16,1.7,x*1.02,.4,-.2);piece(.08,.18,.85,x*.78,.38,.65)}}
if(c.style==='roadster'){for(const x of[-.48,.48]){piece(.09,.35,.1,x,1.19,-.64);piece(.1,.13,.24,x,1.36,-.72)}piece(1.7,.05,.3,0,.75,-2.18)}
if(c.style==='rally'){piece(.54,.22,.72,0,1.45,-.58);piece(2.02,.08,.36,0,1.4,-2.13);for(const x of[-.62,-.2,.2,.62]){const lamp=new T.Mesh(new T.CylinderGeometry(.11,.11,.055,20),std(0xe7eef0,.15,.22,{emissive:0xcbd8df,emissiveIntensity:.5}));lamp.rotation.x=Math.PI/2;lamp.position.set(x,.84,2.3);kit.add(lamp)}for(const x of[-1,1])piece(.16,.18,1.38,x*1.02,.47,0)}
if(c.style==='drift'){piece(2.05,.06,.4,0,1.4,-2.14);for(const x of[-1,1]){piece(.18,.22,1.25,x*1.04,.58,.08);piece(.1,.08,.9,x*.9,.3,.58)}}
if(c.style==='coupe')piece(1.65,.055,.26,0,.94,-2.2);
if(c.kit==1)piece(1.7,.06,.25,0,.98,-2.25);
if(c.kit==2){piece(2.05,.05,.42,0,1.42,-2.15);for(const x of[-.62,.62])piece(.06,.45,.18,x,1.18,-2.1);for(const x of[-1.03,1.03])piece(.04,.22,.5,x,1.42,-2.15)}
if(c.kit==3)piece(.05,.38,1.25,0,1.3,-1.35);
if(c.kit==4){piece(.42,.16,.65,0,1.5,-.55);piece(.34,.09,.04,0,1.5,-.22,std(0x000000,0,1))}
try{localStorage.setItem('hd-car',i)}catch(_){}window.dispatchEvent(new CustomEvent('hd:car-change',{detail:c}));draw()}
function selectStoryCar(){cur=-1;window.CAR=kestrel;SPEC.a=kestrel.a;SPEC.t=kestrel.t;SPEC.g=kestrel.g;SPEC.g0=SPEC.g;paint.color.set(kestrel.paint).convertSRGBToLinear();body.scale.set(1,.92,1.07);if(window.HD_CAR_SHAPE){window.HD_CAR_SHAPE.setStyle('hyper');window.HD_CAR_SHAPE.repairGroup.visible=true;window.HD_CAR_SHAPE.wheels.forEach(w=>{w.h.position.x=Math.sign(w.h.position.x)*1.02;w.h.position.y=.42;w.h.position.z=(w.front?1.4:-1.4)*1.07;w.h.scale.set(1,1,1)})}kit.clear();piece(2.08,.055,.39,0,1.35,-2.12,std(0x161d20,.72,.38));for(const x of[-.62,.62])piece(.06,.34,.14,x,1.16,-2.1,std(0x161d20,.72,.38));piece(.48,.18,.63,0,1.4,-.58,std(0x161d20,.72,.38));vel.set(0,0,0);window.dispatchEvent(new CustomEvent('hd:car-change',{detail:kestrel}))}
const ui=document.body.appendChild(document.createElement('div'));ui.id='garage';ui.hidden=true;ui.setAttribute('role','dialog');ui.setAttribute('aria-modal','true');ui.setAttribute('aria-label','Vehicle garage');
const btn=document.body.appendChild(document.createElement('button'));btn.id='gbtn';btn.textContent='GARAGE  /  Q';
let resumeAfterGarage=false;
const brand=n=>n.startsWith('Mercedes')?'MERCEDES':n.startsWith('Aston')?'ASTON MARTIN':n.startsWith('Lamborghini')?'LAMBORGHINI':n.startsWith('McLaren')?'MCLAREN':n.startsWith('Bugatti')?'BUGATTI':n.startsWith('Ferrari')?'FERRARI':n.startsWith('Porsche')?'PORSCHE':n.startsWith('Pagani')?'PAGANI':n.startsWith('Alfa')?'ALFA ROMEO':n.startsWith('Nissan')?'NISSAN':n.startsWith('Honda')?'HONDA':n.startsWith('BMW')?'BMW':n.startsWith('Lotus')?'LOTUS':n.startsWith('Jaguar')?'JAGUAR':n.startsWith('Maserati')?'MASERATI':n.split(' ')[0].toUpperCase();
const bar=(n,v)=>`<div class="st"><span>${n}</span><i><b style="width:${Math.round(Math.max(0,Math.min(1,v))*100)}%"></b></i></div>`;
function renderRoster(){const filtered=cars.map((q,i)=>({q,i})).filter(({q})=>`${q.name} ${brand(q.name)} ${(profiles[q.style]||profiles.coupe).label}`.toLowerCase().includes(query));const count=ui.querySelector('.car-count');if(count)count.textContent=`${filtered.length} / ${cars.length} VEHICLES`;return filtered.length?filtered.map(({q,i})=>`<button data-i="${i}" class="${i==cur?'on':''}" aria-pressed="${i==cur}" aria-label="Select ${q.name}, ${(profiles[q.style]||profiles.coupe).label}"><b>${String(i+1).padStart(2,'0')}</b><span><strong>${brand(q.name)}</strong><small>${q.name}</small></span><i>${(profiles[q.style]||profiles.coupe).label}</i></button>`).join(''):'<p class="list-empty">NO MATCHES — TRY A MAKE, MODEL OR BODY TYPE</p>'}
let previewCanvas=null,previewRenderer=null,previewScene=null,previewCamera=null,previewCar=null,previewRing=null,previewOrbit=0,previewRaf=0,previewLast=0,previewDrag=null;
function refreshPreview(){if(!previewScene)return;if(previewCar)previewScene.remove(previewCar);previewCar=car.clone(true);previewCar.position.set(0,0,0);previewCar.rotation.set(0,previewOrbit,0);previewScene.add(previewCar)}
function preparePreview(){if(!previewRenderer){previewScene=new T.Scene();previewScene.background=new T.Color(0x10171d);previewCamera=new T.PerspectiveCamera(32,2.2,.1,100);previewCamera.position.set(7.8,4.2,8.6);previewCamera.lookAt(0,.78,0);
previewRenderer=new T.WebGLRenderer({canvas:previewCanvas,alpha:false,antialias:true,powerPreference:'low-power'});previewRenderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));previewRenderer.outputEncoding=T.sRGBEncoding;previewRenderer.shadowMap.enabled=true;previewRenderer.shadowMap.type=T.PCFSoftShadowMap;
previewScene.add(new T.HemisphereLight(0xbad2e4,0x171216,1.55));const key=new T.DirectionalLight(0xffd2aa,3.1);key.position.set(-4,8,6);key.castShadow=true;key.shadow.mapSize.set(512,512);previewScene.add(key);const rim=new T.DirectionalLight(0x6eaeff,2.3);rim.position.set(4,4,-6);previewScene.add(rim);
const floor=new T.Mesh(new T.CircleGeometry(5.2,64),new T.MeshStandardMaterial({color:0x202a31,metalness:.48,roughness:.44}));floor.rotation.x=-Math.PI/2;floor.position.y=-.06;floor.receiveShadow=true;previewScene.add(floor);
previewRing=new T.Mesh(new T.TorusGeometry(3.5,.025,8,96),new T.MeshBasicMaterial({color:0xf0784e,transparent:true,opacity:.82}));previewRing.rotation.x=Math.PI/2;previewRing.position.y=-.025;previewScene.add(previewRing);
const ring2=new T.Mesh(new T.TorusGeometry(4.15,.012,6,96),new T.MeshBasicMaterial({color:0x87b6cc,transparent:true,opacity:.5}));ring2.rotation.x=Math.PI/2;ring2.position.y=-.02;ring2.userData.outer=true;previewScene.add(ring2);
previewCanvas.addEventListener('pointerdown',e=>{previewDrag=e.clientX;previewCanvas.setPointerCapture(e.pointerId)});previewCanvas.addEventListener('pointermove',e=>{if(previewDrag===null)return;previewOrbit+=(e.clientX-previewDrag)*.012;previewDrag=e.clientX;refreshPreview()});previewCanvas.addEventListener('pointerup',()=>previewDrag=null);previewCanvas.addEventListener('pointercancel',()=>previewDrag=null)}refreshPreview()}
function runPreview(now){if(ui.hidden){previewRaf=0;return}const dt=Math.min(.05,Math.max(0,(now-previewLast)/1000));previewLast=now;if(previewDrag===null)previewOrbit+=dt*.22;if(previewCar){previewCar.rotation.y=previewOrbit;previewCar.position.y=.025+Math.sin(now*.0017)*.035;previewCar.updateMatrixWorld()}previewRing.rotation.z+=dt*.16;const outer=previewScene.children.find(o=>o.userData.outer);if(outer)outer.rotation.z-=dt*.1;
const w=Math.max(1,previewCanvas.clientWidth),h=Math.max(1,previewCanvas.clientHeight);if(previewCanvas.width!==Math.round(w*previewRenderer.getPixelRatio())||previewCanvas.height!==Math.round(h*previewRenderer.getPixelRatio())){previewRenderer.setSize(w,h,false);previewCamera.aspect=w/h;previewCamera.updateProjectionMatrix()}
previewRenderer.render(previewScene,previewCamera);previewRaf=requestAnimationFrame(runPreview)}
function draw(){const c=cur<0?kestrel:cars[cur],number=cur<0?'STORY':String(cur+1).padStart(2,'0'),pr=cur<0?{drive:[1,1,1],label:'HOMOLOGATION PROTOTYPE',note:'Project Kestrel #04 · Bay 7 repairs'}:(profiles[c.style]||profiles.coupe),acc=c.a*pr.drive[0],speed=c.t*pr.drive[1],grip=c.g*pr.drive[2];ui.innerHTML=`<header class="garage-head"><div><small>HORIZON / VEHICLE SELECT</small><h2>GARAGE <em>${number}<i> / ${String(cars.length).padStart(2,'0')}</i></em></h2></div><button class="garage-close" aria-label="Close garage without starting">×</button></header><section class="car-card"><div class="car-index">${number}</div><div class="car-name"><small>${brand(c.name)} · ${pr.label}</small><h3>${c.name}</h3><p>${pr.note} <span>·</span> ${c.form||'prototype silhouette'} · ${kits[Math.max(0,c.kit)]} · ${c.cyl} CYLINDER${c.turbo?' · TURBO':''}</p><small class="audio-reference">${window.HD_AUDIO?.referenceFor(c)||'USER ENGINE RECORDING'}</small></div></section><div class="garage-stage" aria-label="Interactive three dimensional vehicle preview"><span>DRAG TO ROTATE · LIVE 3D SPEC</span></div><section class="stats">${bar('ACCELERATION',(acc-.6)/.75)}${bar('TOP SPEED',(speed-55)/62)}${bar('GRIP',(grip-.5)/.75)}<div class="speedline"><span>PROFILED TOP SPEED</span><b>${Math.round(speed*3.6)} <i>KM/H</i></b></div></section><section class="event-select"><small>CHOOSE A PRACTICE EVENT</small><div><button type="button" data-mode="circuit" aria-pressed="${practiceMode==='circuit'}" class="${practiceMode==='circuit'?'on':''}">Circuit<em>3 laps · traffic</em></button><button type="button" data-mode="time" aria-pressed="${practiceMode==='time'}" class="${practiceMode==='time'?'on':''}">Time attack<em>1 lap · solo</em></button><button type="button" data-mode="drift" aria-pressed="${practiceMode==='drift'}" class="${practiceMode==='drift'?'on':''}">Drift test<em>1 lap · score</em></button></div></section><div class="roster-head"><span>CAR COLLECTION</span><span class="car-count"></span></div><label class="car-search"><span>FIND A CAR</span><input type="search" aria-label="Search by make, model, or body type" placeholder="Try rally, track, roadster…" autocomplete="off"></label><div class="list"></div><footer><button id="practice-start" type="button">START PRACTICE RUN →</button><span>ESC CLOSES · SELECTION SAVED</span></footer>`;if(!previewCanvas){previewCanvas=document.createElement('canvas');previewCanvas.id='garage-preview';previewCanvas.setAttribute('aria-label','Drag to rotate selected vehicle in 3D')}ui.querySelector('.garage-stage').append(previewCanvas);if(previewScene)refreshPreview();const search=ui.querySelector('.car-search input');search.value=query;search.oninput=()=>{query=search.value.trim().toLowerCase();ui.querySelector('.list').innerHTML=renderRoster()};ui.querySelector('.list').innerHTML=renderRoster()}
function closeGarage(resume=true){ui.hidden=true;if(previewRaf){cancelAnimationFrame(previewRaf);previewRaf=0}if(resume&&resumeAfterGarage){paused=false;window.HD_AUDIO?.pause(false)}resumeAfterGarage=false;btn.focus()}
function openGarage(){if(window.HD_RACE_ACTIVE||window.HD_STORY_MODE)return;resumeAfterGarage=false;paused=true;window.HD_AUDIO?.pause(true);draw();ui.hidden=false;ui.tabIndex=0;ui.focus();preparePreview();previewLast=performance.now();if(!previewRaf)previewRaf=requestAnimationFrame(runPreview)}
ui.onclick=e=>{if(e.target.closest('.garage-close')){closeGarage(false);return}const mode=e.target.closest('[data-mode]')?.dataset.mode;if(mode){practiceMode=mode;ui.querySelectorAll('[data-mode]').forEach(b=>{const on=b.dataset.mode===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});return}if(e.target.closest('#practice-start')){closeGarage(false);window.HD_RACE?.startPractice(practiceMode);return}const i=e.target.closest('[data-i]')?.dataset.i;if(i!==undefined)pick(+i)};
ui.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();closeGarage();return}if(e.key==='Tab'){const els=[...ui.querySelectorAll('button:not([disabled]),input:not([disabled])')],first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}return}if(e.target.matches('input'))return;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((cur+1)%cars.length)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((cur+cars.length-1)%cars.length)}};
const toggle=()=>{if(document.body.classList.contains('gate-open')||window.HD_STORY_MODE)return;if(ui.hidden)openGarage();else closeGarage()};btn.onclick=toggle;
function savedIndex(){let i=0;try{i=+localStorage.getItem('hd-car')||0}catch(_){}return cars[i]?i:0}
window.HD_GARAGE={lockForStory(){selectStoryCar();ui.hidden=true;btn.disabled=true;btn.textContent='KESTREL / STORY SPEC';btn.setAttribute('aria-label','Project Kestrel is locked for story mode')},unlockForPractice(){btn.disabled=false;btn.textContent='GARAGE  /  Q';btn.setAttribute('aria-label','Open vehicle garage');if(cur<0)pick(savedIndex())},openForPractice(){window.HD_RACE?.preparePractice();openGarage()},openForMission(){selectStoryCar();btn.disabled=true;btn.textContent='KESTREL / STORY SPEC'},setRaceActive(on){btn.disabled=!!on||!!window.HD_STORY_MODE}};
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='q'&&!e.repeat)toggle();if(e.key=='Escape'&&!ui.hidden)closeGarage()});
pick(savedIndex())})();
let last=performance.now();
begin=mine;R.setAnimationLoop(now=>{const dt=Math.min((now-last)/1000,.04);last=now;const livePresentation=window.HD_PRESENTATION_ACTIVE&&window.HD_PRESENTATION_ACTIVE();if(paused&&!livePresentation)return;U.time.value=now/1000;if(!paused){drive(dt,now);clip(pos.x,pos.z);extras();race(dt,now);game(dt);wheelM.rotation.z=-steer*1.4;headM.rotation.y=steer*.5;}else{clip(pos.x,pos.z);extras();}
sky.position.copy(cam.position);sun.target.position.copy(pos);sun.position.copy(pos).addScaledVector(U.sunD.value,120);
cam.updateMatrixWorld();U.sunV.value.copy(U.sunD.value).transformDirection(cam.matrixWorldInverse);
ext();ext2();ext3();ext6();ext4();ext5();if((RF^=1)||fog.uniforms.hq.value)reflect();R.setRenderTarget(main);R.render(scene,cam);
const u=fog.uniforms;u.col.value=main.texture;u.dep.value=main.depthTexture;u.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);u.eye.value.copy(cam.position);u.k.value=fogK;const sv=cam.position.clone().addScaledVector(U.sunD.value,500),front=sv.clone().sub(cam.position).dot(cam.getWorldDirection(new V()))>0;sv.project(cam);u.sp.value.set(sv.x*.5+.5,sv.y*.5+.5,front?1:0);u.vp.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);pass(fog,fogRT);
bl(fogRT,a,1,0,1.1);bl(a,b,0,1,0);bl(b,c,1,0,0);bl(c,e,0,1,0);{const w=comp.uniforms;w.dep.value=main.depthTexture;w.inv.value.copy(u.inv.value);w.eye.value.copy(cam.position);pass(comp,null);w.prev.value.copy(u.vp.value)}
mx.clearRect(0,0,260,260);pts.forEach((p,i)=>i%4||dot(p,'#fffa',2));dot(pts[10],'#fff',6);rivals.forEach(c=>{if(c.g.visible)dot(c.g.position,'#fb0',5)});PICKUPS.forEach(pk=>{if(pk.timer<=0)dot(pk.m.position,'#3df',4)});dot(pos,'#f33',7)});
