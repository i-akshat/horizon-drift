import type { QualityTier, SettingsState } from '../core/types';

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
