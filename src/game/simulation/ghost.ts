export const GHOST_SAMPLE_INTERVAL = 0.1;
export const GHOST_MAX_SAMPLES = 1800;

/** [timeSeconds, x, y, z, yawRadians] */
export type GhostSample = [number, number, number, number, number];

export interface GhostLap {
  samples: GhostSample[];
}

export interface GhostRecorder {
  samples: GhostSample[];
  nextT: number;
}

export interface GhostPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

const round = (value: number, decimals: number): number => {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
};

const normalizeAngle = (angle: number): number => Math.atan2(Math.sin(angle), Math.cos(angle));

const toPose = (sample: GhostSample): GhostPose => ({
  x: sample[1],
  y: sample[2],
  z: sample[3],
  yaw: normalizeAngle(sample[4])
});

export function createGhostRecorder(): GhostRecorder {
  return { samples: [], nextT: 0 };
}

/**
 * Append a sampled ghost pose. Normal updates respect the sampling cadence; `force`
 * records a final pose at lap completion when the time advanced since the last sample.
 */
export function recordGhostSample(
  recorder: GhostRecorder,
  t: number,
  x: number,
  y: number,
  z: number,
  yaw: number,
  force = false
): boolean {
  if (![t, x, y, z, yaw].every(Number.isFinite)) return false;
  if (t < 0 || t > 36000 || Math.abs(x) > 500 || Math.abs(z) > 500 || y < -10 || y > 120) return false;
  if (recorder.samples.length >= GHOST_MAX_SAMPLES) return false;
  if (!force && t + 0.0001 < recorder.nextT) return false;

  const last = recorder.samples[recorder.samples.length - 1];
  const roundedT = round(t, 2);
  if (last && roundedT <= last[0]) return false;
  recorder.samples.push([
    roundedT,
    round(x, 2),
    round(y, 2),
    round(z, 2),
    round(normalizeAngle(yaw), 3)
  ]);
  recorder.nextT = t + GHOST_SAMPLE_INTERVAL;
  return true;
}

export function snapshotGhostLap(recorder: GhostRecorder): GhostLap | null {
  if (recorder.samples.length < 2) return null;
  return { samples: recorder.samples.map((sample) => [...sample] as GhostSample) };
}

export function sampleGhostAt(lap: GhostLap | null | undefined, t: number): GhostPose | null {
  if (!lap || lap.samples.length === 0 || !Number.isFinite(t)) return null;
  const samples = lap.samples;
  const first = samples[0];
  const last = samples[samples.length - 1];
  if (t <= first[0]) return toPose(first);
  if (t >= last[0]) return toPose(last);

  let low = 0;
  let high = samples.length - 1;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (samples[mid][0] <= t) low = mid;
    else high = mid;
  }
  const a = samples[low];
  const b = samples[high];
  const span = b[0] - a[0];
  const f = span > 0 ? (t - a[0]) / span : 0;
  const yawDelta = Math.atan2(Math.sin(b[4] - a[4]), Math.cos(b[4] - a[4]));
  return {
    x: a[1] + (b[1] - a[1]) * f,
    y: a[2] + (b[2] - a[2]) * f,
    z: a[3] + (b[3] - a[3]) * f,
    yaw: normalizeAngle(a[4] + yawDelta * f)
  };
}

export interface GhostTrackPoint {
  x: number;
  z: number;
}

export interface GhostTimeline {
  /** Monotonic frontier of [time, lapProgress] pairs at new progress maxima. */
  frontier: Array<[number, number]>;
  duration: number;
  length: number;
}

/**
 * Project a recorded lap onto the track centreline so the HUD can compare the
 * live car's lap progress with the moment the ghost first reached that progress.
 */
export function buildGhostTimeline(
  lap: GhostLap | null | undefined,
  track: ReadonlyArray<GhostTrackPoint>
): GhostTimeline | null {
  if (!lap || lap.samples.length < 2 || track.length < 3) return null;
  const count = track.length;
  const half = count / 2;
  const nearestIndex = (x: number, z: number): number => {
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < count; i++) {
      const dx = track[i].x - x;
      const dz = track[i].z - z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  };
  const samples = lap.samples;
  let prevK = nearestIndex(samples[0][1], samples[0][3]);
  let progress = 0;
  let maxP = 0;
  const frontier: Array<[number, number]> = [[samples[0][0], 0]];
  for (let i = 1; i < samples.length; i++) {
    const k = nearestIndex(samples[i][1], samples[i][3]);
    let delta = k - prevK;
    delta = ((((delta + half) % count) + count) % count) - half;
    progress += delta;
    prevK = k;
    if (progress > maxP) {
      maxP = progress;
      frontier.push([samples[i][0], progress]);
    }
  }
  if (frontier.length < 2) return null;
  return { frontier, duration: samples[samples.length - 1][0], length: maxP };
}

/**
 * Time difference between the live car and the ghost at the same lap progress.
 * Negative values mean the live car reached that progress earlier (ahead).
 */
