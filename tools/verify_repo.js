// Zero-dependency repository verification: node tools/verify_repo.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const vm = require('vm');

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

// 5. The HTML hidden attribute must beat ID/class display rules everywhere.
//    Regression: #story-intro (display:grid) ghosted through behind the landing/menu,
//    and #hd-tab-crew (display:grid) stayed visible next to the Evidence Locker.
check('global [hidden] rule is enforced in css/polish.css', () => {
  const polish = fs.readFileSync(path.join(root, 'css', 'polish.css'), 'utf8');
  if (!/\[hidden\]\s*\{\s*display\s*:\s*none\s*!important\s*;?\s*\}/.test(polish)) {
    throw new Error('Missing global [hidden]{display:none!important} in css/polish.css');
  }
  // Every stylesheet link in index.html must load before/after without re-enabling hidden IDs.
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  if (!/css\/polish\.css/.test(html)) throw new Error('index.html does not load css/polish.css');
});

// 6. Build labels must match package.json (single source in js/11-story-cinematics.js).
check('build label matches package.json version', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const js = fs.readFileSync(path.join(root, 'js', '11-story-cinematics.js'), 'utf8');
  const m = js.match(/const BUILD = 'v([0-9.]+)';/);
  if (!m) throw new Error('BUILD constant missing in js/11-story-cinematics.js');
  if (m[1] !== pkg.version) throw new Error(`BUILD v${m[1]} does not match package.json ${pkg.version}`);
  const scanned = [js, fs.readFileSync(path.join(root, 'index.html'), 'utf8')];
  for (const src of scanned) {
    const stale = [...src.matchAll(/BUILD v?([0-9]+\.[0-9]+\.[0-9]+)/g)].map(x => x[1]).filter(v => v !== pkg.version);
    if (stale.length) throw new Error('Stale hard-coded build label(s): ' + [...new Set(stale)].join(', '));
  }
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  if (!changelog.includes(`## v${pkg.version}`)) throw new Error(`CHANGELOG.md has no section for v${pkg.version}`);
});

// 7. The 15-language table must keep its shape, and every language row must have
//    the same label count as English so lookups never fall off the end.
check('i18n table: 15 languages with 21 labels each', () => {
  const src = fs.readFileSync(path.join(root, 'js', '14-i18n.js'), 'utf8');
  const start = src.indexOf('const L={');
  const end = src.indexOf('const keys=');
  if (start < 0 || end < 0) throw new Error('Cannot locate language table in js/14-i18n.js');
  const sandbox = {};
  vm.runInNewContext('const L={' + src.slice(start + 'const L={'.length, end).trim().replace(/;?$/, '') + ';globalThis.__L=L;', sandbox);
  const L = sandbox.__L;
  const codes = Object.keys(L);
  const expected = ['en', 'hi', 'mr', 'bn', 'ta', 'te', 'es', 'fr', 'de', 'pt', 'ru', 'ja', 'zh', 'ko', 'ar'];
  if (codes.length !== 15) throw new Error(`Expected 15 languages, found ${codes.length}`);
  for (const c of expected) if (!L[c]) throw new Error(`Missing language: ${c}`);
  const n = L.en[1].split('|').length;
  if (n !== 21) throw new Error(`English row has ${n} labels, expected 21`);
  for (const c of codes) {
    const row = L[c][1].split('|');
    if (row.length !== n) throw new Error(`${c} row has ${row.length} labels, expected ${n}`);
    if (row.some(x => !x.trim())) throw new Error(`${c} row has an empty label`);
  }
});

console.log(`\nSummary: ${fail ? fail + ' FAILED' : 'ALL CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
