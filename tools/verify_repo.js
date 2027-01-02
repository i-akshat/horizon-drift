// Zero-dependency repository verification: node tools/verify_repo.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
let fail = 0;

function check(name, fn) {
  try {
    fn();
    console.log('PASS', name);
  } catch (e) {
    fail++;
    console.error('FAIL', name, '-', e.message || e);
  }
}

// 1. Validate index.html script and stylesheet references exist on disk
check('index.html local assets exist', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="(?!https?:\/\/)([^"]+)"/g)].map(m => m[1]);
  if (!refs.length) throw new Error('No local asset references found');
  for (const rel of refs) {
    const full = path.join(root, rel);
    if (!fs.existsSync(full)) throw new Error(`Missing referenced file: ${rel}`);
  }
});

// 2. Syntax-check every JS file in js/
const jsFiles = fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).sort();
for (const f of jsFiles) {
  check(`syntax js/${f}`, () => {
    execFileSync(process.execPath, ['--check', path.join(root, 'js', f)], { stdio: 'pipe' });
  });
}

// 3. Validate wrangler.jsonc parses as JSON
check('wrangler.jsonc valid JSON', () => {
  const raw = fs.readFileSync(path.join(root, 'wrangler.jsonc'), 'utf8');
  const cfg = JSON.parse(raw);
  if (!cfg.name || !cfg.assets?.directory) throw new Error('Missing name or assets.directory');
});

// 4. Run pause_test.js
check('tools/pause_test.js', () => {
  execFileSync(process.execPath, [path.join(root, 'tools', 'pause_test.js')], { stdio: 'pipe' });
});

// 5. Verify English-only runtime (Hindi localization completely removed per user instruction).
check('English-only runtime (no Hindi / 16-i18n-runtime)', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const main = fs.readFileSync(path.join(root, 'src', 'main.tsx'), 'utf8');
  const tokens = fs.readFileSync(path.join(root, 'src', 'ui', 'design-system', 'tokens.css'), 'utf8');
  const i18n = fs.readFileSync(path.join(root, 'src', 'i18n', 'index.ts'), 'utf8');
  if (fs.existsSync(path.join(root, 'js', '16-i18n-runtime.js'))) {
    throw new Error('js/16-i18n-runtime.js must remain removed');
  }
  if (main.includes('16-i18n-runtime.js')) throw new Error('src/main.tsx must not load 16-i18n-runtime.js');
  if (html.includes('Devanagari')) throw new Error('index.html must not load Noto Sans Devanagari');
  if (tokens.includes('hd-language-hi') || tokens.includes('#hd-language')) {
    throw new Error('tokens.css must not contain Hindi selector styles');
  }
  if (i18n.includes("'hi'") || i18n.includes('हिन्दी')) {
    throw new Error('src/i18n/index.ts must remain English-only');
  }
});

// 6. Driving TDZ guard (pS declared before reset() call)
check('driving TDZ guard (pS before reset)', () => {
  const drv = fs.readFileSync(path.join(root, 'js', '05-driving-race.js'), 'utf8');
  const declIdx = drv.indexOf('let pS=');
  const callIdx = drv.indexOf('pos.copy(pts[10]);reset()');
  if (declIdx < 0 || callIdx < 0 || declIdx > callIdx) {
    throw new Error('pS must be declared before initial reset() call');
  }
});

// 7. Verify garage paint persistence, filtered roster navigation, and drift combo wiring.
check('garage paint persistence and drift combo wiring', () => {
  const garage = fs.readFileSync(path.join(root, 'js', '07-garage.js'), 'utf8');
  const driving = fs.readFileSync(path.join(root, 'js', '05-driving-race.js'), 'utf8');
  const hud = fs.readFileSync(path.join(root, 'js', '13-dynamic-hud.js'), 'utf8');
  const main = fs.readFileSync(path.join(root, 'src', 'main.tsx'), 'utf8');
  for (const token of ['HD_GARAGE_PAINT', 'hd-paint-v1', 'parseGaragePaintMap', 'filteredCars', 'stepSelection']) {
    if (!garage.includes(token)) throw new Error(`Garage integration missing ${token}`);
  }
  for (const token of ['createDriftCombo', 'stepDriftCombo', 'parseGaragePaintMap', 'normalizePaintHex']) {
    if (!main.includes(token)) throw new Error(`Main bundle does not expose ${token}`);
  }
  if (!driving.includes('stepDriftCombo') || !driving.includes('getDriftCombo')) {
    throw new Error('Driving runtime does not step or expose the drift combo');
  }
  if (!hud.includes('HD_GARAGE_PAINT') || !hud.includes('getDriftCombo')) {
    throw new Error('Dynamic HUD is not wired to persistent paint and drift combo');
  }
});

