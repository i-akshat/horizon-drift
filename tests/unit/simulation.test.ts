import { describe, expect, it } from 'vitest';
import { createFourCornerBrakes, stepBrakes } from '../../src/game/simulation/brakes';
import { DRIFT_COMBO_WINDOW, computeDriftPoints, computeLateralVelocityRetention, computeTireGripFactor, createDriftCombo, stepDriftCombo } from '../../src/game/simulation/drift';
import { answerBendCall, brakePrecisionGrade, buildBrakePrecisionCheckpoints, createBendCallRun, createBrakePrecisionRun, createInspectionRun, finishBendCallRun, finishInspectionRun, recordBrakePrecisionProgress, stepBendCallRun, stepInspectionRun } from '../../src/game/simulation/waterlineObjectives';
import { gameBus } from '../../src/core/events/bus';
import { DEFAULT_SETTINGS, DEFAULT_WATERLINE_SAVE, normalizePaintHex, parseBestLap, parseCourseRecords, parseGaragePaintMap, parseSettings, parseWaterlineSave } from '../../src/platform/storage';
import { GHOST_MAX_SAMPLES, buildGhostTimeline, computeSectorSplits, createGhostRecorder, exportGhostJson, ghostDeltaAt, importGhostJson, parseGhostLap, recordGhostSample, sampleGhostAt, snapshotGhostLap } from '../../src/game/simulation/ghost';
import { formatDelta, formatLapLabel, formatLapTime, formatSpeed, parseLocale, translate } from '../../src/i18n';
import { buildUrlStateSearch, parseUrlState } from '../../src/platform/urlState';
import {
  checkLandmarkProximity,
  computeExplorerRank,
  computeSafeExitOffset,
  computeWaypointVector,
  detectSurfaceAt,
  evaluateAchievements,
  findNearestLandmark,
  parseWorldSave,
  WORLD_LANDMARKS
} from '../../src/game/world/openWorld';
import { WATERLINE_MISSIONS, WATERLINE_SECTORS } from '../../src/story/waterlineData';
import { DEFAULT_TRACK_PROFILE_ID, parseTrackProfileId, TRACK_PROFILES } from '../../src/game/track/trackProfiles';
import { RIVAL_PROFILES, rivalLaneOffset, rivalTargetSpeed } from '../../src/game/simulation/rivals';
import { deriveWaterlineEnding, readWaterlineSurvey } from '../../src/story/waterlineOutcome';

describe('4-corner brake thermal & fault simulation', () => {
  it('heats front brakes faster than rear under braking and computes fade above 310C', () => {
    const brakes = createFourCornerBrakes();
    for (let i = 0; i < 3600; i++) {
      stepBrakes(brakes, {
        dt: 1 / 60,
        speed: 160,
        lateralVel: -10,
        braking: true,
        wet: false,
        rain: 0
      });
    }
    expect(brakes.fl.temp).toBeGreaterThan(brakes.rl.temp);
    expect(brakes.fl.temp).toBeGreaterThan(310);
    expect(brakes.fl.fade).toBeGreaterThan(0);
    expect(brakes.fl.wear).toBeGreaterThan(0);
  });

  it('reduces front-left pressure and total efficiency when FL fault is active', () => {
    const nominal = createFourCornerBrakes();
    const faulted = createFourCornerBrakes();
    const rNom = stepBrakes(nominal, { dt: 1 / 60, speed: 50, lateralVel: 0, braking: true, wet: false, rain: 0, frontLeftFault: false });
    const rFlt = stepBrakes(faulted, { dt: 1 / 60, speed: 50, lateralVel: 0, braking: true, wet: false, rain: 0, frontLeftFault: true });
    expect(faulted.fl.fault).toBe(true);
    expect(faulted.fl.pressure).toBeCloseTo(0.28);
    expect(rFlt.totalEfficiency).toBeLessThan(rNom.totalEfficiency);
  });
});

