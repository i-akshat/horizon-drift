// ---- garage: 46 cars, including the seven motors from the supplied sound reference ----
(()=>{
const paints=[0x9c0b10,0xd9a400,0x0d4f2b,0x123a7a,0xd9d9d6,0xc75a00,0x5b6470,0x0b6e78,0x222428];
const kits=['Clean tail','Lip spoiler','GT wing','Shark fin','Roof scoop'];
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
Pagani Huayra R,12,9000,0,383,2.8,8,2`.split('\n').map((r,i)=>{const[name,...v]=r.split(','),[cyl,rpm,turbo,kmh,z,p,kit]=v.map(Number),h=k=>hash(i,k);return{name,cyl,rpm,turbo,kit,paint:paints[p],w:.96+h(211)*.1,h:.9+h(212)*.16,l:.95+h(213)*.11,a:Math.max(.8,Math.min(1.35,1.35-(z-2.4)*.24)),t:kmh/3.6,g:kit==2?1.2:kit==1?1.05:.95}});
const trim=std(0x0b0c0e,.6,.35),kit=new T.Group();body.add(kit);
const piece=(w,h,d,x,y,z,m=trim)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;kit.add(o)};
let cur=0;
function pick(i){cur=i;const c=cars[i];window.CAR=c;SPEC.a=c.a;SPEC.t=c.t;SPEC.g=c.g;paint.color.set(c.paint).convertSRGBToLinear();body.scale.set(c.w,c.h,c.l);kit.clear();
if(c.kit==1)piece(1.7,.06,.25,0,.98,-2.25);
if(c.kit==2){piece(2.05,.05,.42,0,1.42,-2.15);for(const x of[-.62,.62])piece(.06,.45,.18,x,1.18,-2.1);for(const x of[-1.03,1.03])piece(.04,.22,.5,x,1.42,-2.15)}
if(c.kit==3)piece(.05,.38,1.25,0,1.3,-1.35);
if(c.kit==4){piece(.42,.16,.65,0,1.5,-.55);piece(.34,.09,.04,0,1.5,-.22,std(0x000000,0,1))}
try{localStorage.setItem('hd-car',i)}catch(_){}window.dispatchEvent(new CustomEvent('hd:car-change',{detail:c}));draw()}
const ui=document.body.appendChild(document.createElement('div'));ui.id='garage';ui.hidden=true;
const btn=document.body.appendChild(document.createElement('button'));btn.id='gbtn';btn.textContent='GARAGE  /  Q';
const brand=n=>n.startsWith('Mercedes')?'MERCEDES':n.startsWith('Aston')?'ASTON MARTIN':n.startsWith('Lamborghini')?'LAMBORGHINI':n.startsWith('McLaren')?'MCLAREN':n.startsWith('Bugatti')?'BUGATTI':n.startsWith('Ferrari')?'FERRARI':n.startsWith('Porsche')?'PORSCHE':n.startsWith('Pagani')?'PAGANI':n.startsWith('Alfa')?'ALFA ROMEO':n.startsWith('Nissan')?'NISSAN':n.startsWith('Honda')?'HONDA':n.startsWith('BMW')?'BMW':n.startsWith('Lotus')?'LOTUS':n.startsWith('Jaguar')?'JAGUAR':n.startsWith('Maserati')?'MASERATI':n.split(' ')[0].toUpperCase();
const bar=(n,v)=>`<div class="st"><span>${n}</span><i><b style="width:${Math.round(Math.max(0,Math.min(1,v))*100)}%"></b></i></div>`;
function draw(){const c=cars[cur];ui.innerHTML=`<header class="garage-head"><div><small>HORIZON / VEHICLE SELECT</small><h2>GARAGE <em>${String(cur+1).padStart(2,'0')}<i> / ${String(cars.length).padStart(2,'0')}</i></em></h2></div><button class="garage-close" aria-label="Close garage">×</button></header><section class="car-card"><div class="car-index">${String(cur+1).padStart(2,'0')}</div><div class="car-name"><small>${brand(c.name)}</small><h3>${c.name}</h3><p>${kits[c.kit]} <span>·</span> ${c.cyl} CYLINDER${c.turbo?' · TURBO':''}</p></div></section><section class="stats">${bar('ACCELERATION',(c.a-.6)/.75)}${bar('TOP SPEED',(c.t-55)/62)}${bar('GRIP',(c.g-.5)/.75)}<div class="speedline"><span>MAX SPEED</span><b>${Math.round(c.t*3.6)} <i>KM/H</i></b></div></section><div class="roster-head"><span>CAR COLLECTION</span><span>${cars.length} VEHICLES</span></div><div class="list">${cars.map((q,i)=>`<button data-i="${i}" class="${i==cur?'on':''}" aria-label="Select ${q.name}"><b>${String(i+1).padStart(2,'0')}</b><span><strong>${brand(q.name)}</strong><small>${q.name}</small></span><i>${i==cur?'●':'↗'}</i></button>`).join('')}</div><footer>↑ ↓ SELECT <span>CLICK TO DRIVE</span><span>ESC CLOSE</span></footer>`}
ui.onclick=e=>{if(e.target.closest('.garage-close')){ui.hidden=true;return}const i=e.target.closest('[data-i]')?.dataset.i;if(i!==undefined)pick(+i)};
ui.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((cur+1)%cars.length)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((cur+cars.length-1)%cars.length)}if(e.key==='Escape'){e.preventDefault();ui.hidden=true}};
const toggle=()=>{ui.hidden=!ui.hidden;btn.blur();if(!ui.hidden){draw();ui.tabIndex=0;ui.focus()}};btn.onclick=toggle;
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='q'&&!e.repeat)toggle();if(e.key=='Escape')ui.hidden=true});
let saved=0;try{saved=+localStorage.getItem('hd-car')||0}catch(_){}pick(cars[saved]?saved:0)})();
let last=performance.now();
begin=mine;R.setAnimationLoop(now=>{const dt=Math.min((now-last)/1000,.04);last=now;if(paused)return;U.time.value=now/1000;drive(dt,now);clip(pos.x,pos.z);extras();race(dt,now);game(dt);wheelM.rotation.z=-steer*1.4;headM.rotation.y=steer*.5;
sky.position.copy(cam.position);sun.target.position.copy(pos);sun.position.copy(pos).addScaledVector(U.sunD.value,120);
cam.updateMatrixWorld();U.sunV.value.copy(U.sunD.value).transformDirection(cam.matrixWorldInverse);
ext();ext2();ext3();ext6();ext4();ext5();if((RF^=1)||fog.uniforms.hq.value)reflect();R.setRenderTarget(main);R.render(scene,cam);
const u=fog.uniforms;u.col.value=main.texture;u.dep.value=main.depthTexture;u.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);u.eye.value.copy(cam.position);u.k.value=fogK;const sv=cam.position.clone().addScaledVector(U.sunD.value,500),front=sv.clone().sub(cam.position).dot(cam.getWorldDirection(new V()))>0;sv.project(cam);u.sp.value.set(sv.x*.5+.5,sv.y*.5+.5,front?1:0);u.vp.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);pass(fog,fogRT);
bl(fogRT,a,1,0,1.1);bl(a,b,0,1,0);bl(b,c,1,0,0);bl(c,e,0,1,0);{const w=comp.uniforms;w.dep.value=main.depthTexture;w.inv.value.copy(u.inv.value);w.eye.value.copy(cam.position);pass(comp,null);w.prev.value.copy(u.vp.value)}
mx.clearRect(0,0,260,260);pts.forEach((p,i)=>i%4||dot(p,'#fffa',2));dot(pts[10],'#fff',6);rivals.forEach(c=>dot(c.g.position,'#fb0',5));PICKUPS.forEach(pk=>{if(pk.timer<=0)dot(pk.m.position,'#3df',4)});dot(pos,'#f33',7)});
