// ---- Horizon Drift: Authoritative Presentation, Story Cinematics, Main Menu, Modals & Pause ----
(()=>{
  const $ = id => document.getElementById(id);
  const BUILD = 'v1.19.0';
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
    [36, 'ERODING DECCAN RIDGE HEIGHTFIELD'],
    [72, 'CALIBRATING PROJECT KESTREL #04'],
    [100, 'VANGUARD PLANT 4 · 16:15 HRS']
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
      setTimeout(() => { loader.remove(); revealLanding(); }, 520);
    }
  }, 220);

  // ---- 1. Canon Cast with Stylized SVG Portraits ----
  const svgAvatar = (accent, visorColor, badge) => `
    <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" fill="#0b121a"/>
      <circle cx="24" cy="18" r="9" fill="#1e293b" stroke="${accent}" stroke-width="1.6"/>
      <path d="M16 17h16l-2 5H18z" fill="${visorColor}" opacity="0.88"/>
      <path d="M8 44c2-9 9-13 16-13s14 4 16 13" fill="#15202b" stroke="${accent}" stroke-width="1.4"/>
      <text x="24" y="42" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="7" font-weight="700">${badge}</text>
    </svg>`;

  const CAST = {
    AR: { code: 'AR', name: 'ARJUN MEHTA', role: 'TEST DRIVER · KESTREL #04', note: 'Former junior chassis tech returning for one final run.', color: '#ff5733', svg: svgAvatar('#ff5733', '#38bdf8', 'KESTREL') },
    RG: { code: 'RG', name: 'RAGHAV NAIR', role: 'MASTER FABRICATOR · BAY 7', note: '38 years at Plant 4. Built the salvaged FL bracket.', color: '#f3b56c', svg: svgAvatar('#f3b56c', '#94a3b8', 'BAY 07') },
    EL: { code: 'EL', name: 'ELENA VANCE', role: 'HOMOLOGATION AUDITOR · PACE CAR', note: 'Signed the clearance three years ago. Demands raw telemetry.', color: '#38bdf8', svg: svgAvatar('#38bdf8', '#e2e8f0', 'AUDIT') },
    MR: { code: 'MR', name: 'MEERA JOSHI', role: 'PLANT 4 OPERATIONS LEAD', note: 'Holds the decommissioning order and 450-name roster.', color: '#34d399', svg: svgAvatar('#34d399', '#cbd5e1', 'PLANT 4') },
    KV: { code: 'KV', name: 'KAVITA MENON', role: 'QUALITY & ARCHIVE INSPECTOR', note: 'Cross-checks inspection sheets against the parts ledger.', color: '#a78bfa', svg: svgAvatar('#a78bfa', '#e2e8f0', 'ARCHIVE') },
    DR: { code: 'DR', name: 'DEVENDRA RAO', role: 'MAINTENANCE ELECTRICIAN', note: 'Tracks the Bay 3 power cutover ahead of 6:00 PM.', color: '#60a5fa', svg: svgAvatar('#60a5fa', '#94a3b8', 'POWER') },
    NK: { code: 'NK', name: 'NIKHIL DAS', role: 'TELEMETRY ENGINEER', note: 'Logs every timing beam and margin discrepancy.', color: '#fbbf24', svg: svgAvatar('#fbbf24', '#38bdf8', 'TRACE') }
  };

  const EVIDENCE = [
    { id: 'EV-01', minSector: 0, title: 'FATHER’S BRASS KEY', detail: 'Opens Bay 7 tool cabinet #04: grease-marked setup notes and an old crew photograph.' },
    { id: 'EV-02', minSector: 1, title: 'STAMPED BRACKET #04-FL', detail: 'Front-left assembly reference matches a drawing supposedly retired three years ago.' },
    { id: 'EV-03', minSector: 2, title: 'DEV MALIK TEST FILE', detail: 'Three-year-old wet-weather crash clearance signed by Elena Vance without the brake addendum.' },
    { id: 'EV-04', minSector: 3, title: 'ARCHIVED PARTS LEDGER', detail: 'Kavita Menon’s ledger audit proves the amended inspection sheet was backdated.' },
    { id: 'EV-05', minSector: 4, title: 'WET-BRAKE FAULT TRACE', detail: 'Asymmetric front-left pressure drop recorded live on the North Quarry descent.' },
    { id: 'EV-06', minSector: 5, title: 'SIGNED DISCLOSURE PACKET', detail: 'Complete pace telemetry, fault log, and Elena’s witness statement delivered to review.' }
  ];

  const SECTOR_PREVIEWS = [
    { idx: 0, name: '01 · LAST SHIFT', time: '16:15 HRS', weather: 'WARM DUSK · DRY', tod: 0, rain: 0, desc: 'Plant 4 service apron & loading bays. Cold slicks, salvaged front-left corner.' },
    { idx: 1, name: '02 · BENCHMARK', time: '16:45 HRS', weather: 'CLEAR · CROSSWIND', tod: 1, rain: 0, desc: 'Exposed Deccan Ridge cut. Elena’s pace car sets the homologation target.' },
    { idx: 2, name: '03 · WARNING', time: '17:15 HRS', weather: 'MIST · COOLANT DROP', tod: 1, rain: 0.28, desc: 'Cloud Line forest edge. Visibility drops as Kavita audits the parts ledger.' },
    { idx: 3, name: '04 · QUARRY', time: '17:38 HRS', weather: 'STORM · WET BRAKING', tod: 2, rain: 0.9, desc: 'North Quarry descent. Wet asphalt exposes the front-left brake fault.' },
    { idx: 4, name: '05 · GANTRY', time: '17:52 HRS', weather: 'NIGHT · DEADLINE', tod: 2, rain: 0.15, desc: 'Final return under the Plant 4 gantry before the six o’clock gate locks.' }
  ];

  // Pure-race storyline: zero mid-race interruptions. All story & consequences play between races.
  const CUTSCENES = {
    0: {
      id: 'C00 · PROLOGUE',
      title: 'THE PLACE THAT MADE US',
      tod: 0, rain: 0,
      beats: [
        { who: 'MR', cam: 'plant', sub: 'VANGUARD PLANT 4 · 16:15 HRS · DECOMMISSIONING NOTICE', line: 'The main gate locks at six o’clock. The buyer’s review team gets one timed run, the raw telemetry, and our inspection record. If the engineering holds up, they may keep the specialist unit alive. That is a chance, Arjun—not a promise.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · SALVAGED FRONT-LEFT ASSEMBLY', line: 'Found your father’s brass key in the top drawer—his chassis setup notebook is still inside cabinet four. I machined this front-left bracket from the bench drawing we had. Scrap steel’s tougher than their spreadsheets; just bring the car back in one piece.' },
        { who: 'EL', cam: 'hero', sub: 'AUDIT TABLET · HOMOLOGATION BENCHMARK', line: 'Five connected one-lap sectors, raw telemetry streamed from the first timing beam. I am not here to save Plant 4, Arjun, and I will not soften the benchmark. I expect Kestrel to tell us what it really is.' },
        { who: 'AR', cam: 'cockpit', sub: 'PROJECT KESTREL #04 · IGNITION LIVE', line: 'Dad’s notebook is on the passenger seat. Timing beam is armed, and we have until six. Let’s put every bolt of this machine on the record.' }
      ]
    },
    1: {
      id: 'C01 · POST-RACE 01 CONSEQUENCE',
      title: 'A NUMBER IN THE MARGIN',
      tod: 0, rain: 0.08,
      beats: [
        { who: 'NK', cam: 'hero', sub: 'SERVICE APRON · 16:32 HRS · TRACE 01 ARCHIVED', line: 'Sector one is locked—wait. Look at the telemetry margin beside the front-left load curve. There’s a component revision code here that doesn’t match the final build packet.' },
        { who: 'AR', cam: 'bracket', sub: 'FRONT-LEFT CORNER · STAMPED REFERENCE', line: 'I saw that same stamp on the bracket when Raghav torqued the hub in Bay 7. Why is an unverified revision code showing up in the live trace?' },
        { who: 'EL', cam: 'chase', sub: 'DECCAN RIDGE · AUDIT COMPARISON', line: 'Because I’ve seen that exact geometry in an older file. Raghav isn’t answering on an open channel—bring the car up to Deccan Ridge and we’ll settle it against the clock.' }
      ]
    },
    2: {
      id: 'C02 · POST-RACE 02 CONSEQUENCE',
      title: 'THE OLD PHOTOGRAPH',
      tod: 1, rain: 0.32,
      beats: [
        { who: 'EL', cam: 'hero', sub: 'ARCHIVED TEST FILE · DEV MALIK · 17:02 HRS', line: 'Three years ago, Dev Malik took a wet-brake prototype down this ridge and never made the bottom. I signed the clearance packet afterward. I told myself the review was complete because the form said it was complete.' },
        { who: 'AR', cam: 'cockpit', sub: 'DECCAN RIDGE · SERVICE TURN-OUT', line: 'You signed off knowing the front-left discrepancy was still open. Dev had a locker two rows down from my dad’s, Elena—that isn’t a clerical oversight.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · FABRICATION BENCH', line: 'Stop. I machined the bracket to the drawing number I was handed. Kavita is pulling the archived parts ledger right now—if someone buried a revision, Cloud Line will expose it.' }
      ]
    },
    3: {
      id: 'C03 · POST-RACE 03 CONSEQUENCE',
      title: 'WHAT THE LEDGER SAYS',
      tod: 2, rain: 0.85,
      beats: [
        { who: 'KV', cam: 'plant', sub: 'QUALITY ARCHIVE · 17:28 HRS · LEDGER MISMATCH', line: 'I matched the amended inspection sheet against the original parts ledger. Someone backdated the sign-off and swapped the bracket revision number before the buyer’s audit.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · ADMISSION', line: 'I checked every weld and every tolerance by hand. I just didn’t check the paper trail behind it. Thirty-eight years here, and I let pride make me careless.' },
        { who: 'DR', cam: 'chase', sub: 'NORTH QUARRY APPROACH · POWER CUTOVER', line: 'Decommissioning crews are already pulling Bay 3’s backup breakers ahead of six. Storm’s rolling into the quarry—if you’re running the wet descent, you run it now.' }
      ]
    },
    4: {
      id: 'C04 · POST-RACE 04 CONSEQUENCE · EMERGENCY BAY 4',
      title: 'THE LINE YOU DO NOT CROSS',
      tod: 2, rain: 0.95,
      beats: [
        { who: 'EL', cam: 'bracket', sub: 'NORTH QUARRY · 17:48 HRS · FRONT-LEFT BRAKE FAULT', line: 'Left-front line pressure collapsed under wet braking. The trace matches Dev Malik’s run almost to the meter. I signed that old clearance—I will not tell you this car is safe for the gantry.' },
        { who: 'RG', cam: 'hero', sub: 'EMERGENCY BAY 4 · ACCOUNTABILITY', line: 'I built the replacement without verifying the archive, Arjun. Park it right here in Bay 4 if you need to—don’t carry my mistake onto the final gantry.' },
        { who: 'AR', cam: 'cockpit', sub: 'EMERGENCY BAY 4 · FINAL DECISION', line: 'No more buried pages, and no more pretending. Either we file the fault right here at Bay 4 and end the run, or we carry the warning across the gantry with every line of evidence attached.' }
      ]
    },
    5: {
      id: 'E00 · FINAL CONSEQUENCE & EPILOGUE',
      title: 'AFTER THE NOISE',
      tod: 0, rain: 0.15,
      beats: [
        { who: 'EL', cam: 'hero', sub: 'REVIEW TERMINAL · 17:58 HRS · COMPLETE RECORD', line: 'The pace result, the front-left fault, and my old clearance are all on the same signed page. Nobody gets to bury that assembly or call it safe.' },
        { who: 'RG', cam: 'bracket', sub: 'BAY 7 · LABELLED ASSEMBLY', line: 'The corner is tagged, photographed, and archived beside the original ledger. Whatever the buyer decides about Plant 4, our name stays clean.' },
        { who: 'NK', cam: 'plant', sub: 'PLANT 4 · 18:00 HRS · GATE LOCKED', line: 'Six o’clock. The main gate locks on schedule—but for the first time in three years, the truth is what leaves the yard.' }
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
      <span>16:15 HRS · SHUTDOWN 18:00 · BUILD ${BUILD}</span>
    </div>
    <div class="hd-land-center">
      <div class="hd-land-eyebrow"><i></i><span>BAY 7 · HOMOLOGATION WINDOW OPEN</span></div>
      <h1 class="hd-land-title">HORIZON<br><em>DRIFT</em></h1>
      <p class="hd-land-copy">Five connected mountain sectors before Plant 4 closes at six. Dynamic weather, 4-wheel brake telemetry, and 46 cars built to be driven at the limit.</p>
      <div class="hd-land-cta-row">
        <button type="button" class="hd-land-enter" id="hd-land-enter">ENTER VANGUARD PLANT 4 →</button>
        <button type="button" class="hd-land-secondary" id="hd-land-practice">PRACTICE · 46 CARS</button>
      </div>
    </div>
    <div class="hd-land-specs">
      <span><b>46</b> VEHICLES</span>
      <span><b>5</b> STORY SECTORS</span>
      <span><b>4-WHEEL</b> BRAKE PHYSICS</span>
      <span><b>GLSL</b> VOLUMETRIC SHADERS</span>
    </div>
  `;
  document.body.appendChild(landing);

  let landingTimer = 0;
  const landingShots = ['hero', 'plant', 'chase'];
  let landingShotIdx = 0;
  function revealLanding() {
    landing.hidden = false;
    landing.classList.remove('exit');
    document.body.classList.add('hd-in-menu');
    syncLegacyOverlays(true);
    setCamPreset('hero', true);
    clearInterval(landingTimer);
    landingTimer = setInterval(() => {
      if (landing.hidden) { clearInterval(landingTimer); return; }
      landingShotIdx = (landingShotIdx + 1) % landingShots.length;
      setCamPreset(landingShots[landingShotIdx]);
    }, 4500);
  }

  $('hd-land-enter')?.addEventListener('click', () => {
    clearInterval(landingTimer);
    if (window.sound) window.sound();
    landing.classList.add('exit');
    setTimeout(() => { landing.hidden = true; showMenu(); }, 420);
  });
  $('hd-land-practice')?.addEventListener('click', () => {
    clearInterval(landingTimer);
    if (window.sound) window.sound();
    landing.classList.add('exit');
    setTimeout(() => {
      landing.hidden = true;
      document.body.classList.remove('hd-in-menu', 'gate-open');
      document.getElementById('free-drive')?.click();
    }, 360);
  });

  // ---- 3. Live 3D Main Menu (#hd-menu-shell) ----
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
        <p class="hd-mm-sub">Five uninterrupted one-lap sectors. Every race finishes on the clock; consequences and cutscenes unfold after the chequered flag.</p>
        <div class="hd-mm-sectors" aria-label="Campaign sectors">
          <button type="button" data-sector="0">01 LAST SHIFT</button>
          <button type="button" data-sector="1">02 BENCHMARK</button>
          <button type="button" data-sector="2">03 WARNING</button>
          <button type="button" data-sector="3">04 QUARRY</button>
          <button type="button" data-sector="4">05 GANTRY</button>
        </div>
        <div class="hd-mm-sector-note" id="hd-mm-sector-note">16:15 HRS · WARM DUSK · Plant 4 service apron &amp; loading bays.</div>
        <nav class="hd-mm-nav" aria-label="Main Menu">
          <button class="hd-mm-btn primary" data-hd-action="story"><span>LAUNCH STORY CAMPAIGN</span><small>5 SECTORS →</small></button>
          <button class="hd-mm-btn" data-hd-action="newstory" hidden><span>NEW CAMPAIGN</span><small>RESET</small></button>
          <button class="hd-mm-btn" data-hd-action="practice"><span>FREE DRIVE &amp; 46-CAR GARAGE</span><small>ALL MODES</small></button>
          <button class="hd-mm-btn" data-hd-action="prologue"><span>WATCH PROLOGUE CUTSCENE</span><small>3D CINEMATIC</small></button>
          <div class="hd-mm-util-row">
            <button class="hd-mm-btn util" data-hd-action="dossier"><span>CASE FILE</span><small>CREW</small></button>
            <button class="hd-mm-btn util" data-hd-action="settings"><span>SETTINGS</span><small>GFX</small></button>
            <button class="hd-mm-btn util" data-hd-action="credits"><span>CREDITS</span><small>INFO</small></button>
            <button class="hd-mm-btn util danger" data-hd-action="exit"><span>EXIT GAME</span><small>QUIT</small></button>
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
        <div class="hd-spec-orbit">DRAG TO ORBIT · SCROLL TO ZOOM</div>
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

  // Interactive sector preview in Main Menu
  menuShell.querySelectorAll('[data-sector]').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = SECTOR_PREVIEWS[+btn.dataset.sector];
      if (!s) return;
      const note = $('hd-mm-sector-note');
      if (note) note.textContent = `${s.time} · ${s.weather} · ${s.desc}`;
      try { window.HD_WEATHER?.(s.tod, s.rain); } catch (_) {}
      menuShell.querySelectorAll('[data-sector]').forEach(b => b.classList.toggle('previewing', b === btn));
    });
  });

  // ---- 4. Modals (Case File, Settings, Credits, Exit Confirmation) ----
  const modalPanel = document.createElement('div');
  modalPanel.id = 'hd-modal-panel';
  modalPanel.hidden = true;
  modalPanel.setAttribute('role', 'dialog');
  modalPanel.setAttribute('aria-modal', 'true');
  modalPanel.innerHTML = `<div class="hd-modal-card" id="hd-modal-card"></div>`;
  document.body.appendChild(modalPanel);
  modalPanel.addEventListener('click', e => { if (e.target === modalPanel) modalPanel.hidden = true; });

  function getCampaignState() {
    try { return JSON.parse(localStorage.getItem('hd-campaign-v1') || 'null') || { completed: 0, aborted: false }; }
    catch (_) { return { completed: 0, aborted: false }; }
  }

  function openDossier() {
    const card = $('hd-modal-card');
    const st = getCampaignState();
    const castRows = Object.values(CAST).map(c => `
      <div class="hd-dossier-item">
        <div class="hd-dossier-av" style="border-color:${c.color}">${c.svg}</div>
        <div>
          <div class="hd-dossier-name" style="color:${c.color}">${c.name} <small>${c.role}</small></div>
          <div class="hd-dossier-note">${c.note}</div>
        </div>
      </div>`).join('');
    const evRows = EVIDENCE.map(ev => {
      const unlocked = st.completed >= ev.minSector;
      return `<div class="hd-modal-row ${unlocked ? '' : 'locked'}">
        <span><b>${ev.id}</b> · ${ev.title}</span>
        <b>${unlocked ? 'ATTACHED' : `SECTOR 0${ev.minSector}`}</b>
      </div>${unlocked ? `<p class="hd-ev-desc">${ev.detail}</p>` : ''}`;
    }).join('');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>VANGUARD PLANT 4 · CASE FILE</h2><small>16:15 – 18:00 HRS</small></div>
      <p class="hd-modal-lead">Five uninterrupted one-lap sectors on Deccan Ridge. Project Kestrel #04 carries a salvaged front-left brake bracket whose stamped code matches an unresolved three-year-old wet-weather crash.</p>
      <div class="hd-modal-tabs">
        <button type="button" class="on" data-tab="crew">CREW ROSTER</button>
        <button type="button" data-tab="evidence">EVIDENCE LOCKER</button>
      </div>
      <div id="hd-tab-crew" class="hd-dossier-grid">${castRows}<div class="hd-modal-row"><span>DEV MALIK (ABSENT)</span><b>TEST DRIVER · PRIOR WET-BRAKE ACCIDENT</b></div></div>
      <div id="hd-tab-evidence" hidden>${evRows}</div>
      <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE DOSSIER</button>
    `;
    modalPanel.hidden = false;
    card.querySelectorAll('[data-tab]').forEach(t => {
      t.addEventListener('click', () => {
        card.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === t));
        $('hd-tab-crew').hidden = t.dataset.tab !== 'crew';
        $('hd-tab-evidence').hidden = t.dataset.tab !== 'evidence';
      });
    });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openSettings() {
    const card = $('hd-modal-card');
    const o = window.HD_CINEDETAIL?.opt || {};
    const curQ = o.quality || 'high';
    const curRed = !!o.reduced;
    const curVol = parseFloat(localStorage.getItem('hd-vol') || '0.82');
    const curShk = o.shake ?? 1;
    const curMus = o.musicVol ?? 1;
    card.innerHTML = `
      <div class="hd-modal-head"><h2>SETTINGS</h2><small>LIVE ENGINE &amp; AUDIO</small></div>
      <div class="hd-modal-row"><span>MASTER AUDIO LEVEL</span><div class="hd-ctl"><input id="hd-s-vol" type="range" min="0" max="1" step="0.05" value="${curVol}"><em id="hd-v-vol">${Math.round(curVol * 100)}%</em></div></div>
      <div class="hd-modal-row"><span>MUSIC VOLUME</span><div class="hd-ctl"><input id="hd-s-mus" type="range" min="0" max="1" step="0.05" value="${curMus}"><em id="hd-v-mus">${Math.round(curMus * 100)}%</em></div></div>
      <div class="hd-modal-row"><span>RENDER QUALITY TIER</span><select id="hd-s-q"><option value="high" ${curQ==='high'?'selected':''}>HIGH (4K SHADOWS &amp; GI)</option><option value="medium" ${curQ==='medium'?'selected':''}>MEDIUM (BALANCED)</option><option value="low" ${curQ==='low'?'selected':''}>LOW (MAX FPS)</option></select></div>
      <div class="hd-modal-row"><span>CAMERA SHAKE</span><div class="hd-ctl"><input id="hd-s-shk" type="range" min="0" max="1.5" step="0.1" value="${curShk}"><em id="hd-v-shk">${Math.round(curShk * 100)}%</em></div></div>
      <div class="hd-modal-row"><span>REDUCED MOTION</span><input id="hd-s-red" type="checkbox" ${curRed?'checked':''}></div>
      <div class="hd-modal-actions">
        <button type="button" class="hd-modal-sec" id="hd-m-reset">RESET DEFAULTS</button>
        <button type="button" class="hd-modal-close" id="hd-m-close">SAVE &amp; CLOSE</button>
      </div>
    `;
    modalPanel.hidden = false;
    $('hd-s-vol')?.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      $('hd-v-vol').textContent = `${Math.round(v * 100)}%`;
      localStorage.setItem('hd-vol', String(v));
      if (window.HD_AUDIO?.output && window.HD_AUDIO?.context) {
        window.HD_AUDIO.output.gain.setTargetAtTime(v, window.HD_AUDIO.context.currentTime, 0.05);
      }
    });
    const set = p => window.HD_CINEDETAIL?.setOpt(p);
    $('hd-s-q')?.addEventListener('change', e => set({ quality: e.target.value }));
    $('hd-s-mus')?.addEventListener('input', e => {
      const v = +e.target.value;
      $('hd-v-mus').textContent = `${Math.round(v * 100)}%`;
      set({ musicVol: v });
    });
    $('hd-s-shk')?.addEventListener('input', e => {
      const v = +e.target.value;
      $('hd-v-shk').textContent = `${Math.round(v * 100)}%`;
      set({ shake: v });
    });
    $('hd-s-red')?.addEventListener('change', e => set({ reduced: e.target.checked }));
    $('hd-m-reset')?.addEventListener('click', () => {
      localStorage.setItem('hd-vol', '0.82');
      if (window.HD_AUDIO?.output && window.HD_AUDIO?.context) {
        window.HD_AUDIO.output.gain.setTargetAtTime(0.82, window.HD_AUDIO.context.currentTime, 0.05);
      }
      window.HD_CINEDETAIL?.resetOpt?.();
      openSettings();
    });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openCredits() {
    const card = $('hd-modal-card');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>CREDITS &amp; CANON</h2><small>BUILD ${BUILD}</small></div>
      <div class="hd-modal-row"><span>GAME &amp; DIRECTION</span><b>HORIZON DRIFT · AKSHAT VERMA</b></div>
      <div class="hd-modal-row"><span>CAMPAIGN STORY</span><b>THE LAST SIGNAL · VANGUARD PLANT 4</b></div>
      <div class="hd-modal-row"><span>MAIN THEME</span><b>THE LAST HORIZON © 2026 AKSHAT VERMA</b></div>
      <div class="hd-modal-row"><span>3D ENGINE &amp; MOTION</span><b>THREE.JS r147 · GSAP 3.12 · CUSTOM GLSL</b></div>
      <div class="hd-modal-row"><span>ENGINE AUDIO</span><b>7 SAMPLED POWERTRAINS · WEB AUDIO API</b></div>
      <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE</button>
    `;
    modalPanel.hidden = false;
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  // ---- 4b. Exit Game Confirmation & Shift Ended Screen ----
  const exitScreen = document.createElement('section');
  exitScreen.id = 'hd-exit-screen';
  exitScreen.hidden = true;
  exitScreen.innerHTML = `
    <div class="hd-exit-card">
      <div class="hd-exit-kicker">VANGUARD PLANT 4 · GATE LOCKED</div>
      <h2>SHIFT ENDED</h2>
      <p>Telemetry session closed. Your campaign progress, best lap, and garage selection remain saved in this browser.</p>
      <button type="button" class="hd-mm-btn primary" id="hd-exit-reenter"><span>RE-ENTER VANGUARD PLANT 4</span><small>RESUME</small></button>
    </div>
  `;
  document.body.appendChild(exitScreen);

  $('hd-exit-reenter')?.addEventListener('click', () => {
    exitScreen.hidden = true;
    window.HD_AUDIO?.pause(false);
    revealLanding();
  });

  function openExitConfirm() {
    const card = $('hd-modal-card');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>EXIT GAME</h2><small>SESSION CONTROL</small></div>
      <p class="hd-modal-lead">Your campaign progress, best lap, and garage picks are saved locally. Choose how you want to leave the current session.</p>
      <div class="hd-modal-actions stack">
        <button type="button" class="hd-modal-sec" id="hd-ex-landing">RETURN TO TITLE SCREEN</button>
        <button type="button" class="hd-modal-danger" id="hd-ex-quit">END SHIFT &amp; EXIT SESSION</button>
        <button type="button" class="hd-modal-close" id="hd-m-close">CANCEL</button>
      </div>
    `;
    modalPanel.hidden = false;
    $('hd-ex-landing')?.addEventListener('click', () => {
      modalPanel.hidden = true;
      hideMenu();
      pauseEl.hidden = true;
      deactivateRun();
      revealLanding();
    });
    $('hd-ex-quit')?.addEventListener('click', () => {
      modalPanel.hidden = true;
      hideMenu();
      pauseEl.hidden = true;
      deactivateRun();
      exitScreen.hidden = false;
    });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  // ---- 5. Interactive 3D Cutscene Overlay ----
  const cineEl = document.createElement('section');
  cineEl.id = 'hd-cutscene';
  cineEl.hidden = true;
  cineEl.innerHTML = `
    <div class="hd-cine-bar">
      <div class="hd-cine-meta"><span id="hd-c-id">C00</span><span>·</span><span id="hd-c-title">PROLOGUE</span><span class="hd-cine-beat" id="hd-c-beat">BEAT 01 / 04</span></div>
      <div class="hd-cine-controls">
        <button type="button" id="hd-c-skip">SKIP [ESC]</button>
        <button type="button" class="next" id="hd-c-next">NEXT BEAT [SPACE] →</button>
      </div>
    </div>
    <div class="hd-cine-bar bottom" id="hd-c-bottom">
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
  // Time-based camera tween (wall clock, not frame count) so slow machines still land on the target pose.
  let camTween = null;
  const reducedMotion = () => {
    try { return localStorage.getItem('hd-reduced') === '1' || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (_) { return false; }
  };
  const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
  function stepCamTween() {
    if (!camTween) return;
    const k = Math.min(1, Math.max(0, (performance.now() - camTween.t0) / camTween.dur));
    const e = easeOutCubic(k);
    for (const key in camTween.to) camState[key] = camTween.from[key] + (camTween.to[key] - camTween.from[key]) * e;
    if (k >= 1) camTween = null;
  }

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
    if (instant || reducedMotion()) {
      camTween = null;
      Object.assign(camState, target);
    } else {
      camTween = { from: { ...camState }, to: target, t0: performance.now(), dur: 950 };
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
      try { window.HD_WEATHER?.(m[0], m[1]); } catch (_) {}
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
    const raw = getCampaignState();
    const completed = typeof raw.completed === 'number' ? raw.completed : 0;
    const aborted = !!raw.aborted;
    menuShell.querySelectorAll('.hd-mm-sectors [data-sector]').forEach((el, idx) => {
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
    const at = window.HD_RESUME?.() || 0;
    menuShell.querySelector('[data-hd-action="story"] span').textContent = at ? `CONTINUE · RACE 0${at + 1}` : 'LAUNCH STORY CAMPAIGN';
    menuShell.querySelector('[data-hd-action="newstory"]').hidden = !at;
    if (oldIntro) oldIntro.hidden = true;
    deactivateRun();
    menuShell.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('on', b.dataset.cam === 'hero'));
    setCamPreset('hero');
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
    const meta = activeCutscene._meta;
    $('hd-c-id').textContent = activeCutscene.id;
    $('hd-c-title').textContent = (meta && meta.elapsed) ? `${activeCutscene.title} · P${meta.place || 1} (${meta.elapsed.toFixed(1)}s)` : activeCutscene.title;
    $('hd-c-av').innerHTML = cast.svg;
    $('hd-c-av').style.borderColor = cast.color;
    $('hd-c-bottom').style.borderTopColor = cast.color;
    $('hd-c-beat').textContent = `BEAT ${String(cutsceneBeat + 1).padStart(2, '0')} / ${String(activeCutscene.beats.length).padStart(2, '0')}`;
    $('hd-c-who').textContent = `${cast.name} · ${cast.role}`;
    $('hd-c-sub').textContent = beat.sub;
    const lineEl = $('hd-c-line');
    lineEl.textContent = `“${beat.line}”`;
    // Restart the CSS fade for each new beat without depending on GSAP's frame loop.
    lineEl.style.animation = 'none';
    void lineEl.offsetWidth;
    lineEl.style.animation = '';
    const isLast = cutsceneBeat >= activeCutscene.beats.length - 1;
    $('hd-c-next').textContent = isLast ? 'CONTINUE [SPACE] →' : 'NEXT BEAT [SPACE] →';
    setCamPreset(beat.cam || 'hero');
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
      if (chapterIdx === 0 && typeof pts !== 'undefined' && pts[10] && pts[11]) {
        pos.copy(pts[10]);
        pos.y = Math.max(height(pos.x, pos.z), -1) + 0.12;
        yaw = Math.atan2(pts[11].x - pos.x, pts[11].z - pos.z);
        vel.set(0, 0, 0);
        car.position.copy(pos);
        car.rotation.set(0, yaw, 0);
      }
      if (typeof body !== 'undefined') body.rotation.set(0, 0, 0);
      window.HD_WEATHER?.(cs.tod, cs.rain);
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
  addEventListener('keydown', e => {
    if (!activeCutscene) return;
    if (e.key === 'Escape') { e.preventDefault(); endCutscene(); }
    else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      $('hd-c-next')?.click();
    }
  });

  menuShell.querySelectorAll('[data-hd-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.hdAction;
      if (window.sound) window.sound();
      if (act === 'newstory') { try { localStorage.removeItem('hd-campaign-v1'); localStorage.removeItem('hd-reports'); } catch (_) {} }
      if (act === 'story' && window.HD_RESUME?.()) { hideMenu(); document.getElementById('story-start')?.click(); }
      else if (act === 'story' || act === 'newstory') {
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
      } else if (act === 'exit') {
        openExitConfirm();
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
  window.HD_PRESENTATION_ACTIVE = () => !landing.hidden || !menuShell.hidden || !!activeCutscene || !exitScreen.hidden;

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
  pauseEl.setAttribute('data-i18n-skip', ''); // keep authored uppercase labels; the legacy i18n walker uses sentence case
  pauseEl.innerHTML = `
    <div class="hd-pause-card">
      <h2>RACE PAUSED</h2>
      <div class="hd-pause-sub">TELEMETRY SUSPENDED · VANGUARD PLANT 4</div>
      <div class="hd-pause-actions">
        <button type="button" class="hd-mm-btn primary" id="hd-p-resume"><span>RESUME RACE</span><small>ESC / P</small></button>
        <button type="button" class="hd-mm-btn" id="hd-p-restart"><span>RESTART CURRENT RUN</span><small>GRID</small></button>
        <button type="button" class="hd-mm-btn" id="hd-p-settings"><span>AUDIO &amp; GRAPHICS SETTINGS</span><small>LIVE</small></button>
        <button type="button" class="hd-mm-btn" id="hd-p-menu"><span>RETURN TO MAIN MENU</span><small>HUB</small></button>
        <button type="button" class="hd-mm-btn danger" id="hd-p-exit"><span>EXIT GAME</span><small>QUIT</small></button>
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
    deactivateRun();
    showMenu();
  });
  $('hd-p-exit')?.addEventListener('click', openExitConfirm);

  // Leaving a run (pause -> menu, exit -> title, landing -> menu) must end the active race cleanly
  // so the hub is never left with HD_RACE_ACTIVE / garage lock / audio-pause state from the old run.
  function deactivateRun() {
    try {
      window.HD_RACE_ACTIVE = false;
      window.HD_GARAGE?.setRaceActive(false);
      paused = true; locked = true;
      if (typeof msg !== 'undefined' && msg) msg.textContent = '';
      window.HD_AUDIO?.pause(true);
    } catch (_) {}
  }

  setInterval(() => {
    const inRacePause = typeof paused !== 'undefined' && paused && !window.HD_PRESENTATION_ACTIVE() && $('mission-board')?.hidden && $('garage')?.hidden && modalPanel.hidden && !(typeof done !== 'undefined' && done);
    pauseEl.hidden = !inRacePause;
    if (inRacePause && typeof msg !== 'undefined' && msg) msg.textContent = '';
  }, 120);

  const origShowMenu = showMenu;
  showMenu = function () {
    origShowMenu();
    const k = menuShell.querySelector('.hd-mm-kicker');
    if (k) scrambleText(k, 'PROJECT KESTREL #04 · THE LAST SIGNAL');
  };

  // ---- 10. Per-Frame Camera Hook via extras() ----
  const origExtras = window.extras;
  window.extras = function () {
    if (typeof origExtras === 'function') origExtras();
    if (!hasThree()) return;

    if (!landing.hidden || !menuShell.hidden || activeCutscene) {
      syncLegacyOverlays(true);
      stepCamTween();
      const now = performance.now();
      const still = reducedMotion();
      const extraYaw = (!activeCutscene && !still && typeof oy !== 'undefined') ? oy : 0;
      const extraPitch = (!activeCutscene && !still && typeof op !== 'undefined') ? op : 0;
      const zMul = (!activeCutscene && typeof zoom !== 'undefined') ? zoom : 1;
      const driftAngle = camState.yaw + extraYaw + (still ? 0 : Math.sin(now * 0.00025) * 0.14);
      const cy = typeof yaw !== 'undefined' ? yaw : 0;
      const a = cy + driftAngle;
      const d = camState.dist * zMul;
      cam.position.set(
        pos.x + Math.sin(a) * d,
        Math.max(pos.y + 0.45, pos.y + camState.height + extraPitch * 3.2 + (still ? 0 : Math.sin(now * 0.0006) * 0.08)),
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

  window.HD_CINEMATICS = { showMenu, hideMenu, playCutscene, setCamPreset, openSettings, openExitConfirm };
})();
