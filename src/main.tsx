import * as THREE from 'three';
import gsap from 'gsap';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ui/design-system/tokens.css';
import { App } from './app/App';
import { gameBus } from './core/events/bus';
import { createFourCornerBrakes, stepBrakes } from './game/simulation/brakes';
import { computeDriftPoints, computeTireGripFactor } from './game/simulation/drift';
import { parseBestLap, parseSettings, sanitizeQualityTier } from './platform/storage';

declare const __APP_VERSION__: string;

declare global {
  interface Window {
    THREE: typeof THREE;
    gsap: typeof gsap;
    HD_VERSION: string;
    HD_SIM: {
      createFourCornerBrakes: typeof createFourCornerBrakes;
      stepBrakes: typeof stepBrakes;
      computeDriftPoints: typeof computeDriftPoints;
      computeTireGripFactor: typeof computeTireGripFactor;
    };
    HD_STORAGE: {
      parseBestLap: typeof parseBestLap;
      parseSettings: typeof parseSettings;
      sanitizeQualityTier: typeof sanitizeQualityTier;
    };
  }
}

// Expose the single bundled Three.js, GSAP, version, and authoritative TS simulation
window.THREE = THREE;
window.gsap = gsap;
window.HD_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.19.0';
window.HD_SIM = {
  createFourCornerBrakes,
  stepBrakes,
  computeDriftPoints,
  computeTireGripFactor
};
window.HD_STORAGE = {
  parseBestLap,
  parseSettings,
  sanitizeQualityTier
};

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
  gameBus.emit('GAME_READY', { version: window.HD_VERSION });
}

void boot();
