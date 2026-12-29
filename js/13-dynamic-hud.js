// ---- v1.15.0 Dynamic SVG Radial Tachometer, 4-Corner Brake Telemetry, Drift Banner & Garage Inspector ----
(()=>{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---- 1. Radial SVG Tachometer & Boost HUD ----
  const tach = document.createElement('div');
  tach.id = 'hd-hud-tach';
  tach.innerHTML = `
    <div class="hd-tach-arc-wrap">
      <svg class="hd-tach-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="hdRpmGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="65%" stop-color="#f3b56c"/>
            <stop offset="100%" stop-color="#ef4444"/>
          </linearGradient>
        </defs>
        <circle class="hd-tach-bg" cx="32" cy="32" r="26"/>
        <circle class="hd-tach-fg" id="hd-t-arc" cx="32" cy="32" r="26"/>
      </svg>
      <div style="flex:1">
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

  // ---- 4. Garage Camera Presets & Live Engine Rev ----
  const garageEl = $('garage');
  function enhanceGarage() {
    if (!garageEl || garageEl.hidden) return;
    const stage = garageEl.querySelector('.garage-stage');
    if (!stage || garageEl.querySelector('.hd-garage-tools')) return;

    const tools = document.createElement('div');
    tools.className = 'hd-garage-tools';
    tools.innerHTML = `
      <button type="button" class="on" data-gcam="hero">3/4 HERO</button>
      <button type="button" class="gcam" data-gcam="brake">FL BRAKE</button>
      <button type="button" class="gcam" data-gcam="rear">REAR AERO</button>
      <button type="button" class="gcam" data-gstudio="1">R3F STUDIO</button>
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
    paintRow.innerHTML = `<span>PAINT FINISH</span>` + swatches.map(([lbl, hex]) => `<button type="button" class="hd-swatch" title="${lbl}" data-hex="${hex}" style="background:${hex}"></button>`).join('');
    stage.parentNode.insertBefore(paintRow, stage);

    paintRow.querySelectorAll('.hd-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        paintRow.querySelectorAll('.hd-swatch').forEach(x => x.classList.remove('on'));
        sw.classList.add('on');
        try {
          if (typeof paint !== 'undefined') {
            paint.color.set(sw.dataset.hex).convertSRGBToLinear();
            paint.needsUpdate = true;
            window.dispatchEvent(new CustomEvent('hd:car-change', { detail: window.CAR }));
          }
        } catch (_) {}
      });
    });

    tools.querySelector('[data-gstudio]')?.addEventListener('click', () => {
      window.HD_SHOWCASE?.open();
    });
    tools.querySelectorAll('[data-gcam]').forEach(b => {
      b.addEventListener('click', () => {
        tools.querySelectorAll('[data-gcam]').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        if (window.HD_CINEMATICS) {
          const map = { hero: 'hero', brake: 'bracket', rear: 'chase' };
          window.HD_CINEMATICS.setCamPreset(map[b.dataset.gcam] || 'hero');
        }
      });
    });

    const revBtn = tools.querySelector('[data-grev]');
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        if (window.HD_AUDIO) {
          window.HD_AUDIO.start();
          window.HD_AUDIO.pause(false);
          let t = 0;
          const iv = setInterval(() => {
            t += 0.05;
            const rpmSim = t < 0.45 ? t * 140 : Math.max(0, (1 - t) * 110);
            window.HD_AUDIO.update({ speed: rpmSim, throttle: t < 0.45 ? 1 : 0, slip: 0, steer: 0 });
            if (t >= 1.0) clearInterval(iv);
          }, 40);
        }
      });
    }
  }

  if (garageEl) {
    new MutationObserver(() => enhanceGarage()).observe(garageEl, { attributes: true, childList: true });
  }

  // ---- 5. Per-Frame Telemetry Update ----
  const prevExtras = window.extras;
  window.extras = function () {
    if (typeof prevExtras === 'function') prevExtras();

    const inOverlay = document.body.classList.contains('hd-in-menu') || document.body.classList.contains('hd-in-cutscene');
    tach.style.display = inOverlay ? 'none' : '';
    brakeBox.style.display = inOverlay ? 'none' : '';
    racePill.style.display = inOverlay ? 'none' : '';

    // Update Race Telemetry Pill
    if (!inOverlay) {
      const totalCars = typeof rivals !== 'undefined' ? rivals.length + 1 : 12;
      const pNow = typeof place !== 'undefined' ? place : 1;
      $('hd-rp-pos').textContent = `P${pNow} / ${totalCars}`;
      const runNow = (typeof mine !== 'undefined' && typeof begin !== 'undefined') ? (mine - begin) : 0;
      const lapNow = Math.min(3, Math.max(1, 1 + (runNow / 600 | 0)));
      const rm = typeof raceMode !== 'undefined' ? raceMode : 'circuit';
      const wlIdx = typeof campaignMission !== 'undefined' ? campaignMission : -1;
      const wlM = window.HD_STORY_MODE && wlIdx >= 0 ? window.HD_WATERLINE?.missions?.[wlIdx] : null;
      $('hd-rp-mode').textContent = wlM ? `${wlM.id} · ${wlM.title.toUpperCase()}` : (rm === 'circuit' ? `LAP ${lapNow} / 3` : rm === 'time' ? 'TIME ATTACK' : `DRIFT ${typeof drift !== 'undefined' ? (drift | 0) : 0} PTS`);
      const camNames = ['LOW CHASE', 'FAR CHASE', 'HOOD CAM', 'ROOF CAM'];
      $('hd-rp-cam').textContent = camNames[typeof view !== 'undefined' ? view : 0] || 'LOW CHASE';
      const dScore = typeof drift !== 'undefined' ? Math.round(drift) : 0;
      $('hd-rp-drift').textContent = dScore > 0 ? `· ${dScore} PTS` : '';
      const apexEl = $('hd-rp-apex');
      if (apexEl && typeof pts !== 'undefined' && typeof mine !== 'undefined') {
        const i0 = ((mine | 0) % 600 + 600) % 600;
        const p0 = pts[i0], p1 = pts[(i0 + 6) % 600], p2 = pts[(i0 + 14) % 600];
        if (p0 && p1 && p2) {
          const a1 = Math.atan2(p1.x - p0.x, p1.z - p0.z);
          const a2 = Math.atan2(p2.x - p1.x, p2.z - p1.z);
          let da = a2 - a1;
          while (da > Math.PI) da -= Math.PI * 2;
          while (da < -Math.PI) da += Math.PI * 2;
          const absD = Math.abs(da);
          apexEl.textContent = absD > 0.55 ? (da > 0 ? '· ↺ HAIRPIN' : '· ↻ HAIRPIN') : absD > 0.28 ? (da > 0 ? '· ↰ TURN' : '· ↱ TURN') : '';
        }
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

    $('hd-t-spd').textContent = kmh;
    $('hd-t-gear').textContent = sv < -1 ? 'R' : gearIdx === 0 ? 'N' : String(gearIdx);
    $('hd-t-rpm').style.width = `${rpmPct.toFixed(0)}%`;
    const arcEl = $('hd-t-arc');
    if (arcEl) arcEl.style.strokeDasharray = `${(rpmPct / 100 * 148).toFixed(1)} 200`;
    const nosPct = typeof nitro !== 'undefined' ? clamp(nitro * 100, 0, 100) : 100;
    $('hd-t-nos').style.width = `${nosPct.toFixed(0)}%`;

    // Real 4-wheel brake thermal telemetry
    const tTemp = typeof tireTemp !== 'undefined' ? tireTemp : 24;
    $('hd-bt-tire').textContent = `TYRE ${Math.round(tTemp)}°C`;

    const has4W = typeof brakes !== 'undefined';
    const fault = typeof frontLeftBrakeFailed !== 'undefined' && frontLeftBrakeFailed;
    const flTemp = has4W ? Math.round(brakes.fl.temp) : 24;
    const frTemp = has4W ? Math.round(brakes.fr.temp) : 24;
    const rlTemp = has4W ? Math.round(brakes.rl.temp) : 24;
    const rrTemp = has4W ? Math.round(brakes.rr.temp) : 24;

    const setCell = (id, val, isFault) => {
      const el = $(id);
      if (!el) return;
      el.querySelector('b').textContent = isFault ? `FAULT ${val}°C` : `${val}°C`;
      el.className = 'hd-bt-cell' + (isFault ? ' fault' : val > 420 ? ' warn' : '');
    };
    setCell('hd-bt-fl', flTemp, fault);
    setCell('hd-bt-fr', frTemp, false);
    setCell('hd-bt-rl', rlTemp, false);
    setCell('hd-bt-rr', rrTemp, false);

    // Mobile brake fault/overheat indicator
    const maxB = Math.max(flTemp, frTemp, rlTemp, rrTemp);
    if (!inOverlay && (fault || maxB > 450)) {
      mobFault.hidden = false;
      mobFault.textContent = fault ? `FL BRAKE FAULT · ${flTemp}°C` : `BRAKE TEMP HIGH · ${maxB}°C`;
      mobFault.className = fault ? 'fault' : 'warn';
    } else {
      mobFault.hidden = true;
    }

    const angle = Math.round(Math.atan2(lv, Math.max(1, Math.abs(sv))) * (180 / Math.PI));
    const isDrifting = !inOverlay && absS > 10 && lv > 3.5 && angle > 8;
    if (isDrifting) {
      const score = typeof drift !== 'undefined' ? Math.round(drift) : 0;
      driftBanner.textContent = `${angle}° DRIFT  ·  ${score} PTS`;
      driftBanner.classList.add('on');
    } else {
      driftBanner.classList.remove('on');
    }
  };
})();