describe('Drift & tyre grip calculations', () => {
  it('awards drift points only above lateral and forward speed thresholds', () => {
    expect(computeDriftPoints(2, 20, 0.1)).toBe(0);
    expect(computeDriftPoints(8, 25, 0.1)).toBeCloseTo(4);
  });

  it('penalizes cold and overheated tyres within [0.62, 1]', () => {
    expect(computeTireGripFactor(85)).toBe(1);
    expect(computeTireGripFactor(24)).toBeLessThan(1);
    expect(computeTireGripFactor(140)).toBeLessThan(1);
    expect(computeTireGripFactor(0)).toBeGreaterThanOrEqual(0.62);
  });

  it('reduces lateral grip at cold and overheated tire temperatures', () => {
    const dt = 1 / 120;
    const warm = computeLateralVelocityRetention(dt, 1, computeTireGripFactor(85), false, false);
    const cold = computeLateralVelocityRetention(dt, 1, computeTireGripFactor(24), false, false);
    const overheated = computeLateralVelocityRetention(dt, 1, computeTireGripFactor(140), false, false);

    expect(cold).toBeGreaterThan(warm);
    expect(overheated).toBeGreaterThan(warm);
    expect(computeLateralVelocityRetention(dt, 1, 0.62, true, false)).toBeCloseTo(Math.exp(-dt * 1.3));
    expect(computeLateralVelocityRetention(dt, 1, 0.62, false, true)).toBeCloseTo(Math.exp(-dt * 4));
  });

  it('builds a capped drift combo multiplier while the chain stays alive', () => {
    const combo = createDriftCombo();
    const first = stepDriftCombo(combo, 400, 0.1);
    expect(first.awarded).toBe(400);
    expect(first.multiplier).toBe(1);

    const second = stepDriftCombo(combo, 400, 0.1);
    expect(second.multiplier).toBe(2);
    expect(second.awarded).toBe(800);
    expect(combo.comboPoints).toBe(800);

    stepDriftCombo(combo, 1200, 0.1);
    expect(combo.multiplier).toBe(3);
    expect(combo.bestMultiplier).toBe(3);

    const capped = stepDriftCombo(combo, 300, 0.1);
    expect(capped.multiplier).toBe(3);
    expect(capped.awarded).toBe(900);
  });

  it('keeps the chain across short gaps and breaks it after the combo window', () => {
    const combo = createDriftCombo();
    stepDriftCombo(combo, 700, 0.1);
    expect(combo.multiplier).toBe(2);

    stepDriftCombo(combo, 0, DRIFT_COMBO_WINDOW - 0.1);
    expect(combo.active).toBe(true);
    expect(combo.multiplier).toBe(2);

    const broke = stepDriftCombo(combo, 0, 0.2);
    expect(broke.broke).toBe(true);
    expect(combo.active).toBe(false);
    expect(combo.multiplier).toBe(1);
    expect(combo.comboPoints).toBe(0);
    expect(combo.bestMultiplier).toBe(2);
    expect(stepDriftCombo(combo, 0, 0.1).broke).toBe(false);
  });

  it('resets the chain on impact and ignores invalid drift points', () => {
    const combo = createDriftCombo();
    stepDriftCombo(combo, 650, 0.1);
    expect(combo.multiplier).toBe(2);

    const hit = stepDriftCombo(combo, 500, 0.1, true);
    expect(hit).toMatchObject({ awarded: 0, multiplier: 1, broke: true, active: false });
    expect(combo.comboPoints).toBe(0);
    expect(stepDriftCombo(combo, -50, 0.1).awarded).toBe(0);
    expect(stepDriftCombo(combo, Number.NaN, 0.1).awarded).toBe(0);
    expect(combo.bestMultiplier).toBe(2);
  });
});

describe('Typed event bus & brake cooling', () => {
  it('cools brakes down toward ambient 24C when not braking', () => {
    const brakes = createFourCornerBrakes();
    brakes.fl.temp = 260;
    for (let i = 0; i < 600; i++) {
      stepBrakes(brakes, { dt: 1 / 60, speed: 40, lateralVel: 0, braking: false, wet: true, rain: 0.5 });
    }
    expect(brakes.fl.temp).toBeLessThan(260);
    expect(brakes.fl.temp).toBeGreaterThanOrEqual(24);
  });

  it('delivers and unsubscribes typed events cleanly', () => {
    let count = 0;
    const off = gameBus.on('RACE_PAUSED', (p) => {
      if (p.paused) count++;
    });
    gameBus.emit('RACE_PAUSED', { paused: true });
    off();
    gameBus.emit('RACE_PAUSED', { paused: true });
    expect(count).toBe(1);
  });
});

describe('Garage paint persistence parsing', () => {
  it('accepts and normalizes valid hex values within the roster bounds', () => {
    const paints = parseGaragePaintMap(JSON.stringify({
      '0': '#D7261E',
      '45': ' #0E6D74 ',
      '46': '#ffffff',
      '-1': '#000000',
      '3': 'red',
      '4': '#12345',
      '': '#ffffff',
      '01': '#ffffff',
      'x': '#ffffff'
    }));
    expect(paints).toEqual({ 0: '#d7261e', 45: '#0e6d74' });
    expect(normalizePaintHex('#ABCDEF')).toBe('#abcdef');
    expect(normalizePaintHex('abcdef')).toBeNull();
    expect(normalizePaintHex(123)).toBeNull();
  });

  it('returns an empty map for corrupt or non-object payloads', () => {
    expect(parseGaragePaintMap(null)).toEqual({});
    expect(parseGaragePaintMap('{bad')).toEqual({});
    expect(parseGaragePaintMap('[]')).toEqual({});
    expect(parseGaragePaintMap('"#ffffff"')).toEqual({});
    expect(parseGaragePaintMap('null')).toEqual({});
  });
});

