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
