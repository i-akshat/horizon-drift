export type WorldRegionId = 'paddock' | 'ridge' | 'forest' | 'lake' | 'city' | 'quarry';
export type SurfaceKind = 'asphalt' | 'wet_asphalt' | 'dirt' | 'grass' | 'water_edge';
export type ExplorerRankId = 'C' | 'B' | 'A' | 'S' | 'S+';

export interface WorldLandmark {
  id: string;
  name: string;
  region: WorldRegionId;
  regionLabel: string;
  description: string;
  /** Track point index to derive world coords from, or fixed world coords when `fixed` is set. */
  trackIndex: number;
  offset?: number;
  fixed?: { x: number; z: number; yaw: number };
  radius: number;
  isTown?: boolean;
}

export interface WorldAchievementDef {
  id: string;
  title: string;
  description: string;
}

export interface WorldSave {
  version: 1;
  discovered: string[];
  achievements: string[];
  distanceKm: number;
  exits: number;
  nightDriven: boolean;
  rainDriven: boolean;
}

export interface WorldAchievementInput {
  discovered: ReadonlyArray<string>;
  distanceKm: number;
  exits: number;
  nightDriven: boolean;
  rainDriven: boolean;
}

export interface ExplorerRank {
  id: ExplorerRankId;
  title: string;
  score: number;
}

export const WORLD_SAVE_VERSION = 1;

export const WORLD_LANDMARKS: ReadonlyArray<WorldLandmark> = [
  {
    id: 'paddock-hub',
    name: 'Horizon Paddock & Garage',
    region: 'paddock',
    regionLabel: 'DECCAN RIDGE',
    description: 'Central grid, service bay, and vehicle showroom.',
    trackIndex: 10,
    radius: 28
  },
  {
    id: 'waterline-lake',
    name: 'Waterline Lake Quay',
    region: 'lake',
    regionLabel: 'WATERLINE BASIN',
    description: 'Stone embankment overlooking the reservoir shoreline.',
    trackIndex: 70,
    radius: 34
  },
  {
    id: 'deccan-ridge',
    name: 'Deccan Ridge Overlook',
    region: 'ridge',
    regionLabel: 'HIGH RIDGE',
    description: 'Elevated basalt viewpoint across the outer valley.',
    trackIndex: 190,
    radius: 34
  },
  {
    id: 'forest-valley',
    name: 'Cedar Valley Turnout',
    region: 'forest',
    regionLabel: 'FOREST VALLEY',
    description: 'Shaded timberland bend suited for calm rain drives.',
    trackIndex: 310,
    radius: 34
  },
  {
    id: 'quarry-yard',
    name: 'Quarry Drift Yard',
    region: 'quarry',
    regionLabel: 'QUARRY SECTOR',
    description: 'Wide industrial hairpin apron for angle and braking tests.',
    trackIndex: 430,
    radius: 36
  },
  {
    id: 'horizon-city',
    name: 'Horizon City Boulevard',
    region: 'city',
    regionLabel: 'HORIZON CITY',
    description: 'Looping town boulevard with interior-mapped towers and traffic.',
    trackIndex: 550,
    fixed: { x: 225, z: -320, yaw: Math.PI / 2 },
    radius: 82,
    isTown: true
  }
];

export const WORLD_ACHIEVEMENTS: ReadonlyArray<WorldAchievementDef> = [
  { id: 'first_discovery', title: 'First Discovery', description: 'Discover your first landmark in Free Roam.' },
  { id: 'world_explorer', title: 'Valley Explorer', description: 'Discover 4 landmarks across the Deccan region.' },
  { id: 'all_landmarks', title: 'Full Map Discovery', description: 'Discover all 6 landmarks in the open world.' },
  { id: 'city_visitor', title: 'Urban Arrival', description: 'Drive or walk into Horizon City Boulevard.' },
  { id: 'clean_exit', title: 'Boots on Tarmac', description: 'Exit your vehicle and explore on foot.' },
  { id: 'night_driver', title: 'Night Shift', description: 'Explore the region under night skies.' },
  { id: 'rain_runner', title: 'Monsoon Explorer', description: 'Drive through active rain in Free Roam.' },
  { id: 'distance_5km', title: 'Long Road', description: 'Log 5.0 km of Free Roam driving.' }
];

const VALID_LANDMARK_IDS = new Set(WORLD_LANDMARKS.map((lm) => lm.id));
const VALID_ACHIEVEMENT_IDS = new Set(WORLD_ACHIEVEMENTS.map((a) => a.id));

export function createDefaultWorldSave(): WorldSave {
  return {
    version: WORLD_SAVE_VERSION,
    discovered: ['paddock-hub'],
    achievements: [],
    distanceKm: 0,
    exits: 0,
    nightDriven: false,
    rainDriven: false
  };
}