describe('Persisted storage validation', () => {
  it('handles corrupt JSON and clamps out-of-range settings', () => {
    expect(parseSettings('{bad json')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings(JSON.stringify({ masterVolume: 5, musicVolume: -2, quality: 'ultra', cameraShake: 99, reducedMotion: 1 }))).toEqual({
      masterVolume: 1,
      musicVolume: 0,
      quality: 'high',
      cameraShake: 1.5,
      reducedMotion: true
    });
  });

  it('validates best lap times safely', () => {
    expect(parseBestLap(null)).toBe(0);
    expect(parseBestLap('-5')).toBe(0);
    expect(parseBestLap('NaN')).toBe(0);
    expect(parseBestLap('74.25')).toBeCloseTo(74.25);
  });

  it('clamps brake temperature, fade, and wear at upper physical bounds', () => {
    const brakes = createFourCornerBrakes();
    brakes.fl.temp = 939;
    brakes.fl.wear = 0.9999;
    stepBrakes(brakes, { dt: 1, speed: 200, lateralVel: -20, braking: true, wet: false, rain: 0 });
    expect(brakes.fl.temp).toBeLessThanOrEqual(940);
    expect(brakes.fl.fade).toBeLessThanOrEqual(0.35);
    expect(brakes.fl.wear).toBeLessThanOrEqual(1);
  });
});

describe('WATERLINE story mode data & save validation', () => {
  it('defines 10 missions mapped to 5 valid sectors', () => {
    expect(WATERLINE_SECTORS).toHaveLength(5);
    expect(WATERLINE_MISSIONS).toHaveLength(10);
    const sectorIds = new Set(WATERLINE_SECTORS.map((s) => s.id));
    for (const m of WATERLINE_MISSIONS) {
      expect(sectorIds.has(m.sector)).toBe(true);
    }
  });

  it('sanitizes corrupt and out-of-range WATERLINE save payloads', () => {
    expect(parseWaterlineSave('{bad')).toEqual(DEFAULT_WATERLINE_SAVE);
    expect(parseWaterlineSave(JSON.stringify({ completedMissions: 99, choices: { S01: 'told_time', bad: 12 }, endingId: 'Z' }))).toEqual({
      schemaVersion: 3,
      completedMissions: 10,
      choices: { S01: 'told_time' },
      endingId: null
    });
  });

  it('migrates a legacy WATERLINE save without changing valid choices', () => {
    expect(parseWaterlineSave(JSON.stringify({ completedMissions: 4, choices: { S03: 'named_father', OBJECTIVE_M06: 'bad' } }))).toEqual({
      schemaVersion: 3,
      completedMissions: 4,
      choices: { S03: 'named_father' },
      endingId: null
    });
  });

  it('selects the ending from recorded campaign choices and objectives', () => {
    expect(deriveWaterlineEnding({
      'OBJECTIVE:M06': '3,0,0',
      'OBJECTIVE:M07': 'excellent',
      S03: 'named_father',
      S08: 'acknowledge_zoya'
    })).toBe('A');
    expect(deriveWaterlineEnding({
      'OBJECTIVE:M06': '1,1,1',
      'OBJECTIVE:M07': 'steady'
    })).toBe('B');
    expect(deriveWaterlineEnding({})).toBe('C');
  });

  it('ignores malformed bend recall data and clamps counts to valid calls', () => {
    expect(deriveWaterlineEnding({ 'OBJECTIVE:M06': 'not-a-result', 'OBJECTIVE:M07': 'excellent' })).toBe('B');
    expect(deriveWaterlineEnding({ 'OBJECTIVE:M06': '99,0,0' })).toBe('B');
  });

  it('carries low-road survey outcomes into the ending and rejects malformed records', () => {
    expect(readWaterlineSurvey('3,0')).toEqual({ inspected: 3, missed: 0 });
    expect(readWaterlineSurvey('2,1')).toEqual({ inspected: 2, missed: 1 });
    expect(readWaterlineSurvey('2,0')).toBeNull();
    expect(readWaterlineSurvey('4,0')).toBeNull();
    expect(readWaterlineSurvey('not-a-result')).toBeNull();
    expect(deriveWaterlineEnding({ 'OBJECTIVE:M09': '3,0' })).toBe('B');
    expect(deriveWaterlineEnding({ 'OBJECTIVE:M09': '2,1' })).toBe('C');
    expect(deriveWaterlineEnding({
      'OBJECTIVE:M06': '1,1,1',
      'OBJECTIVE:M07': 'steady',
      'OBJECTIVE:M09': '3,0'
    })).toBe('A');
  });
});

