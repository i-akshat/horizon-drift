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

console.log(`\nSummary: ${fail ? fail + ' FAILED' : 'ALL CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
