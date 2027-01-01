export function computeDriftPoints(lateralSpeed: number, forwardSpeed: number, dt: number): number {
  if (Math.abs(lateralSpeed) > 4 && Math.abs(forwardSpeed) > 10) {
    return Math.abs(lateralSpeed * forwardSpeed) * dt * 0.2;
  }
  return 0;
}

export function computeTireGripFactor(tireTemp: number): number {
  const coldPenalty = Math.max(0, 62 - tireTemp) * 0.007;
  const hotPenalty = Math.max(0, tireTemp - 108) * 0.005;
  return Math.max(0.62, Math.min(1, 1 - coldPenalty - hotPenalty));
}

export function computeLateralVelocityRetention(
  dt: number,
  vehicleGrip: number,
  tireGrip: number,
  handbraking: boolean,
  offRoad: boolean
): number {
  const damping = handbraking ? 1.3 : offRoad ? 4 : 8 * vehicleGrip * tireGrip;
  return Math.exp(-dt * damping);
}

export interface DriftComboState {
  active: boolean;
  multiplier: number;
  comboPoints: number;
  timer: number;
  bestMultiplier: number;
}

export interface DriftComboStep {
  awarded: number;
  multiplier: number;
  broke: boolean;
  active: boolean;
}

export const DRIFT_COMBO_WINDOW = 1.8;
export const DRIFT_COMBO_TIER_TWO = 600;
export const DRIFT_COMBO_TIER_THREE = 1800;
export const DRIFT_COMBO_MAX_MULTIPLIER = 3;

export function createDriftCombo(): DriftComboState {
  return { active: false, multiplier: 1, comboPoints: 0, timer: 0, bestMultiplier: 1 };
}

function comboMultiplierFor(points: number): number {
  if (points >= DRIFT_COMBO_TIER_THREE) return 3;
  if (points >= DRIFT_COMBO_TIER_TWO) return 2;
  return 1;
}

export function stepDriftCombo(
  state: DriftComboState,
  rawPoints: number,
  dt: number,
  crashed = false
): DriftComboStep {
  if (crashed) {
    const broke = state.active;
    state.active = false;
    state.multiplier = 1;
    state.comboPoints = 0;
    state.timer = 0;
    return { awarded: 0, multiplier: 1, broke, active: false };
  }
  const points = Number.isFinite(rawPoints) && rawPoints > 0 ? rawPoints : 0;
  if (points > 0) {
    state.active = true;
    state.comboPoints += points;
    state.timer = DRIFT_COMBO_WINDOW;
    state.multiplier = comboMultiplierFor(state.comboPoints);
    if (state.multiplier > state.bestMultiplier) state.bestMultiplier = state.multiplier;
    return { awarded: points * state.multiplier, multiplier: state.multiplier, broke: false, active: true };
  }
  if (!state.active) return { awarded: 0, multiplier: state.multiplier, broke: false, active: false };
  state.timer -= Math.max(0, Number.isFinite(dt) ? dt : 0);
  if (state.timer <= 0) {
    state.active = false;
    state.multiplier = 1;
    state.comboPoints = 0;
    state.timer = 0;
    return { awarded: 0, multiplier: 1, broke: true, active: false };
  }
  return { awarded: 0, multiplier: state.multiplier, broke: false, active: true };
}
