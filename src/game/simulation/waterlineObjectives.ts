export const BRAKE_PRECISION_CHECKPOINTS = [140, 300, 460] as const;
export const BRAKE_PRECISION_FADE_LIMIT = 310;

export interface BrakePrecisionRun {
  checkpoints: number[];
  checked: number;
  clean: number;
  peakTemperature: number;
}

export interface BendCallRun {
  checkpoints: number[];
  correctChoices: number[];
  next: number;
  active: number;
  called: number;
  correct: number;
  wrong: number;
  missed: number;
}

export const INSPECTION_OFFSETS = [96, 286, 476] as const;
export const INSPECTION_RADIUS = 24;
export const INSPECTION_SPEED_LIMIT = 18;

export interface InspectionRun {
  checkpoints: number[];
  inspected: number;
  missed: number;
  next: number;
  active: boolean;
}

export function createInspectionRun(checkpoints: readonly number[] = INSPECTION_OFFSETS): InspectionRun {
  return { checkpoints: [...checkpoints], inspected: 0, missed: 0, next: 0, active: false };
}

/** Inspect a station only while inside its route zone and below the safe survey speed. */
export function stepInspectionRun(run: InspectionRun, distance: number, speed: number): InspectionRun {
  const next = { ...run };
  if (next.next >= next.checkpoints.length) return next;
  const checkpoint = next.checkpoints[next.next];
  const delta = distance - checkpoint;
  next.active = Math.abs(delta) <= INSPECTION_RADIUS;
  if (next.active && Math.abs(speed) <= INSPECTION_SPEED_LIMIT) {
    next.inspected += 1;
    next.next += 1;
    next.active = false;
  } else if (delta > INSPECTION_RADIUS) {
    next.missed += 1;
    next.next += 1;
    next.active = false;
  }
  return next;
}

export function finishInspectionRun(run: InspectionRun): InspectionRun {
  return { ...run, next: run.checkpoints.length, active: false, missed: run.missed + run.checkpoints.length - run.next };
}

export function createBendCallRun(checkpoints: readonly number[], correctChoices: readonly number[]): BendCallRun {
  const length = Math.min(checkpoints.length, correctChoices.length);
  return { checkpoints: checkpoints.slice(0, length), correctChoices: correctChoices.slice(0, length), next: 0, active: -1, called: 0, correct: 0, wrong: 0, missed: 0 };
}

/** Open a short radio response window at each route landmark and record missed calls. */
export function stepBendCallRun(run: BendCallRun, distance: number, window = 72): BendCallRun {
  const next = { ...run };
  while (next.active >= 0 && distance > next.checkpoints[next.active] + window) {
    next.missed += 1;
    next.next = next.active + 1;
    next.active = -1;
  }
  while (next.active < 0 && next.next < next.checkpoints.length && distance > next.checkpoints[next.next] + window) {
    next.missed += 1;
    next.next += 1;
  }
  if (next.active < 0 && next.next < next.checkpoints.length && distance >= next.checkpoints[next.next]) {
    next.active = next.next;
  }
  return next;
}

export function answerBendCall(run: BendCallRun, choiceIndex: number): BendCallRun {
  if (run.active < 0) return run;
  const correct = choiceIndex === run.correctChoices[run.active];
  return { ...run, next: run.active + 1, active: -1, called: run.called + 1, correct: run.correct + Number(correct), wrong: run.wrong + Number(!correct) };
}

export function finishBendCallRun(run: BendCallRun): BendCallRun {
  return { ...run, next: run.checkpoints.length, active: -1, missed: run.missed + Math.max(0, run.checkpoints.length - run.next) };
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

