// ---- Horizon Drift: Loading Curtain, Landing Hero, Live 3D Main Menu, Settings, Credits & Pause ----
(() => {
  const $ = id => document.getElementById(id);
  const hasThree = () => typeof THREE !== 'undefined' && typeof scene !== 'undefined' && typeof cam !== 'undefined' && typeof pos !== 'undefined';

  // ---- 1. Cinematic Loading Curtain (#hd-loader) ----
  let loader = $('hd-loader');
  if (!loader) {
    loader = document.createElement('div');
    loader.id = 'hd-loader';
    loader.innerHTML = `
      <img class="hd-load-logo" src="assets/brand/logo.png" alt="Horizon Drift">
      <div class="hd-load-bar"><i id="hd-load-fill"></i></div>
      <div class="hd-load-sub" id="hd-load-sub">INITIALIZING DECCAN RIDGE TERRAIN</div>
    `;
    document.body.appendChild(loader);
  }

  const loadFill = $('hd-load-fill');
  const loadSub = $('hd-load-sub');
  const loadBar = loader.querySelector('.hd-load-bar');
  const loadStatus = $('hd-load-sub');
  if (loadBar) {
    loadBar.setAttribute('role', 'progressbar');
    loadBar.setAttribute('aria-label', 'Loading game engine scripts');
    loadBar.setAttribute('aria-valuemin', '0');
    loadBar.setAttribute('aria-valuemax', '100');
    loadBar.setAttribute('aria-valuenow', '0');
  }
  let bootFinished = false;
  let bootFailed = false;
  let readyTimer = 0;
  function updateBootProgress(ev) {
    if (bootFinished || bootFailed) return;
    const detail = ev.detail || {};
    const total = Math.max(1, Number(detail.total) || 1);
    const loaded = Math.max(0, Math.min(total, Number(detail.loaded) || 0));
    const percent = Math.round((loaded / total) * 100);
    if (loadFill) loadFill.style.width = percent + '%';
    if (loadBar) loadBar.setAttribute('aria-valuenow', String(percent));
    if (loadSub) loadSub.textContent = detail.src
      ? 'LOADING ENGINE MODULE ' + loaded + ' OF ' + total + ' · ' + detail.src.split('/').pop().toUpperCase()
      : 'INITIALIZING GAME ENGINE · ' + loaded + ' OF ' + total + ' MODULES';
  }
  function finishBoot() {
    if (bootFinished || bootFailed) return;
    bootFinished = true;
    if (loadFill) loadFill.style.width = '100%';
    if (loadBar) loadBar.setAttribute('aria-valuenow', '100');
    if (loadStatus) loadStatus.textContent = 'ENGINE SCRIPTS READY';
    readyTimer = window.setTimeout(() => {
      loader.classList.add('done');
      window.setTimeout(() => { loader.hidden = true; revealLanding(); }, 620);
    }, document.body.classList.contains('hd-reduced-motion') ? 0 : 180);
  }
  function failBoot(ev) {
    if (bootFinished || bootFailed) return;
    bootFailed = true;
    const detail = ev.detail || {};
    if (loadSub) loadSub.textContent = 'INITIALIZATION FAILED · ' + (detail.message || 'CHECK CONNECTION AND RELOAD');
    if (loadBar) loadBar.setAttribute('role', 'alert');
    if (!loader.querySelector('.hd-load-retry')) {
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'hd-load-retry';
      retry.textContent = 'RELOAD GAME';
      retry.addEventListener('click', () => window.location.reload(), { once: true });
      loader.appendChild(retry);
    }
  }
  window.addEventListener('hd:boot-progress', updateBootProgress);
  window.addEventListener('hd:boot-ready', finishBoot, { once: true });
  window.addEventListener('hd:boot-error', failBoot, { once: true });

  // ---- 2. Landing Hero (#hd-landing-hero) ----
  const landing = document.createElement('section');
  landing.id = 'hd-landing-hero';
  landing.hidden = true;
  landing.innerHTML = `
    <div class="hd-land-top">
      <div class="hd-land-brand">
        <img src="assets/brand/logo.png" alt="Horizon Drift">
        <span>DECCAN RIDGE · PROVING CIRCUIT</span>
      </div>
      <div class="hd-land-top-right">
        <span class="hd-land-live"><i></i>LIVE 3D WORLD</span>
        <span class="hd-land-ver">BUILD v${window.HD_VERSION || '1.19.1'}</span>
      </div>
    </div>
    <div class="hd-land-center">
      <div class="hd-land-eyebrow"><i></i><span>WATERLINE CAMPAIGN · CIRCUIT · TIME ATTACK · DRIFT</span></div>
      <h1 class="hd-land-title">HORIZON<br><em>DRIFT</em></h1>
      <p class="hd-land-copy">Forty-six machines across three distinct Deccan Ridge circuits. Dynamic monsoon weather, day-to-night lighting, and 4-wheel brake thermal telemetry.</p>
      <div class="hd-land-cta-row">
        <button type="button" class="hd-land-enter" id="hd-land-enter">ENTER PADDOCK →</button>
        <button type="button" class="hd-land-secondary" id="hd-land-garage">46-CAR GARAGE · Q</button>
      </div>
      <div class="hd-land-env" aria-label="Preview lighting and weather">
        <small>ATMOSPHERE</small>
        <button type="button" class="on" data-land-env="dusk">DUSK</button>
        <button type="button" class="on-off" data-land-env="day">DAY</button>
        <button type="button" data-land-env="rain">AFTER RAIN</button>
        <button type="button" data-land-env="night">NIGHT</button>
        <button type="button" data-land-env="storm">STORM</button>
      </div>
    </div>
    <div class="hd-land-specs">
      <div><small>GARAGE</small><b>46 MACHINES</b></div>
      <div><small>CAMPAIGN</small><b>10 MISSIONS · 5 SECTORS</b></div>
      <div><small>PHYSICS</small><b>4-WHEEL BRAKE THERMAL</b></div>
      <div><small>RENDERER</small><b>GLSL SKY · WATER · RAIN</b></div>
    </div>
  `;
  document.body.appendChild(landing);

  let landingTimer = 0;
  const landingShots = ['hero', 'horizon', 'chase'];
  let landingShotIdx = 0;
  function revealLanding() {
    landing.hidden = false;
    landing.classList.remove('exit');
    document.body.classList.add('hd-in-menu');
    syncLegacyOverlays(true);
    setCamPreset('hero', true);
    clearInterval(landingTimer);
    if (!document.body.classList.contains('hd-reduced-motion')) {
      landingTimer = setInterval(() => {
        if (landing.hidden) { clearInterval(landingTimer); return; }
        landingShotIdx = (landingShotIdx + 1) % landingShots.length;
        setCamPreset(landingShots[landingShotIdx]);
      }, 4500);
    }
    if (window.gsap && !document.body.classList.contains('hd-reduced-motion')) {
      gsap.fromTo(landing.querySelectorAll('.hd-land-eyebrow, .hd-land-title, .hd-land-copy, .hd-land-cta-row'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  }

  // Cohesive shutter transition veil (V31 transition grammar, skipped on reduced motion)
  const veil = document.createElement('div');
  veil.id = 'hd-screen-veil';
  veil.setAttribute('aria-hidden', 'true');
  document.body.appendChild(veil);
  function runVeil(midFn) {
    if (!window.gsap || document.body.classList.contains('hd-reduced-motion')) {
      midFn();
      return;
    }
    gsap.killTweensOf(veil);
    gsap.timeline()
      .set(veil, { display: 'block', scaleY: 0, transformOrigin: 'bottom center' })
      .to(veil, { scaleY: 1, duration: 0.22, ease: 'power2.in' })
      .add(() => midFn())
      .set(veil, { transformOrigin: 'top center' })
      .to(veil, { scaleY: 0, duration: 0.3, ease: 'power3.out' })
      .set(veil, { display: 'none' });
  }

  // Subtle kinetic decode text for landing eyebrow (V32 lesson)
  function scrambleLabel(el, finalText) {
    if (!el || document.body.classList.contains('hd-reduced-motion')) return;
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let frame = 0;
    const total = Math.min(18, finalText.length);
    const id = setInterval(() => {
      frame++;
      const settled = Math.floor((frame / total) * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (i < settled || ch === ' ' || ch === '·') out += ch;
        else out += glyphs[(Math.random() * glyphs.length) | 0];
      }
      el.textContent = out;
      if (frame >= total) { el.textContent = finalText; clearInterval(id); }
    }, 28);
  }

  $('hd-land-enter')?.addEventListener('click', () => {
    clearInterval(landingTimer);
    if (window.sound) window.sound();
    landing.classList.add('exit');
    runVeil(() => { landing.hidden = true; showMenu(); });
  });
  $('hd-land-garage')?.addEventListener('click', () => {
    clearInterval(landingTimer);
    if (window.sound) window.sound();
    landing.classList.add('exit');
    runVeil(() => {
      landing.hidden = true;
      document.body.classList.remove('hd-in-menu', 'gate-open');
      window.HD_GARAGE?.unlockForPractice();
      window.HD_GARAGE?.openForPractice();
    });
  });
  // Trigger subtle hero eyebrow decode & pointer parallax on desktop
  const landEye = landing.querySelector('.hd-land-eyebrow span');
  if (landEye) scrambleLabel(landEye, landEye.textContent || '');
  const landCenter = landing.querySelector('.hd-land-center');
  if (landCenter && matchMedia('(pointer: fine)').matches) {
    landing.addEventListener('pointermove', e => {
      if (landing.hidden || document.body.classList.contains('hd-reduced-motion')) return;
      const rx = ((e.clientX / innerWidth) - 0.5) * 6;
      const ry = ((e.clientY / innerHeight) - 0.5) * 4;
      landCenter.style.transform = `translate3d(${(-rx).toFixed(1)}px, ${(-ry).toFixed(1)}px, 0)`;
    });
  }
  landing.querySelectorAll('[data-land-env]').forEach(btn => {
    btn.addEventListener('click', () => {
      landing.querySelectorAll('[data-land-env]').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const m = { dusk: [0, 0, 0], day: [1, 0, 0], rain: [1, 0.14, 0.88], night: [2, 0.05, 0.12], storm: [2, 0.95, 1] }[btn.dataset.landEnv] || [0, 0, 0];
      try { window.HD_WEATHER?.(m[0], m[1]); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = m[2]; } catch (_) {}
    });
  });

  // ---- 3. Live 3D Main Menu (#hd-menu-shell) ----
  const activeTrack = window.HD_TRACK.profiles.find(profile => profile.id === window.HD_TRACK.activeId) || window.HD_TRACK.profiles[0];
  const menuShell = document.createElement('section');
  menuShell.id = 'hd-menu-shell';
  menuShell.hidden = true;
  menuShell.innerHTML = `
    <header class="hd-mm-top">
      <div class="hd-mm-top-left">
        <div class="hd-mm-live-pill"><i></i><span>PADDOCK LIVE · ${activeTrack.label}</span><span class="hd-eq" aria-hidden="true"><i></i><i></i><i></i></span></div>
        <div id="hd-mm-clock">CIRCUIT READY · 46 MACHINES</div>
      </div>
      <div class="hd-mm-top-nav">
        <button type="button" class="hd-mm-chip" data-hd-action="notebook">NOTEBOOK</button>
        <button type="button" class="hd-mm-chip" data-hd-action="records">RECORDS</button>
        <button type="button" class="hd-mm-chip" data-hd-action="settings">SETTINGS</button>
        <button type="button" class="hd-mm-chip" data-hd-action="credits">CREDITS</button>
        <button type="button" class="hd-mm-chip danger" data-hd-action="exit">EXIT</button>
      </div>
    </header>
    <div class="hd-mm-grid">
      <div class="hd-mm-body">
        <div class="hd-mm-kicker"><img class="hd-mm-mark" src="assets/brand/favicon.svg" alt=""><span>RACE CONTROL · ${activeTrack.label}</span></div>
        <h1 class="hd-mm-title">HORIZON <em>DRIFT</em></h1>
        <p class="hd-mm-sub">Select a race discipline, continue the Waterline campaign, or inspect all 46 machines in the live 3D garage.</p>
        <div class="hd-mm-route-choice">
          <label for="hd-mm-track">RACE COURSE</label>
          <select id="hd-mm-track" aria-describedby="hd-mm-track-note">
            ${window.HD_TRACK.profiles.map(profile => `<option value="${profile.id}">${profile.label}</option>`).join('')}
          </select>
          <small id="hd-mm-track-note">Changing course rebuilds the world; campaign progress is saved.</small>
          <small id="hd-mm-track-detail"></small>
          <span id="hd-mm-track-status" role="status" aria-live="polite"></span>
        </div>
        <nav class="hd-mm-nav" aria-label="Main Menu">
          <button class="hd-mm-btn primary" data-hd-action="story">
            <div class="hd-mm-btn-main"><em class="hd-mm-idx">01</em><div><span id="hd-mm-story-lbl">STORY MODE · WATERLINE</span><small id="hd-mm-story-sub">10 MISSIONS · 5 SECTORS</small></div></div>
            <i class="hd-mm-arrow">→</i>
          </button>
          <button class="hd-mm-btn" data-hd-action="circuit">
            <div class="hd-mm-btn-main"><em class="hd-mm-idx">02</em><div><span>CIRCUIT RACE</span><small>3 LAPS · 11 AI RIVALS</small></div></div>
            <i class="hd-mm-arrow">→</i>
          </button>
          <button class="hd-mm-btn" data-hd-action="time">
            <div class="hd-mm-btn-main"><em class="hd-mm-idx">03</em><div><span>TIME ATTACK</span><small>1 LAP · SOLO HOTLAP</small></div></div>
            <i class="hd-mm-arrow">→</i>
          </button>
          <button class="hd-mm-btn" data-hd-action="drift">
            <div class="hd-mm-btn-main"><em class="hd-mm-idx">04</em><div><span>DRIFT TEST</span><small>1 LAP · ANGLE &amp; COMBO</small></div></div>
            <i class="hd-mm-arrow">→</i>
          </button>
          <button class="hd-mm-btn" data-hd-action="garage">
            <div class="hd-mm-btn-main"><em class="hd-mm-idx">05</em><div><span>46-CAR GARAGE</span><small>INSPECT &amp; CUSTOMIZE · Q</small></div></div>
            <i class="hd-mm-arrow">→</i>
          </button>
          <button class="hd-mm-btn" data-hd-action="freeroam">
            <div class="hd-mm-btn-main"><em class="hd-mm-idx">06</em><div><span>OPEN WORLD</span><small>FREE ROAM · ON FOOT · MAP</small></div></div>
            <i class="hd-mm-arrow">→</i>
          </button>
        </nav>
      </div>
      <aside class="hd-mm-spec-card" aria-label="Active vehicle telemetry">
        <div class="hd-spec-tag">ACTIVE MACHINE · TELEMETRY</div>
        <h3><span id="hd-spec-name">ACTIVE VEHICLE</span><em id="hd-spec-class">GARAGE SPEC</em></h3>
        <div class="hd-spec-bars">
          <div class="hd-spec-bar"><span>ACCEL</span><i><b id="hd-sb-acc" style="width:72%"></b></i></div>
          <div class="hd-spec-bar"><span>TOP SPD</span><i><b id="hd-sb-spd" style="width:80%"></b></i></div>
          <div class="hd-spec-bar"><span>GRIP</span><i><b id="hd-sb-grp" style="width:76%"></b></i></div>
        </div>
        <div class="hd-spec-grid">
          <div class="hd-spec-kv"><span>POWERTRAIN</span><b id="hd-spec-eng">8 CYLINDER</b></div>
          <div class="hd-spec-kv"><span>TOP SPEED</span><b id="hd-spec-spd">320 KM/H</b></div>
          <div class="hd-spec-kv"><span>BEST LAP</span><b id="hd-mm-best">--:--.-</b></div>
          <div class="hd-spec-kv"><span>BEST DRIFT</span><b id="hd-mm-drift">NO RECORD</b></div>
          <div class="hd-spec-kv"><span>GHOST LAP</span><b id="hd-mm-ghost">NO GHOST</b></div>
          <div class="hd-spec-kv"><span>ROSTER</span><b>46 READY</b></div>
        </div>
        <div class="hd-spec-controls">
          <div class="hd-spec-ctrl-grp">
            <span>CAMERA</span>
            <div class="hd-mm-cam-pills" aria-label="Menu camera angle">
              <button type="button" class="on" data-cam="hero">HERO</button>
              <button type="button" data-cam="wheel">BRAKE</button>
              <button type="button" data-cam="horizon">RIDGE</button>
              <button type="button" data-cam="chase">REAR</button>
            </div>
          </div>
          <div class="hd-spec-ctrl-grp">
            <span>WEATHER</span>
            <div class="hd-mm-cam-pills" aria-label="Menu weather preview">
              <button type="button" class="on" data-env="dusk">DUSK</button>
              <button type="button" data-env="day">DAY</button>
              <button type="button" data-env="rain">AFTER RAIN</button>
              <button type="button" data-env="night">NIGHT</button>
              <button type="button" data-env="storm">STORM</button>
            </div>
          </div>
        </div>
        <div class="hd-spec-orbit">DRAG TO ORBIT · SCROLL TO ZOOM</div>
      </aside>
    </div>
    <footer class="hd-mm-foot">
      <span>CONTROLS: WASD / ARROWS DRIVE · SPACE DRIFT · SHIFT BOOST · C CAMERA · Z LOOK BACK · K GHOST · Q GARAGE · P PAUSE</span>
      <span class="hd-mm-foot-tag" id="hd-mm-foot-tag">RACE COURSE · RIDGE CIRCUIT</span>
    </footer>
  `;
  document.body.appendChild(menuShell);
  const trackSelect = $('hd-mm-track');
  const trackStatus = $('hd-mm-track-status');
  const trackDetail = $('hd-mm-track-detail');
  if (trackDetail) trackDetail.textContent = activeTrack.description;
  const trackFooter = $('hd-mm-foot-tag');
  if (trackFooter) trackFooter.textContent = `RACE COURSE · ${activeTrack.label}`;
  if (trackSelect) {
    trackSelect.value = window.HD_TRACK.activeId;
    trackSelect.addEventListener('change', () => {
      const nextProfile = window.HD_TRACK.profiles.find(profile => profile.id === trackSelect.value);
      if (!nextProfile || nextProfile.id === window.HD_TRACK.activeId) {
        trackSelect.value = window.HD_TRACK.activeId;
        return;
      }
      try {
        localStorage.setItem('hd-track-profile', nextProfile.id);
      } catch (error) {
        console.error('[HD] Could not save the selected course', error);
        trackSelect.value = window.HD_TRACK.activeId;
        if (trackStatus) trackStatus.textContent = document.documentElement.lang === 'hi'
          ? 'मार्ग सहेजा नहीं जा सका। वर्तमान मार्ग जारी है।'
          : 'Course could not be saved. The current course remains active.';
        return;
      }
      window.location.reload();
    });
  }

  function formatRecordTime(value) {
    const t = Number(value);
    return Number.isFinite(t) && t > 0 ? `${(t / 60 | 0)}:${(t % 60).toFixed(1).padStart(4, '0')}` : '--:--.-';
  }

  function activeCourseRecord() {
    try {
      return window.HD_RECORDS?.get?.(window.HD_TRACK?.activeId) || null;
    } catch (_) {
      return null;
    }
  }

  function syncRecordsSummary() {
    const record = activeCourseRecord();
    const bestEl = $('hd-mm-best'), driftEl = $('hd-mm-drift'), ghostEl = $('hd-mm-ghost');
    if (bestEl) bestEl.textContent = record && record.lap > 0 ? formatRecordTime(record.lap) : 'NO RECORD';
    if (driftEl) {
      if (record && record.drift > 0) {
        const mult = record.driftMultiplier > 1 ? ` · x${record.driftMultiplier}` : '';
        driftEl.textContent = `${Math.floor(record.drift).toLocaleString('en-IN')}${mult}`;
      } else {
        driftEl.textContent = 'NO RECORD';
      }
    }
    if (ghostEl) ghostEl.textContent = record && record.ghost ? 'SAVED' : 'NO GHOST';
  }
  window.addEventListener('hd:records-change', syncRecordsSummary);
  syncRecordsSummary();

  function syncSpecCard(car) {
    const c = car || window.CAR;
    if (!c) return;
    const nameEl = $('hd-spec-name'), clsEl = $('hd-spec-class'), engEl = $('hd-spec-eng'), spdEl = $('hd-spec-spd');
    if (nameEl) nameEl.textContent = c.name.toUpperCase();
    if (clsEl) clsEl.textContent = (c.style || 'coupe').toUpperCase();
    if (engEl) engEl.textContent = `${c.cyl || 8} CYL${c.turbo ? ' · TURBO' : ''}`;
    if (spdEl) spdEl.textContent = `${Math.round((c.t || 85) * 3.6)} KM/H`;
    const pct = (v) => `${Math.round(Math.max(0.15, Math.min(1, v)) * 100)}%`;
    if ($('hd-sb-acc')) $('hd-sb-acc').style.width = pct(((c.a || 1) - 0.6) / 0.75);
    if ($('hd-sb-spd')) $('hd-sb-spd').style.width = pct(((c.t || 85) - 55) / 62);
    if ($('hd-sb-grp')) $('hd-sb-grp').style.width = pct(((c.g || 1) - 0.5) / 0.75);
  }
  window.addEventListener('hd:car-change', e => syncSpecCard(e.detail));

  // ---- 4. Modals (Settings, Credits, Exit Confirmation) ----
  const modalPanel = document.createElement('div');
  modalPanel.id = 'hd-modal-panel';
  modalPanel.hidden = true;
  modalPanel.setAttribute('role', 'dialog');
  modalPanel.setAttribute('aria-modal', 'true');
  modalPanel.tabIndex = -1;
  modalPanel.innerHTML = `<div class="hd-modal-card" id="hd-modal-card"></div>`;
  document.body.appendChild(modalPanel);
  modalPanel.addEventListener('click', e => { if (e.target === modalPanel) modalPanel.hidden = true; });

  // ---- 4a. Dialog focus management (keyboard & screen-reader accessibility) ----
  const FOCUSABLE_SEL = 'button:not([disabled]),select:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])';
  function visibleFocusables(root) {
    return [...root.querySelectorAll(FOCUSABLE_SEL)].filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  }
  function labelDialog(panel, fallback) {
    const h = panel.querySelector('h2');
    if (h) {
      if (!h.id) h.id = 'hd-dialog-title';
      panel.setAttribute('aria-labelledby', h.id);
      panel.removeAttribute('aria-label');
    } else if (!panel.getAttribute('aria-label')) {
      panel.setAttribute('aria-label', fallback || 'Dialog');
    }
  }
  function focusModalDialog() {
    if (modalPanel.hidden) return;
    labelDialog(modalPanel, 'Horizon Drift');
    const f = visibleFocusables(modalPanel);
    const target = f[0] || modalPanel;
    try { target.focus({ preventScroll: true }); } catch (_) { try { target.focus(); } catch (__) {} }
  }
  let modalReturnFocus = null;
  let modalWasOpen = false;
  function restoreFocus(el) {
    if (!el || el === document.body || !el.isConnected) return false;
    try { el.focus({ preventScroll: true }); return document.activeElement === el; } catch (_) { return false; }
  }
  new MutationObserver(() => {
    if (!modalPanel.hidden) {
      if (!modalWasOpen) modalReturnFocus = document.activeElement;
      modalWasOpen = true;
      labelDialog(modalPanel, 'Horizon Drift');
      requestAnimationFrame(() => {
        if (modalPanel.hidden) return;
        if (!modalPanel.contains(document.activeElement)) focusModalDialog();
      });
    } else if (modalWasOpen) {
      modalWasOpen = false;
      const el = modalReturnFocus;
      modalReturnFocus = null;
      if (!restoreFocus(el)) {
        // Opener may be inside the pause layer that re-appears shortly after a dialog opened from pause.
        setTimeout(() => {
          if (!modalPanel.hidden || modalPanel.contains(document.activeElement)) return;
          if (!restoreFocus(el)) {
            const p = $('hd-pause-overlay');
            if (p && !p.hidden) { const r = $('hd-p-resume'); if (r) try { r.focus({ preventScroll: true }); } catch (_) {} }
          }
        }, 200);
      }
    }
  }).observe(modalPanel, { attributes: true, attributeFilter: ['hidden'] });
  // Content replaced while a dialog stays open (beats, reset, notebook) must not drop keyboard focus to <body>.
  const modalCard = $('hd-modal-card');
  if (modalCard) new MutationObserver(() => {
    if (modalPanel.hidden || modalPanel.contains(document.activeElement)) return;
    focusModalDialog();
  }).observe(modalCard, { childList: true });
  addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const panel = !modalPanel.hidden ? modalPanel : (($('hd-pause-overlay') && !$('hd-pause-overlay').hidden) ? $('hd-pause-overlay') : null);
    if (!panel) return;
    const f = visibleFocusables(panel);
    if (!f.length) { e.preventDefault(); try { panel.focus({ preventScroll: true }); } catch (_) {} return; }
    const first = f[0], last = f[f.length - 1], active = document.activeElement;
    if (!panel.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    else if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  }, true);

  // ---- 4b. WATERLINE Story Mode Director (10 Missions, 6 Cinematics, Conversations, Notebook) ----
  const WL_KEY = 'hd-waterline-v3';
  function getWaterlineSave() {
    try {
      const current = localStorage.getItem(WL_KEY);
      if (current) return window.HD_STORAGE ? window.HD_STORAGE.parseWaterlineSave(current) : { schemaVersion: 3, completedMissions: 0, choices: {}, endingId: null };
      const legacy = localStorage.getItem('hd-waterline-v2') || localStorage.getItem('hd-waterline');
      if (window.HD_STORAGE && legacy) {
        const migrated = window.HD_STORAGE.parseWaterlineSave(legacy);
        saveWaterline(migrated);
        return migrated;
      }
      return { schemaVersion: 3, completedMissions: 0, choices: {}, endingId: null };
    } catch (_) {
      return { completedMissions: 0, choices: {}, endingId: null };
    }
  }
  function saveWaterline(st) {
    try { localStorage.setItem(WL_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function readBendCallResult(value) {
    const parts = String(value || '').split(',').map(Number);
    if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return null;
    return { correct: Math.max(0, parts[0]), wrong: Math.max(0, parts[1]), missed: Math.max(0, parts[2]) };
  }

  function deriveWaterlineEnding(st) {
    return window.HD_WATERLINE.deriveEnding(st.choices);
  }

  function syncStoryMenuButton() {
    const st = getWaterlineSave();
    const lbl = $('hd-mm-story-lbl'), sub = $('hd-mm-story-sub');
    if (!lbl || !sub) return;
    if (st.completedMissions >= 10) {
      lbl.textContent = 'STORY MODE';
      sub.textContent = `COMPLETE · ENDING ${st.endingId || 'A'} · REPLAY`;
    } else if (st.completedMissions > 0) {
      const m = window.HD_WATERLINE?.missions?.[st.completedMissions];
      lbl.textContent = 'STORY MODE';
      sub.textContent = `CONTINUE ${m ? m.id : 'NEXT'} (${st.completedMissions}/10)`;
    } else {
      lbl.textContent = 'STORY MODE';
      sub.textContent = '10 MISSIONS · 5 SECTORS';
    }
  }

  function openNotebook(onClose) {
    const card = $('hd-modal-card');
    const st = getWaterlineSave();
    const entries = window.HD_WATERLINE?.notebook || [];
    const missions = window.HD_WATERLINE?.missions || [];
    const rows = entries.map(nb => {
      const reqIdx = missions.findIndex(m => m.id === nb.after);
      const unlocked = reqIdx < 0 || st.completedMissions > reqIdx;
      return `<div class="hd-modal-row ${unlocked ? '' : 'locked'}">
        <span><b>${nb.id}</b> · ${unlocked ? nb.title : 'LOCKED CORNER NOTE'}</span>
        <b>${unlocked ? nb.after : `AFTER ${nb.after}`}</b>
      </div>${unlocked ? `<p class="hd-ev-desc">${nb.note}</p>` : ''}`;
    }).join('');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>BALA’S NOTEBOOK · WATERLINE</h2><small>${st.completedMissions} / 10 MISSIONS</small></div>
      <p class="hd-modal-lead">Kharwadi’s bends named after the people who lived and worked along the low road before the reservoir rises.</p>
      <div class="hd-dossier-grid">${rows}</div>
      <div class="hd-modal-actions">
        <button type="button" class="hd-modal-sec" id="hd-nb-reset">RESET STORY</button>
        <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE NOTEBOOK</button>
      </div>
    `;
    modalPanel.hidden = false;
    $('hd-nb-reset')?.addEventListener('click', () => {
      saveWaterline({ schemaVersion: 3, completedMissions: 0, choices: {}, endingId: null });
      syncStoryMenuButton();
      openNotebook();
    });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; if (typeof onClose === 'function') onClose(); });
  }

  let activeNarrationButton = null;
  const narrationLabel = (key) => {
    const labels = { hear: 'HEAR LINE', radio: 'HEAR RADIO', scene: 'HEAR SCENE', reply: 'HEAR REPLY', stop: 'STOP VOICE', unavailable: 'VOICE UNAVAILABLE' };
    return labels[key] || labels.hear;
  };
  function stopWaterlineNarration() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (activeNarrationButton) {
      activeNarrationButton.textContent = narrationLabel('hear');
      activeNarrationButton.setAttribute('aria-pressed', 'false');
      activeNarrationButton = null;
    }
  }
  function narrateWaterlineLine(text, button) {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
      button.disabled = true;
      button.textContent = narrationLabel('unavailable');
      button.setAttribute('aria-label', 'Narration is not supported by this browser');
      return;
    }
    if (activeNarrationButton === button && synth.speaking) {
      stopWaterlineNarration();
      return;
    }
    stopWaterlineNarration();
    const line = String(text || '').trim();
    if (!line) return;
    const language = 'en-IN';
    const utterance = new SpeechSynthesisUtterance(line);
    utterance.lang = language;
    utterance.rate = 0.92;
    utterance.pitch = 0.96;
    const voices = synth.getVoices();
    utterance.voice = voices.find(v => v.lang.toLowerCase() === language.toLowerCase())
      || voices.find(v => v.lang.toLowerCase().startsWith('en'))
      || null;
    activeNarrationButton = button;
    button.textContent = narrationLabel('stop');
    button.setAttribute('aria-pressed', 'true');
    utterance.onend = utterance.onerror = () => {
      if (activeNarrationButton === button) {
        button.textContent = narrationLabel('hear');
        button.setAttribute('aria-pressed', 'false');
        activeNarrationButton = null;
      }
    };
    synth.speak(utterance);
  }

  function playWaterlineCinematic(cineId, onDone) {
    let cine = window.HD_WATERLINE?.cinematics?.find(c => c.id === cineId);
    if (!cine) { onDone(); return; }
    if (cineId === 'C03') {
      const bend = readBendCallResult(getWaterlineSave().choices['OBJECTIVE:M06']);
      if (bend) {
        const hi = document.documentElement.lang === 'hi';
        const line = bend.correct >= 2
          ? hi ? 'तारा: धुंध में तुम्हें दो नाम याद रहे। आख़िरी नाम हम साथ लेकर चलेंगे।' : 'TARA: You kept two names clear through the fog. We can carry the last one together.'
          : hi ? 'तारा: आज सारे नाम वापस नहीं आए। कल फिर नोटबुक लेकर चलेंगे।' : 'TARA: The names did not all come back today. We can take the notebook out again tomorrow.';
        cine = { ...cine, beats: cine.beats.map((beat, index) => index === 1 ? { ...beat, line } : beat) };
      }
    }
    if (cineId === 'C04') {
      const survey = window.HD_WATERLINE?.readSurveyResult(getWaterlineSave().choices['OBJECTIVE:M09']);
      if (survey) {
        const hi = document.documentElement.lang === 'hi';
        const line = survey.inspected === 3
          ? hi ? 'तीनों जाँच पूरी हैं। अब सहकारी समिति के सामने असली कार्यशाला योजना रख सकता हूँ।' : 'Three checks, no gaps. I can put a real workshop plan in front of the co-op now.'
          : survey.inspected >= 2
            ? hi ? 'दो जाँच ठीक हैं। वहाँ कार्यशाला का वादा करने से पहले आख़िरी जगह देखेंगे।' : 'Two checks hold. We’ll verify the last site before I promise a workshop there.'
            : hi ? 'कार्यशाला योजना पर दस्तख़त से पहले पहुँच, बिजली और बाढ़ के निशान साफ़ देखने होंगे।' : 'We still need clear access, power, and flood marks before I can sign a workshop plan.';
        cine = {
          ...cine,
          beats: [...cine.beats, { who: 'PRAKASH', role: 'Father · Tyre Shop', color: '#ff5733', line }]
        };
      }
    }
    let beatIdx = 0;
    const cameraBeats = {
      C00: ['horizon', 'hero', 'chase'],
      C01: ['horizon', 'hero'],
      C02: ['wheel', 'horizon'],
      C03: ['hero', 'wheel', 'hero'],
      C04: ['horizon', 'hero'],
      C05: ['horizon', 'hero', 'chase']
    };
    const renderBeat = () => {
      stopWaterlineNarration();
      const shots = cameraBeats[cine.id] || ['hero'];
      setCamPreset(shots[beatIdx % shots.length]);
      const b = cine.beats[beatIdx];
      const card = $('hd-modal-card');
      const isLast = beatIdx >= cine.beats.length - 1;
      card.innerHTML = `
        <div class="hd-modal-head"><h2>${cine.id} · ${cine.title.toUpperCase()}</h2><small>BEAT ${String(beatIdx + 1).padStart(2, '0')} / ${String(cine.beats.length).padStart(2, '0')}</small></div>
        <div class="hd-wl-speaker" style="border-left-color:${b.color}"><b style="color:${b.color}">${b.who}</b><span>${b.role}</span></div>
        <blockquote class="hd-wl-quote" id="hd-wl-quote">“${b.line}”</blockquote>
        <div class="hd-modal-actions">
          <button type="button" class="hd-modal-sec hd-wl-voice" id="hd-wl-voice" aria-pressed="false">HEAR LINE</button>
          <button type="button" class="hd-modal-sec" id="hd-wl-skip">SKIP SCENE</button>
          <button type="button" class="hd-mm-btn primary" id="hd-wl-next"><span>${isLast ? 'CONTINUE' : 'NEXT'}</span><small>→</small></button>
        </div>
      `;
      modalPanel.hidden = false;
      const voiceButton = $('hd-wl-voice');
      if (voiceButton) {
        voiceButton.textContent = narrationLabel('hear');
        voiceButton.setAttribute('aria-label', narrationLabel('hear'));
        voiceButton.addEventListener('click', e => narrateWaterlineLine($('hd-wl-quote')?.textContent, e.currentTarget));
      }
      $('hd-wl-skip')?.addEventListener('click', () => { stopWaterlineNarration(); modalPanel.hidden = true; onDone(); });
      $('hd-wl-next')?.addEventListener('click', () => {
        if (!isLast) { beatIdx++; renderBeat(); }
        else { stopWaterlineNarration(); modalPanel.hidden = true; onDone(); }
      });
    };
    renderBeat();
  }

  function openMissionBriefing(idx) {
    const wl = window.HD_WATERLINE;
    const m = wl?.missions?.[idx];
    if (!m) { showMenu(); return; }
    const s = wl.sectors.find(sec => sec.id === m.sector) || wl.sectors[0];
    let radioLine = m.radioLine;
    if (idx === 7) {
      const grade = getWaterlineSave().choices['OBJECTIVE:M07'];
      const hi = document.documentElement.lang === 'hi';
      if (grade === 'excellent') radioLine = hi
        ? 'ढलान पर तुम्हारे आगे के ब्रेक ठंडे रहे। मैंने देखा। अंदर से कोई जोखिम भरा ओवरटेक नहीं।'
        : 'You kept the front brakes cool on the descent. I saw that. No hero pass on the inside.';
      else if (grade === 'steady') radioLine = hi
        ? 'तुमने ब्रेक की सही जगह ढूँढ ली। अंदर पानी भरा है, इसलिए मैं पीछे हट रही हूँ।'
        : 'You found the brake line. The inside is flooded, so I’m backing out.';
      else if (grade === 'needs-work') radioLine = hi
        ? 'ढलान पर आगे के ब्रेक बहुत गरम हुए। अंदर पानी खड़ा है—सूखी किनारी पकड़ो।'
        : 'The front brakes ran hot on the descent. Standing water inside—hold the dry edge.';
    }
    try { window.HD_WEATHER?.(s.tod, s.rain); } catch (_) {}
    const card = $('hd-modal-card');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>${m.id} · ${m.title.toUpperCase()}</h2><small>SECTOR ${s.id} · ${s.name.toUpperCase()}</small></div>
      <p class="hd-modal-lead">${m.purpose}</p>
      <div class="hd-wl-meta">
        <div><small>FORMAT</small><b>${m.modeLabel}</b></div>
        <div><small>SECTOR</small><b>${s.name.toUpperCase()}</b></div>
      </div>
      <p class="hd-ev-desc" style="margin:0 0 10px">${s.summary}</p>
      <div class="hd-wl-speaker"><b style="color:#f3b56c">${m.radioSpeaker}</b><span>OPEN CHANNEL</span></div>
      <blockquote class="hd-wl-quote" id="hd-wl-quote">“${radioLine}”</blockquote>
      <div class="hd-modal-actions">
        <button type="button" class="hd-modal-sec hd-wl-voice" id="hd-wl-voice" aria-pressed="false">HEAR RADIO</button>
        <button type="button" class="hd-modal-sec" id="hd-wl-menu">MAIN MENU</button>
        <button type="button" class="hd-mm-btn primary" id="hd-wl-go"><span>START ${m.id}</span><small>GRID →</small></button>
      </div>
    `;
    modalPanel.hidden = false;
    const voiceButton = $('hd-wl-voice');
    if (voiceButton) {
      voiceButton.textContent = narrationLabel('radio');
      voiceButton.setAttribute('aria-label', narrationLabel('radio'));
      voiceButton.addEventListener('click', e => narrateWaterlineLine($('hd-wl-quote')?.textContent, e.currentTarget));
    }
    $('hd-wl-menu')?.addEventListener('click', () => { stopWaterlineNarration(); modalPanel.hidden = true; showMenu(); });
    $('hd-wl-go')?.addEventListener('click', () => {
      stopWaterlineNarration();
      modalPanel.hidden = true;
      hideMenu();
      document.body.classList.remove('gate-open');
      window.HD_RACE?.startWaterlineMission(idx, m, s);
      const toast = $('story-toast');
      if (toast) {
        toast.innerHTML = `<small>SECTOR ${s.id} · ${s.name.toUpperCase()}</small><strong>${m.id} · ${m.title.toUpperCase()}</strong><div class="radio-caption"><small>${m.radioSpeaker} · RADIO</small><q>${radioLine}</q></div>`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 6500);
      }
    });
  }

  function startWaterlineStory() {
    const st = getWaterlineSave();
    const idx = st.completedMissions >= 10 ? 0 : st.completedMissions;
    if (st.completedMissions >= 10) { saveWaterline({ completedMissions: 0, choices: {}, endingId: null }); syncStoryMenuButton(); }
    if (idx === 0) {
      playWaterlineCinematic('C00', () => openMissionBriefing(0));
    } else {
      openMissionBriefing(idx);
    }
  }

  window.addEventListener('hd:waterline-complete', (ev) => {
    const { index = 0, place = 1, elapsed = 0, drift = 0, objective = null } = ev.detail || {};
    const hi = document.documentElement.lang === 'hi';
    const wl = window.HD_WATERLINE;
    const m = wl?.missions?.[index];
    if (!m) return;
    const st = getWaterlineSave();
    st.completedMissions = Math.max(st.completedMissions, index + 1);
    if (index === 5 && objective) st.choices['OBJECTIVE:M06'] = `${objective.correct},${objective.wrong},${objective.missed}`;
    if (index === 6 && objective) st.choices['OBJECTIVE:M07'] = objective.grade;
    if (index === 8 && objective) st.choices['OBJECTIVE:M09'] = `${objective.inspected},${objective.missed}`;
    if (index >= 9 && !st.endingId) {
      st.endingId = deriveWaterlineEnding(st);
    }
    saveWaterline(st);
    syncStoryMenuButton();

    const conv = wl.conversations.find(c => c.after === m.id);
    const cine = wl.cinematics.find(c => c.after === m.id);
    const proceedNext = () => {
      if (index >= 9) {
        const end = wl.endings.find(e => e.id === (st.endingId || 'A')) || wl.endings[0];
        const bend = readBendCallResult(st.choices['OBJECTIVE:M06']);
        const survey = wl.readSurveyResult(st.choices['OBJECTIVE:M09']);
        const brake = st.choices['OBJECTIVE:M07'] || 'needs-work';
        const surveyEvidence = survey ? `${survey.inspected}/3 ${hi ? 'जगहें जाँची' : 'sites checked'}` : (hi ? 'कोई सर्वेक्षण रिकॉर्ड नहीं' : 'no survey record');
        const brakeLabel = hi
          ? brake === 'excellent' ? 'उत्कृष्ट' : brake === 'steady' ? 'स्थिर' : 'अभ्यास जारी'
          : brake === 'excellent' ? 'Excellent' : brake === 'steady' ? 'Steady' : 'Needs work';
        const endingEvidence = hi
          ? `निचली सड़क सर्वेक्षण: ${surveyEvidence} · बाला के नाम: ${bend?.correct ?? 0}/3 · ब्रेक देखभाल: ${brakeLabel} · भरोसे के चुनाव भी दर्ज हुए।`
          : `Low-road survey: ${surveyEvidence} · Bala’s names: ${bend?.correct ?? 0}/3 · Brake care: ${brakeLabel} · Your conversations also shaped the outcome.`;
        const card = $('hd-modal-card');
        const showEnding = () => {
        card.innerHTML = `
          <div class="hd-modal-head"><h2>WATERLINE · ENDING ${end.id}</h2><small>${end.title.toUpperCase()}</small></div>
          <p class="hd-modal-lead">${end.outcome}</p>
          <p class="hd-ev-desc">${endingEvidence}</p>
          <div class="hd-modal-actions">
            <button type="button" class="hd-modal-sec" id="hd-wl-nb">VIEW NOTEBOOK</button>
            <button type="button" class="hd-mm-btn primary" id="hd-wl-fin"><span>MAIN MENU</span><small>HUB</small></button>
          </div>
        `;
        modalPanel.hidden = false;
        $('hd-wl-nb')?.addEventListener('click', () => openNotebook(showEnding));
        $('hd-wl-fin')?.addEventListener('click', () => { modalPanel.hidden = true; showMenu(); });
        };
        showEnding();
      } else {
        openMissionBriefing(index + 1);
      }
    };
    const afterConv = () => {
      if (cine) playWaterlineCinematic(cine.id, proceedNext);
      else proceedNext();
    };

    const card = $('hd-modal-card');
    const relevantMeta = index === 5 ? `
      <div><small>${hi ? 'सही नाम' : 'CORRECT NAMES'}</small><b>${objective?.correct ?? 0} / ${objective?.total ?? 3}</b></div>
      <div><small>${hi ? 'गलत जवाब' : 'WRONG'}</small><b>${objective?.wrong ?? 0}</b></div>
      <div><small>${hi ? 'छूटे कॉल' : 'MISSED'}</small><b>${objective?.missed ?? 0}</b></div>` : index === 6 ? `
      <div><small>${hi ? 'ब्रेक ग्रेड' : 'BRAKE GRADE'}</small><b>${hi ? (objective?.grade === 'excellent' ? 'उत्कृष्ट' : objective?.grade === 'steady' ? 'स्थिर' : 'अभ्यास') : (objective?.grade || '—').toUpperCase()}</b></div>
      <div><small>${hi ? 'सीमा के नीचे' : 'BELOW LIMIT'}</small><b>${objective?.clean ?? 0} / ${objective?.checked ?? 0}</b></div>
      <div><small>${hi ? 'अधिकतम ताप' : 'PEAK TEMP'}</small><b>${Math.round(objective?.peakTemperature ?? 24)}°C</b></div>` : index === 8 ? `
      <div><small>${hi ? 'निरीक्षण' : 'SITES INSPECTED'}</small><b>${objective?.inspected ?? 0} / ${objective?.total ?? 3}</b></div>
      <div><small>${hi ? 'छूटे स्थान' : 'MISSED SITES'}</small><b>${objective?.missed ?? 0}</b></div>
      <div><small>${hi ? 'कार्यशाला सर्वेक्षण' : 'WORKSHOP SURVEY'}</small><b>${(objective?.inspected ?? 0) === 3 ? (hi ? 'पूरा' : 'COMPLETE') : (hi ? 'आंशिक' : 'PARTIAL')}</b></div>` : m.mode === 'circuit' ? `
      <div><small>${hi ? 'स्थान' : 'POSITION'}</small><b>P${place}</b></div>
      <div><small>${hi ? 'समय' : 'TIME'}</small><b>${elapsed.toFixed(1)}S</b></div>
      <div><small>${hi ? 'ड्रिफ्ट' : 'DRIFT'}</small><b>${drift} PTS</b></div>` : m.mode === 'drift' ? `
      <div><small>${hi ? 'ड्रिफ्ट स्कोर' : 'DRIFT SCORE'}</small><b>${drift} PTS</b></div>
      <div><small>${hi ? 'समय' : 'TIME'}</small><b>${elapsed.toFixed(1)}S</b></div>` : `
      <div><small>${hi ? 'दौड़ का समय' : 'RUN TIME'}</small><b>${elapsed.toFixed(1)}S</b></div>`;
    card.innerHTML = `
      <div class="hd-modal-head"><h2>${m.id} COMPLETE · ${m.title.toUpperCase()}</h2><small>${elapsed.toFixed(1)}S</small></div>
      <div class="hd-wl-meta">${relevantMeta}</div>
      ${objective && index === 5 ? `<div class="hd-wl-objective-result"><small>${hi ? 'बाला के साथ रेडियो कॉल' : 'BALA · RADIO RECALL'}</small><b>${hi ? `${objective.correct}/${objective.total} नाम सही बताए` : `${objective.correct} / ${objective.total} bend names recalled`}</b><span>${hi ? `${objective.wrong} गलत · ${objective.missed} छूटे · कहानी आगे बढ़ती है` : `${objective.wrong} wrong · ${objective.missed} missed · story continues`}</span></div>` : ''}
      ${objective && index === 6 ? `<div class="hd-wl-objective-result"><small>${hi ? `ब्रेक नियंत्रण · ${objective.grade === 'excellent' ? 'उत्कृष्ट' : objective.grade === 'steady' ? 'स्थिर' : 'अभ्यास जारी रखें'}` : `BRAKE PRECISION · ${objective.grade.toUpperCase()}`}</small><b>${hi ? `${objective.checked} में से ${objective.clean} निशान फ़ेड सीमा से नीचे` : `${objective.clean} / ${objective.checked} marks below fade threshold`}</b><span>${hi ? 'अधिकतम ब्रेक तापमान' : 'Peak brake temperature'} ${Math.round(objective.peakTemperature)}°C</span></div>` : ''}
      ${objective && index === 8 ? `<div class="hd-wl-objective-result"><small>${hi ? 'प्रकाश के साथ सड़क सर्वेक्षण' : 'PRAKASH · LOW ROAD SURVEY'}</small><b>${hi ? `${objective.inspected} / ${objective.total} स्थान जाँचे` : `${objective.inspected} / ${objective.total} locations inspected`}</b><span>${hi ? `${objective.missed} स्थान छूटे · कहानी आगे बढ़ती है` : `${objective.missed} missed · story continues`}</span></div>` : ''}
      ${conv ? `<p class="hd-modal-lead" id="hd-wl-prompt">${conv.prompt}</p>
        <div class="hd-modal-actions">
          <button type="button" class="hd-modal-sec hd-wl-voice" id="hd-wl-voice" aria-pressed="false">HEAR SCENE</button>
        </div>
        <div class="hd-modal-actions stack">
          <button type="button" class="hd-mm-btn" id="hd-wl-c0"><span>${conv.choices[0].label}</span><small>CHOICE</small></button>
          <button type="button" class="hd-mm-btn" id="hd-wl-c1"><span>${conv.choices[1].label}</span><small>CHOICE</small></button>
        </div>
        <div id="hd-wl-reply" class="hd-wl-reply" hidden></div>` : ''}
      <div class="hd-modal-actions" style="margin-top:14px">
        <button type="button" class="hd-modal-sec" id="hd-wl-hub">MAIN MENU</button>
        <button type="button" class="hd-mm-btn primary" id="hd-wl-cont"><span>${index >= 9 ? 'EPILOGUE' : 'CONTINUE'}</span><small>→</small></button>
      </div>
    `;
    modalPanel.hidden = false;
    if (conv) {
      const voiceButton = $('hd-wl-voice');
      if (voiceButton) {
        voiceButton.textContent = narrationLabel('scene');
        voiceButton.setAttribute('aria-label', narrationLabel('scene'));
        voiceButton.addEventListener('click', e => {
          const reply = $('hd-wl-reply');
          const text = reply && !reply.hidden ? reply.textContent : $('hd-wl-prompt')?.textContent;
          narrateWaterlineLine(text, e.currentTarget);
        });
      }
      [0, 1].forEach(ci => {
        $(`hd-wl-c${ci}`)?.addEventListener('click', () => {
          const curSt = getWaterlineSave();
          curSt.choices[conv.id] = conv.choices[ci].id;
          saveWaterline(curSt);
          const rep = $('hd-wl-reply');
          if (rep) { rep.textContent = conv.choices[ci].reply; rep.hidden = false; }
          const voice = $('hd-wl-voice');
          if (voice) { voice.textContent = narrationLabel('reply'); voice.setAttribute('aria-label', narrationLabel('reply')); }
        });
      });
    }
    $('hd-wl-hub')?.addEventListener('click', () => { stopWaterlineNarration(); modalPanel.hidden = true; showMenu(); });
    $('hd-wl-cont')?.addEventListener('click', () => { stopWaterlineNarration(); modalPanel.hidden = true; afterConv(); });
  });

  window.addEventListener('hd:practice-complete', (ev) => {
    const { mode = 'circuit', place = 1, elapsed = 0, drift = 0, best = 0, bestMultiplier = 1, totalCars = 12, courseLabel = '', courseId = '', newLapBest = false, newDriftBest = false, ghostSaved = false, bestDrift = 0 } = ev.detail || {};
    const fmtT = (t) => `${(t / 60 | 0)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
    const modeLabel = mode === 'drift' ? 'DRIFT TEST' : mode === 'time' ? 'TIME ATTACK' : 'CIRCUIT RACE';
    let courseRecord = null;
    try { courseRecord = window.HD_RECORDS?.get?.(courseId) || null; } catch (_) {}
    const recordMult = courseRecord && courseRecord.driftMultiplier > 1 ? ` · x${courseRecord.driftMultiplier}` : '';
    const savedDrift = courseRecord && courseRecord.drift > 0 ? `${Math.floor(courseRecord.drift).toLocaleString('en-IN')}${recordMult}` : '--';
    const courseName = courseLabel || window.HD_TRACK?.profiles?.find(p => p.id === window.HD_TRACK?.activeId)?.label || 'DECCAN RIDGE';
    const carName = window.CAR?.name?.toUpperCase() || 'DECCAN RIDGE';
    const isDrift = mode === 'drift';
    const meta = isDrift
      ? `<div><small>POSITION</small><b>SOLO</b></div>
         <div><small>DRIFT SCORE</small><b>${drift} PTS</b>${newDriftBest ? '<span class="hd-rec-new">NEW BEST</span>' : ''}</div>
         <div><small>BEST MULTIPLIER</small><b>x${Math.max(1, Math.round(bestMultiplier || 1))}</b></div>
         <div><small>BEST DRIFT</small><b>${savedDrift}</b></div>`
      : `<div><small>POSITION</small><b>${mode === 'circuit' ? `P${place} / ${totalCars}` : 'SOLO'}</b></div>
         <div><small>TOTAL TIME</small><b>${fmtT(elapsed)}</b></div>
         <div><small>BEST LAP</small><b>${best > 0 ? fmtT(best) : '--:--.-'}</b>${newLapBest ? '<span class="hd-rec-new">NEW BEST</span>' : ''}</div>
         <div><small>DRIFT SCORE</small><b>${drift} PTS</b></div>`;
    const recordStatus = isDrift ? (newDriftBest ? 'NEW BEST DRIFT' : (bestDrift > 0 ? 'PERSONAL BEST' : 'BEST DRIFT')) : (newLapBest ? 'NEW BEST LAP' : 'PERSONAL BEST');
    const recordValue = isDrift ? (bestDrift > 0 ? `${Math.floor(bestDrift).toLocaleString('en-IN')} PTS${recordMult}` : '--') : (best > 0 ? fmtT(best) : '--:--.-');
    const recordIsNew = isDrift ? newDriftBest : newLapBest;
    const rank = isDrift
      ? (drift >= 4500 ? ['S+', 'sp'] : drift >= 2800 ? ['S', 's'] : drift >= 1600 ? ['A', 'a'] : drift >= 800 ? ['B', 'b'] : ['C', 'c'])
      : mode === 'time'
        ? (elapsed > 0 && elapsed <= 32 ? ['S+', 'sp'] : elapsed <= 38 ? ['S', 's'] : elapsed <= 46 ? ['A', 'a'] : elapsed <= 58 ? ['B', 'b'] : ['C', 'c'])
        : (place === 1 ? ['S+', 'sp'] : place <= 2 ? ['S', 's'] : place <= 4 ? ['A', 'a'] : place <= 7 ? ['B', 'b'] : ['C', 'c']);
    const card = $('hd-modal-card');
    card.innerHTML = `
      <div class="hd-modal-head"><h2><span>${modeLabel}</span> <span>COMPLETE</span></h2><div class="hd-rank-wrap"><span class="hd-rank-stamp rank-${rank[1]}" aria-label="Rank ${rank[0]}">${rank[0]}</span><small><span>${courseName}</span> · <span>${carName}</span></small></div></div>
      <div class="hd-wl-meta">${meta}</div>
      <div class="hd-pr-record" role="status">
        <span class="hd-pr-record-tag${recordIsNew ? ' is-new' : ''}">${recordStatus}</span>
        <b>${recordValue}</b>
        ${!isDrift && ghostSaved ? '<span class="hd-rec-ghost">GHOST SAVED</span>' : ''}
      </div>
      <div class="hd-modal-actions">
        <button type="button" class="hd-modal-sec" id="hd-pr-menu">MAIN MENU</button>
        <button type="button" class="hd-modal-sec" id="hd-pr-garage">GARAGE</button>
        <button type="button" class="hd-mm-btn primary" id="hd-pr-again"><span>RACE AGAIN</span><small>GRID →</small></button>
      </div>
    `;
    modalPanel.hidden = false;
    if (window.gsap && !document.body.classList.contains('hd-reduced-motion')) {
      const stamp = card.querySelector('.hd-rank-stamp');
      if (stamp) gsap.fromTo(stamp, { scale: 2.1, rotation: -18, opacity: 0 }, { scale: 1, rotation: -6, opacity: 1, duration: 0.42, ease: 'back.out(1.9)' });
    }
    $('hd-pr-menu')?.addEventListener('click', () => { modalPanel.hidden = true; showMenu(); });
    $('hd-pr-garage')?.addEventListener('click', () => { modalPanel.hidden = true; window.HD_GARAGE?.openForPractice(); });
    $('hd-pr-again')?.addEventListener('click', () => { modalPanel.hidden = true; window.HD_RACE?.startPractice(mode); });
  });

  function openSettings() {
    const card = $('hd-modal-card');
    const o = window.HD_CINEDETAIL?.opt || {};
    const curQ = o.quality || 'high';
    const curRed = !!o.reduced;
    const curVol = parseFloat(localStorage.getItem('hd-vol') || '0.82');
    const curShk = o.shake ?? 1;
    const curMus = o.musicVol ?? 1;
    const curScale = o.renderScale ?? 1;
    const curRefl = o.reflections !== false;
    card.innerHTML = `
      <div class="hd-modal-head"><h2>SETTINGS</h2><small>LIVE ENGINE &amp; AUDIO</small></div>
      <div class="hd-modal-row"><span>MASTER AUDIO LEVEL</span><div class="hd-ctl"><input id="hd-s-vol" type="range" min="0" max="1" step="0.01" value="${curVol}"><em id="hd-v-vol">${Math.round(curVol * 100)}%</em></div></div>
      <div class="hd-modal-row"><span>MUSIC VOLUME</span><div class="hd-ctl"><input id="hd-s-mus" type="range" min="0" max="1" step="0.01" value="${curMus}"><em id="hd-v-mus">${Math.round(curMus * 100)}%</em></div></div>
      <div class="hd-modal-row"><span>RENDER QUALITY TIER</span><select id="hd-s-q"><option value="high" ${curQ==='high'?'selected':''}>HIGH (4K SHADOWS &amp; GI)</option><option value="medium" ${curQ==='medium'?'selected':''}>MEDIUM (BALANCED)</option><option value="low" ${curQ==='low'?'selected':''}>LOW (MAX FPS)</option></select></div>
      <div class="hd-modal-row"><span>RENDER SCALE</span><div class="hd-ctl"><input id="hd-s-scale" type="range" min="0.6" max="1" step="0.05" value="${curScale}"><em id="hd-v-scale">${Math.round(curScale * 100)}%</em></div></div>
      <div class="hd-modal-row"><span>ROAD REFLECTIONS</span><input id="hd-s-refl" type="checkbox" ${curRefl?'checked':''}></div>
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
      if ($('hd-v-vol')) $('hd-v-vol').textContent = Math.round(v * 100) + '%';
      if (window.HD_AUDIO?.setVolume) window.HD_AUDIO.setVolume(v);
      else localStorage.setItem('hd-vol', v);
    });
    $('hd-s-mus')?.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      if ($('hd-v-mus')) $('hd-v-mus').textContent = Math.round(v * 100) + '%';
      window.HD_CINEDETAIL?.setMusicVol(v);
    });
    $('hd-s-q')?.addEventListener('change', e => window.HD_CINEDETAIL?.applyQuality(e.target.value));
    $('hd-s-scale')?.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      if ($('hd-v-scale')) $('hd-v-scale').textContent = Math.round(v * 100) + '%';
      window.HD_CINEDETAIL?.setRenderScale?.(v);
    });
    $('hd-s-refl')?.addEventListener('change', e => window.HD_CINEDETAIL?.setReflections?.(e.target.checked));
    $('hd-s-shk')?.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      if ($('hd-v-shk')) $('hd-v-shk').textContent = Math.round(v * 100) + '%';
      window.HD_CINEDETAIL?.setShake(v);
    });
    $('hd-s-red')?.addEventListener('change', e => window.HD_CINEDETAIL?.setReduced(e.target.checked));
    $('hd-m-reset')?.addEventListener('click', () => {
      if (window.HD_AUDIO?.setVolume) window.HD_AUDIO.setVolume(0.82);
      else localStorage.setItem('hd-vol', '0.82');
      window.HD_CINEDETAIL?.applyQuality('high');
      window.HD_CINEDETAIL?.setRenderScale?.(1);
      window.HD_CINEDETAIL?.setReflections?.(true);
      window.HD_CINEDETAIL?.setShake(1);
      window.HD_CINEDETAIL?.setMusicVol(1);
      window.HD_CINEDETAIL?.setReduced(false);
      openSettings();
    });
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openCredits() {
    const card = $('hd-modal-card');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>CREDITS &amp; ARCHITECTURE</h2><small>HORIZON DRIFT</small></div>
      <div class="hd-modal-row"><span>CREATIVE &amp; CODE</span><b>AKSHAT VERMA</b></div>
      <div class="hd-modal-row"><span>RENDER ENGINE</span><b>THREE.JS + CUSTOM GLSL</b></div>
      <div class="hd-modal-row"><span>ANIMATION</span><b>GSAP 3.12.5</b></div>
      <div class="hd-modal-row"><span>AUDIO &amp; SCORE</span><b>WEB AUDIO + THE LAST HORIZON</b></div>
      <div class="hd-modal-row"><span>DEPLOYMENT</span><b>CLOUDFLARE WORKERS</b></div>
      <button type="button" class="hd-modal-close" id="hd-m-close">CLOSE CREDITS</button>
    `;
    modalPanel.hidden = false;
    $('hd-m-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  function openRecords(statusMessage = '') {
    const card = $('hd-modal-card');
    if (!card) return;
    const activeId = window.HD_TRACK?.activeId || 'deccan-ridge';
    const profiles = window.HD_TRACK?.profiles || [];
    const readRecord = (id) => {
      try { return window.HD_RECORDS?.get?.(id) || null; } catch (_) { return null; }
    };
    const cards = profiles.map(profile => {
      const record = readRecord(profile.id) || {};
      const isActive = profile.id === activeId;
      const lap = record.lap > 0 ? formatRecordTime(record.lap) : '--:--.-';
      const multiplier = record.driftMultiplier > 1 ? ` · x${record.driftMultiplier}` : '';
      const drift = record.drift > 0 ? `${Math.floor(record.drift).toLocaleString('en-IN')}${multiplier}` : '--';
      const ghost = record.ghost ? 'SAVED' : 'NONE';
      const machine = record.car || '—';
      const exportBtn = record.ghost ? `<button type="button" class="hd-rec-export" data-export-course="${profile.id}">EXPORT GHOST</button>` : '';
      return `<article class="hd-rec-card${isActive ? ' is-active' : ''}"${isActive ? ' aria-current="true"' : ''}>
        <header><h3>${profile.label}</h3><div class="hd-rec-head-right">${isActive ? '<span class="hd-rec-badge">CURRENT COURSE</span>' : ''}${exportBtn}</div></header>
        <p class="hd-rec-desc">${profile.description}</p>
        <div class="hd-rec-grid">
          <div><small>BEST LAP</small><b>${lap}</b></div>
          <div><small>BEST DRIFT</small><b>${drift}</b></div>
          <div><small>GHOST LAP</small><b>${ghost}</b></div>
          <div><small>MACHINE</small><b>${machine}</b></div>
        </div>
      </article>`;
    }).join('');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>COURSE RECORDS</h2><small>PERSONAL BEST · GHOST LAPS</small></div>
      <p class="hd-modal-lead hd-rec-lead">Best lap times, drift scores and saved ghost laps for each Deccan Ridge course are stored on this device.</p>
      ${statusMessage ? `<p class="hd-rec-status" role="status" aria-live="polite">${statusMessage}</p>` : ''}
      <div class="hd-rec-list">${cards}</div>
      <div class="hd-rec-import" id="hd-rec-import-box" hidden>
        <label for="hd-rec-import-text">PASTE GHOST JSON</label>
        <textarea id="hd-rec-import-text" rows="3" placeholder='{"format":"horizon-drift-ghost-v1",...}'></textarea>
        <div class="hd-rec-confirm-actions">
          <button type="button" class="hd-modal-sec" id="hd-rec-import-cancel">CANCEL</button>
          <button type="button" class="hd-modal-close" id="hd-rec-import-submit">LOAD GHOST</button>
        </div>
      </div>
      <div class="hd-rec-confirm" id="hd-rec-confirm" hidden>
        <p>Clearing removes every best lap, drift score and ghost lap on this device. This cannot be undone.</p>
        <div class="hd-rec-confirm-actions">
          <button type="button" class="hd-modal-sec" id="hd-rec-keep">KEEP RECORDS</button>
          <button type="button" class="hd-modal-danger" id="hd-rec-confirm-clear">CLEAR EVERYTHING</button>
        </div>
      </div>
      <div class="hd-modal-actions">
        <button type="button" class="hd-modal-sec" id="hd-rec-import-open">IMPORT GHOST</button>
        <button type="button" class="hd-modal-sec" id="hd-rec-clear">CLEAR ALL RECORDS</button>
        <button type="button" class="hd-modal-close" id="hd-rec-close">CLOSE RECORDS</button>
      </div>
    `;
    modalPanel.hidden = false;
    card.querySelectorAll('[data-export-course]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.exportCourse;
        const rec = readRecord(cid);
        const json = rec?.ghost && window.HD_SIM?.exportGhostJson
          ? window.HD_SIM.exportGhostJson(cid, rec.ghost, { lap: rec.lap, car: rec.car })
          : null;
        if (!json) { openRecords('NO GHOST AVAILABLE'); return; }
        const finish = (msg) => { openRecords(msg); $('hd-rec-close')?.focus(); };
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(json).then(() => finish('GHOST JSON COPIED')).catch(() => {
            window.prompt('Copy Ghost JSON:', json);
            finish('GHOST JSON READY');
          });
        } else {
          window.prompt('Copy Ghost JSON:', json);
          finish('GHOST JSON READY');
        }
      });
    });
    const importBox = $('hd-rec-import-box');
    const importOpen = $('hd-rec-import-open');
    const importText = $('hd-rec-import-text');
    importOpen?.addEventListener('click', () => {
      if (!importBox) return;
      importBox.hidden = false;
      importOpen.hidden = true;
      importText?.focus();
    });
    $('hd-rec-import-cancel')?.addEventListener('click', () => {
      if (importBox) importBox.hidden = true;
      if (importOpen) { importOpen.hidden = false; importOpen.focus(); }
    });
    $('hd-rec-import-submit')?.addEventListener('click', () => {
      const parsed = window.HD_SIM?.importGhostJson?.(importText?.value || '');
      if (!parsed) {
        openRecords('INVALID GHOST DATA');
        return;
      }
      try {
        const existing = readRecord(parsed.course) || {};
        window.HD_RECORDS?.saveCourseRecord?.(parsed.course, {
          ...existing,
          lap: parsed.lap && (!existing.lap || parsed.lap < existing.lap) ? parsed.lap : (existing.lap || parsed.lap),
          car: parsed.car || existing.car,
          ghost: parsed.ghost
        });
      } catch (_) {}
      syncRecordsSummary();
      openRecords('GHOST IMPORTED');
      $('hd-rec-close')?.focus();
    });
    const confirmBox = $('hd-rec-confirm');
    const clearBtn = $('hd-rec-clear');
    clearBtn?.addEventListener('click', () => {
      if (!confirmBox) return;
      confirmBox.hidden = false;
      clearBtn.hidden = true;
      $('hd-rec-keep')?.focus();
    });
    $('hd-rec-keep')?.addEventListener('click', () => {
      if (confirmBox) confirmBox.hidden = true;
      if (clearBtn) {
        clearBtn.hidden = false;
        clearBtn.focus();
      }
    });
    $('hd-rec-confirm-clear')?.addEventListener('click', () => {
      try { window.HD_RECORDS?.clearAll?.(); } catch (_) {}
      syncRecordsSummary();
      openRecords('ALL COURSE RECORDS CLEARED');
      $('hd-rec-close')?.focus();
    });
    $('hd-rec-close')?.addEventListener('click', () => { modalPanel.hidden = true; });
  }

  // ---- Exit Screen (#hd-exit-screen) ----
  const exitScreen = document.createElement('section');
  exitScreen.id = 'hd-exit-screen';
  exitScreen.hidden = true;
  exitScreen.tabIndex = -1;
  exitScreen.setAttribute('role', 'dialog');
  exitScreen.setAttribute('aria-modal', 'true');
  exitScreen.setAttribute('aria-labelledby', 'hd-exit-title');
  exitScreen.innerHTML = `
    <div class="hd-exit-card">
      <div class="hd-exit-kicker">SESSION ENDED</div>
      <h2 id="hd-exit-title">HORIZON DRIFT</h2>
      <p>Telemetry and audio have been suspended. Return to the circuit whenever you are ready to drive again.</p>
      <div class="hd-modal-actions stack">
        <button type="button" class="hd-mm-btn primary" id="hd-exit-return">RETURN TO MAIN MENU</button>
        <button type="button" class="hd-mm-btn" id="hd-exit-close-tab">ATTEMPT TO CLOSE TAB</button>
      </div>
    </div>
  `;
  document.body.appendChild(exitScreen);

  $('hd-exit-return')?.addEventListener('click', () => {
    exitScreen.hidden = true;
    showMenu();
  });
  $('hd-exit-close-tab')?.addEventListener('click', () => {
    window.close();
    const p = exitScreen.querySelector('p');
    if (p) p.textContent = 'Browser security prevented automatic tab closure. You may safely close this window or return to the menu.';
  });

  function openExitConfirm() {
    const card = $('hd-modal-card');
    card.innerHTML = `
      <div class="hd-modal-head"><h2>EXIT HORIZON DRIFT</h2><small>CONFIRMATION</small></div>
      <p class="hd-modal-lead">Suspend the 3D engine, mute active audio, and exit to the session standby screen? Your course records and garage selection stay saved.</p>
      <div class="hd-modal-actions">
        <button type="button" class="hd-modal-sec" id="hd-m-cancel">CANCEL</button>
        <button type="button" class="hd-modal-danger" id="hd-m-quit">CONFIRM EXIT</button>
      </div>
    `;
    modalPanel.hidden = false;
    $('hd-m-cancel')?.addEventListener('click', () => { modalPanel.hidden = true; });
    $('hd-m-quit')?.addEventListener('click', () => {
      modalPanel.hidden = true;
      hideMenu();
      $('hd-pause-overlay').hidden = true;
      try { paused = true; locked = true; window.HD_RACE_ACTIVE = false; window.HD_AUDIO?.pause(true); } catch (_) {}
      exitScreen.hidden = false;
      try { $('hd-exit-return')?.focus({ preventScroll: true }); } catch (_) {}
    });
  }

  // ---- 5. Camera Choreography & Environment Controls ----
  const camState = { yaw: 0.78, pitch: 0.14, dist: 7.2, height: 1.55, fov: 44, lookY: 0.72 };

  function setCamPreset(mode, instant = false) {
    try { if (typeof oy !== 'undefined') oy = 0; if (typeof op !== 'undefined') op = 0; if (typeof zoom !== 'undefined') zoom = 1; } catch (_) {}
    const presets = {
      hero:    { yaw: 0.78, pitch: 0.14, dist: 7.2, height: 1.55, fov: 44, lookY: 0.72 },
      wheel:   { yaw: -1.18, pitch: 0.06, dist: 3.1, height: 0.62, fov: 36, lookY: 0.45 },
      horizon: { yaw: 2.35, pitch: 0.28, dist: 14.5, height: 4.2, fov: 56, lookY: 1.2 },
      chase:   { yaw: 3.05, pitch: 0.08, dist: 5.4, height: 1.15, fov: 50, lookY: 0.68 }
    };
    const target = presets[mode] || presets.hero;
    if (window.gsap && !instant && !document.body.classList.contains('hd-reduced-motion')) {
      gsap.to(camState, { ...target, duration: 1.05, ease: 'power3.out' });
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
      const m = { dusk: [0, 0, 0], day: [1, 0, 0], rain: [1, 0.14, 0.88], night: [2, 0.05, 0.12], storm: [2, 0.95, 1] }[btn.dataset.env] || [0, 0, 0];
      try { window.HD_WEATHER?.(m[0], m[1]); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = m[2]; } catch (_) {}
    });
  });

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
    try { window.HD_STORY_MODE = false; window.HD_RACE_ACTIVE = false; window.HD_GARAGE?.setRaceActive(false); } catch (_) {}
    syncLegacyOverlays(true);
    syncSpecCard();
    syncRecordsSummary();
    syncStoryMenuButton();
    try { locked = true; } catch (_) {}
    menuShell.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('on', b.dataset.cam === 'hero'));
    setCamPreset('hero');
    if (window.gsap && !document.body.classList.contains('hd-reduced-motion')) {
      gsap.fromTo(menuShell.querySelectorAll('.hd-mm-kicker, .hd-mm-title, .hd-mm-sub, .hd-mm-btn'),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.52, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  }

  function hideMenu() {
    menuShell.hidden = true;
    document.body.classList.remove('hd-in-menu');
    syncLegacyOverlays(false);
  }

  function startMode(mode) {
    hideMenu();
    document.body.classList.remove('gate-open');
    window.HD_GARAGE?.unlockForPractice();
    window.HD_RACE?.startPractice(mode);
  }

  menuShell.querySelectorAll('[data-hd-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.hdAction;
      if (window.sound) window.sound();
      if (act === 'story') {
        startWaterlineStory();
      } else if (act === 'notebook') {
        openNotebook();
      } else if (act === 'records') {
        openRecords();
      } else if (act === 'circuit' || act === 'time' || act === 'drift') {
        startMode(act);
      } else if (act === 'freeroam') {
        hideMenu();
        document.body.classList.remove('gate-open');
        window.HD_GARAGE?.unlockForPractice();
        window.HD_RACE?.startFreeRoam?.();
      } else if (act === 'garage') {
        hideMenu();
        document.body.classList.remove('gate-open');
        window.HD_GARAGE?.unlockForPractice();
        window.HD_GARAGE?.openForPractice();
      } else if (act === 'settings') {
        openSettings();
      } else if (act === 'credits') {
        openCredits();
      } else if (act === 'exit') {
        openExitConfirm();
      }
    });
  });

  // ---- 6. Escape Modal & Q Garage Shortcut ----
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modalPanel.hidden) {
      modalPanel.hidden = true;
      try {
        if (menuShell.hidden && exitScreen.hidden && !window.HD_RACE_ACTIVE && !window.HD_STORY_MODE && document.getElementById('garage')?.hidden !== false) showMenu();
      } catch (_) {}
    }
    if (e.key.toLowerCase() === 'q' && !e.repeat && !menuShell.hidden && modalPanel.hidden && exitScreen.hidden) {
      e.preventDefault();
      if (window.sound) window.sound();
      hideMenu();
      document.body.classList.remove('gate-open');
      window.HD_GARAGE?.unlockForPractice();
      window.HD_GARAGE?.openForPractice();
    }
  });
  window.HD_PRESENTATION_ACTIVE = () => !landing.hidden || !menuShell.hidden || !exitScreen.hidden;
  window.HD_UI = { showMenu };

  // ---- 7. Studio Spotlight Cursor & Micro-Interactions ----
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
      if (document.body.classList.contains('hd-reduced-motion')) return;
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
      clk.textContent = p && p.fps ? `${p.fps} FPS · ${p.drawCalls} DRAWS` : `CIRCUIT READY`;
    }
    syncRecordsSummary();
  }, 1000);

  // ---- 8. Motorsport Pause Overlay ----
  const pauseEl = document.createElement('section');
  pauseEl.id = 'hd-pause-overlay';
  pauseEl.hidden = true;
  pauseEl.tabIndex = -1;
  pauseEl.setAttribute('role', 'dialog');
  pauseEl.setAttribute('aria-modal', 'true');
  pauseEl.setAttribute('aria-labelledby', 'hd-pause-title');
  pauseEl.innerHTML = `
    <div class="hd-pause-card">
      <h2 id="hd-pause-title">RACE PAUSED</h2>
      <div class="hd-pause-sub">TELEMETRY SUSPENDED · ${activeTrack.label}</div>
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

  // Keyboard focus for the pause dialog is handled in the visibility tick below (never steals focus from an open modal).
  let pausePrevFocus = null;

  $('hd-p-resume')?.addEventListener('click', () => {
    try { paused = false; if (typeof msg !== 'undefined' && msg) msg.textContent = ''; window.HD_AUDIO?.pause(false); } catch (_) {}
    pauseEl.hidden = true;
  });
  $('hd-p-restart')?.addEventListener('click', () => {
    pauseEl.hidden = true;
    try {
      const mIdx = typeof campaignMission !== 'undefined' ? campaignMission : -1;
      const mCfg = mIdx >= 0 ? window.HD_WATERLINE?.missions?.[mIdx] : null;
      if (window.HD_STORY_MODE && mIdx >= 0 && mCfg) {
        const sCfg = window.HD_WATERLINE?.sectors?.find(s => s.id === mCfg.sector) || window.HD_WATERLINE?.sectors?.[0];
        window.HD_RACE?.startWaterlineMission(mIdx, mCfg, sCfg);
      } else {
        window.HD_RACE?.startPractice(typeof raceMode !== 'undefined' ? raceMode : 'circuit');
      }
    } catch (_) {}
  });
  $('hd-p-settings')?.addEventListener('click', openSettings);
  $('hd-p-menu')?.addEventListener('click', () => {
    pauseEl.hidden = true;
    try {
      window.HD_RACE?.preparePractice?.();
      paused = true; locked = true;
      if (typeof msg !== 'undefined' && msg) msg.textContent = '';
      window.HD_AUDIO?.pause(true);
    } catch (_) {}
    showMenu();
  });
  $('hd-p-exit')?.addEventListener('click', openExitConfirm);

  setInterval(() => {
    const inRacePause = typeof paused !== 'undefined' && paused && !window.HD_PRESENTATION_ACTIVE() && $('garage')?.hidden !== false && modalPanel.hidden && !(typeof done !== 'undefined' && done);
    const wasUp = !pauseEl.hidden;
    pauseEl.hidden = !inRacePause;
    if (inRacePause && !wasUp) {
      if (modalPanel.hidden && exitScreen.hidden && !pauseEl.contains(document.activeElement)) {
        pausePrevFocus = document.activeElement;
        const r = $('hd-p-resume');
        if (r) try { r.focus({ preventScroll: true }); } catch (_) {}
      }
    } else if (!inRacePause && wasUp) {
      const el = pausePrevFocus; pausePrevFocus = null;
      if (modalPanel.hidden && exitScreen.hidden) restoreFocus(el);
    }
    if (inRacePause && typeof msg !== 'undefined' && msg) msg.textContent = '';
  }, 120);

  // ---- 9. Per-Frame Camera Hook via extras() ----
  const origExtras = window.extras;
  window.extras = function () {
    if (typeof origExtras === 'function') origExtras();
    if (!hasThree()) return;

    if (!landing.hidden || !menuShell.hidden) {
      syncLegacyOverlays(true);
      const now = performance.now();
      const extraYaw = typeof oy !== 'undefined' ? oy : 0;
      const extraPitch = typeof op !== 'undefined' ? op : 0;
      const zMul = typeof zoom !== 'undefined' ? zoom : 1;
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

  window.HD_CINEMATICS = { showMenu, hideMenu, setCamPreset, openSettings };
})();

