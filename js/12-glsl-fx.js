// ---- v1.15.0 Custom GLSL Shaders, Car Finish Polish, Brake Sparks, Tyre Spray & Lens FX ----
(()=>{
  if (typeof THREE === 'undefined' || typeof scene === 'undefined') return;
  const T = THREE, V = T.Vector3;

  // ---- 0. Car Bodywork Clearcoat, Headlight Beam Smooth Control & Brake/Boost Glow ----
  let underGlow = null, tailGlow = null;
  const _tmpV = new V();
  const reducedMotionMQ = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  try {
    if (typeof paint !== 'undefined' && paint.isMeshPhysicalMaterial) {
      paint.clearcoat = 1.0;
      paint.clearcoatRoughness = 0.06;
      paint.metalness = 0.76;
      paint.roughness = 0.18;
      paint.envMapIntensity = 1.65;
      paint.needsUpdate = true;
    }
    if (typeof car !== 'undefined') {
      underGlow = new T.PointLight(0xff3b1f, 0, 7.5);
      underGlow.position.set(0, 0.35, 0.6);
      car.add(underGlow);

      tailGlow = new T.PointLight(0xff1e1e, 0, 8.5);
      tailGlow.position.set(0, 0.52, -2.55);
      car.add(tailGlow);
    }
  } catch (_) {}

  // ---- 1. Sweeping Volumetric Gantry Searchlights (GLSL Fresnel Falloff) ----
  const beamMat = new T.ShaderMaterial({
    uniforms: {
      time: U.time,
      color: { value: new T.Color(0xff9b54) },
      intensity: { value: 0.38 }
    },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform vec3 color;
      uniform float intensity;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 Vdir = normalize(vViewPos);
        float edge = pow(abs(dot(normalize(vNormalV), Vdir)), 1.6);
        float fadeY = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float pulse = 0.82 + 0.18 * sin(time * 3.1 + vUv.y * 8.0);
        float alpha = edge * fadeY * intensity * pulse;
        gl_FragColor = vec4(color * (1.2 + edge * 0.6), alpha);
      }
    `
  });

  const searchlights = [];
  if (typeof pts !== 'undefined' && pts.length > 15) {
    const startP = pts[10];
    const nextP = pts[11];
    const dir = nextP.clone().sub(startP).normalize();
    const side = new V(dir.z, 0, -dir.x);
    [-9.5, 9.5].forEach((offset, idx) => {
      const cone = new T.Mesh(new T.ConeGeometry(7.5, 58, 28, 1, true), beamMat);
      cone.geometry.translate(0, -29, 0);
      const basePos = startP.clone().addScaledVector(side, offset);
      cone.position.set(basePos.x, basePos.y + 0.4, basePos.z);
      cone.rotation.x = Math.PI;
      scene.add(cone);
      searchlights.push({ mesh: cone, phase: idx * Math.PI });
    });
  }

  // ---- 2. Brake Sparks, Wet Tyre Spray & Ambient Embers Particle System ----
  const SP_COUNT = 220;
  const spGeo = new T.BufferGeometry();
  const spPos = new Float32Array(SP_COUNT * 3).fill(-999);
  const spCol = new Float32Array(SP_COUNT * 3);
  const spBaseCol = new Float32Array(SP_COUNT * 3);
  const spVel = Array.from({ length: SP_COUNT }, () => new V());
  const spLife = new Float32Array(SP_COUNT);
  const spMaxLife = new Float32Array(SP_COUNT).fill(1);
  const spGrav = new Float32Array(SP_COUNT).fill(11.5);
  spGeo.setAttribute('position', new T.BufferAttribute(spPos, 3));
  spGeo.setAttribute('color', new T.BufferAttribute(spCol, 3));
  const spDotCanvas = document.createElement('canvas');
  spDotCanvas.width = spDotCanvas.height = 64;
  const spCtx = spDotCanvas.getContext('2d');
  const spGrad = spCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  spGrad.addColorStop(0, 'rgba(255,255,255,1)');
  spGrad.addColorStop(0.38, 'rgba(255,255,255,0.75)');
  spGrad.addColorStop(1, 'rgba(255,255,255,0)');
  spCtx.fillStyle = spGrad;
  spCtx.fillRect(0, 0, 64, 64);
  const spDotTex = new T.CanvasTexture(spDotCanvas);
  const spMat = new T.PointsMaterial({
    size: 0.3,
    map: spDotTex,
    alphaTest: 0.01,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    blending: T.AdditiveBlending,
    depthWrite: false
  });
  const sparks = new T.Points(spGeo, spMat);
  sparks.frustumCulled = false;
  scene.add(sparks);
  let spIdx = 0;

  function emitSpark(origin, vx, vy, vz, r, g, b, life = 0.55, grav = 11.5) {
    const i = spIdx;
    spIdx = (spIdx + 1) % SP_COUNT;
    spPos[i * 3] = origin.x;
    spPos[i * 3 + 1] = origin.y;
    spPos[i * 3 + 2] = origin.z;
    spVel[i].set(vx, vy, vz);
    spBaseCol[i * 3] = spCol[i * 3] = r;
    spBaseCol[i * 3 + 1] = spCol[i * 3 + 1] = g;
    spBaseCol[i * 3 + 2] = spCol[i * 3 + 2] = b;
    spLife[i] = spMaxLife[i] = life;
    spGrav[i] = grav;
  }

  // ---- 3. Screen-Space Speed Lines & Rain Streaks Canvas Overlay ----
  const fxCanvas = document.createElement('canvas');
  fxCanvas.id = 'hd-fx-canvas';
  fxCanvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;';
  document.body.appendChild(fxCanvas);
  const fxCtx = fxCanvas.getContext('2d');
  const drops = Array.from({ length: 75 }, () => ({
    x: Math.random(), y: Math.random(), len: 18 + Math.random() * 34, spd: 0.8 + Math.random() * 0.9
  }));

  function resizeFx() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    fxCanvas.width = Math.max(1, Math.floor(innerWidth * dpr));
    fxCanvas.height = Math.max(1, Math.floor(innerHeight * dpr));
  }
  resizeFx();
  addEventListener('resize', resizeFx);

  // ---- 4. Live Renderer Perf Telemetry (context loss handled in 01-core.js) ----
  const perfStats = { fps: 0, frameTimeMs: 0, avgFrameMs: 0, worstFrameMs: 0, drawCalls: 0, triangles: 0, geometries: 0, textures: 0, pixelRatio: 1 };
  let perfFrames = 0, perfT0 = performance.now(), perfSumMs = 0, perfMaxMs = 0;
  window.HD_PERF = perfStats;

  // ---- 5. Per-Frame Update Hook ----
  let lastT = performance.now(), lastGear = 0, shiftFlash = 0;
  const prevExtras = window.extras;
  window.extras = function () {
    if (typeof prevExtras === 'function') prevExtras();
    const now = performance.now();
    const rawDtMs = now - lastT;
    const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
    lastT = now;

    perfFrames++;
    if (rawDtMs > 0 && rawDtMs < 1000) {
      perfSumMs += rawDtMs;
      if (rawDtMs > perfMaxMs) perfMaxMs = rawDtMs;
    }
    if (now - perfT0 >= 1000) {
      perfStats.fps = Math.round(perfFrames * 1000 / (now - perfT0));
      perfStats.frameTimeMs = +(1000 / Math.max(1, perfStats.fps)).toFixed(1);
      perfStats.avgFrameMs = +(perfSumMs / Math.max(1, perfFrames)).toFixed(1);
      perfStats.worstFrameMs = +perfMaxMs.toFixed(1);
      if (typeof R !== 'undefined' && R.info) {
        perfStats.drawCalls = window.__HD_SCENE_CALLS || R.info.render.calls;
        perfStats.triangles = window.__HD_SCENE_TRIS || R.info.render.triangles;
        perfStats.geometries = R.info.memory.geometries;
        perfStats.textures = R.info.memory.textures;
        perfStats.pixelRatio = R.getPixelRatio();
      }
      perfFrames = 0;
      perfSumMs = 0;
      perfMaxMs = 0;
      perfT0 = now;
    }

    // Smoothly animate authoritative headlight beam & under-car brake/boost glow
    const rainAmt = typeof skyM !== 'undefined' ? skyM.uniforms.rain.value : 0;
    if (typeof beam !== 'undefined' && beam) {
      const targetBeam = (typeof tod !== 'undefined' && tod === 2) ? 4.4 : (typeof tod !== 'undefined' && tod === 0) ? 1.8 : rainAmt > 0.25 ? 2.1 : 0;
      beam.intensity += (targetBeam - beam.intensity) * 0.12;
    }
    if (underGlow && typeof vel !== 'undefined') {
      const spd = Math.hypot(vel.x, vel.z);
      const braking = typeof K !== 'undefined' && K.s && spd > 4;
      const boosting = typeof K !== 'undefined' && K.shift && K.w;
      const fault = typeof frontLeftBrakeFailed !== 'undefined' && frontLeftBrakeFailed;
      if (fault && braking) { underGlow.color.setHex(0xff2200); underGlow.intensity = 2.6; }
      else if (boosting) { underGlow.color.setHex(0x38bdf8); underGlow.intensity = 1.8; }
      else if (braking) { underGlow.color.setHex(0xff3b1f); underGlow.intensity = 1.3; }
      else { underGlow.intensity *= 0.88; }
      if (tailGlow) {
        if (boosting) { tailGlow.color.setHex(0x22d3ee); tailGlow.intensity = 2.6; }
        else if (braking) { tailGlow.color.setHex(0xff1e1e); tailGlow.intensity = 2.4; }
        else { tailGlow.intensity = (typeof tod !== 'undefined' && tod === 2) ? 0.85 : 0.2; tailGlow.color.setHex(0xff1e1e); }
      }
    }

    // Exhaust upshift backfire flash
    if (typeof vel !== 'undefined' && typeof flames !== 'undefined' && typeof locked !== 'undefined' && !locked) {
      const spd = Math.hypot(vel.x, vel.z);
      const gearNow = spd < 1.2 ? 0 : Math.min(6, Math.floor(spd / 15) + 1);
      if (gearNow > lastGear && spd > 12) shiftFlash = 0.14;
      lastGear = gearNow;
      if (shiftFlash > 0) {
        shiftFlash -= dt;
        for (const f of flames) { f.visible = true; f.scale.z = 0.45 + Math.random() * 0.4; }
      }
    }

    const tSec = now * 0.001;
    const isNightOrDusk = typeof tod !== 'undefined' ? (tod === 2 ? 0.58 : tod === 0 ? 0.36 : 0.08) : 0.34;
    beamMat.uniforms.intensity.value = isNightOrDusk;
    for (const s of searchlights) {
      s.mesh.rotation.z = Math.sin(tSec * 0.55 + s.phase) * 0.42;
      s.mesh.rotation.x = Math.PI + Math.cos(tSec * 0.42 + s.phase) * 0.22;
    }


    if (typeof car !== 'undefined' && typeof vel !== 'undefined') {
      const spd = Math.hypot(vel.x, vel.z);
      const braking = typeof K !== 'undefined' && K.s && spd > 7;
      const fault = typeof frontLeftBrakeFailed !== 'undefined' && frontLeftBrakeFailed;
      if ((fault && braking) || (typeof brakeTemp !== 'undefined' && brakeTemp > 520 && braking)) {
        _tmpV.set(-0.98, 0.28, 1.4).applyMatrix4(car.matrixWorld);
        const count = fault ? 6 : 2;
        for (let n = 0; n < count; n++) {
          emitSpark(
            _tmpV,
            (Math.random() - 0.5) * 6 - vel.x * 0.25,
            1.5 + Math.random() * 4.5,
            (Math.random() - 0.5) * 6 - vel.z * 0.25,
            1.0, 0.35 + Math.random() * 0.45, 0.06,
            0.35 + Math.random() * 0.3,
            12.5
          );
        }
      }

      // Wet tyre spray in rain at speed (lighter arc than sparks)
      if (rainAmt > 0.25 && spd > 14) {
        for (const sx of [-0.95, 0.95]) {
          _tmpV.set(sx, 0.22, -1.45).applyMatrix4(car.matrixWorld);
          emitSpark(
            _tmpV,
            (Math.random() - 0.5) * 2.2 - vel.x * 0.18,
            0.8 + Math.random() * 2.4,
            (Math.random() - 0.5) * 2.2 - vel.z * 0.18,
            0.62, 0.78, 0.92,
            0.32,
            5.2
          );
        }
      }

      // Ambient embers gently rising on dusk/night runs
      if (Math.random() < 0.35) {
        _tmpV.set(
          car.position.x + (Math.random() - 0.5) * 18,
          car.position.y + 0.4 + Math.random() * 4.5,
          car.position.z + (Math.random() - 0.5) * 18
        );
        emitSpark(_tmpV, (Math.random() - 0.5) * 0.8, 0.4 + Math.random() * 0.6, (Math.random() - 0.5) * 0.8, 1.0, 0.68, 0.38, 1.4, -0.35);
      }
    }

    for (let i = 0; i < SP_COUNT; i++) {
      if (spLife[i] <= 0) { spPos[i * 3 + 1] = -999; continue; }
      spLife[i] -= dt;
      const fade = Math.max(0, spLife[i] / spMaxLife[i]);
      spCol[i * 3] = spBaseCol[i * 3] * fade;
      spCol[i * 3 + 1] = spBaseCol[i * 3 + 1] * fade;
      spCol[i * 3 + 2] = spBaseCol[i * 3 + 2] * fade;
      spVel[i].y -= spGrav[i] * dt;
      spPos[i * 3] += spVel[i].x * dt;
      spPos[i * 3 + 1] += spVel[i].y * dt;
      spPos[i * 3 + 2] += spVel[i].z * dt;
    }
    spGeo.attributes.position.needsUpdate = true;
    spGeo.attributes.color.needsUpdate = true;

    if (fxCtx) {
      const w = fxCanvas.width, h = fxCanvas.height;
      fxCtx.clearRect(0, 0, w, h);
      const reduced = (reducedMotionMQ && reducedMotionMQ.matches) || document.body.classList.contains('hd-reduced-motion');
      const kmh = typeof vel !== 'undefined' ? Math.hypot(vel.x, vel.z) * 3.6 : 0;
      const inRace = typeof locked !== 'undefined' && !locked;
      if (!reduced && inRace && kmh > 145) {
        const alpha = Math.min(0.32, (kmh - 145) / 220);
        fxCtx.strokeStyle = `rgba(210, 235, 255, ${alpha.toFixed(3)})`;
        fxCtx.lineWidth = 1.4;
        const cx = w * 0.5, cy = h * 0.5;
        for (let i = 0; i < 24; i++) {
          const ang = (i / 24) * Math.PI * 2 + tSec * 0.7;
          const r0 = Math.min(w, h) * (0.34 + ((i * 17 + Math.floor(tSec * 24)) % 10) * 0.02);
          const r1 = r0 + 55 + (kmh - 145) * 0.6;
          fxCtx.beginPath();
          fxCtx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
          fxCtx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          fxCtx.stroke();
        }
      }

      if (rainAmt > 0.08) {
        fxCtx.strokeStyle = `rgba(185, 215, 240, ${(rainAmt * 0.24).toFixed(3)})`;
        fxCtx.lineWidth = 1.1;
        for (const d of drops) {
          d.y += dt * d.spd * (1.2 + kmh * 0.008);
          d.x -= dt * 0.08;
          if (d.y > 1.05) { d.y = -0.05; d.x = Math.random(); }
          if (d.x < -0.05) d.x = 1.05;
          const px = d.x * w, py = d.y * h;
          fxCtx.beginPath();
          fxCtx.moveTo(px, py);
          fxCtx.lineTo(px - 6, py + d.len);
          fxCtx.stroke();
        }
      }
    }
  };
})();