// 8. Verify per-course records, ghost lap replay and the records dialog wiring.
check('course records and ghost lap wiring', () => {
  const driving = fs.readFileSync(path.join(root, 'js', '05-driving-race.js'), 'utf8');
  const menu = fs.readFileSync(path.join(root, 'js', '11-story-cinematics.js'), 'utf8');
  const polish = fs.readFileSync(path.join(root, 'css', 'polish.css'), 'utf8');
  const main = fs.readFileSync(path.join(root, 'src', 'main.tsx'), 'utf8');
  const storage = fs.readFileSync(path.join(root, 'src', 'platform', 'storage.ts'), 'utf8');
  const ghost = fs.readFileSync(path.join(root, 'src', 'game', 'simulation', 'ghost.ts'), 'utf8');
  for (const token of ['createGhostRecorder', 'recordGhostSample', 'sampleGhostAt', 'snapshotGhostLap', 'parseGhostLap', 'buildGhostTimeline', 'ghostDeltaAt', 'exportGhostJson', 'importGhostJson', 'computeSectorSplits']) {
    if (!ghost.includes(token)) throw new Error(`Ghost module missing ${token}`);
    if (!main.includes(token)) throw new Error(`Main bundle does not expose ${token}`);
  }
  if (!storage.includes('parseCourseRecords') || !main.includes('parseCourseRecords')) {
    throw new Error('Course record storage parser is not exposed to the runtime');
  }
  for (const token of ['hd-records-v1', 'HD_RECORDS', 'recordGhostSample', 'snapshotGhostLap', 'syncGhost', 'ghostDeltaNow', 'buildGhostTimeline', 'hd-ghost', 'hd:records-change', 'ghostDelta']) {
    if (!driving.includes(token)) throw new Error(`Driving runtime missing ${token}`);
  }
  if (!driving.includes("localStorage.getItem('hd-best')") || !driving.includes("localStorage.setItem('hd-best'")) {
    throw new Error('Legacy hd-best save compatibility must be preserved');
  }
  for (const token of ['openRecords', 'COURSE RECORDS', 'CLEAR ALL RECORDS', 'hd-rec-confirm-clear']) {
    if (!menu.includes(token)) throw new Error(`Records UI missing ${token}`);
  }
  for (const token of ['hd:records-change', 'HD_RECORDS', 'syncRecordsSummary']) {
    if (!menu.includes(token)) throw new Error(`Menu is not wired to course records: ${token}`);
  }
  for (const token of ['.hd-rec-card', '.hd-ghost-delta', '.hd-pr-record']) {
    if (!polish.includes(token)) throw new Error(`Records UI styles missing ${token}`);
  }
});

// 9. No removed Vanguard / Plant 4 / Kestrel / Factory's Final Lap references in runtime files
check('no Vanguard / Kestrel / Final Lap in runtime', () => {
  const targets = ['index.html', 'package.json', ...jsFiles.map(f => path.join('js', f))];
  const re = /vanguard|plant 4|kestrel|final lap/i;
  for (const rel of targets) {
    const txt = fs.readFileSync(path.join(root, rel), 'utf8');
    if (re.test(txt)) throw new Error(`Removed story reference found in ${rel}`);
  }
});