describe('Opponent profiles', () => {
  it('provides 11 distinct named rivals with bounded speed and lane behavior', () => {
    expect(RIVAL_PROFILES).toHaveLength(11);
    expect(new Set(RIVAL_PROFILES.map((profile) => profile.name)).size).toBe(11);
    for (const profile of RIVAL_PROFILES) {
      const dry = rivalTargetSpeed(44, profile, 0, 0.1, 0, false);
      const wet = rivalTargetSpeed(44, profile, 0, 0.1, 1, false);
      expect(dry).toBeGreaterThan(35);
      expect(dry).toBeLessThan(50);
      expect(wet).toBeLessThan(dry);
      expect(rivalLaneOffset(profile, 120, 3)).toBeGreaterThan(-8);
      expect(rivalLaneOffset(profile, 120, 3)).toBeLessThan(8);
    }
  });

  it('gives a leading or wet rival speed and bend penalties without runaway values', () => {
    const profile = RIVAL_PROFILES[0];
    const straight = rivalTargetSpeed(44, profile, 0, 0, 0, false);
    const wetBend = rivalTargetSpeed(44, profile, 0, 1.2, 1, false);
    expect(wetBend).toBeLessThan(straight);
    expect(rivalTargetSpeed(44, profile, 20, 0.2, 0, true)).toBeGreaterThan(rivalTargetSpeed(44, profile, -20, 0.2, 0, false));
  });

  it('chooses a clear adjacent line to pass a slower rival and stays inside the road', () => {
    const profile = RIVAL_PROFILES[0];
    const baseLane = profile.laneBias * 3;
    const preferred = rivalLaneOffset(profile, 120, baseLane);
    const passing = rivalLaneOffset(profile, 120, baseLane, 20, [
      { gap: 4, laneOffset: preferred, speed: 12 }
    ]);
    expect(Math.abs(passing - preferred)).toBeGreaterThan(2);
    expect(passing).toBeGreaterThanOrEqual(-4.8);
    expect(passing).toBeLessThanOrEqual(4.8);
  });

  it('keeps a preferred line when no safe passing lane is open', () => {
    const profile = RIVAL_PROFILES[0];
    const baseLane = profile.laneBias * 3;
    const preferred = rivalLaneOffset(profile, 120, baseLane);
    const blocked = rivalLaneOffset(profile, 120, baseLane, 20, [
      { gap: 4, laneOffset: preferred, speed: 12 },
      { gap: 4, laneOffset: preferred - 2.2, speed: 12 },
      { gap: 4, laneOffset: preferred + 2.2, speed: 12 }
    ]);
    expect(blocked).toBeCloseTo(preferred);
  });
});

describe('Procedural race course profiles', () => {
  it('preserves the default circuit geometry and safely falls back for unknown saved routes', () => {
    const ridge = TRACK_PROFILES.find((profile) => profile.id === DEFAULT_TRACK_PROFILE_ID);
    expect(ridge).toBeDefined();
    expect(ridge?.terrain).toEqual({
      grass: [78, 120, 42],
      soil: [192, 162, 108],
      rock: [118, 108, 98],
      highland: [236, 240, 250]
    });
    expect(ridge?.radius(0.73)).toBe(220 + 45 * Math.sin(3 * 0.73) + 25 * Math.cos(2 * 0.73));
    expect(ridge?.elevation(0.73)).toBe(4 + 2.5 * Math.sin(2 * 0.73));
    expect(parseTrackProfileId(null)).toBe(DEFAULT_TRACK_PROFILE_ID);
    expect(parseTrackProfileId('unknown-course')).toBe(DEFAULT_TRACK_PROFILE_ID);
    expect(parseTrackProfileId('reservoir-loop')).toBe('reservoir-loop');
  });

  it('keeps each closed-loop profile bounded and meaningfully distinct', () => {
    const ridge = TRACK_PROFILES[0];
    for (const profile of TRACK_PROFILES) {
      const radii = Array.from({ length: 600 }, (_, i) => profile.radius((i / 600) * Math.PI * 2));
      const elevations = Array.from({ length: 600 }, (_, i) => profile.elevation((i / 600) * Math.PI * 2));
      const terrainColors = [profile.terrain.grass, profile.terrain.soil, profile.terrain.rock, profile.terrain.highland];
      expect(Math.min(...radii)).toBeGreaterThan(145);
      expect(Math.max(...radii)).toBeLessThan(300);
      expect(elevations.every(Number.isFinite)).toBe(true);
      expect(terrainColors.every((color) => color.every((channel) => channel >= 0 && channel <= 255))).toBe(true);
      expect(profile.radius(0)).toBeCloseTo(profile.radius(Math.PI * 2));
      expect(profile.elevation(0)).toBeCloseTo(profile.elevation(Math.PI * 2));
      const points = Array.from({ length: 600 }, (_, i) => {
        const angle = (i / 600) * Math.PI * 2;
        const radius = profile.radius(angle);
        return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
      });
      expect(buildBrakePrecisionCheckpoints(points, 320)).toHaveLength(3);
      if (profile.id !== DEFAULT_TRACK_PROFILE_ID) {
        expect(profile.terrain).not.toEqual(ridge.terrain);
        const maxRadialDifference = radii.reduce((max, radius, i) => Math.max(
          max,
          Math.abs(radius - ridge.radius((i / 600) * Math.PI * 2))
        ), 0);
        expect(maxRadialDifference).toBeGreaterThan(25);
      }
    }
  });

  it('gives the routes distinct lap lengths and climbing demands', () => {
    const measurements = TRACK_PROFILES.map((profile) => {
      let length = 0;
      let maxGrade = 0;
      let previous: { x: number; y: number; z: number } | undefined;
      for (let i = 0; i <= 600; i++) {
        const angle = (i / 600) * Math.PI * 2;
        const radius = profile.radius(angle);
        const point = {
          x: Math.cos(angle) * radius,
          y: profile.elevation(angle),
          z: Math.sin(angle) * radius
        };
        if (previous) {
          const horizontalDistance = Math.hypot(point.x - previous.x, point.z - previous.z);
          const verticalDistance = Math.abs(point.y - previous.y);
          length += Math.hypot(horizontalDistance, verticalDistance);
          maxGrade = Math.max(maxGrade, verticalDistance / horizontalDistance);
        }
        previous = point;
      }
      return { id: profile.id, length, maxGrade };
    });
    const lengths = measurements.map(({ length }) => length);
    expect(new Set(lengths.map(Math.round)).size).toBe(3);
    expect(Math.max(...lengths) - Math.min(...lengths)).toBeGreaterThan(50);
    expect(measurements.find(({ id }) => id === DEFAULT_TRACK_PROFILE_ID)?.maxGrade).toBeLessThan(0.05);
    expect(measurements.find(({ id }) => id === 'reservoir-loop')?.maxGrade).toBeGreaterThan(0.06);
    expect(measurements.find(({ id }) => id === 'monsoon-ascent')?.maxGrade).toBeGreaterThan(0.07);
  });
});

