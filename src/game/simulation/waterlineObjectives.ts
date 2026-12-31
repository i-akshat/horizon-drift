export const BRAKE_PRECISION_CHECKPOINTS = [140, 300, 460] as const;
export const BRAKE_PRECISION_FADE_LIMIT = 310;

export interface BrakePrecisionRun {
  checkpoints: number[];
  checked: number;
  clean: number;
  peakTemperature: number;
}

export function buildBrakePrecisionCheckpoints(
  points: readonly { x: number; z: number }[],
  startIndex: number,
  count = 3
): number[] {
  const n = points.length;
  if (n < 20 || count < 1) return [...BRAKE_PRECISION_CHECKPOINTS];
  const wrap = (i: number) => (i % n + n) % n;
  const heading = (a: number, b: number) => Math.atan2(points[b].x - points[a].x, points[b].z - points[a].z);
  const bend = (i: number) => {
    let turn = heading(wrap(i - 6), wrap(i)) - heading(wrap(i), wrap(i + 6));
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    return Math.abs(turn);
  };

  const peaks = Array.from({ length: n }, (_, i) => ({ i, strength: bend(i) }))
    .filter(({ i, strength }) => strength >= bend(wrap(i - 1)) && strength >= bend(wrap(i + 1)))
    .sort((a, b) => b.strength - a.strength);
  const selected: number[] = [];
  for (const peak of peaks) {
    if (selected.every((i) => Math.min(Math.abs(i - peak.i), n - Math.abs(i - peak.i)) >= Math.max(30, n * 0.1))) {
      selected.push(peak.i);
      if (selected.length === count) break;
    }
  }
  if (selected.length < count) return [...BRAKE_PRECISION_CHECKPOINTS];

  return selected
    .map((apex) => wrap(apex - startIndex - 18))
    .sort((a, b) => a - b);
}

export function createBrakePrecisionRun(checkpoints: readonly number[] = BRAKE_PRECISION_CHECKPOINTS): BrakePrecisionRun {
  return { checkpoints: [...checkpoints], checked: 0, clean: 0, peakTemperature: 24 };
}

/** Record every checkpoint crossed, even if a low frame rate skips an exact distance. */
export function recordBrakePrecisionProgress(
  run: BrakePrecisionRun,
  distance: number,
  brakeTemperature: number
): BrakePrecisionRun {
  const temperature = Number.isFinite(brakeTemperature) ? Math.max(24, brakeTemperature) : 940;
  const next: BrakePrecisionRun = {
    checkpoints: run.checkpoints,
    checked: run.checked,
    clean: run.clean,
    peakTemperature: Math.max(run.peakTemperature, temperature)
  };

  while (next.checked < next.checkpoints.length && distance >= next.checkpoints[next.checked]) {
    if (temperature < BRAKE_PRECISION_FADE_LIMIT) next.clean += 1;
    next.checked += 1;
  }
  return next;
}

export function brakePrecisionGrade(run: BrakePrecisionRun): 'excellent' | 'steady' | 'needs-work' {
  if (run.checked >= 3 && run.clean === 3) return 'excellent';
  if (run.clean >= 2) return 'steady';
  return 'needs-work';
}