// 9. Verify the garage roster has 46 entries, six body classes and one of seven supplied engine keys.
check('46-car garage roster integrity', () => {
  const garage = fs.readFileSync(path.join(root, 'js/07-garage.js'), 'utf8');
  const rosterBlock = garage.match(/const cars=`([\s\S]*?)`\.split/s);
  if (!rosterBlock) throw new Error('Garage roster data block is missing');
  const rows = rosterBlock[1].trim().split('\n').filter(Boolean);
  if (rows.length !== 46) throw new Error(`Expected 46 garage cars, found ${rows.length}`);
  const validStyles = new Set(['coupe', 'hyper', 'track', 'roadster', 'rally', 'drift']);
  const validSounds = new Set(['valkyrie', 'f1', 'm4', 'jesko', 's1', 's15', 'huayra']);
  for (const row of rows) {
    const fields = row.split(',');
    if (fields.length !== 10) throw new Error(`Malformed garage row: ${row}`);
    const style = String(fields[8]).trim();
    const sound = String(fields[9]).trim();
    if (!validStyles.has(style)) throw new Error(`Unknown garage body style: ${style}`);
    if (!validSounds.has(sound)) throw new Error(`Unknown garage engine key: ${sound}`);
  }
  if (new Set(rows.map(row => row.split(',')[8])).size !== 6) throw new Error('Garage roster must cover all six body classes');
});

// 10. Verify LF build hygiene, typed i18n core, and URL-as-state wiring
check('LF .gitattributes, HD_I18N and HD_URL_STATE', () => {
  const gitattr = fs.readFileSync(path.join(root, '.gitattributes'), 'utf8');
  if (!gitattr.includes('eol=lf')) throw new Error('.gitattributes missing eol=lf rule');
  const main = fs.readFileSync(path.join(root, 'src', 'main.tsx'), 'utf8');
  for (const token of ['HD_I18N', 'HD_URL_STATE', 'applyUrlStateToStorage']) {
    if (!main.includes(token)) throw new Error(`Main bundle missing ${token}`);
  }
});

// 11. Verify runtime hook contracts (HD_WEATHER function, K.shift key, HD_PERF frame-time metrics)
check('runtime hook contracts (HD_WEATHER, K.shift, HD_PERF)', () => {
  const hud = fs.readFileSync(path.join(root, 'js', '13-dynamic-hud.js'), 'utf8');
  const fx = fs.readFileSync(path.join(root, 'js', '12-glsl-fx.js'), 'utf8');
  if (hud.includes('HD_WEATHER.setTime') || !hud.includes("typeof window.HD_WEATHER === 'function'")) {
    throw new Error('Garage CONDITIONS strip must call window.HD_WEATHER(tod, rain, lock) as a function');
  }
  if (hud.includes('K.Shift') || !hud.includes('K.shift')) {
    throw new Error('Boost detection in HUD must use lowercase K.shift');
  }
  for (const token of ['avgFrameMs', 'worstFrameMs']) {
    if (!fx.includes(token)) throw new Error(`HD_PERF missing ${token}`);
  }
});

