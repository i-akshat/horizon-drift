"""Horizon Drift headless Chromium smoke test against the built dist/ bundle.

Prerequisites:
    npm run build
    pip install playwright && playwright install chromium
"""
import functools
import http.server
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'

if not (DIST / 'index.html').exists():
    raise SystemExit('dist/index.html missing — run `npm run build` first.')

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(DIST))
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()

errors = []
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        page = browser.new_page(viewport={'width': 1280, 'height': 720})
        page.on('pageerror', lambda err: errors.append(str(err)))
        page.goto(f'http://127.0.0.1:{port}/', timeout=90000)

        # Wait for landing CTA and enter the paddock.
        page.wait_for_selector('.hd-land-enter', state='visible', timeout=90000)
        page.locator('.hd-land-enter').click()
        page.wait_for_selector('#hd-menu-shell', state='visible', timeout=30000)

        # Verify Time Attack starts and pauses cleanly.
        page.locator('.hd-mm-btn[data-hd-action="time"]').click()
        page.wait_for_timeout(1500)
        page.keyboard.press('p')
        page.wait_for_selector('#hd-pause', state='visible', timeout=15000)

        browser.close()
finally:
    server.shutdown()

print('page errors:', errors)
raise SystemExit(bool(errors))
