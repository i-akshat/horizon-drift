// ---- Horizon Drift: Open-World Free Roam, On-Foot Exploration, Ignition, Lights & World Map ----
(() => {
  'use strict';
  if (typeof THREE === 'undefined' || typeof scene === 'undefined' || !window.HD_WORLD_DATA) return;
  const T = THREE, V = T.Vector3, WD = window.HD_WORLD_DATA;
  const SAVE_KEY = 'hd-world-v1';

  let save = WD.createDefaultSave();
  try { save = WD.parseSave(localStorage.getItem(SAVE_KEY)); } catch (_) {}
  const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {} };

  // Compute real world coordinates for every landmark from the active 600-point circuit + WFC town
  const landmarkWorld = WD.landmarks.map((lm) => {
    if (lm.fixed) return { ...lm, x: lm.fixed.x, z: lm.fixed.z, yaw: lm.fixed.yaw };
    const i = ((lm.trackIndex % pts.length) + pts.length) % pts.length;
    const p = pts[i], n = pts[(i + 1) % pts.length];
    return { ...lm, x: p.x, z: p.z, yaw: Math.atan2(n.x - p.x, n.z - p.z) };
  });

  // 3D On-Foot Explorer Avatar (clean low-poly motorsport driver figure matching car helmet/suit)
  const walker = new T.Group();
  const wkSuit = new T.MeshStandardMaterial({ color: 0xe9edf2, roughness: 0.78, metalness: 0.08 });
  const wkDark = new T.MeshStandardMaterial({ color: 0x161e2b, roughness: 0.72, metalness: 0.14 });
  const wkAccent = new T.MeshStandardMaterial({ color: 0xff5733, roughness: 0.45, metalness: 0.25 });
  const wkVisor = new T.MeshPhysicalMaterial({ color: 0x0a1526, roughness: 0.08, metalness: 0.7, clearcoat: 1 });
  const legL = new T.Mesh(new T.CylinderGeometry(0.085, 0.075, 0.76, 10), wkDark); legL.position.set(-0.11, 0.38, 0);
  const legR = legL.clone(); legR.position.x = 0.11;
  const torso = new T.Mesh(new T.CylinderGeometry(0.21, 0.17, 0.62, 12), wkSuit); torso.position.set(0, 1.06, 0);
  const sash = new T.Mesh(new T.BoxGeometry(0.43, 0.09, 0.26), wkAccent); sash.position.set(0, 1.15, 0);
  const helm = new T.Mesh(new T.SphereGeometry(0.165, 16, 12), wkSuit); helm.position.set(0, 1.54, 0);
  const visor = new T.Mesh(new T.BoxGeometry(0.22, 0.085, 0.12), wkVisor); visor.position.set(0, 1.55, 0.115);
  [legL, legR, torso, sash, helm, visor].forEach((m) => { m.castShadow = true; walker.add(m); });
  walker.visible = false;
  scene.add(walker);

  // Synchronized Amber Turn Indicators / Hazard Lights mounted on vehicle corners
  const indOffMat = new T.MeshBasicMaterial({ color: 0x3b2608 });
  const indOnMat = new T.MeshBasicMaterial({ color: new T.Color(4.5, 2.2, 0.15) });
  const indLeft = [], indRight = [];
  for (const [z, y] of [[2.22, 0.64], [-2.42, 0.82]]) {
    const ml = new T.Mesh(new T.BoxGeometry(0.16, 0.055, 0.06), indOffMat); ml.position.set(-0.78, y, z);
    const mr = new T.Mesh(new T.BoxGeometry(0.16, 0.055, 0.06), indOffMat); mr.position.set(0.78, y, z);
    body.add(ml, mr); indLeft.push(ml); indRight.push(mr);
  }

  // Runtime state
  let onFoot = false, engineOn = true, lightMode = 0; // 0=AUTO, 1=LOW, 2=HIGH
  let indState = 0; // 0=OFF, -1=LEFT, 1=RIGHT, 2=HAZARD
  let waypointId = null;
  let walkerPos = new V(), walkerYaw = 0, walkPhase = 0;
  let lastDistX = pos.x, lastDistZ = pos.z;
  let toastCd = 0, hudCd = 0, saveDirty = false, saveTimer = 0;
  const _wFwd = new V(), _wRgt = new V(), _wCam = new V(), _wLook = new V();

  // HUD Elements
  const owHud = document.createElement('div');
  owHud.id = 'hd-ow-hud';
  owHud.hidden = true;
  owHud.innerHTML = `
    <div class="hd-ow-top">
      <div class="hd-ow-chip"><small>REGION</small><b id="hd-ow-region">DECCAN RIDGE</b></div>
      <div class="hd-ow-chip"><small>SURFACE</small><b id="hd-ow-surface">ASPHALT</b></div>
      <div class="hd-ow-chip"><small>EXPLORER</small><b id="hd-ow-rank">C · 1/6</b></div>
      <div class="hd-ow-chip"><small>ODOMETER</small><b id="hd-ow-odo">0.0 KM</b></div>
    </div>
    <div class="hd-ow-subrow">
      <span class="hd-ow-badge" id="hd-ow-eng">ENG ON</span>
      <span class="hd-ow-badge" id="hd-ow-lgt">LIGHTS AUTO</span>
      <span class="hd-ow-badge" id="hd-ow-ind">◄ ►</span>
      <span class="hd-ow-wp" id="hd-ow-wp" hidden></span>
      <button type="button" class="hd-ow-btn" id="hd-ow-map-btn">MAP · TAB</button>
    </div>
  `;
  document.body.appendChild(owHud);

  const owPrompt = document.createElement('button');
  owPrompt.type = 'button';
  owPrompt.id = 'hd-ow-prompt';
  owPrompt.className = 'hd-ow-prompt';
  owPrompt.hidden = true;
  owPrompt.textContent = '[E] EXIT VEHICLE';
  document.body.appendChild(owPrompt);

  const owToast = document.createElement('div');
  owToast.id = 'hd-ow-toast';
  owToast.setAttribute('role', 'status');
  owToast.setAttribute('aria-live', 'polite');
  owToast.hidden = true;
  document.body.appendChild(owToast);

  function notify(kicker, title, detail) {
    owToast.innerHTML = `<small>${kicker}</small><b>${title}</b>${detail ? `<span>${detail}</span>` : ''}`;
    owToast.hidden = false;
    owToast.classList.add('show');
    clearTimeout(toastCd);
    toastCd = setTimeout(() => {
      owToast.classList.remove('show');
      setTimeout(() => { owToast.hidden = true; }, 260);
    }, 3200);
  }

  // Interactive World Map & Achievements Modal
  const mapModal = document.createElement('section');
  mapModal.id = 'hd-world-map';
  mapModal.hidden = true;
  mapModal.setAttribute('role', 'dialog');
  mapModal.setAttribute('aria-modal', 'true');
  mapModal.setAttribute('aria-label', 'Open world map and fast travel');
  mapModal.innerHTML = `
    <div class="hd-wm-card">
      <header class="hd-wm-head">
        <div>
          <h2>DECCAN OPEN WORLD</h2>
          <small id="hd-wm-summary">RANK C · 1 / 6 LANDMARKS · 0 / 8 ACHIEVEMENTS</small>
        </div>
        <button type="button" class="hd-modal-close" id="hd-wm-close">CLOSE MAP</button>
      </header>
      <div class="hd-wm-body">
        <canvas id="hd-wm-canvas" width="520" height="520" aria-label="Interactive circuit and landmark map"></canvas>
        <div class="hd-wm-side">
          <div class="hd-wm-list" id="hd-wm-landmarks"></div>
          <div class="hd-wm-ach" id="hd-wm-achievements"></div>
        </div>
      </div>
      <footer class="hd-wm-foot">
        <span>KEYS: E ENTER/EXIT · I IGNITION · L LIGHTS · [ / ] SIGNALS · N HAZARDS · TAB MAP</span>
      </footer>
    </div>
  `;
  document.body.appendChild(mapModal);

  const $id = (id) => document.getElementById(id);

  function renderWorldMapCanvas() {
    const cv = $id('hd-wm-canvas');
    if (!cv) return;
    const g = cv.getContext('2d');
    const S = cv.width, half = S / 2, sc = 0.48;
    const tx = (x) => half + x * sc;
    const ty = (z) => half + z * sc;

    g.fillStyle = '#09111a';
    g.fillRect(0, 0, S, S);
    // Subtle coordinate grid
    g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 1;
    for (let i = 0; i <= S; i += 52) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, S); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(S, i); g.stroke();
    }
    // Water basin approximation around origin inside circuit
    g.fillStyle = 'rgba(18, 92, 118, 0.35)';
    g.beginPath(); g.arc(half, half, 95 * sc, 0, Math.PI * 2); g.fill();
    // Horizon City boulevard block
    g.fillStyle = 'rgba(255, 180, 90, 0.14)';
    g.strokeStyle = 'rgba(255, 180, 90, 0.45)';
    g.fillRect(tx(TX - 80), ty(TZ - 80), 160 * sc, 160 * sc);
    g.strokeRect(tx(TX - 80), ty(TZ - 80), 160 * sc, 160 * sc);
    // Circuit spline
    g.strokeStyle = 'rgba(241, 245, 249, 0.65)'; g.lineWidth = 5;
    g.beginPath();
    pts.forEach((p, idx) => { const x = tx(p.x), y = ty(p.z); idx ? g.lineTo(x, y) : g.moveTo(x, y); });
    g.closePath(); g.stroke();

    // Active waypoint line
    const ax = onFoot ? walkerPos.x : pos.x, az = onFoot ? walkerPos.z : pos.z;
    if (waypointId) {
      const wp = landmarkWorld.find((l) => l.id === waypointId);
      if (wp) {
        g.strokeStyle = '#38bdf8'; g.lineWidth = 2; g.setLineDash([6, 5]);
        g.beginPath(); g.moveTo(tx(ax), ty(az)); g.lineTo(tx(wp.x), ty(wp.z)); g.stroke();
        g.setLineDash([]);
      }
    }

    // Landmark pins
    landmarkWorld.forEach((lm) => {
      const found = save.discovered.includes(lm.id);
      const isWp = waypointId === lm.id;
      const x = tx(lm.x), y = ty(lm.z);
      g.fillStyle = isWp ? '#38bdf8' : found ? '#34d399' : '#fbbf24';
      g.beginPath(); g.arc(x, y, isWp ? 8 : 6, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#070b12'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#e2e8f0'; g.font = 'bold 11px monospace'; g.textAlign = 'center';
      g.fillText(lm.regionLabel, x, y - 11);
    });

    // Parked car marker & active player marker
    g.fillStyle = '#ff5733';
    g.beginPath(); g.arc(tx(pos.x), ty(pos.z), 6, 0, Math.PI * 2); g.fill();
    if (onFoot) {
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(tx(walkerPos.x), ty(walkerPos.z), 5, 0, Math.PI * 2); g.fill();
    }
  }

  function renderWorldMapUi() {
    const rank = WD.computeRank(save);
    const sum = $id('hd-wm-summary');
    if (sum) sum.textContent = `RANK ${rank.id} (${rank.title.toUpperCase()}) · ${save.discovered.length} / ${landmarkWorld.length} LANDMARKS · ${save.achievements.length} / ${WD.achievements.length} ACHIEVEMENTS · ${save.distanceKm.toFixed(1)} KM`;

    const listEl = $id('hd-wm-landmarks');
    if (listEl) {
      listEl.innerHTML = landmarkWorld.map((lm) => {
        const found = save.discovered.includes(lm.id);
        const isWp = waypointId === lm.id;
        return `<div class="hd-wm-item${found ? ' found' : ''}">
          <div><b>${lm.name}</b><small>${lm.regionLabel} · ${found ? 'DISCOVERED' : 'UNDISCOVERED'}</small></div>
          <div class="hd-wm-actions">
            <button type="button" data-wm-wp="${lm.id}" class="${isWp ? 'on' : ''}">${isWp ? 'PINNED' : 'ROUTE'}</button>
            <button type="button" data-wm-tp="${lm.id}">TRAVEL</button>
          </div>
        </div>`;
      }).join('');
    }
    const achEl = $id('hd-wm-achievements');
    if (achEl) {
      achEl.innerHTML = `<h3>ACHIEVEMENTS (${save.achievements.length}/${WD.achievements.length})</h3>` +
        `<div class="hd-wm-ach-grid">` +
        WD.achievements.map((a) => {
          const ok = save.achievements.includes(a.id);
          return `<div class="hd-wm-ach-item${ok ? ' ok' : ''}"><b>${ok ? '✓ ' : ''}${a.title}</b><span>${a.description}</span></div>`;
        }).join('') + `</div>`;
    }
    renderWorldMapCanvas();
  }

  function openWorldMap() {
    if (!window.HD_FREE_ROAM) return;
    renderWorldMapUi();
    mapModal.hidden = false;
    paused = true;
    window.HD_AUDIO?.pause(true);
    $id('hd-wm-close')?.focus();
  }

  function closeWorldMap() {
    mapModal.hidden = true;
    if (window.HD_FREE_ROAM && !window.HD_PRESENTATION_ACTIVE?.() && $('garage')?.hidden !== false && $('hd-modal-panel')?.hidden !== false) {
      paused = false;
      if (engineOn && !onFoot) window.HD_AUDIO?.pause(false);
    }
  }

  function fastTravelTo(id) {
    const lm = landmarkWorld.find((l) => l.id === id);
    if (!lm) return;
    exitOnFoot(true);
    pos.set(lm.x, Math.max(height(lm.x, lm.z), -1) + 0.12, lm.z);
    yaw = lm.yaw; camYaw = yaw; vel.set(0, 0, 0); steer = 0; oy = op = 0;
    if (typeof camSnap !== 'undefined') camSnap = true;
    car.position.copy(pos); car.rotation.set(0, yaw, 0);
    lastDistX = pos.x; lastDistZ = pos.z;
    checkWorldProgress();
    closeWorldMap();
    notify('FAST TRAVEL', lm.name.toUpperCase(), lm.regionLabel);
  }

  mapModal.addEventListener('click', (e) => {
    const wpBtn = e.target.closest('[data-wm-wp]');
    if (wpBtn) {
      const id = wpBtn.dataset.wmWp;
      waypointId = waypointId === id ? null : id;
      renderWorldMapUi();
      return;
    }
    const tpBtn = e.target.closest('[data-wm-tp]');
    if (tpBtn) { fastTravelTo(tpBtn.dataset.wmTp); return; }
    if (e.target.closest('#hd-wm-close') || e.target === mapModal) closeWorldMap();
  });

  function setDriverVisible(vis) {
    const meshes = window.HD_DRIVER_MESHES;
    if (!Array.isArray(meshes)) return;
    for (let i = 0; i < meshes.length; i++) meshes[i].visible = vis;
  }

  function exitOnFoot(silent = false) {
    if (!onFoot) return;
    onFoot = false;
    window.HD_ON_FOOT = false;
    walker.visible = false;
    setDriverVisible(true);
    if (engineOn) window.HD_AUDIO?.pause(false);
    if (!silent) camToast('BACK IN VEHICLE');
  }

  function toggleOnFoot() {
    if (!window.HD_FREE_ROAM || paused) return;
    if (onFoot) {
      const dist = Math.hypot(walkerPos.x - pos.x, walkerPos.z - pos.z);
      if (dist <= 6.2) exitOnFoot(false);
      else camToast('WALK CLOSER TO CAR');
      return;
    }
    if (Math.hypot(vel.x, vel.z) > 3.5) {
      camToast('STOP VEHICLE TO EXIT');
      return;
    }
    const off = WD.computeExitOffset(pos.x, pos.z, yaw, 2.7);
    walkerPos.set(off.x, Math.max(height(off.x, off.z), -0.5), off.z);
    walkerYaw = yaw;
    walker.position.copy(walkerPos);
    walker.rotation.y = walkerYaw;
    walker.visible = true;
    setDriverVisible(false);
    onFoot = true;
    window.HD_ON_FOOT = true;
    window.HD_AUDIO?.pause(true);
    save.exits++;
    saveDirty = true;
    const hadToast = checkWorldProgress();
    if (!hadToast) camToast('ON FOOT · E TO ENTER');
  }

  function toggleIgnition() {
    if (!window.HD_FREE_ROAM || onFoot) return;
    engineOn = !engineOn;
    window.HD_ENGINE_OFF = !engineOn;
    window.HD_AUDIO?.pause(!engineOn);
    if (window.HD_AUDIO?.beep) window.HD_AUDIO.beep(engineOn ? 320 : 180, 0.14, 'triangle', 0.06);
    camToast(engineOn ? 'ENGINE STARTED' : 'ENGINE OFF · PRESS I');
  }

  function checkWorldProgress() {
    let notified = false;
    const px = onFoot ? walkerPos.x : pos.x;
    const pz = onFoot ? walkerPos.z : pos.z;
    const newlyFound = WD.checkProximity(px, pz, landmarkWorld, save.discovered);
    for (const id of newlyFound) {
      save.discovered.push(id);
      const lm = landmarkWorld.find((l) => l.id === id);
      if (lm) { notify('LANDMARK DISCOVERED', lm.name.toUpperCase(), lm.description); notified = true; }
      if (waypointId === id) waypointId = null;
      saveDirty = true;
    }
    const newAchs = WD.evaluateAchievements(save, save.achievements);
    for (const aid of newAchs) {
      save.achievements.push(aid);
      const def = WD.achievements.find((a) => a.id === aid);
      if (def) { notify('ACHIEVEMENT UNLOCKED', def.title.toUpperCase(), def.description); notified = true; }
      saveDirty = true;
    }
    return notified;
  }

  // Dedicated Free-Roam keyboard shortcuts (zero collisions with existing controls)
  addEventListener('keydown', (e) => {
    if (!window.HD_FREE_ROAM || e.repeat) return;
    if (document.body.classList.contains('gate-open') || window.HD_PRESENTATION_ACTIVE?.() || $('garage')?.hidden === false || $('hd-modal-panel')?.hidden === false) return;
    const k = e.key.toLowerCase();
    if (e.key === 'Tab') {
      e.preventDefault();
      if (mapModal.hidden) openWorldMap(); else closeWorldMap();
      return;
    }
    if (e.key === 'Escape' && !mapModal.hidden) {
      e.preventDefault();
      e.stopPropagation();
      closeWorldMap();
      return;
    }
    if (!mapModal.hidden) return;
    if (k === 'e') toggleOnFoot();
    else if (k === 'i') toggleIgnition();
    else if (k === 'l') {
      lightMode = (lightMode + 1) % 3;
      camToast(['LIGHTS AUTO', 'LOW BEAMS', 'HIGH BEAMS'][lightMode]);
    } else if (k === '[') {
      indState = indState === -1 ? 0 : -1;
      camToast(indState === -1 ? 'LEFT SIGNAL' : 'SIGNALS OFF');
    } else if (k === ']') {
      indState = indState === 1 ? 0 : 1;
      camToast(indState === 1 ? 'RIGHT SIGNAL' : 'SIGNALS OFF');
    } else if (k === 'n') {
      indState = indState === 2 ? 0 : 2;
      camToast(indState === 2 ? 'HAZARDS ON' : 'HAZARDS OFF');
    }
  });

  $id('hd-ow-map-btn')?.addEventListener('click', () => openWorldMap());
  owPrompt.addEventListener('click', () => toggleOnFoot());
  addEventListener('pagehide', () => { if (saveDirty) { saveDirty = false; persist(); } });

  // Hook into the authoritative extras() loop (zero second render loop!)
  let prevTime = performance.now();
  const prevExtras = window.extras;
  window.extras = function () {
    if (typeof prevExtras === 'function') prevExtras();
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
    prevTime = now;

    const active = !!window.HD_FREE_ROAM && !window.HD_PRESENTATION_ACTIVE?.() && $('garage')?.hidden !== false;
    document.body.classList.toggle('hd-free-roam', active);
    owHud.hidden = !active;
    if (!active) {
      owPrompt.hidden = true;
      setDriverVisible(true);
      if (onFoot) exitOnFoot(true);
      if (!mapModal.hidden) mapModal.hidden = true;
      if (indState !== 0) {
        indState = 0;
        for (let i = 0; i < indLeft.length; i++) { indLeft[i].material = indOffMat; indRight[i].material = indOffMat; }
      }
      if (saveDirty) { saveTimer = 0; saveDirty = false; persist(); }
      window.HD_ENGINE_OFF = false;
      engineOn = true;
      return;
    }

    // Override headlights & animated turn signals
    if (typeof beam !== 'undefined' && beam && lightMode > 0) {
      beam.intensity = lightMode === 2 ? 5.6 : 2.8;
    }
    const blinkOn = Math.floor(now / 420) % 2 === 0;
    const lMat = (indState === -1 || indState === 2) && blinkOn ? indOnMat : indOffMat;
    const rMat = (indState === 1 || indState === 2) && blinkOn ? indOnMat : indOffMat;
    for (let i = 0; i < indLeft.length; i++) { indLeft[i].material = lMat; indRight[i].material = rMat; }

    // On-foot camera-relative movement & grounding
    if (onFoot && !paused) {
      const fwdIn = (K.w ? 1 : 0) - (K.s ? 1 : 0);
      const sideIn = (K.d ? 1 : 0) - (K.a ? 1 : 0);
      const moveSpd = K.shift ? 8.5 : 4.2;
      if (sideIn) walkerYaw -= sideIn * dt * 2.4;
      _wFwd.set(Math.sin(walkerYaw), 0, Math.cos(walkerYaw));
      if (fwdIn) {
        walkerPos.x = Math.max(-488, Math.min(488, walkerPos.x + _wFwd.x * fwdIn * moveSpd * dt));
        walkerPos.z = Math.max(-488, Math.min(488, walkerPos.z + _wFwd.z * fwdIn * moveSpd * dt));
        walkPhase += dt * (K.shift ? 14 : 9);
      }
      walkerPos.y = Math.max(height(walkerPos.x, walkerPos.z), -0.5);
      walker.position.copy(walkerPos);
      walker.rotation.y = walkerYaw;
      legL.rotation.x = fwdIn ? Math.sin(walkPhase) * 0.5 : 0;
      legR.rotation.x = fwdIn ? -Math.sin(walkPhase) * 0.5 : 0;
      // Smooth third-person walker camera
      _wCam.set(walkerPos.x - _wFwd.x * 5.2, Math.max(walkerPos.y + 2.5, height(walkerPos.x - _wFwd.x * 5.2, walkerPos.z - _wFwd.z * 5.2) + 1.1), walkerPos.z - _wFwd.z * 5.2);
      cam.position.lerp(_wCam, Math.min(1, dt * 8));
      _wLook.set(walkerPos.x, walkerPos.y + 1.25, walkerPos.z);
      cam.lookAt(_wLook);
    }

    // Track real Free Roam odometer & environmental achievements
    if (!paused) {
      const dx = pos.x - lastDistX, dz = pos.z - lastDistZ;
      const stepM = Math.hypot(dx, dz);
      if (stepM > 0.25 && stepM < 30 && !onFoot) {
        save.distanceKm += stepM / 1000;
        saveDirty = true;
      }
      lastDistX = pos.x; lastDistZ = pos.z;
      if (!save.nightDriven && typeof tod !== 'undefined' && tod === 2 && stepM > 0.1) { save.nightDriven = true; saveDirty = true; }
      if (!save.rainDriven && typeof skyM !== 'undefined' && skyM.uniforms.rain.value > 0.35 && stepM > 0.1) { save.rainDriven = true; saveDirty = true; }
    }

    hudCd -= dt;
    if (hudCd <= 0) {
      hudCd = 0.22;
      checkWorldProgress();
      const px = onFoot ? walkerPos.x : pos.x, pz = onFoot ? walkerPos.z : pos.z;
      const nearestLm = WD.findNearest(px, pz, landmarkWorld);
      const inTown = Math.abs(px - TX) < 92 && Math.abs(pz - TZ) < 92;
      const radOff = Math.hypot(px, pz) - rr(Math.atan2(pz, px));
      const wetVal = typeof fog !== 'undefined' && fog.uniforms?.wet ? fog.uniforms.wet.value : 0;
      const surf = WD.detectSurface({ radialOffset: radOff, elevation: height(px, pz), wetness: wetVal, inTown });
      const rank = WD.computeRank(save);
      const regEl = $id('hd-ow-region'), surfEl = $id('hd-ow-surface'), rnkEl = $id('hd-ow-rank'), odoEl = $id('hd-ow-odo');
      const engEl = $id('hd-ow-eng'), lgtEl = $id('hd-ow-lgt'), indEl = $id('hd-ow-ind'), wpEl = $id('hd-ow-wp'), prmEl = $id('hd-ow-prompt');
      if (regEl) regEl.textContent = inTown ? 'HORIZON CITY' : (nearestLm ? (landmarkWorld.find((l) => l.id === nearestLm.id)?.regionLabel || 'DECCAN RIDGE') : 'DECCAN RIDGE');
      if (surfEl) surfEl.textContent = surf.replace('_', ' ').toUpperCase();
      if (rnkEl) rnkEl.textContent = `${rank.id} · ${save.discovered.length}/${landmarkWorld.length}`;
      if (odoEl) odoEl.textContent = `${save.distanceKm.toFixed(1)} KM`;
      if (engEl) { engEl.textContent = engineOn ? 'ENG ON · I' : 'ENG OFF · I'; engEl.className = 'hd-ow-badge' + (engineOn ? ' on' : ' warn'); }
      if (lgtEl) lgtEl.textContent = ['LIGHTS AUTO · L', 'LOW BEAM · L', 'HIGH BEAM · L'][lightMode];
      if (indEl) { indEl.textContent = indState === -1 ? '◄ LEFT' : indState === 1 ? 'RIGHT ►' : indState === 2 ? '◄ HAZARD ►' : 'SIGNALS [ ]'; indEl.className = 'hd-ow-badge' + (indState && blinkOn ? ' amb' : ''); }
      if (wpEl) {
        const wp = waypointId ? landmarkWorld.find((l) => l.id === waypointId) : null;
        if (wp) {
          const vec = WD.computeWaypoint(px, pz, wp.x, wp.z);
          wpEl.hidden = false;
          wpEl.textContent = `→ ${wp.regionLabel} · ${vec.distanceM}M`;
        } else wpEl.hidden = true;
      }
      if (prmEl) {
        if (onFoot) {
          const dCar = Math.hypot(walkerPos.x - pos.x, walkerPos.z - pos.z);
          prmEl.hidden = dCar > 6.2;
          prmEl.textContent = '[E] ENTER VEHICLE';
        } else if (Math.hypot(vel.x, vel.z) <= 3.5) {
          prmEl.hidden = false;
          prmEl.textContent = '[E] EXIT & EXPLORE ON FOOT';
        } else prmEl.hidden = true;
      }
    }

    saveTimer += dt;
    if (saveDirty && saveTimer >= 3) {
      saveTimer = 0; saveDirty = false; persist();
    }
  };

  window.HD_WORLD = {
    landmarks: landmarkWorld,
    openMap: openWorldMap,
    closeMap: closeWorldMap,
    fastTravelTo,
    toggleOnFoot,
    toggleIgnition,
    getState: () => ({ onFoot, engineOn, lightMode, indState, waypointId, save: JSON.parse(JSON.stringify(save)) })
  };
})();