export function ghostDeltaAt(
  timeline: GhostTimeline | null | undefined,
  progress: number,
  lapTime: number
): number | null {
  if (!timeline || timeline.frontier.length < 2 || !Number.isFinite(progress) || !Number.isFinite(lapTime)) return null;
  const frontier = timeline.frontier;
  if (progress <= frontier[0][1]) return lapTime - frontier[0][0];
  if (progress >= timeline.length) return lapTime - frontier[frontier.length - 1][0];
  let low = 0;
  let high = frontier.length - 1;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (frontier[mid][1] <= progress) low = mid;
    else high = mid;
  }
  const a = frontier[low];
  const b = frontier[high];
  const span = b[1] - a[1];
  const ghostT = span > 0 ? a[0] + ((b[0] - a[0]) * (progress - a[1])) / span : b[0];
  return lapTime - ghostT;
}

export function parseGhostLap(raw: unknown): GhostLap | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const samplesRaw = (raw as { samples?: unknown }).samples;
  if (!Array.isArray(samplesRaw) || samplesRaw.length < 2 || samplesRaw.length > GHOST_MAX_SAMPLES) return null;
  const samples: GhostSample[] = [];
  let previousT = -1;
  for (const entry of samplesRaw) {
    if (!Array.isArray(entry) || entry.length !== 5) return null;
    const [t, x, y, z, yaw] = entry as unknown[];
    if (![t, x, y, z, yaw].every((value) => typeof value === 'number' && Number.isFinite(value))) return null;
    const time = t as number;
    const px = x as number;
    const py = y as number;
    const pz = z as number;
    const angle = yaw as number;
    if (time < 0 || time > 36000 || time <= previousT) return null;
    if (Math.abs(px) > 500 || Math.abs(pz) > 500 || py < -10 || py > 120 || Math.abs(angle) > 1000000) return null;
    samples.push([time, px, py, pz, angle]);
    previousT = time;
  }
  return { samples };
}

export const GHOST_EXPORT_FORMAT = 'horizon-drift-ghost-v1';

export interface GhostExportPayload {
  format: typeof GHOST_EXPORT_FORMAT;
  course: string;
  lap?: number;
  car?: string;
  ghost: GhostLap;
}

export interface SectorSplit {
  sector: number;
  label: string;
  progress: number;
  deltaSeconds: number;
  status: 'ahead' | 'behind' | 'even';
}

/**
 * Serialize a validated ghost lap into a portable JSON string for sharing without a backend.
 */
export function exportGhostJson(course: string, ghost: GhostLap, meta?: { lap?: number; car?: string }): string | null {
  const safeGhost = parseGhostLap(ghost);
  if (!safeGhost || typeof course !== 'string' || !course.trim()) return null;
  const payload: GhostExportPayload = {
    format: GHOST_EXPORT_FORMAT,
    course: course.trim().slice(0, 48),
    ghost: safeGhost
  };
  if (meta?.lap !== undefined && Number.isFinite(meta.lap) && meta.lap > 0) {
    payload.lap = round(meta.lap, 3);
  }
  if (meta?.car && typeof meta.car === 'string') {
    payload.car = meta.car.trim().slice(0, 64);
  }
  return JSON.stringify(payload);
}

/**
 * Validate and import a JSON string produced by `exportGhostJson`.
 */
export function importGhostJson(rawJson: string): GhostExportPayload | null {
  if (typeof rawJson !== 'string' || rawJson.length === 0 || rawJson.length > 200_000) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const obj = parsed as Record<string, unknown>;
  if (obj.format !== GHOST_EXPORT_FORMAT) return null;
  if (typeof obj.course !== 'string' || !obj.course.trim() || obj.course.length > 48) return null;
  const ghost = parseGhostLap(obj.ghost);
  if (!ghost) return null;
  const result: GhostExportPayload = {
    format: GHOST_EXPORT_FORMAT,
    course: obj.course.trim(),
    ghost
  };
  if (typeof obj.lap === 'number' && Number.isFinite(obj.lap) && obj.lap > 0 && obj.lap <= 36000) {
    result.lap = round(obj.lap, 3);
  }
  if (typeof obj.car === 'string' && obj.car.trim()) {
    result.car = obj.car.trim().slice(0, 64);
  }
  return result;
}

/**
 * Compare a live timeline against a reference ghost timeline at equal sector checkpoints (S1–S5).
 */
export function computeSectorSplits(
  reference: GhostTimeline | null | undefined,
  current: GhostTimeline | null | undefined,
  sectorCount = 5
): SectorSplit[] {
  if (!reference || !current || reference.length <= 0 || current.length <= 0) return [];
  const count = Math.max(1, Math.min(10, Math.floor(sectorCount)));
  const splits: SectorSplit[] = [];
  for (let i = 1; i <= count; i++) {
    const frac = i / count;
    const refProgress = reference.length * frac;
    const curProgress = current.length * frac;
    const refTime = ghostDeltaAt(reference, refProgress, 0);
    const curTime = ghostDeltaAt(current, curProgress, 0);
    if (refTime === null || curTime === null) continue;
    // ghostDeltaAt(t, p, 0) returns -ghostT(p), so currentT - refT = refTime - curTime.
    const delta = round(refTime - curTime, 3);
    const status: SectorSplit['status'] = delta < -0.01 ? 'ahead' : delta > 0.01 ? 'behind' : 'even';
    splits.push({
      sector: i,
      label: `S${i}`,
      progress: round(frac, 2),
      deltaSeconds: delta,
      status
    });
  }
  return splits;
}
