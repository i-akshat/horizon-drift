// ---- v1.15.0 Dynamic SVG Radial Tachometer, 4-Corner Brake Telemetry, Drift Banner & Garage Inspector ----
(()=>{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---- 1. Radial SVG Tachometer & Boost HUD ----
  const tach = document.createElement('div');
  tach.id = 'hd-hud-tach';
  tach.innerHTML = `
    <div class="hd-tach-arc-wrap">
      <svg class="hd-tach-svg" viewBox="0 0 76 76" aria-hidden="true">
        <defs>
          <linearGradient id="hdRpmGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="62%" stop-color="#f3b56c"/>
            <stop offset="100%" stop-color="#ef4444"/>
          </linearGradient>
        </defs>
        <circle class="hd-tach-bg" cx="38" cy="38" r="31"/>
        <circle class="hd-tach-ticks" cx="38" cy="38" r="25"/>
        <circle class="hd-tach-fg" id="hd-t-arc" cx="38" cy="38" r="31"/>
      </svg>
      <div style="flex:1;min-width:0">
        <div class="hd-tach-top">
          <div>
            <div class="hd-tach-speed" id="hd-t-spd">0</div>
            <div class="hd-tach-unit">KM/H · TELEMETRY</div>
          </div>
          <div class="hd-tach-gear" id="hd-t-gear">N</div>
        </div>
      </div>
    </div>
    <div class="hd-tach-bars">
      <div class="hd-shift-leds" id="hd-shift-leds" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="hd-bar-row hd-bar-rpm"><span>RPM</span><i><b id="hd-t-rpm"></b></i></div>
      <div class="hd-bar-row hd-bar-nos"><span>NOS</span><i><b id="hd-t-nos"></b></i></div>
    </div>
  `;
  document.body.appendChild(tach);

  // ---- 2. 4-Corner Brake Telemetry ----
  const brakeBox = document.createElement('div');
  brakeBox.id = 'hd-brake-telemetry';
  brakeBox.innerHTML = `
    <div class="hd-bt-head"><span>BRAKE TEMP / STATUS</span><span id="hd-bt-tire">TYRE 24°C</span></div>
    <div class="hd-bt-grid">
      <div class="hd-bt-cell" id="hd-bt-fl"><span>FL</span><b>24°C</b></div>
      <div class="hd-bt-cell" id="hd-bt-fr"><span>FR</span><b>24°C</b></div>
      <div class="hd-bt-cell" id="hd-bt-rl"><span>RL</span><b>24°C</b></div>
      <div class="hd-bt-cell" id="hd-bt-rr"><span>RR</span><b>24°C</b></div>
    </div>
  `;
  document.body.appendChild(brakeBox);

  // ---- 3. Drift Angle & Score Banner + Live Race Telemetry Pill ----
  const driftBanner = document.createElement('div');
  driftBanner.id = 'hd-drift-banner';
  driftBanner.textContent = 'DRIFT · 0°';
  document.body.appendChild(driftBanner);

  const racePill = document.createElement('div');
  racePill.id = 'hd-race-pill';
  racePill.innerHTML = `<b id="hd-rp-pos">P1 / 12</b><span>·</span><span id="hd-rp-mode">CIRCUIT</span><span id="hd-rp-apex"></span><span id="hd-rp-drift"></span><span>·</span><span id="hd-rp-cam">LOW CHASE</span>`;
  document.body.appendChild(racePill);

  const mobFault = document.createElement('div');
  mobFault.id = 'hd-mobile-fault';
  mobFault.hidden = true;
  document.body.appendChild(mobFault);

  // Subtle GPU speed-sense vignette overlay (zero per-frame alloc, skipped on reduced motion)
  const speedVignette = document.createElement('div');
  speedVignette.id = 'hd-speed-vignette';
  speedVignette.setAttribute('aria-hidden', 'true');
  document.body.appendChild(speedVignette);

  // ---- 4. Garage Camera Presets, Persistent Paint & Live Engine Rev ----
  const garageEl = $('garage');
  function syncPaintRows() {
    const current = window.HD_GARAGE_PAINT?.getCurrent?.() || null;
    if (garageEl) {
      if (current) garageEl.style.setProperty('--hd-garage-tint', current);
      else garageEl.style.removeProperty('--hd-garage-tint');
    }
    document.querySelectorAll('#garage .hd-paint-row').forEach(row => {
      row.querySelectorAll('.hd-swatch[data-hex]').forEach(x => {
        const on = !!current && String(x.dataset.hex).toLowerCase() === current.toLowerCase();
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', String(on));
      });
      const reset = row.querySelector('[data-factory]');
      if (reset) {
        const on = !current;
        reset.classList.toggle('on', on);
        reset.setAttribute('aria-pressed', String(on));
      }
    });
  }
  window.addEventListener('hd:car-change', syncPaintRows);

  function enhanceGarage() {
    if (!garageEl || garageEl.hidden) return;
    const stage = garageEl.querySelector('.garage-stage');
    const filters = garageEl.querySelector('.hd-garage-filters');
    if (filters) {
      filters.setAttribute('role', 'group');
      filters.querySelectorAll('[data-filter]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.classList.contains('on')));
      });
    }
    if (!stage || garageEl.querySelector('.hd-garage-tools')) return;

    const tools = document.createElement('div');
    tools.className = 'hd-garage-tools';
    tools.innerHTML = `
      <button type="button" class="on" data-gcam="hero" aria-pressed="true">3/4 HERO</button>
      <button type="button" class="gcam" data-gcam="brake" aria-pressed="false">FL BRAKE</button>
      <button type="button" class="gcam" data-gcam="rear" aria-pressed="false">REAR AERO</button>
      <button type="button" class="rev" data-grev="1">REV ENGINE</button>
    `;
    stage.parentNode.insertBefore(tools, stage);

    const paintRow = document.createElement('div');
    paintRow.className = 'hd-paint-row';
    const swatches = [
      ['FACTORY TEAL', '#0e6d74'],
      ['SIGNAL RED', '#d7261e'],
      ['STEALTH GRAPHITE', '#1c232b'],
      ['SOLAR AMBER', '#e88b28'],
      ['ALPINE WHITE', '#e8edf2'],
      ['COBALT BLUE', '#1d4ed8']
    ];
    paintRow.innerHTML = `<span>PAINT FINISH</span>` + swatches.map(([lbl, hex]) => `<button type="button" class="hd-swatch" title="${lbl}" aria-label="${lbl}" aria-pressed="false" data-hex="${hex}" style="background:${hex}"></button>`).join('') + `<button type="button" class="hd-swatch hd-swatch-reset" title="FACTORY PAINT" aria-label="FACTORY PAINT" aria-pressed="false" data-factory="1">↺</button>`;
    stage.parentNode.insertBefore(paintRow, stage);

    // Garage lighting & surface condition preview strip (V13/V21/V22 lesson)
    const condRow = document.createElement('div');
    condRow.className = 'hd-garage-cond';
    condRow.setAttribute('role', 'group');
    condRow.setAttribute('aria-label', 'Garage lighting and weather');
    condRow.innerHTML = `<span>CONDITIONS</span>` + [
      ['DUSK', 'dusk'],
      ['DAY', 'day'],
      ['AFTER RAIN', 'rain'],
      ['NIGHT', 'night'],
      ['STORM', 'storm']
    ].map(([lbl, id], i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-gcond="${id}" aria-pressed="${i === 0}">${lbl}</button>`).join('');
    stage.parentNode.insertBefore(condRow, stage);
    condRow.addEventListener('click', e => {
      const b = e.target.closest('[data-gcond]');
      if (!b) return;
      const mode = b.dataset.gcond;
      condRow.querySelectorAll('[data-gcond]').forEach(x => {
        const on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', String(on));
      });
      try {
        if (typeof window.HD_WEATHER === 'function') {
          if (mode === 'storm') { window.HD_WEATHER(0, 1, false); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = 1; }
          else if (mode === 'rain') { window.HD_WEATHER(1, 0.14, false); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = 0.88; }
          else if (mode === 'day') { window.HD_WEATHER(1, 0, false); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = 0; }
          else if (mode === 'night') { window.HD_WEATHER(2, 0, false); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = 0.12; }
          else { window.HD_WEATHER(0, 0, false); if (typeof fog !== 'undefined' && fog.uniforms?.wet) fog.uniforms.wet.value = 0; }
        }
      } catch (_) {}
    });

    syncPaintRows();

    paintRow.addEventListener('click', e => {
      const btn = e.target.closest('.hd-swatch');
      if (!btn) return;
      try {
        if (btn.dataset.factory) {
          if (window.HD_GARAGE_PAINT?.clear) window.HD_GARAGE_PAINT.clear();
        } else if (btn.dataset.hex) {
          if (window.HD_GARAGE_PAINT?.set) window.HD_GARAGE_PAINT.set(btn.dataset.hex);
          else if (typeof paint !== 'undefined') {
            paint.color.set(btn.dataset.hex).convertSRGBToLinear();
            paint.needsUpdate = true;
          }
        }
      } catch (_) {}
      syncPaintRows();
    });

    tools.querySelectorAll('[data-gcam]').forEach(b => {
      b.addEventListener('click', () => {
        tools.querySelectorAll('[data-gcam]').forEach(x => {
          x.classList.remove('on');
          x.setAttribute('aria-pressed', 'false');
        });
        b.classList.add('on');
        b.setAttribute('aria-pressed', 'true');
        if (window.HD_GARAGE_CAM) {
          window.HD_GARAGE_CAM(b.dataset.gcam || 'hero');
        }
      });
    });

    const revBtn = tools.querySelector('[data-grev]');
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        if (window.HD_AUDIO?.rev) {
          window.HD_AUDIO.rev();
        } else if (window.HD_AUDIO) {
          window.HD_AUDIO.start();
          window.HD_AUDIO.pause(false);
        }
      });
    }
  }

  if (garageEl) {
    new MutationObserver(() => enhanceGarage()).observe(garageEl, { attributes: true, childList: true });
  }

  // ---- 5. Per-Frame Telemetry Update (cached DOM refs + dirty checks) ----
  const elSpd = $('hd-t-spd'), elGear = $('hd-t-gear'), elRpm = $('hd-t-rpm'), elArc = $('hd-t-arc'), elNos = $('hd-t-nos');
  const shiftLeds = Array.from(document.querySelectorAll('#hd-shift-leds i'));
  const elTire = $('hd-bt-tire'), elRpPos = $('hd-rp-pos'), elRpMode = $('hd-rp-mode'), elRpCam = $('hd-rp-cam'), elRpDrift = $('hd-rp-drift'), elRpApex = $('hd-rp-apex');
  const btCells = ['fl', 'fr', 'rl', 'rr'].map(k => {
    const el = $('hd-bt-' + k);
    return { el, b: el ? el.querySelector('b') : null, lastTxt: '', lastCls: '' };
  });
  const _camNames = ['LOW CHASE', 'FAR CHASE', 'HOOD CAM', 'ROOF CAM'];
  const _last = { overlay: null, freeRoam: null, pos: '', mode: '', cam: '', drift: '', apex: '', kmh: -1, gear: '', rpm: '', nos: '', tire: '', redline: null, dBanner: '', dOn: false, mfTxt: '', mfCls: '', mfHidden: true, ledLit: -1, spdTier: 0 };

  const prevExtras = window.extras;
  window.extras = function () {
    if (typeof prevExtras === 'function') prevExtras();

    const inOverlay = document.body.classList.contains('hd-in-menu') || document.body.classList.contains('hd-in-cutscene');
    const inFreeRoam = document.body.classList.contains('hd-free-roam');
    if (_last.overlay !== inOverlay || _last.freeRoam !== inFreeRoam) {
      _last.overlay = inOverlay;
      _last.freeRoam = inFreeRoam;
      const disp = inOverlay ? 'none' : '';
      tach.style.display = disp;
      brakeBox.style.display = disp;
      racePill.style.display = (inOverlay || inFreeRoam) ? 'none' : '';
    }

    // Update Race Telemetry Pill
    if (!inOverlay) {
      const totalCars = typeof rivals !== 'undefined' ? rivals.length + 1 : 12;
      const pNow = typeof place !== 'undefined' ? place : 1;
      const posTxt = `P${pNow} / ${totalCars}`;
      if (posTxt !== _last.pos && elRpPos) { _last.pos = posTxt; elRpPos.textContent = posTxt; }

      const runNow = (typeof mine !== 'undefined' && typeof begin !== 'undefined') ? (mine - begin) : 0;
      const rm = typeof raceMode !== 'undefined' ? raceMode : 'circuit';
      const wlIdx = typeof campaignMission !== 'undefined' ? campaignMission : -1;
      const wlM = window.HD_STORY_MODE && wlIdx >= 0 ? window.HD_WATERLINE?.missions?.[wlIdx] : null;
      const maxLaps = wlM ? (wlM.laps || (typeof missionLaps !== 'undefined' ? missionLaps : 1)) : 3;
      const lapNow = Math.min(maxLaps, Math.max(1, 1 + (runNow / 600 | 0)));
      const dc = typeof window.HD_RACE?.getDriftCombo === 'function' ? window.HD_RACE.getDriftCombo() : null;
      const driftMult = dc && dc.active && dc.multiplier > 1 ? dc.multiplier : 1;
      const comboTag = driftMult > 1 ? ` x${driftMult}` : '';
      const modeTxt = wlM ? `${wlM.id} · ${wlM.title.toUpperCase()}` : (rm === 'circuit' ? `LAP ${lapNow} / ${maxLaps}` : rm === 'time' ? 'TIME ATTACK' : `DRIFT ${typeof drift !== 'undefined' ? (drift | 0) : 0} PTS${comboTag}`);
      if (modeTxt !== _last.mode && elRpMode) { _last.mode = modeTxt; elRpMode.textContent = modeTxt; }

      const camTxt = _camNames[typeof view !== 'undefined' ? view : 0] || 'LOW CHASE';
      if (camTxt !== _last.cam && elRpCam) { _last.cam = camTxt; elRpCam.textContent = camTxt; }

      const dScore = typeof drift !== 'undefined' ? Math.round(drift) : 0;
      const driftTxt = dScore > 0 && !(rm === 'drift' && !wlM) ? `· ${dScore} PTS${comboTag}` : '';
      if (driftTxt !== _last.drift && elRpDrift) { _last.drift = driftTxt; elRpDrift.textContent = driftTxt; }

      if (elRpApex && typeof pts !== 'undefined' && typeof mine !== 'undefined') {
        const i0 = ((mine | 0) % 600 + 600) % 600;
        const p0 = pts[i0], p1 = pts[(i0 + 6) % 600], p2 = pts[(i0 + 14) % 600];
        let apexTxt = '';
        if (p0 && p1 && p2) {
          const a1 = Math.atan2(p1.x - p0.x, p1.z - p0.z);
          const a2 = Math.atan2(p2.x - p1.x, p2.z - p1.z);
          let da = a2 - a1;
          while (da > Math.PI) da -= Math.PI * 2;
          while (da < -Math.PI) da += Math.PI * 2;
          const absD = Math.abs(da);
          apexTxt = absD > 0.55 ? (da > 0 ? '· ↺ HAIRPIN' : '· ↻ HAIRPIN') : absD > 0.28 ? (da > 0 ? '· ↰ TURN' : '· ↱ TURN') : '';
        }
        if (apexTxt !== _last.apex) { _last.apex = apexTxt; elRpApex.textContent = apexTxt; }
      }
    }

    if (typeof vel === 'undefined' || typeof yaw === 'undefined') return;
    const fwX = Math.sin(yaw), fwZ = Math.cos(yaw);
    const sv = vel.x * fwX + vel.z * fwZ;
    const lv = Math.abs(vel.x * fwZ - vel.z * fwX);
    const kmh = Math.round(Math.hypot(vel.x, vel.z) * 3.6);

    const absS = Math.abs(sv);
    const gearIdx = absS < 1.2 ? 0 : Math.min(6, Math.floor(absS / 15) + 1);
    const gearSpan = gearIdx === 0 ? 0 : (absS - (gearIdx - 1) * 15) / 15;
    const rpmPct = gearIdx === 0 ? (typeof K !== 'undefined' && K.w ? 45 : 14) : clamp(22 + gearSpan * 76, 18, 99);
    const rpmStr = rpmPct.toFixed(0);
    const gearStr = sv < -1 ? 'R' : gearIdx === 0 ? 'N' : String(gearIdx);
    const isRed = rpmPct > 86 && gearIdx > 0;
    const nosStr = (typeof nitro !== 'undefined' ? clamp(nitro * 100, 0, 100) : 100).toFixed(0);

    if (kmh !== _last.kmh && elSpd) { _last.kmh = kmh; elSpd.textContent = kmh; }
    if (gearStr !== _last.gear && elGear) { _last.gear = gearStr; elGear.textContent = gearStr; }
    if (rpmStr !== _last.rpm) {
      _last.rpm = rpmStr;
      if (elRpm) elRpm.style.width = `${rpmStr}%`;
      if (elArc) elArc.style.strokeDasharray = `${(rpmPct / 100 * 176).toFixed(1)} 220`;
    }
    if (isRed !== _last.redline && elGear) { _last.redline = isRed; elGear.classList.toggle('redline', isRed); }
    if (nosStr !== _last.nos && elNos) { _last.nos = nosStr; elNos.style.width = `${nosStr}%`; }

    // 6-segment peripheral LED shift light strip
    const ledLit = gearIdx === 0 ? 0 : Math.min(6, Math.max(0, Math.floor((rpmPct - 35) / 10)));
    if (ledLit !== _last.ledLit && shiftLeds.length) {
      _last.ledLit = ledLit;
      for (let i = 0; i < shiftLeds.length; i++) {
        const cls = i < ledLit ? (i >= 4 ? 'on red' : i >= 2 ? 'on amb' : 'on') : '';
        if (shiftLeds[i].className !== cls) shiftLeds[i].className = cls;
      }
    }

    // Subtle speed-sense vignette (high speed / nitro boost)
    const boostOn = typeof K !== 'undefined' && !!K.shift && !!K.w && kmh > 100;
    const spdTier = inOverlay ? 0 : boostOn ? 2 : kmh > 180 ? 1 : 0;
    if (spdTier !== _last.spdTier) {
      _last.spdTier = spdTier;
      speedVignette.className = spdTier === 2 ? 'boost' : spdTier === 1 ? 'fast' : '';
    }

    // Real 4-wheel brake thermal telemetry
    const tTemp = Math.round(typeof tireTemp !== 'undefined' ? tireTemp : 24);
    const tireTxt = `TYRE ${tTemp}°C`;
    if (tireTxt !== _last.tire && elTire) { _last.tire = tireTxt; elTire.textContent = tireTxt; }

    const has4W = typeof brakes !== 'undefined';
    const fault = typeof frontLeftBrakeFailed !== 'undefined' && frontLeftBrakeFailed;
    const temps = [
      has4W ? Math.round(brakes.fl.temp) : 24,
      has4W ? Math.round(brakes.fr.temp) : 24,
      has4W ? Math.round(brakes.rl.temp) : 24,
      has4W ? Math.round(brakes.rr.temp) : 24
    ];
    for (let i = 0; i < 4; i++) {
      const c = btCells[i], val = temps[i], isF = i === 0 && fault;
      if (!c.el || !c.b) continue;
      const txt = isF ? `FAULT ${val}°C` : `${val}°C`;
      const cls = 'hd-bt-cell' + (isF ? ' fault' : val > 420 ? ' warn' : '');
      if (txt !== c.lastTxt) { c.lastTxt = txt; c.b.textContent = txt; }
      if (cls !== c.lastCls) { c.lastCls = cls; c.el.className = cls; }
    }

    // Mobile brake fault/overheat indicator
    const maxB = Math.max(temps[0], temps[1], temps[2], temps[3]);
    const showMf = !inOverlay && (fault || maxB > 450);
    if (showMf !== !_last.mfHidden) { _last.mfHidden = !showMf; mobFault.hidden = !showMf; }
    if (showMf) {
      const mfTxt = fault ? `FL BRAKE FAULT · ${temps[0]}°C` : `BRAKE TEMP HIGH · ${maxB}°C`;
      const mfCls = fault ? 'fault' : 'warn';
      if (mfTxt !== _last.mfTxt) { _last.mfTxt = mfTxt; mobFault.textContent = mfTxt; }
      if (mfCls !== _last.mfCls) { _last.mfCls = mfCls; mobFault.className = mfCls; }
    }

    const angle = Math.round(Math.atan2(lv, Math.max(1, Math.abs(sv))) * (180 / Math.PI));
    const isDrifting = !inOverlay && absS > 10 && lv > 3.5 && angle > 8;
    if (isDrifting !== _last.dOn) { _last.dOn = isDrifting; driftBanner.classList.toggle('on', isDrifting); }
    if (isDrifting) {
      const dc = typeof window.HD_RACE?.getDriftCombo === 'function' ? window.HD_RACE.getDriftCombo() : null;
      const combo = dc && dc.active && dc.multiplier > 1 ? `  ·  x${dc.multiplier} COMBO` : '';
      const dTxt = `${angle}° DRIFT  ·  ${typeof drift !== 'undefined' ? Math.round(drift) : 0} PTS${combo}`;
      if (dTxt !== _last.dBanner) { _last.dBanner = dTxt; driftBanner.textContent = dTxt; }
    }
  };
})();