describe('Waterline brake precision objective', () => {
  it('grades three clean marks and tracks peak temperature', () => {
    let run = createBrakePrecisionRun();
    run = recordBrakePrecisionProgress(run, 140, 240);
    run = recordBrakePrecisionProgress(run, 300, 280);
    run = recordBrakePrecisionProgress(run, 460, 305);
    expect(run).toEqual({ checkpoints: [140, 300, 460], checked: 3, clean: 3, peakTemperature: 305 });
    expect(brakePrecisionGrade(run)).toBe('excellent');
  });

  it('records skipped marks once and does not award marks above fade onset', () => {
    let run = createBrakePrecisionRun();
    run = recordBrakePrecisionProgress(run, 301, 330);
    expect(run).toEqual({ checkpoints: [140, 300, 460], checked: 2, clean: 0, peakTemperature: 330 });
    run = recordBrakePrecisionProgress(run, 301, 200);
    expect(run).toEqual({ checkpoints: [140, 300, 460], checked: 2, clean: 0, peakTemperature: 330 });
    run = recordBrakePrecisionProgress(run, 460, 290);
    expect(run).toEqual({ checkpoints: [140, 300, 460], checked: 3, clean: 1, peakTemperature: 330 });
    expect(brakePrecisionGrade(run)).toBe('needs-work');
  });

  it('handles invalid telemetry conservatively', () => {
    const run = recordBrakePrecisionProgress(createBrakePrecisionRun(), 140, Number.NaN);
    expect(run.clean).toBe(0);
    expect(run.peakTemperature).toBe(940);
  });

  it('places checks before three separated high-curvature track corners', () => {
    const points = Array.from({ length: 600 }, (_, i) => {
      const angle = (i / 600) * Math.PI * 2;
      const radius = 220 + 45 * Math.sin(3 * angle) + 25 * Math.cos(2 * angle);
      return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
    });
    const checkpoints = buildBrakePrecisionCheckpoints(points, 320);
    expect(checkpoints).toHaveLength(3);
    expect(checkpoints.every((distance) => distance > 0 && distance < 600)).toBe(true);
    expect(checkpoints[0]).toBeLessThan(checkpoints[1]);
    expect(checkpoints[1]).toBeLessThan(checkpoints[2]);
  });
});

describe('Waterline bend-call objective', () => {
  it('records correct, wrong and missed radio calls at separate checkpoints', () => {
    let run = createBendCallRun([8, 118, 408], [1, 2, 0]);
    run = stepBendCallRun(run, 8);
    expect(run.active).toBe(0);
    run = answerBendCall(run, 1);
    run = stepBendCallRun(run, 118);
    expect(run.active).toBe(1);
    run = answerBendCall(run, 0);
    run = stepBendCallRun(run, 408);
    expect(run.active).toBe(2);
    run = stepBendCallRun(run, 481);
    expect(run).toMatchObject({ next: 3, active: -1, called: 2, correct: 1, wrong: 1, missed: 1 });
  });

  it('marks all unanswered calls missed when a run ends', () => {
    const run = finishBendCallRun(createBendCallRun([8, 118, 408], [1, 2, 0]));
    expect(run).toMatchObject({ next: 3, active: -1, called: 0, correct: 0, wrong: 0, missed: 3 });
  });

  it('records every missed call when progress skips multiple response windows', () => {
    const run = stepBendCallRun(createBendCallRun([8, 118, 408], [1, 2, 0]), 600);
    expect(run).toMatchObject({ next: 3, active: -1, called: 0, correct: 0, wrong: 0, missed: 3 });
  });
});

