import type { BrakeCornerState, FourCornerBrakes } from '../../core/types';

const clamp = (v: number, min: number, max: number): number => Math.max(min, Math.min(max, v));

export function createCornerBrake(bias: number): BrakeCornerState {
  return { temp: 24, pressure: 1, wear: 0, fade: 0, bias, fault: false };
}

export function createFourCornerBrakes(): FourCornerBrakes {
  return {
    fl: createCornerBrake(0.31),
    fr: createCornerBrake(0.31),
    rl: createCornerBrake(0.19),
    rr: createCornerBrake(0.19)
  };
}

export interface BrakeStepInput {
  dt: number;
  speed: number;
  lateralVel: number;
  braking: boolean;
  wet: boolean;
  rain: number;
  frontLeftFault?: boolean;
}

export interface BrakeStepResult {
  totalEfficiency: number;
  maxTemp: number;
}

/**
 * Fixed-step 4-corner brake thermal, wear, and fade solver matching 05-driving-race.js.
 */
export function stepBrakes(brakes: FourCornerBrakes, input: BrakeStepInput): BrakeStepResult {
  const { dt, speed, lateralVel, braking, wet, rain, frontLeftFault = false } = input;
  const absSpeed = Math.abs(speed);
  const latLoad = clamp(lateralVel / 18, -0.25, 0.25);

  brakes.fl.fault = frontLeftFault;
  brakes.fl.pressure = frontLeftFault ? 0.28 : 1;

  const cornerLoad: Record<keyof FourCornerBrakes, number> = {
    fl: 1 - latLoad,
    fr: 1 + latLoad,
    rl: 1 - latLoad * 0.7,
    rr: 1 + latLoad * 0.7
  };

  let totalEfficiency = 0;
  let maxTemp = 24;

  for (const key of ['fl', 'fr', 'rl', 'rr'] as const) {
    const b = brakes[key];
    const isFront = key[0] === 'f';
    const energy = braking ? absSpeed * b.bias * cornerLoad[key] * b.pressure * 0.78 : 0;
    const coolRate = (isFront ? 0.028 : 0.022) + absSpeed * 0.00085 + (wet || rain > 0.25 ? 0.024 : 0);
    const cool = (b.temp - 24) * coolRate;

    b.temp = clamp(b.temp + dt * (energy - cool), 24, 940);
    if (braking) {
      b.wear = Math.min(1, b.wear + dt * (0.00045 + Math.max(0, b.temp - 450) * 0.000003));
    }
    b.fade = clamp((b.temp - 310) / 680, 0, 0.35);
    const eff = b.bias * b.pressure * (1 - b.fade) * (1 - b.wear * 0.15);
    totalEfficiency += eff;
    if (b.temp > maxTemp) maxTemp = b.temp;
  }

  return { totalEfficiency, maxTemp };
}
