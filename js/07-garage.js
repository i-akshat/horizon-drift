// ---- garage: 46 cars, including the seven supplied engine sounds ----
(()=>{
const paints=[0x9c0b10,0xd9a400,0x0d4f2b,0x123a7a,0xd9d9d6,0xc75a00,0x5b6470,0x0b6e78,0x222428];
const kits=['Clean tail','Lip spoiler','GT wing','Shark fin','Roof scoop'];
const forms={coupe:['long bonnet','short deck','fastback roof','notchback tail','raised shoulder','compact wedge'],hyper:['low wedge','teardrop canopy','long rear deck','short nose','central canopy','high tail'],track:['longtail aero','flat-floor nose','wide haunch','short-tail aero','high-downforce deck','low canopy'],roadster:['open deck','low windscreen','long bonnet','short-tail roadster','wide rear deck','compact roadster'],rally:['raised stance','short nose','roof intake','wide track','lamp pod','compact tail'],drift:['long nose','wide rear','low roof','short deck','wide front','extended tail']};
const cars=`Veloria Aurora Aperta,12,9250,0,350,3,0,0,roadster,valkyrie
Taurex Tempesta Coupé,10,8500,0,325,3.2,1,0,coupe,valkyrie
Ashcombe Regent 11,12,7000,1,322,3.9,2,0,coupe,valkyrie
Imperon Sovereign,16,6700,1,420,2.4,3,1,hyper,jesko
Veloria 8-12 Lampo,12,8900,0,340,2.9,0,1,coupe,valkyrie
Taurex Furia 700 Jubilee,12,8500,0,350,2.9,1,2,coupe,valkyrie
Veloria Riviera,8,7500,1,320,3.5,0,0,roadster,valkyrie
Stahlwind 9-Volt Spyder,8,9150,0,345,2.6,4,4,hyper,m4
Imperon Monarch 16.4,16,6500,1,407,2.5,3,1,hyper,jesko
Veloria Aurora,12,9250,0,350,3,0,4,hyper,valkyrie
Marrick Q1,8,8500,1,350,2.8,5,2,hyper,f1
Silbern AX-R Coupé,8,7200,1,318,3.6,6,2,coupe,m4
Ashcombe Solo-77,12,7500,0,354,3.7,2,1,coupe,valkyrie
Veloria XR-K,12,9200,0,350,2.5,0,2,track,valkyrie
Taurex Furia S Roadster,12,8500,0,350,3,1,1,roadster,valkyrie
Kaido R-Spec Sakura,6,7100,1,315,2.8,4,2,coupe,s15
Marrick 700S,8,8500,1,341,2.9,5,1,coupe,f1
Thistlewood Ember Sport,6,7000,0,300,4.2,7,1,coupe,s1
Imperon Monarch Ultra,16,6500,1,415,2.5,3,1,hyper,jesko
Marrick 560C Coupé,8,8500,1,328,3.2,5,0,coupe,f1
Taurex Tempesta Corsa,10,8500,0,325,2.9,1,2,coupe,valkyrie
Hoshin NXR,6,7500,1,308,2.9,4,1,coupe,jesko
Veloria Ferrante,12,8200,0,355,3.6,0,4,hyper,valkyrie
Bavaro e-Volt,3,6500,1,250,4.4,4,0,coupe,m4
Veloria 12 Stradale,12,8900,0,340,2.9,0,2,coupe,valkyrie
Ashcombe Tempest,12,7700,0,360,2.9,2,2,track,valkyrie
Nordvik Rapid,8,8250,1,410,2.8,8,1,hyper,jesko
Veloria 450 Sfida,8,9000,0,320,3,0,1,coupe,valkyrie
Marrick F9 Longtail,12,7500,0,350,3.2,5,2,track,f1
Thistlewood Sprite Sport,6,7000,0,285,3.8,7,2,coupe,s1
Felmont Claw SVX,8,7000,0,322,3.7,7,1,coupe,m4
Veloria America 60,12,8700,0,340,3.1,0,0,roadster,valkyrie
Taurex Furia Classica,12,8500,0,350,2.9,1,0,coupe,valkyrie
Zefiro Brezza Roadster,12,6700,1,370,2.8,8,1,roadster,huayra
Stahlwind 9T3 Track,6,9000,0,312,3.2,4,2,track,m4
Ashcombe Vantoro Lancia-Nera,12,7000,0,324,3.5,2,1,coupe,valkyrie
Serpenta 4S,4,6500,1,258,4.5,0,0,coupe,s1
Ashcombe V12 GT-Twelve,12,7750,0,297,3.5,2,2,track,valkyrie
Tridara Corsa Stradale,8,7500,0,303,4.5,6,1,coupe,m4
Zefiro Cinque-Venti,12,7500,0,350,3.4,8,4,track,huayra
Ashcombe Seraph,12,11000,0,402,2.6,2,2,track,valkyrie
Bavaro M-Four GT,6,7500,1,290,3.3,6,2,track,m4
Nordvik Javelin,8,8500,1,480,2.8,8,2,hyper,jesko
Vierling S1 Summit,5,8500,1,239,2.6,3,3,rally,s1
Kaido S-Drift 2J,6,7200,1,300,4,4,2,drift,s15
Zefiro Saetta R,12,9000,0,383,2.8,8,2,track,huayra`.split('\n').map((r,i)=>{const[name,...v]=r.split(','),[style,snd]=v.splice(7),[cyl,rpm,turbo,kmh,z,p,kit]=v.map(Number),h=k=>hash(i,k),n=name.toLowerCase();return{snd,name,cyl,form:forms[style][i%6],rpm,turbo,kit,style,paint:paints[p],w:.96+h(211)*.1,h:.9+h(212)*.16,l:.95+h(213)*.11,a:Math.max(.8,Math.min(1.35,1.35-(z-2.4)*.24)),t:kmh/3.6,g:kit==2?1.2:kit==1?1.05:.95}});
const trim=std(0x0b0c0e,.6,.35),kit=new T.Group();body.add(kit);
const piece=(w,h,d,x,y,z,m=trim)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;kit.add(o)};
let cur=0,query='',styleFilter='all',practiceMode='circuit';
const PAINT_KEY='hd-paint-v1';
let paintByCar={};
try{const stored=localStorage.getItem(PAINT_KEY);const parsed=window.HD_STORAGE?.parseGaragePaintMap?window.HD_STORAGE.parseGaragePaintMap(stored):(stored?JSON.parse(stored):{});paintByCar=parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?parsed:{}}catch(_){paintByCar={}}
function savePaints(){try{localStorage.setItem(PAINT_KEY,JSON.stringify(paintByCar))}catch(_){}}
function factoryPaintHex(c){return '#'+(Number(c.paint)>>>0).toString(16).padStart(6,'0')}
function normalizePaint(hex){if(window.HD_STORAGE?.normalizePaintHex)return window.HD_STORAGE.normalizePaintHex(hex);return typeof hex==='string'&&/^#[0-9a-f]{6}$/i.test(hex.trim())?hex.trim().toLowerCase():null}
function customPaint(i){return paintByCar[i]||null}
function applyCarPaint(c,i){const hex=customPaint(i)||factoryPaintHex(c);paint.color.set(hex).convertSRGBToLinear();paint.needsUpdate=true;if(window.HD_MIRROR_PAINT){window.HD_MIRROR_PAINT.color.copy(paint.color);window.HD_MIRROR_PAINT.needsUpdate=true}return hex}
function carEventDetail(i){const c=cars[i];const custom=customPaint(i);return custom?{...c,paint:parseInt(custom.slice(1),16)}:c}
window.HD_GARAGE_PAINT={
  getCurrent(){return customPaint(cur)},
  getFor(i){return customPaint(i)},
  set(hex){const normalized=normalizePaint(hex);if(!normalized||!cars[cur])return null;paintByCar[cur]=normalized;savePaints();applyCarPaint(cars[cur],cur);window.dispatchEvent(new CustomEvent('hd:car-change',{detail:carEventDetail(cur)}));return normalized},
  clear(){if(!cars[cur])return null;delete paintByCar[cur];savePaints();const hex=applyCarPaint(cars[cur],cur);window.dispatchEvent(new CustomEvent('hd:car-change',{detail:carEventDetail(cur)}));return hex}
};
const profiles={coupe:{shape:[1,1,1],drive:[1,1,1],label:'ROAD COUPE',note:'Balanced road setup'},hyper:{shape:[1.02,.88,1.12],drive:[1.08,1.18,.94],label:'HYPERCAR',note:'Long gearing · high top speed'},track:{shape:[1.08,.9,1.08],drive:[1.02,1.04,1.18],label:'TRACK SPEC',note:'Aero load · high grip'},roadster:{shape:[1.04,.88,1.02],drive:[.98,.96,.98],label:'ROADSTER',note:'Open cockpit · touring tune'},rally:{shape:[1.06,1.13,.98],drive:[1.1,.86,1.08],label:'RALLY SPEC',note:'Raised stance · short gearing'},drift:{shape:[1.1,.91,1.03],drive:[1.08,1.03,.78],label:'DRIFT SPEC',note:'Loose rear · wide stance'}};
function pick(i,focusRoster=false){cur=i;const c=cars[i];window.CAR=c;applyCarPaint(c,i);const pr=profiles[c.style]||profiles.coupe;SPEC.a=c.a*pr.drive[0];SPEC.t=c.t*pr.drive[1];SPEC.g=c.g*pr.drive[2];SPEC.g0=SPEC.g;body.scale.set(c.w*pr.shape[0],c.h*pr.shape[1],c.l*pr.shape[2]);if(window.HD_CAR_SHAPE){window.HD_CAR_SHAPE.setStyle(c.style,i,pr.shape);window.HD_CAR_SHAPE.repairGroup.visible=false;window.HD_CAR_SHAPE.wheels.forEach(w=>{ w.h.scale.set(1,c.style==='rally'?1.08:1,c.style==='drift'?1.13:1)})}kit.clear();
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
try{localStorage.setItem('hd-car',i)}catch(_){}window.dispatchEvent(new CustomEvent('hd:car-change',{detail:carEventDetail(i)}));draw(focusRoster?`[data-i="${cur}"]`:null)}
const ui=document.body.appendChild(document.createElement('div'));ui.id='garage';ui.hidden=true;ui.setAttribute('role','dialog');ui.setAttribute('aria-modal','true');ui.setAttribute('aria-label','Vehicle garage');
const btn=document.body.appendChild(document.createElement('button'));btn.id='gbtn';btn.textContent='GARAGE  /  Q';
let resumeAfterGarage=false,garageReturnFocus=null;
const brand=n=>n.split(' ')[0].toUpperCase();
const bar=(n,v)=>`<div class="st"><span>${n}</span><i><b style="width:${Math.round(Math.max(0,Math.min(1,v))*100)}%"></b></i></div>`;
function filteredCars(){return cars.map((q,i)=>({q,i})).filter(({q})=>(styleFilter==='all'||q.style===styleFilter)&&`${q.name} ${brand(q.name)} ${(profiles[q.style]||profiles.coupe).label}`.toLowerCase().includes(query))}
function stepSelection(delta){const list=filteredCars();if(!list.length)return false;let pos=list.findIndex(({i})=>i===cur);if(pos<0)pos=delta>0?-1:0;const next=list[(pos+delta+list.length)%list.length];pick(next.i,true);return true}
function renderRoster(){const filtered=filteredCars();const count=ui.querySelector('.car-count');if(count)count.textContent=`${filtered.length} / ${cars.length} VEHICLES`;return filtered.length?filtered.map(({q,i})=>`<button data-i="${i}" class="${i==cur?'on':''}" aria-pressed="${i==cur}" aria-label="Select ${q.name}, ${(profiles[q.style]||profiles.coupe).label}"><b>${String(i+1).padStart(2,'0')}</b><span><strong>${brand(q.name)}</strong><small>${q.name}</small></span><i>${(profiles[q.style]||profiles.coupe).label}</i></button>`).join(''):'<p class="list-empty">NO MATCHES — TRY A MAKE, MODEL OR BODY TYPE</p>'}
let previewCanvas=null,previewRenderer=null,previewScene=null,previewCamera=null,previewCar=null,previewRing=null,previewOrbit=.65,previewTargetOrbit=null,previewCamPos=[7.8,4.2,8.6],previewLook=[0,.78,0],previewRaf=0,previewLast=0,previewDrag=null;const _previewCamTarget=new T.Vector3();
function refreshPreview(){if(!previewScene)return;if(previewCar)previewScene.remove(previewCar);previewCar=car.clone(true);previewCar.position.set(0,0,0);previewCar.rotation.set(0,previewOrbit,0);previewScene.add(previewCar)}
function preparePreview(){if(!previewRenderer){previewScene=new T.Scene();previewScene.background=new T.Color(0x10171d);previewCamera=new T.PerspectiveCamera(32,2.2,.1,100);previewCamera.position.set(...previewCamPos);previewCamera.lookAt(...previewLook);
previewRenderer=new T.WebGLRenderer({canvas:previewCanvas,alpha:false,antialias:true,powerPreference:'low-power'});previewRenderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));previewRenderer.outputEncoding=T.sRGBEncoding;previewRenderer.toneMapping=T.ACESFilmicToneMapping;previewRenderer.toneMappingExposure=1.08;previewRenderer.shadowMap.enabled=true;previewRenderer.shadowMap.type=T.PCFSoftShadowMap;
previewScene.add(new T.HemisphereLight(0xbad2e4,0x171216,1.55));const key=new T.DirectionalLight(0xffd2aa,3.1);key.position.set(-4,8,6);key.castShadow=true;key.shadow.mapSize.set(512,512);previewScene.add(key);const rim=new T.DirectionalLight(0x6eaeff,2.3);rim.position.set(4,4,-6);previewScene.add(rim);
const floor=new T.Mesh(new T.CircleGeometry(5.2,64),new T.MeshStandardMaterial({color:0x202a31,metalness:.48,roughness:.44}));floor.rotation.x=-Math.PI/2;floor.position.y=-.06;floor.receiveShadow=true;previewScene.add(floor);
previewRing=new T.Mesh(new T.TorusGeometry(3.5,.025,8,96),new T.MeshBasicMaterial({color:0xf0784e,transparent:true,opacity:.82}));previewRing.rotation.x=Math.PI/2;previewRing.position.y=-.025;previewScene.add(previewRing);
const ring2=new T.Mesh(new T.TorusGeometry(4.15,.012,6,96),new T.MeshBasicMaterial({color:0x87b6cc,transparent:true,opacity:.5}));ring2.rotation.x=Math.PI/2;ring2.position.y=-.02;ring2.userData.outer=true;previewScene.add(ring2);
previewCanvas.addEventListener('pointerdown',e=>{previewDrag=e.clientX;previewTargetOrbit=null;previewCanvas.setPointerCapture(e.pointerId)});previewCanvas.addEventListener('pointermove',e=>{if(previewDrag===null)return;previewOrbit+=(e.clientX-previewDrag)*.012;previewDrag=e.clientX;refreshPreview()});previewCanvas.addEventListener('pointerup',()=>previewDrag=null);previewCanvas.addEventListener('pointercancel',()=>previewDrag=null)}refreshPreview()}
window.HD_GARAGE_CAM=(mode)=>{const m={hero:{o:.65,p:[7.8,4.2,8.6],l:[0,.78,0]},brake:{o:-1.1,p:[4.2,1.6,4.5],l:[0,.5,0.6]},rear:{o:3.1,p:[7.2,3.4,7.8],l:[0,.82,-0.3]}}[mode];if(!m)return;previewTargetOrbit=m.o;previewCamPos=m.p;previewLook=m.l};
function runPreview(now){if(ui.hidden){previewRaf=0;return}const dt=Math.min(.05,Math.max(0,(now-previewLast)/1000));previewLast=now;if(previewTargetOrbit!==null){previewOrbit+=(previewTargetOrbit-previewOrbit)*Math.min(1,dt*7);if(Math.abs(previewTargetOrbit-previewOrbit)<.01)previewTargetOrbit=null}else if(previewDrag===null)previewOrbit+=dt*.22;if(previewCamera){_previewCamTarget.set(previewCamPos[0],previewCamPos[1],previewCamPos[2]);previewCamera.position.lerp(_previewCamTarget,Math.min(1,dt*7));previewCamera.lookAt(...previewLook)}if(previewCar){previewCar.rotation.y=previewOrbit;previewCar.position.y=.025+Math.sin(now*.0017)*.035;previewCar.updateMatrixWorld()}previewRing.rotation.z+=dt*.16;const outer=previewScene.children.find(o=>o.userData.outer);if(outer)outer.rotation.z-=dt*.1;
const w=Math.max(1,previewCanvas.clientWidth),h=Math.max(1,previewCanvas.clientHeight);if(previewCanvas.width!==Math.round(w*previewRenderer.getPixelRatio())||previewCanvas.height!==Math.round(h*previewRenderer.getPixelRatio())){previewRenderer.setSize(w,h,false);previewCamera.aspect=w/h;previewCamera.updateProjectionMatrix()}
previewRenderer.render(previewScene,previewCamera);previewRaf=requestAnimationFrame(runPreview)}
function draw(refocus=null){if(!refocus&&!ui.hidden&&ui.contains(document.activeElement)){const ae=document.activeElement;if(ae.matches('[data-i]'))refocus=`[data-i="${cur}"]`;else if(ae.matches('[data-filter]'))refocus=`[data-filter="${styleFilter}"]`;else if(ae.matches('[data-mode]'))refocus=`[data-mode="${practiceMode}"]`;else if(ae.id==='practice-start')refocus='#practice-start';else if(ae.matches('.garage-close'))refocus='.garage-close';else if(ae.matches('.car-search input'))refocus='.car-search input'}const c=cars[cur]||cars[0],number=String(cur+1).padStart(2,'0'),pr=profiles[c.style]||profiles.coupe,acc=c.a*pr.drive[0],speed=c.t*pr.drive[1],grip=c.g*pr.drive[2];ui.innerHTML=`<header class="garage-head"><div><small>HORIZON / VEHICLE SHOWROOM</small><h2>GARAGE <em>${number}<i> / ${String(cars.length).padStart(2,'0')}</i></em></h2></div><button class="garage-close" aria-label="Close garage without starting">×</button></header><div class="garage-body"><div class="garage-left"><section class="car-card"><div class="car-index">${number}</div><div class="car-name"><small>${brand(c.name)} · ${pr.label}</small><h3>${c.name}</h3><p>${pr.note} <span>·</span> ${c.form||'prototype silhouette'} · ${kits[Math.max(0,c.kit)]} · ${c.cyl} CYLINDER${c.turbo?' · TURBO':''}</p><small class="audio-reference">${window.HD_AUDIO?.referenceFor(c)||'ENGINE SOUND'}</small></div></section><div class="garage-stage" aria-label="Interactive three dimensional vehicle preview"><span>DRAG TO ROTATE · LIVE 3D SPEC</span></div><section class="stats">${bar('ACCELERATION',(acc-.6)/.75)}${bar('TOP SPEED',(speed-55)/62)}${bar('GRIP',(grip-.5)/.75)}<div class="speedline"><span>PROFILED TOP SPEED</span><b>${Math.round(speed*3.6)} <i>KM/H</i></b></div></section></div><div class="garage-right"><section class="event-select"><small>CHOOSE AN EVENT</small><div><button type="button" data-mode="circuit" aria-pressed="${practiceMode==='circuit'}" class="${practiceMode==='circuit'?'on':''}">Circuit<em>3 laps · traffic</em></button><button type="button" data-mode="time" aria-pressed="${practiceMode==='time'}" class="${practiceMode==='time'?'on':''}">Time attack<em>1 lap · solo</em></button><button type="button" data-mode="drift" aria-pressed="${practiceMode==='drift'}" class="${practiceMode==='drift'?'on':''}">Drift test<em>1 lap · score</em></button></div></section><div class="roster-head"><span>CAR COLLECTION</span><span class="car-count" aria-live="polite"></span></div><div class="hd-garage-filters" role="tablist" aria-label="Filter cars by class">${['all','coupe','hyper','track','roadster','rally','drift'].map(st=>`<button type="button" data-filter="${st}" class="${styleFilter===st?'on':''}">${st.toUpperCase()}</button>`).join('')}</div><label class="car-search"><span>FIND A CAR</span><input type="search" aria-label="Search by make, model, or body type" placeholder="Try rally, track, roadster…" autocomplete="off"></label><div class="list"></div></div></div><footer><button id="practice-start" type="button">START RACE →</button><span>ESC CLOSES · SELECTION SAVED</span></footer>`;if(!previewCanvas){previewCanvas=document.createElement('canvas');previewCanvas.id='garage-preview';previewCanvas.setAttribute('aria-label','Drag to rotate selected vehicle in 3D')}ui.querySelector('.garage-stage').append(previewCanvas);if(previewScene)refreshPreview();const search=ui.querySelector('.car-search input');search.value=query;search.oninput=()=>{query=search.value.trim().toLowerCase();ui.querySelector('.list').innerHTML=renderRoster()};ui.querySelector('.list').innerHTML=renderRoster();if(refocus&&!ui.hidden){const target=ui.querySelector(refocus);if(target){target.focus();if(target.matches('[data-i]'))target.scrollIntoView?.({block:'nearest'})}}}
function closeGarage(resume=true,suppressMenu=false){ui.hidden=true;document.body.classList.remove('hd-garage-open');if(previewRaf){cancelAnimationFrame(previewRaf);previewRaf=0}if(resume&&resumeAfterGarage){paused=false;window.HD_AUDIO?.pause(false)}resumeAfterGarage=false;const returnFocus=garageReturnFocus;garageReturnFocus=null;if(!suppressMenu&&!window.HD_RACE_ACTIVE&&!window.HD_STORY_MODE){const menu=document.getElementById('hd-menu-shell'),exit=document.getElementById('hd-exit-screen');if(menu&&menu.hidden&&(!exit||exit.hidden))window.HD_UI?.showMenu?.()}const menuOpener=document.querySelector('#hd-menu-shell [data-hd-action="garage"]');const canRestore=returnFocus&&returnFocus!==document.body&&returnFocus!==document.documentElement&&returnFocus.isConnected&&!returnFocus.closest('[hidden]');const target=canRestore?returnFocus:menuOpener&&!menuOpener.closest('[hidden]')?menuOpener:btn;target.focus()}
function openGarage(){if((window.HD_RACE_ACTIVE&&!window.HD_FREE_ROAM)||window.HD_STORY_MODE)return;garageReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;resumeAfterGarage=!!window.HD_RACE_ACTIVE;paused=true;window.HD_AUDIO?.pause(true);draw();ui.hidden=false;document.body.classList.add('hd-garage-open');ui.tabIndex=0;ui.focus();preparePreview();previewLast=performance.now();if(!previewRaf)previewRaf=requestAnimationFrame(runPreview)}
ui.onclick=e=>{if(e.target.closest('.garage-close')){closeGarage();return}const flt=e.target.closest('[data-filter]')?.dataset.filter;if(flt){styleFilter=flt;ui.querySelectorAll('[data-filter]').forEach(b=>{const on=b.dataset.filter===flt;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});ui.querySelector('.list').innerHTML=renderRoster();return}const mode=e.target.closest('[data-mode]')?.dataset.mode;if(mode){practiceMode=mode;ui.querySelectorAll('[data-mode]').forEach(b=>{const on=b.dataset.mode===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});return}if(e.target.closest('#practice-start')){closeGarage(false,true);window.HD_RACE?.startPractice(practiceMode);return}const i=e.target.closest('[data-i]')?.dataset.i;if(i!==undefined)pick(+i,true)};
ui.onkeydown=e=>{e.stopPropagation();const inSearch=e.target.matches('input');if(e.key==='Escape'){e.preventDefault();if(inSearch&&e.target.value){e.target.value='';query='';ui.querySelector('.list').innerHTML=renderRoster();return}closeGarage();return}if(e.key==='Tab'){const els=[...ui.querySelectorAll('button:not([disabled]),input:not([disabled])')],first=els[0],last=els[els.length-1];if(!els.length)return;if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}return}if(inSearch){if(e.key==='Enter'){const first=filteredCars()[0];if(first){e.preventDefault();pick(first.i,true)}return}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();stepSelection(e.key==='ArrowDown'?1:-1)}return}if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();stepSelection(1)}else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();stepSelection(-1)}else if(e.key==='Home'){e.preventDefault();const first=filteredCars()[0];if(first)pick(first.i,true)}else if(e.key==='End'){e.preventDefault();const list=filteredCars();if(list.length)pick(list[list.length-1].i,true)}};
const toggle=()=>{if(document.body.classList.contains('gate-open')||window.HD_STORY_MODE||window.HD_PRESENTATION_ACTIVE?.()||document.getElementById('hd-world-map')?.hidden===false)return;if(ui.hidden)openGarage();else closeGarage()};btn.onclick=toggle;
function savedIndex(){let i=0;try{i=+localStorage.getItem('hd-car')||0}catch(_){}return cars[i]?i:0}
window.HD_GARAGE={unlockForPractice(){btn.disabled=false;btn.textContent='GARAGE  /  Q';btn.setAttribute('aria-label','Open vehicle garage');if(cur<0)pick(savedIndex())},openForPractice(){window.HD_RACE?.preparePractice();openGarage()},setRaceActive(on){btn.disabled=!!on&&!window.HD_FREE_ROAM}};
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='q'&&!e.repeat)toggle();if(e.key=='Escape'&&!ui.hidden)closeGarage()});
window.addEventListener('hd:car-change',()=>{if(previewScene&&!ui.hidden)refreshPreview()});
pick(savedIndex())})();
let last=performance.now();
const _sunProj=new V(),_sunRel=new V(),_camDir=new V();
begin=mine;R.setAnimationLoop(now=>{const dt=Math.min((now-last)/1000,.04);last=now;const livePresentation=window.HD_PRESENTATION_ACTIVE&&window.HD_PRESENTATION_ACTIVE();if(paused&&!livePresentation)return;U.time.value=now/1000;if(!paused){drive(dt,now);clip(pos.x,pos.z);extras();race(dt,now);game(dt);wheelM.rotation.z=-steer*1.4;headM.rotation.y=steer*.5;}else{clip(pos.x,pos.z);extras();}
sky.position.copy(cam.position);sun.target.position.copy(pos);sun.position.copy(pos).addScaledVector(U.sunD.value,120);
cam.updateMatrixWorld();U.sunV.value.copy(U.sunD.value).transformDirection(cam.matrixWorldInverse);
ext();ext2();ext3();ext6();ext4();ext5();if((RF^=1)||fog.uniforms.hq.value)reflect();R.setRenderTarget(main);R.render(scene,cam);window.__HD_SCENE_CALLS=R.info.render.calls;window.__HD_SCENE_TRIS=R.info.render.triangles;
const u=fog.uniforms;u.col.value=main.texture;u.dep.value=main.depthTexture;u.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);u.eye.value.copy(cam.position);u.k.value=fogK;_sunProj.copy(cam.position).addScaledVector(U.sunD.value,500);const front=_sunRel.copy(_sunProj).sub(cam.position).dot(cam.getWorldDirection(_camDir))>0;_sunProj.project(cam);u.sp.value.set(_sunProj.x*.5+.5,_sunProj.y*.5+.5,front?1:0);u.vp.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);pass(fog,fogRT);
bl(fogRT,a,1,0,1.1);bl(a,b,0,1,0);bl(b,c,1,0,0);bl(c,e,0,1,0);{const w=comp.uniforms;w.dep.value=main.depthTexture;w.inv.value.copy(u.inv.value);w.eye.value.copy(cam.position);pass(comp,null);w.prev.value.copy(u.vp.value)}
mx.clearRect(0,0,260,260);mx.strokeStyle='rgba(255,255,255,0.28)';mx.lineWidth=4;mx.beginPath();pts.forEach((p,i)=>{const x=130+p.x*.36,y=130+p.z*.36;i?mx.lineTo(x,y):mx.moveTo(x,y)});mx.closePath();mx.stroke();dot(pts[10],'#fff',5);rivals.forEach(c=>{if(c.g.visible)dot(c.g.position,'#fb0',4)});PICKUPS.forEach(pk=>{if(pk.timer<=0)dot(pk.m.position,'#3df',3.5)});{const px=130+pos.x*.36,py=130+pos.z*.36;mx.save();mx.translate(px,py);mx.rotate(-yaw);mx.fillStyle='#ff5733';mx.beginPath();mx.moveTo(0,8);mx.lineTo(-5,-6);mx.lineTo(5,-6);mx.closePath();mx.fill();mx.restore()}});