describe('Ghost lap recorder, sampler and persistence parser', () => {
  it('records at the fixed cadence, force-closes the lap and interpolates poses', () => {
    const recorder = createGhostRecorder();
    expect(recordGhostSample(recorder, 0.02, 10, 1, 20, 0)).toBe(true);
    expect(recordGhostSample(recorder, 0.05, 10.5, 1, 20.5, 0)).toBe(false);
    expect(recordGhostSample(recorder, 0.12, 11, 1, 21, 0.2)).toBe(true);
    expect(recordGhostSample(recorder, 0.12, 99, 1, 99, 0)).toBe(false);
    expect(recordGhostSample(recorder, 10, 100, 2, 200, Math.PI / 2, true)).toBe(true);

    const snapshot = snapshotGhostLap(recorder);
    expect(snapshot).not.toBeNull();
    expect(snapshot!.samples).toHaveLength(3);
    expect(snapshot!.samples[0]).toEqual([0.02, 10, 1, 20, 0]);
    expect(snapshot!.samples[1]).toEqual([0.12, 11, 1, 21, 0.2]);
    expect(snapshot!.samples[2]).toEqual([10, 100, 2, 200, 1.571]);

    const parsed = parseGhostLap(JSON.parse(JSON.stringify(snapshot)));
    expect(parsed).not.toBeNull();
    const start = sampleGhostAt(parsed, 0);
    expect(start).toMatchObject({ x: 10, y: 1, z: 20 });
    const mid = sampleGhostAt(parsed, 0.07);
    expect(mid!.x).toBeCloseTo(10.5);
    expect(mid!.z).toBeCloseTo(20.5);
    expect(mid!.yaw).toBeCloseTo(0.1);
    const end = sampleGhostAt(parsed, 999);
    expect(end!.x).toBe(100);
    expect(end!.yaw).toBeCloseTo(1.571);
    expect(sampleGhostAt(null, 1)).toBeNull();
    expect(sampleGhostAt({ samples: [] }, 1)).toBeNull();
    expect(sampleGhostAt(parsed, Number.NaN)).toBeNull();
  });

  it('requires at least two samples and rejects invalid poses or corrupt payloads', () => {
    const recorder = createGhostRecorder();
    expect(snapshotGhostLap(recorder)).toBeNull();
    expect(recordGhostSample(recorder, Number.NaN, 0, 0, 0, 0)).toBe(false);
    expect(recordGhostSample(recorder, -1, 0, 0, 0, 0)).toBe(false);
    expect(recordGhostSample(recorder, 1, 501, 0, 0, 0)).toBe(false);
    expect(recordGhostSample(recorder, 1, 0, 130, 0, 0)).toBe(false);
    expect(recordGhostSample(recorder, 1, 0, 0, 0, 0)).toBe(true);
    expect(snapshotGhostLap(recorder)).toBeNull();

    expect(parseGhostLap(null)).toBeNull();
    expect(parseGhostLap([])).toBeNull();
    expect(parseGhostLap({ samples: [[0, 0, 0, 0, 0]] })).toBeNull();
    expect(parseGhostLap({ samples: [[0, 0, 0, 0, 0], [0, 1, 1, 1, 1]] })).toBeNull();
    expect(parseGhostLap({ samples: [[0, 0, 0, 0, 0], [1, Number.NaN, 1, 1, 1]] })).toBeNull();
    expect(parseGhostLap({ samples: [[0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1]] })).toBeNull();
    expect(GHOST_MAX_SAMPLES).toBeGreaterThan(600);
  });

  it('parses per-course records, drops invalid courses and preserves valid ghosts', () => {
    const ghost = { samples: [[0.02, 10, 1, 20, 0], [0.12, 11, 1, 21, 0.2]] };
    const parsed = parseCourseRecords(JSON.stringify({
      'deccan-ridge': { lap: 42.5, drift: 1200.9, driftMultiplier: 2.4, car: '  Veloria Aurora  ', ghost, ignored: 'x' },
      'reservoir-loop': { lap: -5, drift: 'fast', driftMultiplier: 9, car: '\u0000', ghost: { samples: [[0, 0, 0, 0, 0]] } },
      'monsoon-ascent': { lap: 120, drift: 400, driftMultiplier: 1, car: 'Taurex Tempesta Coupé' },
      'unknown-course': { lap: 10 }
    }));
    expect(Object.keys(parsed)).toEqual(['deccan-ridge', 'monsoon-ascent']);
    expect(parsed['deccan-ridge']).toEqual({
      lap: 42.5,
      drift: 1200,
      driftMultiplier: 2,
      car: 'Veloria Aurora',
      ghost: { samples: ghost.samples }
    });
    expect(parsed['monsoon-ascent']).toEqual({ lap: 120, drift: 400, driftMultiplier: 1, car: 'Taurex Tempesta Coupé' });
  });

  it('projects a ghost lap onto the track and reports live time deltas per progress', () => {
    const track = Array.from({ length: 12 }, (_, i) => ({
      x: Math.cos((i / 12) * Math.PI * 2) * 100,
      z: Math.sin((i / 12) * Math.PI * 2) * 100
    }));
    const lap = parseGhostLap({
      samples: track.map((p, i) => [i, p.x, 1, p.z, 0])
    });
    expect(lap).not.toBeNull();
    const timeline = buildGhostTimeline(lap, track);
    expect(timeline).not.toBeNull();
    expect(timeline!.duration).toBe(11);
    expect(timeline!.length).toBeCloseTo(11, 5);
    expect(ghostDeltaAt(timeline, 0, 0.2)).toBeCloseTo(0.2);
    expect(ghostDeltaAt(timeline, 5, 4)).toBeCloseTo(-1);
    expect(ghostDeltaAt(timeline, 5.5, 6)).toBeCloseTo(0.5);
    expect(ghostDeltaAt(timeline, 20, 12)).toBeCloseTo(1);
    expect(ghostDeltaAt(timeline, Number.NaN, 1)).toBeNull();
    expect(ghostDeltaAt(null, 1, 1)).toBeNull();
    expect(buildGhostTimeline(lap, [])).toBeNull();
    expect(buildGhostTimeline({ samples: [[0, 0, 0, 0, 0]] }, track)).toBeNull();
    expect(buildGhostTimeline({ samples: [[0, 100, 1, 0, 0], [1, 100, 1, 0, 0]] }, track)).toBeNull();
  });

  it('interpolates yaw creep across the wrap-around boundary', () => {
    const lap = parseGhostLap({ samples: [[0, 0, 0, 0, 3.1], [1, 10, 0, 0, -3.1]] });
    expect(lap).not.toBeNull();
    const mid = sampleGhostAt(lap, 0.5);
    expect(mid).not.toBeNull();
    expect(Math.abs(mid!.yaw)).toBeCloseTo(Math.PI, 2);
    expect(mid!.x).toBeCloseTo(5);
  });

  it('rejects corrupt per-course storage and out-of-range values', () => {
    expect(parseCourseRecords(null)).toEqual({});
    expect(parseCourseRecords('')).toEqual({});
    expect(parseCourseRecords('not-json')).toEqual({});
    expect(parseCourseRecords('[]')).toEqual({});
    expect(parseCourseRecords('{"deccan-ridge":42}')).toEqual({});
    expect(parseCourseRecords(JSON.stringify({ 'deccan-ridge': { lap: 36000, drift: 1e9 } }))).toEqual({});
    expect(parseCourseRecords(JSON.stringify({ 'deccan-ridge': { car: 'x'.repeat(80) } }))).toEqual({ 'deccan-ridge': { car: 'x'.repeat(64) } });
  });
});

