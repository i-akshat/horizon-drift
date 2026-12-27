// ---- 3D Loading Curtain, Main Menu, GSAP Choreography & Canon Story Cinematics (Sec. 3-17) ----
(()=>{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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
  let loadPct = 18;
  const loadSteps = [
    [42, 'BUILDING DECCAN RIDGE TERRAIN & EROSION'],
    [72, 'CALIBRATING PROJECT KESTREL #04 TELEMETRY'],
    [100, 'HOMOLOGATION WINDOW OPEN · 4:15 PM']
  ];
  let stepIdx = 0;
  const loadIv = setInterval(() => {
    if (stepIdx < loadSteps.length) {
      loadPct = loadSteps[stepIdx][0];
      if (loadFill) loadFill.style.width = loadPct + '%';
      if (loadTxt) loadTxt.textContent = loadSteps[stepIdx][1];
      stepIdx++;
    } else {
      clearInterval(loadIv);
      loader.classList.add('done');
      setTimeout(() => loader.remove(), 700);
    }
  }, 280);

  // ---- 1. Canon Cast & Storyline (Section 17) ----
  const CAST = {
    AR: { code: 'AR', name: 'ARJUN MEHTA', role: 'TEST DRIVER · KESTREL #04', color: '#ff5733' },
    RG: { code: 'RG', name: 'RAGHAV NAIR', role: 'MASTER FABRICATOR · BAY 7', color: '#f3b56c' },
    EL: { code: 'EL', name: 'ELENA VANCE', role: 'HOMOLOGATION AUDITOR · PACE CAR', color: '#38bdf8' },
    MR: { code: 'MR', name: 'MEERA JOSHI', role: 'PLANT 4 OPERATIONS LEAD', color: '#34d399' },
    KV: { code: 'KV', name: 'KAVITA MENON', role: 'QUALITY & ARCHIVE INSPECTOR', color: '#a78bfa' },
    DR: { code: 'DR', name: 'DEVENDRA RAO', role: 'MAINTENANCE ELECTRICIAN', color: '#60a5fa' },
    NK: { code: 'NK', name: 'NIKHIL', role: 'TELEMETRY ENGINEER', color: '#fbbf24' }
  };

  const CUTSCENES = {
    0: {
      id: 'C00 · PROLOGUE',
      title: 'THE PLACE THAT MADE US',
      tod: 0, rain: 0,
      beats: [
        { who: 'MR', cam: 'plant', sub: 'VANGUARD PLANT 4 · 4:15 PM · DECOMMISSIONING NOTICE', line: 'The gate closes at six. The review team gets the run, the trace, and the inspection record. If they like what they see, they consider the specialist unit. That is all I can promise.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · SALVAGED FRONT-LEFT ASSEMBLY', line: 'Cold slicks on the apron. You always did ask for the part of the answer nobody can give—just bring the car and the trace back in one piece.' },
        { who: 'EL', cam: 'hero', sub: 'AUDIT TABLET · HOMOLOGATION BENCHMARK', line: 'Five connected sectors, raw telemetry logged from the first beam. I am not here to save Plant 4, Arjun. I am here to sign what the data proves.' },
        { who: 'AR', cam: 'cockpit', sub: 'PROJECT KESTREL #04 · FATHER’S BRASS KEY', line: 'Telemetry is live. Five laps before six o’clock. Let’s put the whole car on the record.' }
      ]
    },
    1: {
      id: 'C01 · ACT I',
      title: 'A NUMBER IN THE MARGIN',
      tod: 0, rain: 0.08,
      beats: [
        { who: 'AR', cam: 'bracket', sub: 'SERVICE APRON · FIRST TRACE SAVED', line: 'That number on the trace—it is the same reference stamped on the front-left bracket.' },
        { who: 'EL', cam: 'chase', sub: 'DECCAN RIDGE · AUDIT COMPARISON', line: 'The dimensions agree with the sheet. I asked about the reference. Raghav, we are settling this on the ridge.' }
      ]
    },
    2: {
      id: 'C02 · ACT II',
      title: 'THE OLD PHOTOGRAPH',
      tod: 1, rain: 0.32,
      beats: [
        { who: 'EL', cam: 'hero', sub: 'ARCHIVED TEST FILE · DEV MALIK', line: 'I signed the old clearance that was put in front of me three years ago. I should have asked why the wet-brake discrepancy was never attached.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · FABRICATION BENCH', line: 'I built to the drawing number I was handed. Pull the original parts ledger—if the revision was buried, the fog on Cloud Line will show it.' }
      ]
    },
    3: {
      id: 'C03 · ACT III',
      title: 'WHAT THE LEDGER SAYS',
      tod: 2, rain: 0.85,
      beats: [
        { who: 'KV', cam: 'plant', sub: 'QUALITY ARCHIVE · LEDGER MISMATCH', line: 'The amended inspection sheet carries one number; the archived parts ledger carries another. Someone backdated the sign-off.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · ADMISSION', line: 'I checked the bracket. I didn’t check the history. And Devendra just called—backup power in Bay 3 is already being cut early.' }
      ]
    },
    4: {
      id: 'C04 · ACT IV · EMERGENCY BAY 4',
      title: 'THE LINE YOU DO NOT CROSS',
      tod: 2, rain: 0.95,
      beats: [
        { who: 'EL', cam: 'bracket', sub: 'NORTH QUARRY · FRONT-LEFT BRAKE FAULT', line: 'I signed the old clearance. The front-left trace just dropped under wet load—I cannot tell you this car is safe.' },
        { who: 'RG', cam: 'hero', sub: 'EMERGENCY BAY 4 · DECISION POINT', line: 'I built the replacement. File the fault right here and stop the test, or carry the warning to the gantry. Nothing erases what the trace already shows.' }
      ]
    },
    5: {
      id: 'E00 · EPILOGUE',
      title: 'AFTER THE NOISE',
      tod: 0, rain: 0.15,
      beats: [
        { who: 'EL', cam: 'hero', sub: 'SIGNED RECORD · INDEPENDENT REVIEW', line: 'The pace result, the front-left fault, and my old clearance are all on the same page now. Nobody gets to call that assembly safe.' },
        { who: 'NK', cam: 'plant', sub: 'BAY 7 · 6:00 PM · PLANT CLOSURE', line: 'Plant 4 closes on schedule. What we know, what we don’t, and what we must never assume—at least this time, the record is true.' }
      ]
    }
  };

  const IN_RACE_RADIO = [
    [
      { at: 0.22, who: 'RG', line: 'Cold slicks. Get the car settled before we ask the brakes for anything.' },
      { at: 0.54, who: 'NK', line: 'First timing beam clean. Elena’s pace car is logging every sector.' },
      { at: 0.82, who: 'MR', line: 'Bring it cleanly through the service apron. The review window is open.' }
    ],
    [
      { at: 0.22, who: 'EL', line: 'Crosswind on Deccan Ridge. Keep your steering inputs smooth.' },
      { at: 0.55, who: 'RG', line: 'Your bracket matches a drawing I was told had been retired. Hold your line.' },
      { at: 0.82, who: 'NK', line: 'Gap is razor-thin—carry speed out of the ridge cut.' }
    ],
    [
      { at: 0.22, who: 'KV', line: 'Fog bank at Cloud Line. I’ve attached the ledger mismatch to your packet.' },
      { at: 0.55, who: 'DR', line: 'Backup generators in Bay 3 just tripped early. Keep the telemetry link up.' },
      { at: 0.82, who: 'RG', line: 'Coolant pressure is dipping—short-shift through the forest edge.' }
    ],
    [
      { at: 0.22, who: 'EL', line: 'Standing water in North Quarry. Brake earlier than the dry line.' },
      { at: 0.55, who: 'NK', line: 'Front-left brake trace dropped! Watch for pull under heavy braking!' },
      { at: 0.82, who: 'RG', line: 'Emergency Bay 4 is ahead. Bring Kestrel in one piece.' }
    ],
    [
      { at: 0.22, who: 'MR', line: '5:54 PM. Six minutes to shutdown. The buyer’s terminal is listening.' },
      { at: 0.55, who: 'EL', line: 'Full trace packet is streaming live. Keep the front-left off the kerbs.' },
      { at: 0.82, who: 'AR', line: 'Gantry lights in sight. Putting the complete record on the line.' }
    ]
  ];

  // ---- 2. Live 3D Menu Shell ----
  const hasSaved = (() => { try { return !!(localStorage.getItem('hd-best') || localStorage.getItem('hd-campaign-v1')); } catch (_) { return false; } })();
  const menuShell = document.createElement('section');
  menuShell.id = 'hd-menu-shell';
  menuShell.innerHTML = `
    <div class="hd-mm-top">
      <div class="hd-mm-live-pill"><i></i><span>LIVE ENGINE · VANGUARD PLANT 4 / BAY 7</span></div>
      <div id="hd-mm-clock">16:15:00 · HOMOLOGATION WINDOW OPEN</div>
    </div>
    <div class="hd-mm-body">
      <img class="hd-mm-logo" src="assets/brand/logo.png" alt="Horizon Drift">
      <div class="hd-mm-kicker">PROJECT KESTREL #04 · THE LAST SIGNAL</div>
      <h1 class="hd-mm-title">THE FACTORY’S<br><em>FINAL LAP</em></h1>
      <p class="hd-mm-sub">Plant 4 closes at six. Five connected sectors, dynamic weather, live brake telemetry, and 46 cars built to be driven at the limit.</p>
      <nav class="hd-mm-nav" aria-label="Main Menu">
        ${hasSaved ? '<button class="hd-mm-btn primary" data-hd-action="story"><span>CONTINUE / STORY CAMPAIGN</span><small>5 CHAPTERS →</small></button>' : '<button class="hd-mm-btn primary" data-hd-action="story"><span>LAUNCH STORY CAMPAIGN</span><small>5 CHAPTERS →</small></button>'}
        <button class="hd-mm-btn" data-hd-action="prologue"><span>WATCH PROLOGUE CUTSCENE</span><small>3D CINEMATIC</small></button>
        <button class="hd-mm-btn" data-hd-action="practice"><span>FREE DRIVE &amp; 46-CAR GARAGE</span><small>ALL MODES</small></button>
        <div style="display:flex;gap:8px;">
          <button class="hd-mm-btn" style="flex:1" data-hd-action="dossier"><span>CASE FILE</span><small>STORY/CREW</small></button>
          <button class="hd-mm-btn" style="flex:1" data-hd-action="settings"><span>SETTINGS</span><small>AUDIO/GFX</small></button>
          <button class="hd-mm-btn" style="flex:1" data-hd-action="credits"><span>CREDITS</span><small>CAST/TECH</small></button>
        </div>
      </nav>
    </div>
    <div class="hd-mm-foot">
      <div class="hd-mm-cam-pills" aria-label="Menu camera angle">
        <button type="button" class="on" data-cam="hero">HERO 3/4</button>
        <button type="button" data-cam="bracket">FL BRAKE BRACKET</button>
        <button type="button" data-cam="plant">HORIZON SWEEP</button>
        <button type="button" data-cam="chase">LOW REAR</button>
      </div>
      <span>WASD DRIVE · SPACE DRIFT · SHIFT BOOST · Q GARAGE</span>
    </div>
  `;
  document.body.appendChild(menuShell);

  // ---- 3. Settings & Credits Modal ----
  const modalPanel = document.createElement('div');
  modalPanel.id = 'hd-modal-panel';
  modalPanel.hidden = true;
  modalPanel.innerHTML = `<div class="hd-modal-card" id="hd-modal-card"></div>`;
  document.body.appendChild(modalPanel);
  modalPanel.addEventListener('click', e => { if (e.target === modalPanel) modalPanel.hidden = true; });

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
    $('hd-s-red')?.addEventListener('change', e => {
      localStorage.setItem('hd-reduced', e.target.checked ? '1' : '0');
    });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openDossier() {
    const card = $('hd-modal-card');
    const castRows = Object.values(CAST).map(c => `<div class="hd-modal-row"><span style="color:${c.color}">${c.name}</span><b>${c.role}</b></div>`).join('');
    card.innerHTML = `
      <h2>VANGUARD PLANT 4 · CASE FILE</h2>
      <p style="font-size:13px;color:#b8c5cf;line-height:1.55;margin:0 0 12px;">4:15 PM to 6:00 PM. Five connected one-lap sectors on the Deccan Ridge circuit. Project Kestrel #04 carries a salvaged front-left brake bracket whose drawing reference matches an unresolved three-year-old wet-weather incident.</p>
      ${castRows}
      <div class="hd-modal-row"><span>DEV MALIK</span><b>TEST DRIVER · PRIOR WET-BRAKE ACCIDENT</b></div>
      <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE DOSSIER</button>
    `;
    modalPanel.hidden = false;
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

  // ---- 4. Interactive 3D Cutscene Overlay ----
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
        <div class="hd-cine-avatar" id="hd-c-av">AR</div>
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

  // ---- 5. Camera Choreography State ----
  let activeCutscene = null;
  let cutsceneBeat = 0;
  let cutsceneDoneCb = null;
  const camState = { yaw: 0.75, pitch: 0.16, dist: 7.4, height: 1.5, fov: 46, lookY: 0.75 };

  function setCamPreset(mode, instant = false) {
    const presets = {
      hero:    { yaw: 0.78, pitch: 0.14, dist: 7.2, height: 1.55, fov: 44, lookY: 0.72 },
      bracket: { yaw: -1.18, pitch: 0.06, dist: 3.1, height: 0.62, fov: 36, lookY: 0.45 },
      plant:   { yaw: 2.35, pitch: 0.28, dist: 14.5, height: 4.2, fov: 56, lookY: 1.2 },
      chase:   { yaw: 3.05, pitch: 0.08, dist: 5.4, height: 1.15, fov: 50, lookY: 0.68 },
      cockpit: { yaw: 0.18, pitch: 0.05, dist: 2.3, height: 1.35, fov: 48, lookY: 0.95 }
    };
    const target = presets[mode] || presets.hero;
    if (window.gsap && !instant) {
      gsap.to(camState, { ...target, duration: 1.2, ease: 'power3.out' });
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

  const oldIntro = $('story-intro');
  if (oldIntro) oldIntro.hidden = true;

  // Hide un-ID'd msg & bottom-left hint divs while in menu or cutscene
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

  function showMenu() {
    menuShell.hidden = false;
    document.body.classList.add('hd-in-menu');
    document.body.classList.remove('hd-in-cutscene');
    syncLegacyOverlays(true);
    if (oldIntro) oldIntro.hidden = true;
    try { locked = true; } catch (_) {}
    menuShell.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('on', b.dataset.cam === 'hero'));
    setCamPreset('hero', true);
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

  // ---- 6. Cutscene Player ----
  function renderCutsceneBeat() {
    if (!activeCutscene) return;
    const beat = activeCutscene.beats[cutsceneBeat];
    const cast = CAST[beat.who] || CAST.AR;
    $('hd-c-id').textContent = activeCutscene.id;
    $('hd-c-title').textContent = activeCutscene.title;
    $('hd-c-av').textContent = cast.code;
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

  function playCutscene(chapterIdx, onDone) {
    const cs = CUTSCENES[chapterIdx];
    if (!cs) { if (onDone) onDone(); return; }
    activeCutscene = cs;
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
        playCutscene(0, () => {
          document.getElementById('story-start')?.click();
        });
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

  // ---- 7. In-Race Radio & Ending Cutscene Hooks ----
  let radioSent = new Set();
  let lastMissionIdx = -1;
  window.addEventListener('hd:story-beat', e => {
    if (e.detail !== undefined) window.HD_ACTIVE_MISSION = e.detail;
  });
  window.addEventListener('hd:mission-complete', e => {
    const idx = e.detail?.index;
    if (idx !== undefined && CUTSCENES[idx + 1]) {
      setTimeout(() => playCutscene(idx + 1), 350);
    }
  });
  window.addEventListener('hd:story-finish', () => {
    setTimeout(() => playCutscene(5), 450);
  });

  function showRadioLine(whoCode, line) {
    const toast = $('story-toast');
    const cast = CAST[whoCode] || CAST.RG;
    if (!toast) return;
    toast.innerHTML = `<small style="color:${cast.color}">${cast.name} · ${cast.role}</small><strong>LIVE TELEMETRY RADIO</strong><div class="radio-caption"><q>“${line}”</q></div>`;
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    if (window.gsap) {
      gsap.fromTo(toast, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
    }
    clearTimeout(window._hdRadioT);
    window._hdRadioT = setTimeout(() => toast.classList.remove('show'), 5800);
  }

  // ---- 8. Per-Frame Hook via extras() ----
  const origExtras = window.extras;
  window.extras = function () {
    if (typeof origExtras === 'function') origExtras();
    if (!hasThree()) return;

    // Keep legacy msg hidden while in menu or cutscene
    if (!menuShell.hidden || activeCutscene) {
      syncLegacyOverlays(true);
      const now = performance.now();
      const driftAngle = camState.yaw + Math.sin(now * 0.00025) * 0.14;
      const cy = typeof yaw !== 'undefined' ? yaw : 0;
      const a = cy + driftAngle;
      cam.position.set(
        pos.x + Math.sin(a) * camState.dist,
        pos.y + camState.height + Math.sin(now * 0.0006) * 0.08,
        pos.z + Math.cos(a) * camState.dist
      );
      cam.lookAt(pos.x, pos.y + camState.lookY, pos.z);
      if (Math.abs(cam.fov - camState.fov) > 0.2) {
        cam.fov = camState.fov;
        cam.updateProjectionMatrix();
      }
    }

    if (window.HD_STORY_MODE && !locked && typeof mine !== 'undefined' && typeof pts !== 'undefined') {
      const missionIdx = Math.min(4, Math.max(0, Number(window.HD_ACTIVE_MISSION ?? 0)));
      if (missionIdx !== lastMissionIdx) {
        lastMissionIdx = missionIdx;
        radioSent.clear();
      }
      const prog = ((mine % pts.length) + pts.length) % pts.length / pts.length;
      const list = IN_RACE_RADIO[missionIdx] || [];
      for (const item of list) {
        const key = `${missionIdx}:${item.at}`;
        if (!radioSent.has(key) && prog >= item.at && prog < item.at + 0.12) {
          radioSent.add(key);
          showRadioLine(item.who, item.line);
        }
      }
    }
  };

  setTimeout(showMenu, 120);
  window.HD_CINEMATICS = { showMenu, hideMenu, playCutscene, setCamPreset, showRadioLine };
})();
