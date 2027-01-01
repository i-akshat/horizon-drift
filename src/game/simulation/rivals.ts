export interface RivalProfile {
  name: string;
  paceBias: number;
  laneBias: number;
  bendGrip: number;
  wetPace: number;
  reaction: number;
}

export interface RivalTrafficSample {
  gap: number; // Positive course-sample distance means the traffic is ahead.
  laneOffset: number;
  speed: number;
}

export const RIVAL_PROFILES: readonly RivalProfile[] = [
  { name: 'Asha Verma', paceBias: 1.8, laneBias: -0.45, bendGrip: 0.92, wetPace: -2.2, reaction: 0.75 },
  { name: 'Dev Malhotra', paceBias: 1.1, laneBias: 0.35, bendGrip: 0.88, wetPace: -1.5, reaction: 0.82 },
  { name: 'Meera Rao', paceBias: 0.6, laneBias: -0.75, bendGrip: 1.02, wetPace: -0.8, reaction: 0.68 },
  { name: 'Kabir Singh', paceBias: 1.4, laneBias: 0.7, bendGrip: 0.84, wetPace: -2.8, reaction: 0.88 },
  { name: 'Nila Iyer', paceBias: -0.2, laneBias: -0.25, bendGrip: 1.08, wetPace: -0.5, reaction: 0.64 },
  { name: 'Arjun Bose', paceBias: 0.9, laneBias: 0.55, bendGrip: 0.96, wetPace: -1.8, reaction: 0.79 },
  { name: 'Zara Khan', paceBias: -0.4, laneBias: -0.65, bendGrip: 1.12, wetPace: -0.7, reaction: 0.62 },
  { name: 'Rohan Dutt', paceBias: 0.3, laneBias: 0.25, bendGrip: 0.94, wetPace: -1.2, reaction: 0.86 },
  { name: 'Ishan Gill', paceBias: 1.6, laneBias: -0.15, bendGrip: 0.86, wetPace: -2.4, reaction: 0.91 },
  { name: 'Leena Das', paceBias: -0.8, laneBias: 0.8, bendGrip: 1.05, wetPace: -0.9, reaction: 0.71 },
  { name: 'Vihaan Shah', paceBias: 0.1, laneBias: -0.5, bendGrip: 0.98, wetPace: -1.0, reaction: 0.74 }
] as const;

export function rivalTargetSpeed(
  baseTopSpeed: number,
  profile: RivalProfile,
  gap: number,
  bendRadians: number,
  rain: number,
  playerBehind: boolean
): number {
  const stableGap = Math.max(-20, Math.min(20, gap));
  const catchup = playerBehind ? stableGap * 0.16 : stableGap * 0.1;
  const bendLimit = Math.max(0, bendRadians - 0.08) * 12 * profile.bendGrip;
  const weather = Math.max(0, Math.min(1, rain)) * profile.wetPace;
  return baseTopSpeed + profile.paceBias + catchup - bendLimit + weather;
}

export function rivalLaneOffset(
  profile: RivalProfile,
  progressIndex: number,
  baseLane: number,
  currentSpeed = 0,
  traffic: readonly RivalTrafficSample[] = []
): number {
  const rhythm = Math.sin(progressIndex * 0.021 + profile.reaction * 4) * profile.laneBias;
  const preferred = Math.max(-4.8, Math.min(4.8, baseLane + rhythm));
  const blocked = traffic.some(sample =>
    sample.gap > 0.5 &&
    sample.gap < 18 &&
    sample.speed < currentSpeed - 0.5 &&
    Math.abs(sample.laneOffset - preferred) < 1.7
  );
  if (!blocked) return preferred;

  let passingLane = preferred;
  let bestClearance = 1.8;
  for (const side of [-1, 1]) {
    const candidate = preferred + side * 2.2;
    if (Math.abs(candidate) > 4.8) continue;
    let clearance = 5.2 - Math.abs(candidate);
    for (const sample of traffic) {
      if (sample.gap > 0.5 && sample.gap < 18) {
        clearance = Math.min(clearance, Math.abs(candidate - sample.laneOffset));
      }
    }
    if (clearance > bestClearance) {
      passingLane = candidate;
      bestClearance = clearance;
    }
  }
  return passingLane;
}
