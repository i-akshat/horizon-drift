import type { QualityTier, SettingsState } from '../core/types';
import { parseGhostLap, type GhostLap } from '../game/simulation/ghost';
import { TRACK_PROFILES } from '../game/track/trackProfiles';

const clamp = (v: number, min: number, max: number): number => Math.max(min, Math.min(max, v));

export const DEFAULT_SETTINGS: SettingsState = {
  masterVolume: 0.82,
  musicVolume: 1,
  quality: 'high',
  cameraShake: 1,
  reducedMotion: false
};

export function sanitizeQualityTier(raw: unknown): QualityTier {
  if (raw === 'low' || raw === 'medium' || raw === 'high') return raw;
  return DEFAULT_SETTINGS.quality;
}

export function parseBestLap(raw: string | null): number {
  if (!raw) return 0;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 && n < 36000 ? n : 0;
}

export type GaragePaintMap = Record<number, string>;

export const MAX_GARAGE_CARS = 46;

export function normalizePaintHex(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const value = raw.trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(value) ? value : null;
}

export function parseGaragePaintMap(raw: string | null): GaragePaintMap {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const paints: GaragePaintMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!/^(0|[1-9]\d*)$/.test(key)) continue;
      const index = Number(key);
      if (index < 0 || index >= MAX_GARAGE_CARS) continue;
      const hex = normalizePaintHex(value);
      if (hex) paints[index] = hex;
    }
    return paints;
  } catch {
    return {};
  }
}

export interface CourseRecord {
  lap?: number;
  drift?: number;
  driftMultiplier?: number;
  car?: string;
  ghost?: GhostLap;
}

export type CourseRecordMap = Record<string, CourseRecord>;

const COURSE_IDS = new Set<string>(TRACK_PROFILES.map((profile) => profile.id));

export function parseCourseRecords(raw: string | null): CourseRecordMap {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const records: CourseRecordMap = {};
    for (const [courseId, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!COURSE_IDS.has(courseId)) continue;
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const input = value as Record<string, unknown>;
      const record: CourseRecord = {};
      if (typeof input.lap === 'number' && Number.isFinite(input.lap) && input.lap > 0 && input.lap < 36000) {
        record.lap = input.lap;
      }
      if (typeof input.drift === 'number' && Number.isFinite(input.drift) && input.drift > 0 && input.drift < 1e9) {
        record.drift = Math.floor(input.drift);
      }
      if (typeof input.driftMultiplier === 'number' && Number.isFinite(input.driftMultiplier)) {
        const multiplier = Math.round(input.driftMultiplier);
        if (multiplier >= 1 && multiplier <= 3) record.driftMultiplier = multiplier;
      }
      if (typeof input.car === 'string') {
        const car = input.car.replace(/[\u0000-\u001f]/g, '').trim().slice(0, 64);
        if (car) record.car = car;
      }
      const ghost = parseGhostLap(input.ghost);
      if (ghost) record.ghost = ghost;
      if (Object.keys(record).length > 0) records[courseId] = record;
    }
    return records;
  } catch {
    return {};
  }
}

export interface WaterlineSaveState {
  schemaVersion: 3;
  completedMissions: number;
  choices: Record<string, string>;
  endingId: 'A' | 'B' | 'C' | null;
}

export const DEFAULT_WATERLINE_SAVE: WaterlineSaveState = {
  schemaVersion: 3,
  completedMissions: 0,
  choices: {},
  endingId: null
};

export function parseWaterlineSave(raw: string | null): WaterlineSaveState {
  if (!raw) return { ...DEFAULT_WATERLINE_SAVE, choices: {} };
  try {
    const p = JSON.parse(raw) as Record<string, unknown>;
    if (!p || typeof p !== 'object') return { ...DEFAULT_WATERLINE_SAVE, choices: {} };
    const completed = typeof p.completedMissions === 'number' && Number.isFinite(p.completedMissions)
      ? Math.max(0, Math.min(10, Math.floor(p.completedMissions)))
      : 0;
    const choices: Record<string, string> = {};
    if (p.choices && typeof p.choices === 'object') {
      for (const [k, v] of Object.entries(p.choices as Record<string, unknown>)) {
        if (/^(S\d{2}|OBJECTIVE:M\d{2})$/.test(k) && typeof v === 'string') choices[k] = v;
      }
    }
    const endingId = p.endingId === 'A' || p.endingId === 'B' || p.endingId === 'C' ? p.endingId : null;
    return { schemaVersion: 3, completedMissions: completed, choices, endingId };
  } catch {
    return { ...DEFAULT_WATERLINE_SAVE, choices: {} };
  }
}

export function parseSettings(raw: string | null): SettingsState {
  if (!raw) return { ...DEFAULT_SETTINGS };
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_SETTINGS };
    const vol = typeof parsed.masterVolume === 'number' && Number.isFinite(parsed.masterVolume)
      ? clamp(parsed.masterVolume, 0, 1)
      : DEFAULT_SETTINGS.masterVolume;
    const mus = typeof parsed.musicVolume === 'number' && Number.isFinite(parsed.musicVolume)
      ? clamp(parsed.musicVolume, 0, 1)
      : DEFAULT_SETTINGS.musicVolume;
    const shake = typeof parsed.cameraShake === 'number' && Number.isFinite(parsed.cameraShake)
      ? clamp(parsed.cameraShake, 0, 1.5)
      : DEFAULT_SETTINGS.cameraShake;
    return {
      masterVolume: vol,
      musicVolume: mus,
      quality: sanitizeQualityTier(parsed.quality),
      cameraShake: shake,
      reducedMotion: Boolean(parsed.reducedMotion)
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
