import * as THREE from 'three';
import gsap from 'gsap';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ui/design-system/tokens.css';
import { App } from './app/App';
import { gameBus } from './core/events/bus';

declare global {
  interface Window {
    THREE: typeof THREE;
    gsap: typeof gsap;
  }
}

// Expose the single bundled Three.js and GSAP instances to the engine modules
window.THREE = THREE;
window.gsap = gsap;

const ENGINE_SCRIPTS = [
  'js/01-core.js',
  'js/02-road-trees.js',
  'js/03-car.js',
  'js/04-sky-water-post.js',
  'js/05-driving-race.js',
  'js/06-world-and-life.js',
  'js/07-garage.js',
  'js/08-engine-smoke.js',
  'js/09-story-audio.js',
  'js/10-cinematic-detail.js',
  'js/11-story-cinematics.js',
  'js/12-glsl-fx.js',
  'js/13-dynamic-hud.js',
  'js/15-trackside.js',
  'js/14-i18n.js'
];

function loadClassicScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(s);
  });
}

async function boot() {
  const rootEl = document.getElementById('hd-react-root');
  if (rootEl) {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
  for (const src of ENGINE_SCRIPTS) {
    await loadClassicScript(src);
  }
  gameBus.emit('GAME_READY', { version: '1.18.4' });
}

void boot();