describe('Waterline low-road inspection objective', () => {
  it('records a site only when the car slows inside its inspection zone', () => {
    let run = createInspectionRun([100, 200]);
    run = stepInspectionRun(run, 90, 24);
    expect(run.inspected).toBe(0);
    run = stepInspectionRun(run, 100, 17);
    expect(run.inspected).toBe(1);
    expect(run.next).toBe(1);
  });

  it('clearly records high-speed and skipped sites as missed', () => {
    let run = createInspectionRun([100, 200]);
    run = stepInspectionRun(run, 100, 25);
    expect(run.active).toBe(true);
    run = stepInspectionRun(run, 125, 25);
    expect(run.missed).toBe(1);
    run = finishInspectionRun(run);
    expect(run).toMatchObject({ inspected: 0, missed: 2, next: 2, active: false });
  });
});

describe('Typed English copy & formatting', () => {
  it('formats English keys, interpolation, pluralization, speeds and lap deltas', () => {
    expect(parseLocale('en')).toBe('en');
    expect(parseLocale('hi')).toBe('en');
    expect(translate('menu.records')).toBe('COURSE RECORDS');
    expect(formatLapLabel(1)).toBe('1 LAP');
    expect(formatLapLabel(3)).toBe('3 LAPS');
    expect(formatSpeed(142.6)).toBe('143 KM/H');
    expect(formatLapTime(65.44)).toBe('1:05.4');
    expect(formatLapTime(-1)).toBe('--:--.-');
    expect(formatDelta(-1.234)).toBe('−1.23s');
    expect(formatDelta(0.456)).toBe('+0.46s');
    expect(formatDelta(0)).toBe('±0.00s');
  });
});

describe('URL-as-state deep-link parser', () => {
  it('parses valid course and car params and rejects invalid values', () => {
    expect(parseUrlState('?course=monsoon-ascent&car=12')).toEqual({
      course: 'monsoon-ascent',
      car: 12
    });
    expect(parseUrlState('?course=unknown&car=99')).toEqual({});
    expect(parseUrlState('?car=-1')).toEqual({});
    expect(buildUrlStateSearch('?foo=1', { course: 'reservoir-loop', car: 5 }))
      .toBe('?foo=1&course=reservoir-loop&car=5');
  });
});

