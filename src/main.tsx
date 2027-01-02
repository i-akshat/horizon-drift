import * as THREE from 'three';
import gsap from 'gsap';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ui/design-system/tokens.css';
import { App } from './app/App';
import { gameBus } from './core/events/bus';
import { createFourCornerBrakes, stepBrakes } from './game/simulation/brakes';
import { computeDriftPoints, computeLateralVelocityRetention, computeTireGripFactor, createDriftCombo, stepDriftCombo } from './game/simulation/drift';
import { buildGhostTimeline, computeSectorSplits, createGhostRecorder, exportGhostJson, ghostDeltaAt, importGhostJson, parseGhostLap, recordGhostSample, sampleGhostAt, snapshotGhostLap } from './game/simulation/ghost';
import { RIVAL_PROFILES, rivalLaneOffset, rivalTargetSpeed } from './game/simulation/rivals';
import { answerBendCall, brakePrecisionGrade, buildBrakePrecisionCheckpoints, createBendCallRun, createBrakePrecisionRun, createInspectionRun, finishBendCallRun, finishInspectionRun, recordBrakePrecisionProgress, stepBendCallRun, stepInspectionRun } from './game/simulation/waterlineObjectives';
import {
  checkLandmarkProximity,
  computeExplorerRank,
  computeSafeExitOffset,
  computeWaypointVector,
  createDefaultWorldSave,
  detectSurfaceAt,
  evaluateAchievements,
  findNearestLandmark,
  parseWorldSave,
  WORLD_ACHIEVEMENTS,
  WORLD_LANDMARKS
} from './game/world/openWorld';
import { formatDelta, formatLapLabel, formatLapTime, formatNumber, formatSpeed, getActiveLocale, LOCALE_META, parseLocale, SUPPORTED_LOCALES, translate } from './i18n';
import { normalizePaintHex, parseBestLap, parseCourseRecords, parseGaragePaintMap, parseSettings, parseWaterlineSave, sanitizeQualityTier } from './platform/storage';
import { applyUrlStateToStorage, buildUrlStateSearch, parseUrlState, syncUrlStateParam } from './platform/urlState';
import { deriveWaterlineEnding, readWaterlineSurvey } from './story/waterlineOutcome';
import { DEFAULT_TRACK_PROFILE_ID, parseTrackProfileId, TRACK_PROFILES, type TrackProfileId } from './game/track/trackProfiles';
import {
  WATERLINE_CINEMATICS,
  WATERLINE_BEND_CALLS,
  WATERLINE_CONVERSATIONS,
  WATERLINE_ENDINGS,
  WATERLINE_MISSIONS,
  WATERLINE_NOTEBOOK,
  WATERLINE_SECTORS
} from './story/waterlineData';

declare const __APP_VERSION__: string;