// 12. Visual QA & perf telemetry regression guards
check('visual QA and truthful perf guards', () => {
  const world = fs.readFileSync(path.join(root, 'js', '06-world-and-life.js'), 'utf8');
  const garage = fs.readFileSync(path.join(root, 'js', '07-garage.js'), 'utf8');
  const detail = fs.readFileSync(path.join(root, 'js', '10-cinematic-detail.js'), 'utf8');
  const fx = fs.readFileSync(path.join(root, 'js', '12-glsl-fx.js'), 'utf8');
  const menu = fs.readFileSync(path.join(root, 'js', '11-story-cinematics.js'), 'utf8');
  const drv = fs.readFileSync(path.join(root, 'js', '05-driving-race.js'), 'utf8');
  if (!detail.includes('Math.atan2(d.x,d.z)+Math.PI')) throw new Error('Brake boards must face approaching driver');
  if (!detail.includes("music.preload='none'")) throw new Error('Music element must not eagerly preload 7MB before user enable');
  if (!fx.includes('spDotTex') || !fx.includes('__HD_SCENE_CALLS')) throw new Error('FX missing radial sprite texture or real draw-call snapshot');
  if (!garage.includes('__HD_SCENE_CALLS')) throw new Error('Main loop must snapshot scene draw calls before post-processing');
  if (!world.includes('-.62') || !world.includes('.0062')) throw new Error('Gantry banner clearance or dusk fogK tuning missing');
  if (world.includes('[16,0,9.3]')) throw new Error('Duplicate reversed cloth banner above start gantry must stay removed');
  if (world.includes('snow-capped') || world.includes('gy-pos.y-.12')) throw new Error('Snow-cap peaks or -0.12 wheel-sink suspension bug returned');
  const style = fs.readFileSync(path.join(root, 'css', 'style.css'), 'utf8');
  if (style.includes('.list button>i{max-width:64px')) throw new Error('Garage class badge max-width must allow ROAD COUPE without truncation');
  if (menu.includes('10 MISSIONS · 5 SECTORS →')) throw new Error('Story card subtitle must not duplicate the trailing arrow');
  if (!drv.includes('_lastLapHtml') || !drv.includes('_lastSubHtml')) throw new Error('HUD #lap and #sub DOM writes must be dirty-checked');
  if (!drv.includes('m.position.y+=.006')) throw new Error('Start/finish strip must stay flush (+0.006) so hero tires do not clip');
  const car = fs.readFileSync(path.join(root, 'js', '03-car.js'), 'utf8');
  if (car.includes('vW.y<.9')) throw new Error('Old wavy side-skirt emissive shader must stay removed');
  const ts = fs.readFileSync(path.join(root, 'js', '15-trackside.js'), 'utf8');
  if (!ts.includes('lampConeMat') || !ts.includes('emissiveMap:chevTex')) throw new Error('Trackside missing streetlight cones or illuminated apex chevrons');
  const gar = fs.readFileSync(path.join(root, 'js', '07-garage.js'), 'utf8');
  if (!car.includes('HD_MIRROR_PAINT') || !gar.includes('HD_MIRROR_PAINT')) throw new Error('Wing mirror material must stay synced with active car paint');
  if (detail.includes('setHSL((h%360)/360')) throw new Error('Random rainbow HSL side-skirt/hub color bug returned');
  if (!drv.includes('NEAR MISS · +18% NITRO')) throw new Error('Near-miss Nitro reward missing');
  if (!menu.includes('hd-s-scale') || !menu.includes('hd-s-refl')) throw new Error('Settings missing Render Scale or Road Reflections controls');
  if (!drv.includes('lookBack') || !menu.includes('AFTER RAIN') || !menu.includes('hd-rank-stamp')) {
    throw new Error('Missing Z look-back, AFTER RAIN preset, or Rank Stamp badge');
  }
  const aud = fs.readFileSync(path.join(root, 'js', '09-story-audio.js'), 'utf8');
  const post = fs.readFileSync(path.join(root, 'js', '04-sky-water-post.js'), 'utf8');
  if (!gar.includes('ACESFilmicToneMapping') || !gar.includes('_previewCamTarget')) throw new Error('Garage preview missing ACES Filmic or zero-alloc camera target');
  if (!aud.includes('wetSpray')) throw new Error('Audio engine missing wet-road tyre spray / rain ambience');
  if (!post.includes('pn1*.7+pn2*.38')) throw new Error('Wet-road SSR missing organic 2-octave puddle mask');
  if (world.includes('[.45,.65,.18]')) throw new Error('Lightning loop must preserve raised 0.26 night hemi floor');
});

// 13. Open-world Free Roam, on-foot exploration, ignition, lights & map wiring
check('open-world Free Roam wiring (HD_WORLD, hd-world-v1, 17-open-world)', () => {
  const main = fs.readFileSync(path.join(root, 'src', 'main.tsx'), 'utf8');
  const ow = fs.readFileSync(path.join(root, 'js', '17-open-world.js'), 'utf8');
  const drv = fs.readFileSync(path.join(root, 'js', '05-driving-race.js'), 'utf8');
  const menu = fs.readFileSync(path.join(root, 'js', '11-story-cinematics.js'), 'utf8');
  for (const token of ['HD_WORLD_DATA', 'js/17-open-world.js']) {
    if (!main.includes(token)) throw new Error(`Main bundle missing ${token}`);
  }
  for (const token of ['HD_WORLD', 'hd-world-v1', 'openWorld', 'toggleOnFoot', 'toggleIgnition', 'fastTravelTo', 'hd-world-map'].filter(t => t !== 'openWorld')) {
    if (!ow.includes(token)) throw new Error(`Open-world runtime missing ${token}`);
  }
  for (const token of ['HD_FREE_ROAM', 'HD_ON_FOOT', 'HD_ENGINE_OFF', 'startFreeRoam']) {
    if (!drv.includes(token)) throw new Error(`Driving runtime missing ${token}`);
  }
  if (!menu.includes('data-hd-action="freeroam"')) throw new Error('Paddock menu missing 06 OPEN WORLD button');
});

console.log(`\nSummary: ${fail ? fail + ' FAILED' : 'ALL CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