describe('Ghost JSON export/import & sector splits', () => {
  it('round-trips a validated ghost JSON payload and rejects malformed payloads', () => {
    const rec = createGhostRecorder();
    recordGhostSample(rec, 0, 0, 1, 0, 0);
    recordGhostSample(rec, 1.0, 5, 1, 0, 0.1);
    recordGhostSample(rec, 2.0, 10, 1, 0, 0.2);
    const snap = snapshotGhostLap(rec)!;
    const json = exportGhostJson('deccan-ridge', snap, { lap: 2.0, car: 'Ashcombe Regent 11' });
    expect(json).not.toBeNull();
    const imported = importGhostJson(json!);
    expect(imported).not.toBeNull();
    expect(imported?.course).toBe('deccan-ridge');
    expect(imported?.lap).toBe(2);
    expect(imported?.ghost.samples.length).toBe(3);

    expect(importGhostJson('not json')).toBeNull();
    expect(importGhostJson(JSON.stringify({ format: 'wrong', course: 'deccan-ridge', ghost: snap }))).toBeNull();
    expect(importGhostJson(JSON.stringify({ format: 'horizon-drift-ghost-v1', course: '', ghost: snap }))).toBeNull();
  });

  it('computes equal-progress S1–S5 sector splits between two timelines', () => {
    const track = Array.from({ length: 60 }, (_, i) => ({ x: i * 2, z: 0 }));
    const refLap = parseGhostLap({
      samples: [
        [0, 0, 1, 0, 0],
        [5, 20, 1, 0, 0],
        [10, 40, 1, 0, 0]
      ]
    });
    const curLap = parseGhostLap({
      samples: [
        [0, 0, 1, 0, 0],
        [4.5, 20, 1, 0, 0],
        [9.0, 40, 1, 0, 0]
      ]
    });
    const refTl = buildGhostTimeline(refLap, track);
    const curTl = buildGhostTimeline(curLap, track);
    const splits = computeSectorSplits(refTl, curTl, 5);
    expect(splits).toHaveLength(5);
    expect(splits[0].label).toBe('S1');
    expect(splits[4].label).toBe('S5');
    expect(splits[4].deltaSeconds).toBeCloseTo(-1, 2);
    expect(splits[4].status).toBe('ahead');
  });
});

describe('Open-world landmarks, surfaces, rank & achievements', () => {
  it('parses valid world saves and rejects corrupt payloads safely', () => {
    expect(parseWorldSave('not-json').discovered).toEqual(['paddock-hub']);
    expect(parseWorldSave('{"discovered":["unknown","waterline-lake"],"distanceKm":-5,"exits":2,"nightDriven":true}'))
      .toMatchObject({
        version: 1,
        discovered: ['paddock-hub', 'waterline-lake'],
        distanceKm: 0,
        exits: 2,
        nightDriven: true,
        rainDriven: false
      });
  });

  it('discovers nearby landmarks, awards only earned achievements, and computes rank', () => {
    const positions = WORLD_LANDMARKS.map((lm, i) => ({ id: lm.id, name: lm.name, x: i * 100, z: 0, radius: 30 }));
    const found = checkLandmarkProximity(105, 0, positions, ['paddock-hub']);
    expect(found).toEqual(['waterline-lake']);

    const achs = evaluateAchievements(
      { discovered: ['paddock-hub', 'waterline-lake', 'deccan-ridge', 'horizon-city'], distanceKm: 5.4, exits: 1, nightDriven: true, rainDriven: false },
      []
    );
    expect(achs).toContain('first_discovery');
    expect(achs).toContain('world_explorer');
    expect(achs).toContain('city_visitor');
    expect(achs).toContain('clean_exit');
    expect(achs).toContain('night_driver');
    expect(achs).toContain('distance_5km');
    expect(achs).not.toContain('rain_runner');
    expect(achs).not.toContain('all_landmarks');

    expect(computeExplorerRank({ discovered: ['paddock-hub'], achievements: [], distanceKm: 0 }).id).toBe('C');
    expect(computeExplorerRank({ discovered: WORLD_LANDMARKS.map((l) => l.id), achievements: ['first_discovery', 'world_explorer', 'all_landmarks', 'city_visitor', 'clean_exit', 'night_driver', 'rain_runner', 'distance_5km'], distanceKm: 8 }).id).toBe('S+');
  });

  it('detects surface types, computes safe driver-side exit offset, and calculates waypoints', () => {
    expect(detectSurfaceAt({ radialOffset: 0, elevation: 5, wetness: 0, inTown: false })).toBe('asphalt');
    expect(detectSurfaceAt({ radialOffset: 0, elevation: 5, wetness: 0.7, inTown: false })).toBe('wet_asphalt');
    expect(detectSurfaceAt({ radialOffset: 10, elevation: 5, wetness: 0, inTown: false })).toBe('dirt');
    expect(detectSurfaceAt({ radialOffset: 20, elevation: 5, wetness: 0, inTown: false })).toBe('grass');
    expect(detectSurfaceAt({ radialOffset: 0, elevation: -1, wetness: 1, inTown: false })).toBe('water_edge');
    expect(detectSurfaceAt({ radialOffset: 90, elevation: 5, wetness: 0.1, inTown: true })).toBe('asphalt');

    const exit = computeSafeExitOffset(0, 0, 0, 2.7);
    expect(exit.x).toBeCloseTo(-2.7, 2);
    expect(exit.z).toBeCloseTo(0, 2);

    const wp = computeWaypointVector(0, 0, 100, 0);
    expect(wp.distanceM).toBe(100);
    expect(wp.bearingDeg).toBeCloseTo(90, 1);

    const nearest = findNearestLandmark(98, 2, [{ id: 'a', name: 'A', x: 0, z: 0 }, { id: 'b', name: 'B', x: 100, z: 0 }]);
    expect(nearest?.id).toBe('b');
  });
});