export function parseWorldSave(raw: string | null | undefined): WorldSave {
  const fallback = createDefaultWorldSave();
  if (!raw || typeof raw !== 'string') return fallback;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return fallback;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fallback;
  const obj = parsed as Record<string, unknown>;

  const discovered = Array.isArray(obj.discovered)
    ? Array.from(new Set(obj.discovered.filter((id): id is string => typeof id === 'string' && VALID_LANDMARK_IDS.has(id))))
    : fallback.discovered;
  if (!discovered.includes('paddock-hub')) discovered.unshift('paddock-hub');

  const achievements = Array.isArray(obj.achievements)
    ? Array.from(new Set(obj.achievements.filter((id): id is string => typeof id === 'string' && VALID_ACHIEVEMENT_IDS.has(id))))
    : [];

  const distanceKm = typeof obj.distanceKm === 'number' && Number.isFinite(obj.distanceKm) && obj.distanceKm >= 0 && obj.distanceKm < 100_000
    ? Math.round(obj.distanceKm * 1000) / 1000
    : 0;
  const exits = typeof obj.exits === 'number' && Number.isInteger(obj.exits) && obj.exits >= 0 && obj.exits < 1_000_000
    ? obj.exits
    : 0;

  return {
    version: WORLD_SAVE_VERSION,
    discovered,
    achievements,
    distanceKm,
    exits,
    nightDriven: obj.nightDriven === true,
    rainDriven: obj.rainDriven === true
  };
}

export function checkLandmarkProximity(
  x: number,
  z: number,
  positions: ReadonlyArray<{ id: string; x: number; z: number; radius: number }>,
  alreadyDiscovered: ReadonlyArray<string>
): string[] {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return [];
  const seen = new Set(alreadyDiscovered);
  const newlyFound: string[] = [];
  for (const lm of positions) {
    if (seen.has(lm.id)) continue;
    const dx = x - lm.x;
    const dz = z - lm.z;
    if (dx * dx + dz * dz <= lm.radius * lm.radius) {
      newlyFound.push(lm.id);
    }
  }
  return newlyFound;
}

export function evaluateAchievements(
  input: WorldAchievementInput,
  alreadyUnlocked: ReadonlyArray<string>
): string[] {
  const owned = new Set(alreadyUnlocked);
  const newlyUnlocked: string[] = [];
  const award = (id: string, condition: boolean) => {
    if (condition && VALID_ACHIEVEMENT_IDS.has(id) && !owned.has(id)) {
      owned.add(id);
      newlyUnlocked.push(id);
    }
  };

  const discoveredCount = new Set(input.discovered.filter((id) => VALID_LANDMARK_IDS.has(id))).size;
  award('first_discovery', discoveredCount >= 2);
  award('world_explorer', discoveredCount >= 4);
  award('all_landmarks', discoveredCount >= WORLD_LANDMARKS.length);
  award('city_visitor', input.discovered.includes('horizon-city'));
  award('clean_exit', input.exits >= 1);
  award('night_driver', input.nightDriven);
  award('rain_runner', input.rainDriven);
  award('distance_5km', Number.isFinite(input.distanceKm) && input.distanceKm >= 5);

  return newlyUnlocked;
}

export function computeExplorerRank(save: Pick<WorldSave, 'discovered' | 'achievements' | 'distanceKm'>): ExplorerRank {
  const lmCount = new Set(save.discovered.filter((id) => VALID_LANDMARK_IDS.has(id))).size;
  const achCount = new Set(save.achievements.filter((id) => VALID_ACHIEVEMENT_IDS.has(id))).size;
  const kmPts = Math.min(20, Math.floor((Number.isFinite(save.distanceKm) ? save.distanceKm : 0) * 2));
  const score = lmCount * 10 + achCount * 8 + kmPts;
  if (score >= 120) return { id: 'S+', title: 'Horizon Legend', score };
  if (score >= 90) return { id: 'S', title: 'Elite Driver', score };
  if (score >= 60) return { id: 'A', title: 'Expert Driver', score };
  if (score >= 30) return { id: 'B', title: 'Skilled Driver', score };
  return { id: 'C', title: 'Rookie', score };
}

export function detectSurfaceAt(params: {
  radialOffset: number;
  elevation: number;
  wetness: number;
  inTown: boolean;
}): SurfaceKind {
  if (params.elevation < -0.35) return 'water_edge';
  const onRoad = params.inTown || Math.abs(params.radialOffset) <= 7.2;
  if (onRoad) return params.wetness > 0.35 ? 'wet_asphalt' : 'asphalt';
  if (Math.abs(params.radialOffset) <= 13.5) return 'dirt';
  return 'grass';
}

export function computeSafeExitOffset(
  carX: number,
  carZ: number,
  carYaw: number,
  sideDistance = 2.6
): { x: number; z: number } {
  // Driver-side left exit offset perpendicular to car heading (`sin(yaw), cos(yaw)`).
  const rightX = Math.cos(carYaw);
  const rightZ = -Math.sin(carYaw);
  const clamp = (v: number) => Math.max(-488, Math.min(488, v));
  return {
    x: clamp(carX - rightX * sideDistance),
    z: clamp(carZ - rightZ * sideDistance)
  };
}

export function computeWaypointVector(
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number
): { distanceM: number; bearingDeg: number } {
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  const distanceM = Math.round(Math.hypot(dx, dz));
  const bearingDeg = ((Math.atan2(dx, dz) * 180) / Math.PI + 360) % 360;
  return { distanceM, bearingDeg };
}

export function findNearestLandmark(
  x: number,
  z: number,
  positions: ReadonlyArray<{ id: string; name: string; x: number; z: number }>
): { id: string; name: string; distanceM: number } | null {
  if (!positions.length || !Number.isFinite(x) || !Number.isFinite(z)) return null;
  let best = positions[0];
  let bestSq = (best.x - x) ** 2 + (best.z - z) ** 2;
  for (let i = 1; i < positions.length; i++) {
    const p = positions[i];
    const sq = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (sq < bestSq) {
      bestSq = sq;
      best = p;
    }
  }
  return { id: best.id, name: best.name, distanceM: Math.round(Math.sqrt(bestSq)) };
}