declare global {
  interface Window {
    THREE: typeof THREE;
    gsap: typeof gsap;
    HD_VERSION: string;
    HD_TRACK: {
      profiles: typeof TRACK_PROFILES;
      activeId: TrackProfileId;
    };
    HD_SIM: {
      createFourCornerBrakes: typeof createFourCornerBrakes;
      stepBrakes: typeof stepBrakes;
      computeDriftPoints: typeof computeDriftPoints;
      computeLateralVelocityRetention: typeof computeLateralVelocityRetention;
      computeTireGripFactor: typeof computeTireGripFactor;
      createDriftCombo: typeof createDriftCombo;
      stepDriftCombo: typeof stepDriftCombo;
      createGhostRecorder: typeof createGhostRecorder;
      recordGhostSample: typeof recordGhostSample;
      snapshotGhostLap: typeof snapshotGhostLap;
      sampleGhostAt: typeof sampleGhostAt;
      buildGhostTimeline: typeof buildGhostTimeline;
      ghostDeltaAt: typeof ghostDeltaAt;
      exportGhostJson: typeof exportGhostJson;
      importGhostJson: typeof importGhostJson;
      computeSectorSplits: typeof computeSectorSplits;
      createBrakePrecisionRun: typeof createBrakePrecisionRun;
      recordBrakePrecisionProgress: typeof recordBrakePrecisionProgress;
      brakePrecisionGrade: typeof brakePrecisionGrade;
      buildBrakePrecisionCheckpoints: typeof buildBrakePrecisionCheckpoints;
      createBendCallRun: typeof createBendCallRun;
      stepBendCallRun: typeof stepBendCallRun;
      answerBendCall: typeof answerBendCall;
      finishBendCallRun: typeof finishBendCallRun;
      createInspectionRun: typeof createInspectionRun;
      stepInspectionRun: typeof stepInspectionRun;
      finishInspectionRun: typeof finishInspectionRun;
      rivalProfiles: typeof RIVAL_PROFILES;
      rivalTargetSpeed: typeof rivalTargetSpeed;
      rivalLaneOffset: typeof rivalLaneOffset;
    };
    HD_STORAGE: {
      parseBestLap: typeof parseBestLap;
      parseSettings: typeof parseSettings;
      parseWaterlineSave: typeof parseWaterlineSave;
      sanitizeQualityTier: typeof sanitizeQualityTier;
      normalizePaintHex: typeof normalizePaintHex;
      parseGaragePaintMap: typeof parseGaragePaintMap;
      parseGhostLap: typeof parseGhostLap;
      parseCourseRecords: typeof parseCourseRecords;
    };
    HD_I18N: {
      locales: typeof SUPPORTED_LOCALES;
      meta: typeof LOCALE_META;
      parseLocale: typeof parseLocale;
      getActiveLocale: typeof getActiveLocale;
      t: typeof translate;
      formatLapLabel: typeof formatLapLabel;
      formatNumber: typeof formatNumber;
      formatLapTime: typeof formatLapTime;
      formatDelta: typeof formatDelta;
      formatSpeed: typeof formatSpeed;
    };
    HD_URL_STATE: {
      parse: typeof parseUrlState;
      buildSearch: typeof buildUrlStateSearch;
      applyToStorage: typeof applyUrlStateToStorage;
      syncParam: typeof syncUrlStateParam;
    };
    HD_WORLD_DATA: {
      landmarks: typeof WORLD_LANDMARKS;
      achievements: typeof WORLD_ACHIEVEMENTS;
      createDefaultSave: typeof createDefaultWorldSave;
      parseSave: typeof parseWorldSave;
      checkProximity: typeof checkLandmarkProximity;
      evaluateAchievements: typeof evaluateAchievements;
      computeRank: typeof computeExplorerRank;
      detectSurface: typeof detectSurfaceAt;
      computeExitOffset: typeof computeSafeExitOffset;
      computeWaypoint: typeof computeWaypointVector;
      findNearest: typeof findNearestLandmark;
    };
    HD_WATERLINE: {
      sectors: typeof WATERLINE_SECTORS;
      missions: typeof WATERLINE_MISSIONS;
      cinematics: typeof WATERLINE_CINEMATICS;
      conversations: typeof WATERLINE_CONVERSATIONS;
      notebook: typeof WATERLINE_NOTEBOOK;
      endings: typeof WATERLINE_ENDINGS;
      bendCalls: typeof WATERLINE_BEND_CALLS;
      deriveEnding: typeof deriveWaterlineEnding;
      readSurveyResult: typeof readWaterlineSurvey;
    };
  }
}

