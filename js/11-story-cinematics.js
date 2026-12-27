// ---- v1.15.0 Grand Landing Page, Live 3D Main Menu, SVG Portraits & Pure-Race Story Cinematics ----
(()=>{
  const $ = id => document.getElementById(id);
  const hasThree = () => typeof cam !== 'undefined' && typeof pos !== 'undefined' && typeof car !== 'undefined';

  // ---- 0. Cinematic Loading Curtain ----
  const loader = document.createElement('div');
  loader.id = 'hd-loader';
  loader.innerHTML = `
    <img class="hd-load-logo" src="assets/brand/logo.png" alt="Horizon Drift">
    <div class="hd-load-bar"><i id="hd-load-fill"></i></div>
    <div class="hd-load-sub" id="hd-load-txt">INITIALIZING VANGUARD PLANT 4 · BAY 7</div>
  `;
  document.body.appendChild(loader);
  const loadFill = $('hd-load-fill');
  const loadTxt = $('hd-load-txt');
  const loadSteps = [
    [38, 'ERODING DECCAN RIDGE HEIGHTFIELD'],
    [70, 'CALIBRATING PROJECT KESTREL #04'],
    [100, 'VANGUARD PLANT 4 · 4:15 PM']
  ];
  let stepIdx = 0;
  const loadIv = setInterval(() => {
    if (stepIdx < loadSteps.length) {
      if (loadFill) loadFill.style.width = loadSteps[stepIdx][0] + '%';
      if (loadTxt) loadTxt.textContent = loadSteps[stepIdx][1];
      stepIdx++;
    } else {
      clearInterval(loadIv);
      loader.classList.add('done');
      setTimeout(() => { loader.remove(); revealLanding(); }, 550);
    }
  }, 240);

  // ---- 1. Canon Cast with Stylized SVG Portraits ----
  const svgAvatar = (accent, visorColor, badge) => `
    <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" fill="#0b121a"/>
      <circle cx="24" cy="18" r="9" fill="#1e293b" stroke="${accent}" stroke-width="1.6"/>
      <path d="M16 17h16l-2 5H18z" fill="${visorColor}" opacity="0.85"/>
      <path d="M8 44c2-9 9-13 16-13s14 4 16 13" fill="#15202b" stroke="${accent}" stroke-width="1.4"/>
      <text x="24" y="42" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="7" font-weight="700">${badge}</text>
    </svg>`;

  const CAST = {
    AR: { code: 'AR', name: 'ARJUN MEHTA', role: 'TEST DRIVER · KESTREL #04', color: '#ff5733', svg: svgAvatar('#ff5733', '#38bdf8', 'KESTREL') },
    RG: { code: 'RG', name: 'RAGHAV NAIR', role: 'MASTER FABRICATOR · BAY 7', color: '#f3b56c', svg: svgAvatar('#f3b56c', '#94a3b8', 'BAY 07') },
    EL: { code: 'EL', name: 'ELENA VANCE', role: 'HOMOLOGATION AUDITOR · PACE CAR', color: '#38bdf8', svg: svgAvatar('#38bdf8', '#e2e8f0', 'AUDIT') },
    MR: { code: 'MR', name: 'MEERA JOSHI', role: 'PLANT 4 OPERATIONS LEAD', color: '#34d399', svg: svgAvatar('#34d399', '#cbd5e1', 'PLANT 4') },
    KV: { code: 'KV', name: 'KAVITA MENON', role: 'QUALITY & ARCHIVE INSPECTOR', color: '#a78bfa', svg: svgAvatar('#a78bfa', '#e2e8f0', 'ARCHIVE') },
    DR: { code: 'DR', name: 'DEVENDRA RAO', role: 'MAINTENANCE ELECTRICIAN', color: '#60a5fa', svg: svgAvatar('#60a5fa', '#94a3b8', 'POWER') },
    NK: { code: 'NK', name: 'NIKHIL', role: 'TELEMETRY ENGINEER', color: '#fbbf24', svg: svgAvatar('#fbbf24', '#38bdf8', 'TRACE') }
  };

  // Pure-race storyline: zero mid-race interruptions. All story & consequences play between races.
  const CUTSCENES = {
    0: {
      id: 'C00 · PROLOGUE',
      title: 'THE PLACE THAT MADE US',
      tod: 0, rain: 0,
      beats: [
        { who: 'MR', cam: 'plant', sub: 'VANGUARD PLANT 4 · 4:15 PM · DECOMMISSIONING NOTICE', line: 'The gate closes at six. The review team gets the run, the trace, and the inspection record. If they like what they see, they consider the specialist unit. That is all I can promise.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · SALVAGED FRONT-LEFT ASSEMBLY', line: 'I fabricated this front-left bracket from the bench drawing we had. Scrap steel’s tougher than their spreadsheets—just bring the car and the trace back in one piece.' },
        { who: 'EL', cam: 'hero', sub: 'AUDIT TABLET · HOMOLOGATION BENCHMARK', line: 'Five connected one-lap sectors, raw telemetry logged from the first timing beam. I am not here to save Plant 4, Arjun. I am here to sign what the data proves.' },
        { who: 'AR', cam: 'cockpit', sub: 'PROJECT KESTREL #04 · FATHER’S BRASS KEY', line: 'Telemetry is live. Five sectors before six o’clock. Let’s put the whole car on the record.' }
      ]
    },
    1: {
      id: 'C01 · POST-RACE 01 CONSEQUENCE',
      title: 'A NUMBER IN THE MARGIN',
      tod: 0, rain: 0.08,
      beats: [
        { who: 'NK', cam: 'hero', sub: 'SERVICE APRON · TRACE 01 ARCHIVED', line: 'First sector trace is locked. Wait—there is a component reference in the margin that doesn’t match the build summary.' },
        { who: 'AR', cam: 'bracket', sub: 'FRONT-LEFT CORNER · STAMPED REFERENCE', line: 'That number on the trace—it is the same reference stamped on the front-left bracket.' },
        { who: 'EL', cam: 'chase', sub: 'DECCAN RIDGE · AUDIT COMPARISON', line: 'The dimensions agree with the sheet. I asked about the reference. Raghav, we are settling this on the ridge.' }
      ]
    },
    2: {
      id: 'C02 · POST-RACE 02 CONSEQUENCE',
      title: 'THE OLD PHOTOGRAPH',
      tod: 1, rain: 0.32,
      beats: [
        { who: 'EL', cam: 'hero', sub: 'ARCHIVED TEST FILE · DEV MALIK', line: 'I signed the old clearance that was put in front of me three years ago. I should have asked why the wet-brake discrepancy was never attached.' },
        { who: 'AR', cam: 'cockpit', sub: 'DECCAN RIDGE · SERVICE TURN-OUT', line: 'You signed it knowing the trace was still open. That’s not the same as answering me.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · FABRICATION BENCH', line: 'I used the drawing number I was handed. Pull the original parts ledger—if the revision was buried, Cloud Line will show it.' }
      ]
    },
    3: {
      id: 'C03 · POST-RACE 03 CONSEQUENCE',
      title: 'WHAT THE LEDGER SAYS',
      tod: 2, rain: 0.85,
      beats: [
        { who: 'KV', cam: 'plant', sub: 'QUALITY ARCHIVE · LEDGER MISMATCH', line: 'The amended inspection sheet carries one number; the archived parts ledger carries another. Someone backdated the sign-off.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · ADMISSION', line: 'I checked the bracket. I didn’t check the history.' },
        { who: 'DR', cam: 'chase', sub: 'NORTH QUARRY APPROACH · POWER CUTOVER', line: 'Backup generators in Bay 3 are already being disconnected ahead of six. If you’re running the wet quarry descent, run it now.' }
      ]
    },
    4: {
      id: 'C04 · POST-RACE 04 CONSEQUENCE · EMERGENCY BAY 4',
      title: 'THE LINE YOU DO NOT CROSS',
      tod: 2, rain: 0.95,
      beats: [
        { who: 'EL', cam: 'bracket', sub: 'NORTH QUARRY · FRONT-LEFT BRAKE FAULT', line: 'The front-left trace dropped under wet braking. I signed the old clearance—I cannot tell you this car is safe for the gantry.' },
        { who: 'RG', cam: 'hero', sub: 'EMERGENCY BAY 4 · ACCOUNTABILITY', line: 'I built the replacement without verifying the archive. I should have stopped the work.' },
        { who: 'AR', cam: 'cockpit', sub: 'EMERGENCY BAY 4 · FINAL DECISION', line: 'Then we stop pretending the report is finished. Either we file the fault right here, or we carry the warning onto the gantry with everything attached.' }
      ]
    },
    5: {
      id: 'E00 · FINAL CONSEQUENCE & EPILOGUE',
      title: 'AFTER THE NOISE',
      tod: 0, rain: 0.15,
      beats: [
        { who: 'EL', cam: 'hero', sub: 'REVIEW TERMINAL · COMPLETE RECORD', line: 'The pace result, the front-left fault, and my old clearance are all on the same page. Nobody gets to call that assembly safe.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · LABELLED ASSEMBLY', line: 'The corner is tagged and archived with the original ledger. No more buried drawings.' },
        { who: 'NK', cam: 'plant', sub: 'PLANT 4 · 6:00 PM · CLOSURE', line: 'The gate closes on schedule. What we know, what we don’t, and what we must never assume—at least this time, the record is true.' }
      ]
    }
  };

  // ---- 2. Grand Interactive Landing Page (#hd-landing-hero) ----
  const landing = document.createElement('section');
  landing.id = 'hd-landing-hero';
  landing.hidden = true;
  landing.innerHTML = `
    <div class="hd-land-top">
      <span>VANGUARD PLANT 4 · DECCAN RIDGE CIRCUIT</span>
      <span>BUILD v1.15 · LIVE WEBGL ENGINE</span>
    </div>
    <div class="hd-land-center">
      <div class="hd-land-eyebrow"><i></i><span>BAY 7 · 4:15 PM · HOMOLOGATION WINDOW OPEN</span></div>
      <h1 class="hd-land-title">HORIZON<br><em>DRIFT</em></h1>
      <p class="hd-land-copy">One final evaluation before Plant 4 closes at six. Five connected sectors, dynamic weather, real-time brake telemetry, and 46 cars built to be driven at the limit.</p>
      <div class="hd-land-cta-row">
        <button type="button" class="hd-land-enter" id="hd-land-enter">ENTER VANGUARD PLANT 4 →</button>
      </div>
    </div>
    <div class="hd-land-specs">
      <span><b>46</b> VEHICLES</span>
      <span><b>5</b> STORY SECTORS</span>
      <span><b>GLSL</b> VOLUMETRIC SHADERS</span>
      <span><b>WEB AUDIO</b> SAMPLED ENGINES</span>
    </div>
  `;
  document.body.appendChild(landing);

  let landingTimer = 0;
  const landingShots = ['hero', 'plant', 'chase'];
  let landingShotIdx = 0;
  function revealLanding() {
    landing.hidden = false;
    document.body.classList.add('hd-in-menu');
    syncLegacyOverlays(true);
    setCamPreset('hero', true);
    clearInterval(landingTimer);
    landingTimer = setInterval(() => {
      if (landing.hidden) { clearInterval(landingTimer); return; }
      landingShotIdx = (landingShotIdx + 1) % landingShots.length;
      setCamPreset(landingShots[landingShotIdx]);
    }, 4500);
    if (window.gsap) {
      gsap.fromTo(landing.querySelectorAll('.hd-land-eyebrow, .hd-land-title, .hd-land-copy, .hd-land-cta-row'),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  }

  $('hd-land-enter')?.addEventListener('click', () => {
    clearInterval(landingTimer);
    if (window.sound) window.sound();
    landing.classList.add('exit');
    setTimeout(() => { landing.hidden = true; showMenu(); }, 480);
  });

  // ---- 3. Live 3D Main Menu (#hd-menu-shell) ----
  const hasSaved = (() => { try { return !!(localStorage.getItem('hd-best') || localStorage.getItem('hd-campaign-v1')); } catch (_) { return false; } })();
  const menuShell = document.createElement('section');
  menuShell.id = 'hd-menu-shell';
  menuShell.hidden = true;
  menuShell.innerHTML = `
    <div class="hd-mm-top">
      <div class="hd-mm-live-pill"><i></i><span>LIVE ENGINE · VANGUARD PLANT 4</span><span class="hd-eq" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div id="hd-mm-clock">16:15:00 · HOMOLOGATION WINDOW OPEN</div>
    </div>
    <div class="hd-mm-grid">
      <div class="hd-mm-body">
        <img class="hd-mm-logo" src="assets/brand/logo.png" alt="Horizon Drift">
        <div class="hd-mm-kicker">PROJECT KESTREL #04 · THE LAST SIGNAL</div>
        <h1 class="hd-mm-title">THE FACTORY’S<br><em>FINAL LAP</em></h1>
        <p class="hd-mm-sub">Complete all five sectors cleanly. Every race finishes uninterrupted; consequences and cutscenes unfold after the chequered flag.</p>
        <div class="hd-mm-sectors" aria-label="Campaign sectors">
          <span>01 LAST SHIFT</span><span>02 BENCHMARK</span><span>03 WARNING</span><span>04 QUARRY</span><span>05 GANTRY</span>
        </div>
        <nav class="hd-mm-nav" aria-label="Main Menu">
          <button class="hd-mm-btn primary" data-hd-action="story"><span>${hasSaved ? 'CONTINUE / STORY CAMPAIGN' : 'LAUNCH STORY CAMPAIGN'}</span><small>5 SECTORS →</small></button>
          <button class="hd-mm-btn" data-hd-action="prologue"><span>WATCH PROLOGUE CUTSCENE</span><small>3D CINEMATIC</small></button>
          <button class="hd-mm-btn" data-hd-action="practice"><span>FREE DRIVE &amp; 46-CAR GARAGE</span><small>ALL MODES</small></button>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:390px;">
            <button class="hd-mm-btn" style="padding:12px 10px;font-size:10px;gap:4px;" data-hd-action="dossier"><span>CASE FILE</span><small>CREW</small></button>
            <button class="hd-mm-btn" style="padding:12px 10px;font-size:10px;gap:4px;" data-hd-action="settings"><span>SETTINGS</span><small>GFX</small></button>
            <button class="hd-mm-btn" style="padding:12px 10px;font-size:10px;gap:4px;" data-hd-action="credits"><span>CREDITS</span><small>INFO</small></button>
          </div>
        </nav>
      </div>
      <aside class="hd-mm-spec-card" aria-label="Active vehicle and campaign telemetry">
        <h3><span>KESTREL #04</span><em>BAY 7 SPEC</em></h3>
        <div class="hd-spec-row"><span>CHASSIS</span><b>SALVAGED PROTOTYPE</b></div>
        <div class="hd-spec-row"><span>DEADLINE</span><b>18:00 HRS · PLANT 4</b></div>
        <div class="hd-spec-row"><span>FL ASSEMBLY</span><b style="color:#ff7852">UNVERIFIED BRACKET</b></div>
        <div class="hd-spec-row"><span>BEST LAP</span><b id="hd-mm-best">--:--.-</b></div>
        <div class="hd-spec-row"><span>SOUNDTRACK</span><b>THE LAST HORIZON</b></div>
        <div class="hd-spec-row"><span>GARAGE ROSTER</span><b>46 VEHICLES READY</b></div>
      </aside>
    </div>
    <div class="hd-mm-foot">
      <div class="hd-mm-env-wrap">
        <div class="hd-mm-cam-pills" aria-label="Menu camera angle">
          <button type="button" class="on" data-cam="hero">HERO 3/4</button>
          <button type="button" data-cam="bracket">FL BRAKE</button>
          <button type="button" data-cam="plant">HORIZON</button>
          <button type="button" data-cam="chase">REAR</button>
        </div>
        <div class="hd-mm-cam-pills" aria-label="Menu weather preview">
          <button type="button" class="on" data-env="dusk">DUSK</button>
          <button type="button" data-env="day">DAY</button>
          <button type="button" data-env="night">NIGHT</button>
          <button type="button" data-env="storm">STORM</button>
        </div>
      </div>
      <span>WASD DRIVE · SPACE DRIFT · SHIFT BOOST · Q GARAGE</span>
    </div>
  `;
  document.body.appendChild(menuShell);

  // ---- 4. Modals (Case File, Settings, Credits) ----
  const modalPanel = document.createElement('div');
  modalPanel.id = 'hd-modal-panel';
  modalPanel.hidden = true;
  modalPanel.innerHTML = `<div class="hd-modal-card" id="hd-modal-card"></div>`;
  document.body.appendChild(modalPanel);
  modalPanel.addEventListener('click', e => { if (e.target === modalPanel) modalPanel.hidden = true; });

  function openDossier() {
    const card = $('hd-modal-card');
    const castRows = Object.values(CAST).map(c => `<div class="hd-modal-row"><span style="color:${c.color}">${c.name}</span><b>${c.role}</b></div>`).join('');
    card.innerHTML = `
      <h2>VANGUARD PLANT 4 · CASE FILE</h2>
      <p style="font-size:13px;color:#b8c5cf;line-height:1.55;margin:0 0 12px;">4:15 PM to 6:00 PM. Five uninterrupted one-lap sectors on the Deccan Ridge circuit. Project Kestrel #04 carries a salvaged front-left brake bracket whose drawing reference matches an unresolved three-year-old wet-weather incident.</p>
      ${castRows}
      <div class="hd-modal-row"><span>DEV MALIK</span><b>TEST DRIVER · PRIOR WET-BRAKE ACCIDENT</b></div>
      <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE DOSSIER</button>
    `;
    modalPanel.hidden = false;
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openSettings() {
    const card = $('hd-modal-card');
    const curQ = localStorage.getItem('hd-q') || 'high';
    const curRed = localStorage.getItem('hd-reduced') === '1';
    const curVol = parseFloat(localStorage.getItem('hd-vol') || '0.82');
    card.innerHTML = `
      <h2>SETTINGS</h2>
      <div class="hd-modal-row"><span>MASTER AUDIO LEVEL</span><input id="hd-s-vol" type="range" min="0" max="1" step="0.05" value="${curVol}"></div>
      <div class="hd-modal-row"><span>RENDER QUALITY TIER</span><select id="hd-s-q"><option value="high" ${curQ==='high'?'selected':''}>HIGH (FULL SHADOWS &amp; GI)</option><option value="medium" ${curQ==='medium'?'selected':''}>MEDIUM (BALANCED)</option><option value="low" ${curQ==='low'?'selected':''}>LOW (MAX FPS)</option></select></div>
      <div class="hd-modal-row"><span>REDUCED MOTION</span><input id="hd-s-red" type="checkbox" ${curRed?'checked':''}></div>
      <button type="button" class="hd-modal-close" id="hd-m-close">SAVE &amp; CLOSE</button>
    `;
    modalPanel.hidden = false;
    $('hd-s-vol')?.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      localStorage.setItem('hd-vol', String(v));
      if (window.HD_AUDIO?.output && window.HD_AUDIO?.context) {
        window.HD_AUDIO.output.gain.setTargetAtTime(v, window.HD_AUDIO.context.currentTime, 0.05);
      }
    });
    $('hd-s-q')?.addEventListener('change', e => {
      const q = e.target.value;
      localStorage.setItem('hd-q', q);
      try {
        const pr = q === 'high' ? Math.min(devicePixelRatio, 1.75) : q === 'medium' ? 1.25 : 0.85;
        R.setPixelRatio(pr);
        if (typeof fog !== 'undefined') fog.uniforms.hq.value = q === 'low' ? 0 : 1;
      } catch (_) {}
    });
    $('hd-s-red')?.addEventListener('change', e => { localStorage.setItem('hd-reduced', e.target.checked ? '1' : '0'); });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openCredits() {
    const card = $('hd-modal-card');
    card.innerHTML = `
      <h2>CREDITS &amp; CANON</h2>
      <div class="hd-modal-row"><span>GAME &amp; DIRECTION</span><b>HORIZON DRIFT · AKSHAT VERMA</b></div>
      <div class="hd-modal-row"><span>CAMPAIGN STORY</span><b>THE LAST SIGNAL · VANGUARD PLANT 4</b></div>
      <div class="hd-modal-row"><span>MAIN THEME</span><b>THE LAST HORIZON</b></div>
      <div class="hd-modal-row"><span>3D ENGINE &amp; MOTION</span><b>THREE.JS r147 · GSAP 3.12 · CUSTOM GLSL</b></div>
      <div class="hd-modal-row"><span>ENGINE AUDIO</span><b>7 SAMPLED POWERTRAINS · WEB AUDIO API</b></div>
      <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE</button>
    `;
    modalPanel.hidden = false;
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  // ---- 5. Interactive 3D Cutscene Overlay ----
  const cineEl = document.createElement('section');
  cineEl.id = 'hd-cutscene';
  cineEl.hidden = true;
  cineEl.innerHTML = `
    <div class="hd-cine-bar">
      <div class="hd-cine-meta"><span id="hd-c-id">C00</span><span>·</span><span id="hd-c-title">PROLOGUE</span></div>
      <div class="hd-cine-controls">
        <button type="button" id="hd-c-skip">SKIP ▸▸</button>
        <button type="button" class="next" id="hd-c-next">NEXT BEAT →</button>
      </div>
    </div>
    <div class="hd-cine-bar bottom">
      <div class="hd-cine-speaker-row">
        <div class="hd-cine-avatar" id="hd-c-av"></div>
        <div>
          <div class="hd-cine-speaker" id="hd-c-who">ARJUN</div>
          <div class="hd-cine-sub" id="hd-c-sub">BAY 7</div>
        </div>
        <div class="hd-cine-wave" aria-hidden="true">
          <span style="animation-delay:0s"></span><span style="animation-delay:.15s"></span>
          <span style="animation-delay:.3s"></span><span style="animation-delay:.1s"></span>
          <span style="animation-delay:.25s"></span>
        </div>
      </div>
      <p class="hd-cine-line" id="hd-c-line"></p>
    </div>
  `;
  document.body.appendChild(cineEl);

  // ---- 6. Camera Choreography & Environment Controls ----
  let activeCutscene = null, cutsceneBeat = 0, cutsceneDoneCb = null;
  const camState = { yaw: 0.78, pitch: 0.14, dist: 7.2, height: 1.55, fov: 44, lookY: 0.72 };

  function setCamPreset(mode, instant = false) {
    try { if (typeof oy !== 'undefined') oy = 0; if (typeof op !== 'undefined') op = 0; if (typeof zoom !== 'undefined') zoom = 1; } catch (_) {}
    const presets = {
      hero:    { yaw: 0.78, pitch: 0.14, dist: 7.2, height: 1.55, fov: 44, lookY: 0.72 },
      bracket: { yaw: -1.18, pitch: 0.06, dist: 3.1, height: 0.62, fov: 36, lookY: 0.45 },
      plant:   { yaw: 2.35, pitch: 0.28, dist: 14.5, height: 4.2, fov: 56, lookY: 1.2 },
      chase:   { yaw: 3.05, pitch: 0.08, dist: 5.4, height: 1.15, fov: 50, lookY: 0.68 },
      cockpit: { yaw: 0.18, pitch: 0.05, dist: 2.3, height: 1.35, fov: 48, lookY: 0.95 }
    };
    const target = presets[mode] || presets.hero;
    if (window.gsap && !instant) {
      gsap.to(camState, { ...target, duration: 1.15, ease: 'power3.out' });
    } else {
      Object.assign(camState, target);
    }
  }

  menuShell.querySelectorAll('[data-cam]').forEach(btn => {
    btn.addEventListener('click', () => {
      menuShell.querySelectorAll('[data-cam]').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      setCamPreset(btn.dataset.cam);
    });
  });

  menuShell.querySelectorAll('[data-env]').forEach(btn => {
    btn.addEventListener('click', () => {
      menuShell.querySelectorAll('[data-env]').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const m = { dusk: [0, 0], day: [1, 0], night: [2, 0.05], storm: [2, 0.95] }[btn.dataset.env] || [0, 0];
      try {
        if (typeof tod !== 'undefined' && typeof setTime === 'function') { tod = m[0]; setTime(); }
        if (typeof skyM !== 'undefined') skyM.uniforms.rain.value = m[1];
      } catch (_) {}
    });
  });

  const oldIntro = $('story-intro');
  if (oldIntro) oldIntro.hidden = true;

  function syncLegacyOverlays(hide) {
    try {
      if (typeof msg !== 'undefined' && msg) msg.style.visibility = hide ? 'hidden' : 'visible';
      document.querySelectorAll('body > div').forEach(d => {
        if (!d.id && d.textContent && d.textContent.includes('O photo mode')) {
          d.style.display = hide ? 'none' : '';
        }
      });
    } catch (_) {}
  }

  function syncSectorStrip() {
    let completed = 0, aborted = false;
    try {
      const raw = JSON.parse(localStorage.getItem('hd-campaign-v1') || 'null');
      if (raw && typeof raw.completed === 'number') { completed = raw.completed; aborted = !!raw.aborted; }
    } catch (_) {}
    menuShell.querySelectorAll('.hd-mm-sectors span').forEach((el, idx) => {
      const st = idx < completed ? 'done' : (aborted && idx === 4) ? 'aborted' : idx === completed ? 'current' : 'upcoming';
      el.dataset.state = st;
    });
  }

  function showMenu() {
    menuShell.hidden = false;
    document.body.classList.add('hd-in-menu');
    document.body.classList.remove('hd-in-cutscene');
    syncLegacyOverlays(true);
    syncSectorStrip();
    if (oldIntro) oldIntro.hidden = true;
    try { locked = true; } catch (_) {}
    menuShell.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('on', b.dataset.cam === 'hero'));
    setCamPreset('hero');
    if (window.gsap) {
      gsap.fromTo(menuShell.querySelectorAll('.hd-mm-kicker, .hd-mm-title, .hd-mm-sub, .hd-mm-btn'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  }

  function hideMenu() {
    menuShell.hidden = true;
    document.body.classList.remove('hd-in-menu');
    syncLegacyOverlays(false);
  }

  function renderCutsceneBeat() {
    if (!activeCutscene) return;
    const beat = activeCutscene.beats[cutsceneBeat];
    const cast = CAST[beat.who] || CAST.AR;
    $('hd-c-id').textContent = activeCutscene.id;
    $('hd-c-title').textContent = activeCutscene.title;
    $('hd-c-av').innerHTML = cast.svg;
    $('hd-c-av').style.borderColor = cast.color;
    $('hd-c-who').textContent = `${cast.name} · ${cast.role}`;
    $('hd-c-sub').textContent = beat.sub;
    $('hd-c-line').textContent = `“${beat.line}”`;
    const isLast = cutsceneBeat >= activeCutscene.beats.length - 1;
    $('hd-c-next').textContent = isLast ? 'CONTINUE →' : 'NEXT BEAT →';
    setCamPreset(beat.cam || 'hero');
    if (window.gsap) {
      gsap.fromTo('.hd-cine-line', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    }
  }

  function playCutscene(chapterIdx, onDone, raceMeta = null) {
    const cs = CUTSCENES[chapterIdx];
    if (!cs) { if (onDone) onDone(); return; }
    activeCutscene = cs;
    activeCutscene._meta = raceMeta;
    cutsceneBeat = 0;
    cutsceneDoneCb = onDone || null;
    document.body.classList.add('hd-in-cutscene');
    syncLegacyOverlays(true);
    try {
      locked = true;
      if (typeof tod !== 'undefined' && typeof setTime === 'function') { tod = cs.tod; setTime(); }
      if (typeof skyM !== 'undefined') skyM.uniforms.rain.value = cs.rain;
    } catch (_) {}
    cineEl.hidden = false;
    renderCutsceneBeat();
    if (raceMeta && raceMeta.elapsed) {
      $('hd-c-title').textContent = `${cs.title} · P${raceMeta.place || 1} (${raceMeta.elapsed.toFixed(1)}s)`;
    }
  }

  function endCutscene() {
    cineEl.hidden = true;
    document.body.classList.remove('hd-in-cutscene');
    syncLegacyOverlays(!menuShell.hidden);
    activeCutscene = null;
    const cb = cutsceneDoneCb;
    cutsceneDoneCb = null;
    if (cb) cb();
  }

  $('hd-c-next')?.addEventListener('click', () => {
    if (!activeCutscene) return;
    if (cutsceneBeat < activeCutscene.beats.length - 1) {
      cutsceneBeat++;
      renderCutsceneBeat();
    } else {
      endCutscene();
    }
  });
  $('hd-c-skip')?.addEventListener('click', endCutscene);

  menuShell.querySelectorAll('[data-hd-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.hdAction;
      if (window.sound) window.sound();
      if (act === 'story') {
        hideMenu();
        playCutscene(0, () => document.getElementById('story-start')?.click());
      } else if (act === 'prologue') {
        hideMenu();
        playCutscene(0, () => showMenu());
      } else if (act === 'practice') {
        hideMenu();
        document.body.classList.remove('gate-open');
        document.getElementById('free-drive')?.click();
      } else if (act === 'dossier') {
        openDossier();
      } else if (act === 'settings') {
        openSettings();
      } else if (act === 'credits') {
        openCredits();
      }
    });
  });

  // ---- 7. Campaign Save Progress, Escape Modal & Presentation Flag ----
  window.addEventListener('hd:mission-complete', e => {
    try {
      const idx = Number(e.detail?.index ?? 0);
      localStorage.setItem('hd-campaign-v1', JSON.stringify({ completed: Math.min(5, idx + 1), aborted: false }));
    } catch (_) {}
  });
  window.addEventListener('hd:story-finish', e => {
    try {
      localStorage.setItem('hd-campaign-v1', JSON.stringify({ completed: e.detail?.aborted ? 4 : 5, aborted: !!e.detail?.aborted }));
    } catch (_) {}
  });
  window.addEventListener('hd:campaign-replay', () => {
    try { localStorage.setItem('hd-campaign-v1', JSON.stringify({ completed: 0, aborted: false })); } catch (_) {}
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modalPanel.hidden) modalPanel.hidden = true;
  });
  window.HD_PRESENTATION_ACTIVE = () => !landing.hidden || !menuShell.hidden || !!activeCutscene;

  // ---- 8. Studio Spotlight Cursor & Scramble Micro-Interactions ----
  const scrambleText = (el, finalStr) => {
    if (!el || localStorage.getItem('hd-reduced') === '1') return;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·';
    let step = 0;
    const iv = setInterval(() => {
      step += 2;
      el.textContent = finalStr.split('').map((c, i) => (i < step || c === ' ' || c === '·') ? c : chars[(Math.random() * chars.length) | 0]).join('');
      if (step >= finalStr.length) { el.textContent = finalStr; clearInterval(iv); }
    }, 22);
  };

  menuShell.querySelectorAll('.hd-mm-btn').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
      btn.style.setProperty('--my', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
    });
  });

  const landBtn = $('hd-land-enter');
  if (landBtn) {
    landBtn.addEventListener('pointermove', e => {
      if (localStorage.getItem('hd-reduced') === '1') return;
      const r = landBtn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.08;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
      landBtn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    landBtn.addEventListener('pointerleave', () => { landBtn.style.transform = ''; });
  }

  // Live perf readout in menu clock
  setInterval(() => {
    const clk = $('hd-mm-clock');
    if (clk && !menuShell.hidden) {
      const p = window.HD_PERF;
      clk.textContent = p && p.fps ? `16:15:00 · ${p.fps} FPS · ${p.drawCalls} DRAWS` : '16:15:00 · HOMOLOGATION WINDOW OPEN';
    }
    const bEl = $('hd-mm-best');
    if (bEl) {
      try {
        const b = parseFloat(localStorage.getItem('hd-best') || '0');
        bEl.textContent = b > 0 ? `${(b / 60 | 0)}:${(b % 60).toFixed(1).padStart(4, '0')}` : 'NO RECORD';
      } catch (_) {}
    }
  }, 1000);

  // ---- 9. Motorsport Pause Overlay ----
  const pauseEl = document.createElement('section');
  pauseEl.id = 'hd-pause-overlay';
  pauseEl.hidden = true;
  pauseEl.innerHTML = `
    <div class="hd-pause-card">
      <h2>RACE PAUSED</h2>
      <div class="hd-pause-sub">TELEMETRY SUSPENDED · VANGUARD PLANT 4</div>
      <div class="hd-pause-actions">
        <button type="button" class="hd-mm-btn primary" id="hd-p-resume"><span>RESUME RACE</span><small>ESC / P</small></button>
        <button type="button" class="hd-mm-btn" id="hd-p-restart"><span>RESTART CURRENT RUN</span><small>GRID</small></button>
        <button type="button" class="hd-mm-btn" id="hd-p-settings"><span>AUDIO &amp; GRAPHICS SETTINGS</span><small>LIVE</small></button>
        <button type="button" class="hd-mm-btn" id="hd-p-menu"><span>RETURN TO MAIN MENU</span><small>EXIT</small></button>
      </div>
    </div>
  `;
  document.body.appendChild(pauseEl);

  $('hd-p-resume')?.addEventListener('click', () => {
    try { paused = false; if (typeof msg !== 'undefined' && msg) msg.textContent = ''; window.HD_AUDIO?.pause(false); } catch (_) {}
    pauseEl.hidden = true;
  });
  $('hd-p-restart')?.addEventListener('click', () => {
    pauseEl.hidden = true;
    try {
      if (window.HD_STORY_MODE && typeof campaignMission !== 'undefined' && campaignMission >= 0) {
        window.HD_RACE?.startStoryMission(campaignMission);
      } else {
        window.HD_RACE?.startPractice(typeof raceMode !== 'undefined' ? raceMode : 'circuit');
      }
    } catch (_) {}
  });
  $('hd-p-settings')?.addEventListener('click', openSettings);
  $('hd-p-menu')?.addEventListener('click', () => {
    pauseEl.hidden = true;
    try { paused = true; locked = true; if (typeof msg !== 'undefined' && msg) msg.textContent = ''; window.HD_AUDIO?.pause(true); } catch (_) {}
    showMenu();
  });

  setInterval(() => {
    const inRacePause = typeof paused !== 'undefined' && paused && !window.HD_PRESENTATION_ACTIVE() && $('mission-board')?.hidden && $('garage')?.hidden && modalPanel.hidden && !(typeof done !== 'undefined' && done);
    pauseEl.hidden = !inRacePause;
    if (inRacePause && typeof msg !== 'undefined' && msg) msg.textContent = '';
  }, 120);

  // Scramble title kicker on menu entry
  const origShowMenu = showMenu;
  showMenu = function () {
    origShowMenu();
    const k = menuShell.querySelector('.hd-mm-kicker');
    if (k) scrambleText(k, 'PROJECT KESTREL #04 · THE LAST SIGNAL');
  };

  // ---- 8. Per-Frame Camera Hook via extras() ----
  const origExtras = window.extras;
  window.extras = function () {
    if (typeof origExtras === 'function') origExtras();
    if (!hasThree()) return;

    if (!landing.hidden || !menuShell.hidden || activeCutscene) {
      syncLegacyOverlays(true);
      const now = performance.now();
      const extraYaw = (!activeCutscene && typeof oy !== 'undefined') ? oy : 0;
      const extraPitch = (!activeCutscene && typeof op !== 'undefined') ? op : 0;
      const zMul = (!activeCutscene && typeof zoom !== 'undefined') ? zoom : 1;
      const driftAngle = camState.yaw + extraYaw + Math.sin(now * 0.00025) * 0.14;
      const cy = typeof yaw !== 'undefined' ? yaw : 0;
      const a = cy + driftAngle;
      const d = camState.dist * zMul;
      cam.position.set(
        pos.x + Math.sin(a) * d,
        Math.max(pos.y + 0.45, pos.y + camState.height + extraPitch * 3.2 + Math.sin(now * 0.0006) * 0.08),
        pos.z + Math.cos(a) * d
      );
      cam.up.set(0, 1, 0);
      cam.lookAt(pos.x, pos.y + camState.lookY, pos.z);
      if (Math.abs(cam.fov - camState.fov) > 0.2) {
        cam.fov = camState.fov;
        cam.updateProjectionMatrix();
      }
    }
  };

  window.HD_CINEMATICS = { showMenu, hideMenu, playCutscene, setCamPreset };
})();
