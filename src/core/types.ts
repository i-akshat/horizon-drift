export type RaceMode = 'circuit' | 'time' | 'drift';
export type QualityTier = 'low' | 'medium' | 'high';
export type HudMode = 'engineer' | 'visor' | 'minimal';

export interface BrakeCornerState {
  temp: number;
  pressure: number;
  wear: number;
  fade: number;
  bias: number;
  fault: boolean;
}

export interface FourCornerBrakes {
  fl: BrakeCornerState;
  fr: BrakeCornerState;
  rl: BrakeCornerState;
  rr: BrakeCornerState;
}

export interface VehicleSpec {
  name: string;
  cyl: number;
  rpm: number;
  turbo: number | boolean;
  kit: number;
  style: string;
  paint: number;
  a: number;
  t: number;
  g: number;
  snd?: string;
}

export interface SettingsState {
  masterVolume: number;
  musicVolume: number;
  quality: QualityTier;
  cameraShake: number;
  reducedMotion: boolean;
}

export type GameEventMap = {
  GAME_READY: { version: string };
  RACE_STARTED: { mode: RaceMode };
  RACE_PAUSED: { paused: boolean };
  VEHICLE_CHANGED: VehicleSpec;
  SETTINGS_CHANGED: Partial<SettingsState>;
  SHOWCASE_TOGGLED: { open: boolean };
};