// Expose the single bundled Three.js, GSAP, version, and authoritative TS simulation
window.THREE = THREE;
window.gsap = gsap;
window.HD_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.26.0';
window.HD_SIM = {
  createFourCornerBrakes,
  stepBrakes,
  computeDriftPoints,
  computeLateralVelocityRetention,
  computeTireGripFactor,
  createDriftCombo,
  stepDriftCombo,
  createGhostRecorder,
  recordGhostSample,
  snapshotGhostLap,
  sampleGhostAt,
  buildGhostTimeline,
  ghostDeltaAt,
  exportGhostJson,
  importGhostJson,
  computeSectorSplits,
  createBrakePrecisionRun,
  recordBrakePrecisionProgress,
  brakePrecisionGrade,
  buildBrakePrecisionCheckpoints,
  createBendCallRun,
  stepBendCallRun,
  answerBendCall,
  finishBendCallRun,
  createInspectionRun,
  stepInspectionRun,
  finishInspectionRun,
  rivalProfiles: RIVAL_PROFILES,
  rivalTargetSpeed,
  rivalLaneOffset
};
window.HD_STORAGE = {
  parseBestLap,
  parseSettings,
  parseWaterlineSave,
  sanitizeQualityTier,
  normalizePaintHex,
  parseGaragePaintMap,
  parseGhostLap,
  parseCourseRecords
};
window.HD_I18N = {
  locales: SUPPORTED_LOCALES,
  meta: LOCALE_META,
  parseLocale,
  getActiveLocale,
  t: translate,
  formatLapLabel,
  formatNumber,
  formatLapTime,
  formatDelta,
  formatSpeed
};
window.HD_URL_STATE = {
  parse: parseUrlState,
  buildSearch: buildUrlStateSearch,
  applyToStorage: applyUrlStateToStorage,
  syncParam: syncUrlStateParam
};
window.HD_WORLD_DATA = {
  landmarks: WORLD_LANDMARKS,
  achievements: WORLD_ACHIEVEMENTS,
  createDefaultSave: createDefaultWorldSave,
  parseSave: parseWorldSave,
  checkProximity: checkLandmarkProximity,
  evaluateAchievements,
  computeRank: computeExplorerRank,
  detectSurface: detectSurfaceAt,
  computeExitOffset: computeSafeExitOffset,
  computeWaypoint: computeWaypointVector,
  findNearest: findNearestLandmark
};
if (typeof window !== 'undefined' && window.location?.search) {
  applyUrlStateToStorage(window.location.search);
}
let activeTrackProfile: TrackProfileId = DEFAULT_TRACK_PROFILE_ID;
try {
  activeTrackProfile = parseTrackProfileId(localStorage.getItem('hd-track-profile'));
} catch (error) {
  console.warn('[HD] Could not read the saved course; using Ridge Circuit', error);
}
window.HD_TRACK = { profiles: TRACK_PROFILES, activeId: activeTrackProfile };
window.HD_WATERLINE = {
  sectors: WATERLINE_SECTORS,
  missions: WATERLINE_MISSIONS,
  cinematics: WATERLINE_CINEMATICS,
  conversations: WATERLINE_CONVERSATIONS,
  notebook: WATERLINE_NOTEBOOK,
  endings: WATERLINE_ENDINGS,
  bendCalls: WATERLINE_BEND_CALLS,
  deriveEnding: deriveWaterlineEnding,
  readSurveyResult: readWaterlineSurvey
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
  'js/14-i18n.js',
  'js/17-open-world.js'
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
  for (const [index, src] of ENGINE_SCRIPTS.entries()) {
    await loadClassicScript(src);
    window.dispatchEvent(new CustomEvent('hd:boot-progress', {
      detail: { loaded: index + 1, total: ENGINE_SCRIPTS.length, src }
    }));
  }
  gameBus.emit('GAME_READY', { version: window.HD_VERSION });
  window.dispatchEvent(new CustomEvent('hd:boot-ready'));
}

void boot().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Unknown initialization error';
  console.error('[HD] Engine initialization failed:', error);
  window.dispatchEvent(new CustomEvent('hd:boot-error', { detail: { message } }));
  // If a failure happened before the loading UI script ran, provide a native fallback.
  const loader = document.getElementById('hd-loader');
  const status = document.getElementById('hd-load-sub');
  if (loader && status) {
    status.textContent = 'INITIALIZATION FAILED · ' + message;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'hd-load-retry';
    retry.textContent = 'RELOAD GAME';
    retry.addEventListener('click', () => window.location.reload(), { once: true });
    if (!loader.querySelector('.hd-load-retry')) loader.appendChild(retry);
  }
});

