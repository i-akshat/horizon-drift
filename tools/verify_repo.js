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

// 5. English-only UI check (per Section 39: no #hd-lang selector)
check('English-only UI (no #hd-lang)', () => {
  const i18n = fs.readFileSync(path.join(root, 'js', '14-i18n.js'), 'utf8');
  if (i18n.includes('hd-lang')) throw new Error('Multilingual #hd-lang selector found in js/14-i18n.js');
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

// 7. No removed Vanguard / Plant 4 / Kestrel / Factory's Final Lap references in runtime files
check('no Vanguard / Kestrel / Final Lap in runtime', () => {
  const targets = ['index.html', 'package.json', ...jsFiles.map(f => path.join('js', f))];
  const re = /vanguard|plant 4|kestrel|final lap/i;
  for (const rel of targets) {
    const txt = fs.readFileSync(path.join(root, rel), 'utf8');
    if (re.test(txt)) throw new Error(`Removed story reference found in ${rel}`);
  }
});

console.log(`\nSummary: ${fail ? fail + ' FAILED' : 'ALL CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
