"""Loads the game, opens the menu, starts a practice run, saves smoke.png.
Needs: pip install playwright && playwright install chromium (CDN access required)."""
import functools, http.server, pathlib, re, threading
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
s = http.server.ThreadingHTTPServer(('127.0.0.1', 8765), H)
threading.Thread(target=s.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    g = b.new_page(viewport={'width': 960, 'height': 540}); errors = []
    g.on('pageerror', lambda e: errors.append(str(e)))
    # Offline: serve the libraries from ./node_modules (or $NM) when present
    import os
    nm = pathlib.Path(os.environ.get('NM', root / 'node_modules'))
    for name, rel in [('three.min.js', 'three/build/three.min.js'), ('gsap.min.js', 'gsap/dist/gsap.min.js')]:
        if (nm / rel).exists():
            g.route('**/' + name, (lambda f: lambda r: r.fulfill(path=f, content_type='text/javascript'))(str(nm / rel)))
    g.goto('http://127.0.0.1:8765/', timeout=90000); g.wait_for_timeout(5000)
    for sel in ['.hd-land-enter', '.hd-mm-btn[data-hd-action="practice"]', '#practice-start']:
        g.wait_for_selector(sel, state='visible', timeout=90000)
        g.locator(sel).click(force=True)
    g.wait_for_timeout(20000)
    g.screenshot(path='smoke.png', timeout=90000); b.close()
print('page errors:', errors); raise SystemExit(bool(errors))
