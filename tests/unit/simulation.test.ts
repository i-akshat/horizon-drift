import { describe, expect, it } from 'vitest';
import { createFourCornerBrakes, stepBrakes } from '../../src/game/simulation/brakes';
import { computeDriftPoints, computeTireGripFactor } from '../../src/game/simulation/drift';
import { brakePrecisionGrade, buildBrakePrecisionCheckpoints, createBrakePrecisionRun, createInspectionRun, finishInspectionRun, recordBrakePrecisionProgress, stepInspectionRun } from '../../src/game/simulation/waterlineObjectives';
import { gameBus } from '../../src/core/events/bus';
import { DEFAULT_SETTINGS, DEFAULT_WATERLINE_SAVE, parseBestLap, parseSettings, parseWaterlineSave } from '../../src/platform/storage';
import { WATERLINE_MISSIONS, WATERLINE_SECTORS } from '../../src/story/waterlineData';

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
      completedMissions: 10,
      choices: { S01: 'told_time' },
      endingId: null
    });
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

