export const DEFAULT_TRACK_PROFILE_ID = 'deccan-ridge';

export const TRACK_PROFILES = [
  {
    id: DEFAULT_TRACK_PROFILE_ID,
    label: 'RIDGE CIRCUIT',
    description: 'A balanced highland circuit with long ridge straights and flowing linked bends.',
    terrain: {
      grass: [78, 120, 42],
      soil: [192, 162, 108],
      rock: [118, 108, 98],
      highland: [236, 240, 250]
    },
    radius: (angle: number) => 220 + 45 * Math.sin(3 * angle) + 25 * Math.cos(2 * angle),
    elevation: (angle: number) => 4 + 2.5 * Math.sin(2 * angle)
  },
  {
    id: 'reservoir-loop',
    label: 'RESERVOIR LOOP',
    description: 'A tighter waterline route with close-spaced bends, a ferry quay, and a spillway crossing.',
    terrain: {
      grass: [65, 110, 66],
      soil: [176, 160, 119],
      rock: [99, 104, 92],
      highland: [216, 231, 231]
    },
    radius: (angle: number) => 220 + 34 * Math.sin(2 * angle + 0.6) + 22 * Math.cos(5 * angle + 0.3),
    elevation: (angle: number) => 4.8 + 4 * Math.sin(2 * angle + 0.55) + 1.25 * Math.sin(5 * angle)
  },
  {
    id: 'monsoon-ascent',
    label: 'MONSOON ASCENT',
    description: 'A climbing mountain route with sharper elevation changes, a cut-through tunnel, and a ridge weather station.',
    terrain: {
      grass: [63, 111, 79],
      soil: [154, 115, 99],
      rock: [99, 104, 112],
      highland: [210, 219, 231]
    },
    radius: (angle: number) => 220 + 32 * Math.sin(3 * angle + 0.4) + 36 * Math.cos(4 * angle - 0.2),
    elevation: (angle: number) => 5 + 5.2 * Math.sin(3 * angle - 0.25) + 1.3 * Math.cos(4 * angle)
  }
] as const;

export type TrackProfileId = (typeof TRACK_PROFILES)[number]['id'];

export function parseTrackProfileId(value: string | null): TrackProfileId {
  return TRACK_PROFILES.find((profile) => profile.id === value)?.id ?? DEFAULT_TRACK_PROFILE_ID;
}
