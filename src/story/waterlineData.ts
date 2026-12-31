export interface WaterlineSector {
  id: string;
  name: string;
  grid: number;
  water: number;
  tod: number;
  rain: number;
  summary: string;
}

export interface WaterlineBendCall {
  id: string;
  callAt: number;
  name: string;
  nameHi: string;
  correctChoice: string;
  choices: Array<{ id: string; label: string; labelHi: string }>;
}

export interface WaterlineMission {
  id: string;
  sector: string;
  title: string;
  mode: 'circuit' | 'time' | 'drift';
  modeLabel: string;
  laps: number;
  timed: boolean;
  purpose: string;
  radioSpeaker: string;
  radioLine: string;
}

export interface WaterlineBeat {
  who: string;
  role: string;
  color: string;
  line: string;
}

export interface WaterlineCinematic {
  id: string;
  title: string;
  after: string;
  beats: WaterlineBeat[];
}

export interface WaterlineChoice {
  id: string;
  label: string;
  reply: string;
}

export interface WaterlineConversation {
  id: string;
  after: string;
  speaker: string;
  prompt: string;
  choices: [WaterlineChoice, WaterlineChoice];
}

export interface WaterlineNotebookEntry {
  id: string;
  title: string;
  after: string;
  note: string;
}

export interface WaterlineEnding {
  id: 'A' | 'B' | 'C';
  title: string;
  outcome: string;
}

export const WATERLINE_SECTORS: WaterlineSector[] = [
  { id: 'S1', name: 'Market Road', grid: 10, water: 0.0, tod: 0, rain: 0.0, summary: 'Evening shutters, Prakash’s tyre shop, and the series qualifying deadline.' },
  { id: 'S2', name: 'Ferry Bank', grid: 110, water: 0.6, tod: 2, rain: 0.0, summary: 'Stone steps meeting the rising reservoir line; Zoya’s precision benchmark.' },
  { id: 'S3', name: 'Cloud Bends', grid: 200, water: 0.6, tod: 1, rain: 0.3, summary: 'Blind ridge mist where Bala’s named corners become a real safety system.' },
  { id: 'S4', name: 'Quarry Descent', grid: 320, water: 0.6, tod: 2, rain: 0.9, summary: 'Wet braking under pressure; judgement over spectacle on steep switchbacks.' },
  { id: 'S5', name: 'The Low Road', grid: 470, water: 1.75, tod: 0, rain: 0.15, summary: 'Dawn on the road soon to go under—carrying its names forward.' }
];

const BEND_NAME_CHOICES: WaterlineBendCall['choices'] = [
  { id: 'kambles_chair', label: "Kamble’s Chair", labelHi: 'कांबले की कुर्सी' },
  { id: 'lalitas_washing', label: "Lalita’s Washing", labelHi: 'ललिता के कपड़े' },
  { id: 'sulochanas_goats', label: "Sulochana’s Goats", labelHi: 'सुलोचना की बकरियाँ' }
];

/** Sector-relative prompts approximate the notebook landmarks along the shared loop; calibrate their final offsets in a live route playtest. */
export const WATERLINE_BEND_CALLS: WaterlineBendCall[] = [
  { id: 'M06-C1', callAt: 8, name: "Lalita’s Washing", nameHi: 'ललिता के कपड़े', correctChoice: 'lalitas_washing', choices: BEND_NAME_CHOICES },
  { id: 'M06-C2', callAt: 118, name: "Sulochana’s Goats", nameHi: 'सुलोचना की बकरियाँ', correctChoice: 'sulochanas_goats', choices: BEND_NAME_CHOICES },
  { id: 'M06-C3', callAt: 408, name: "Kamble’s Chair", nameHi: 'कांबले की कुर्सी', correctChoice: 'kambles_chair', choices: BEND_NAME_CHOICES }
];

export const WATERLINE_MISSIONS: WaterlineMission[] = [
  { id: 'M01', sector: 'S1', title: 'Night Legs', mode: 'time', modeLabel: 'TIME ATTACK · 1 LAP', laps: 1, timed: true, purpose: 'Qualify for the regional series before 9 a.m. and establish Tara’s training goal.', radioSpeaker: 'BALA', radioLine: 'Sulochana’s Goats after the quarry—there were nine. Slow down for them anyway.' },
  { id: 'M02', sector: 'S1', title: 'Shutters', mode: 'circuit', modeLabel: 'CIRCUIT · 2 LAPS', laps: 2, timed: true, purpose: 'Race the changing settlement road as Bhosale’s relocation deadline approaches.', radioSpeaker: 'BHOSALE', radioLine: 'Forty-one households haven’t signed. The placement meeting is Friday.' },
  { id: 'M03', sector: 'S2', title: 'The Temple Bend', mode: 'drift', modeLabel: 'DRIFT TEST · 1 LAP', laps: 1, timed: true, purpose: 'Match Zoya’s control on Ferry Bank without shredding your tyres.', radioSpeaker: 'ZOYA', radioLine: 'Show me clean angle, not wasted rubber. Let’s see who set your alignment.' },
  { id: 'M04', sector: 'S2', title: 'Steps Under', mode: 'circuit', modeLabel: 'CIRCUIT · 2 LAPS', laps: 2, timed: true, purpose: 'Navigate the ferry landing loop as the waterline climbs.', radioSpeaker: 'TARA', radioLine: 'The bottom three steps are already under. Keep left past the old rope.' },
  { id: 'M05', sector: 'S3', title: 'Cloud Cover', mode: 'time', modeLabel: 'TIME ATTACK · 1 LAP', laps: 1, timed: true, purpose: 'Read the fog-bound ridge independently using Bala’s landmarks.', radioSpeaker: 'BALA', radioLine: 'Lalita’s Washing—tightens late after the culvert. Trust the landmark, not the glare.' },
  { id: 'M06', sector: 'S3', title: 'Names on the Radio', mode: 'time', modeLabel: 'CALL & RESPONSE · 1 LAP', laps: 1, timed: false, purpose: 'Take over bend calls on the open channel as Bala’s recall falters.', radioSpeaker: 'BALA', radioLine: 'I know what the bend does in the rain. I can’t get the name. You call it.' },
  { id: 'M07', sector: 'S4', title: 'The Long Forgiveness', mode: 'time', modeLabel: 'BRAKE PRECISION · 1 LAP', laps: 1, timed: false, purpose: 'Manage brake temperature on the wet quarry descent without fading.', radioSpeaker: 'PRAKASH', radioLine: 'Easy on the pedal down the slate cut. Save the fronts for the hairpin.' },
  { id: 'M08', sector: 'S4', title: 'Quarry Light', mode: 'circuit', modeLabel: 'CIRCUIT · 2 LAPS', laps: 2, timed: true, purpose: 'Peak rivalry with Zoya in heavy rain—choose judgement over a reckless pass.', radioSpeaker: 'ZOYA', radioLine: 'Standing water on the inside! Hold your line—I’m backing out.' },
  { id: 'M09', sector: 'S5', title: 'The Last Inspection', mode: 'time', modeLabel: 'INSPECTION RUN · 1 LAP', laps: 1, timed: false, purpose: 'Slow at three low-road survey points with Prakash to check workshop access, power continuity, and water exposure.', radioSpeaker: 'PRAKASH', radioLine: 'Check the turn-in, the old power line, and where the water reaches after rain. I need the whole picture.' },
  { id: 'M10', sector: 'S5', title: 'Low Road', mode: 'time', modeLabel: 'FINAL DRIVE · 1 LAP', laps: 1, timed: false, purpose: 'Carry the road’s names forward on the final dawn pass.', radioSpeaker: 'TARA', radioLine: 'Sulochana’s Goats. Nine. I was listening, Bala.' }
];

export const WATERLINE_CINEMATICS: WaterlineCinematic[] = [
  {
    id: 'C00',
    title: 'Night Shift',
    after: 'boot',
    beats: [
      { who: 'BALA', role: 'Mentor', color: '#f3b56c', line: 'Are we parked? Which bend is this—the one after the quarry? That’s Sulochana’s Goats. There were nine. Slow down for them.' },
      { who: 'TARA', role: 'Driver', color: '#38bdf8', line: 'Doing fifty, Bala. The prize is enough to start the city training—not to run away.' },
      { who: 'PRAKASH', role: 'Father · Tyre Shop', color: '#ff5733', line: 'Front left’s low. Nothing’s wrong with these tyres if you’re going to the hospital. Bring them back.' }
    ]
  },
  {
    id: 'C01',
    title: 'Forty-One Houses',
    after: 'M02',
    beats: [
      { who: 'BHOSALE', role: 'Liaison', color: '#a78bfa', line: 'Forty-one households haven’t signed. The placement meeting is Friday. There is time, Prakash—there isn’t endless time.' },
      { who: 'PRAKASH', role: 'Father · Tyre Shop', color: '#ff5733', line: 'You can promise a lot of things, Bhosale. Not the same street or workshop access.' }
    ]
  },
  {
    id: 'C02',
    title: 'The Steps',
    after: 'M04',
    beats: [
      { who: 'ZOYA', role: 'Rival', color: '#34d399', line: 'Look at the ferry steps. Next monsoon that whole landing is underwater. Your father sets your tyres—would he do mine?' },
      { who: 'TARA', role: 'Driver', color: '#38bdf8', line: 'He’ll complain. But he’ll set them straight.' }
    ]
  },
  {
    id: 'C03',
    title: 'A Name Missing',
    after: 'M06',
    beats: [
      { who: 'BALA', role: 'Mentor', color: '#f3b56c', line: 'I know this bend. I know what it does in the rain and where the bus leans. I just can’t get the name.' },
      { who: 'TARA', role: 'Driver', color: '#38bdf8', line: 'We can come back to it, Bala.' },
      { who: 'BALA', role: 'Mentor', color: '#f3b56c', line: 'No. You can call it. Take the notebook and learn.' }
    ]
  },
  {
    id: 'C04',
    title: 'The Tree',
    after: 'M09',
    beats: [
      { who: 'PRAKASH', role: 'Father · Tyre Shop', color: '#ff5733', line: 'Your mother planted that jackfruit tree the year the shop opened. You pinched the tube twice right under its shade.' },
      { who: 'TARA', role: 'Driver', color: '#38bdf8', line: 'I’m making a list for the new place—wide door, steady power, somewhere a customer can wait out of the road.' }
    ]
  },
  {
    id: 'C05',
    title: 'The Last Pass',
    after: 'M10',
    beats: [
      { who: 'BALA', role: 'Mentor', color: '#f3b56c', line: 'Which bend, Tara? How many?' },
      { who: 'TARA', role: 'Driver', color: '#38bdf8', line: 'Sulochana’s Goats. Nine. Good road, Bala.' },
      { who: 'MEENA', role: 'City Co-op', color: '#34d399', line: 'Your father signed the workshop transfer this morning. The city assessment slot is yours whenever you’re ready.' }
    ]
  }
];

export const WATERLINE_CONVERSATIONS: WaterlineConversation[] = [
  { id: 'S01', after: 'M01', speaker: 'BALA', prompt: 'Bala taps his watch by the market gate: "What did the timing sheet give us?"', choices: [{ id: 'told_time', label: 'Give him the exact time', reply: 'BALA: "Honest clock. Good. Now get some sleep before the shutters open."' }, { id: 'held_time', label: 'Make him ask again', reply: 'BALA: "Still stubborn at midnight. You’ll survive the city."' }] },
  { id: 'S02', after: 'M02', speaker: 'PRAKASH', prompt: 'Prakash sets two chipped tea cups on the tyre balancer.', choices: [{ id: 'took_cup', label: 'Take the chipped cup', reply: 'PRAKASH: "Don’t spill it on the ledger. Bhosale’s waiting till Friday."' }, { id: 'left_cup', label: 'Check the front-left pressure instead', reply: 'PRAKASH: "Always the car first. Drink it before it goes cold."' }] },
  { id: 'S03', after: 'M03', speaker: 'ZOYA', prompt: 'Zoya inspects your front tread after Temple Bend: "Your tyres. Who sets them?"', choices: [{ id: 'named_father', label: '"My father sets them."', reply: 'ZOYA: "Good. I like knowing the price before I ask him."' }, { id: 'kept_private', label: '"Someone good."', reply: 'ZOYA: "Does someone good still have a shop next month?"' }] },
  { id: 'S05', after: 'M05', speaker: 'BALA', prompt: 'In the mist above Cloud Bends, Bala pauses with the notebook open.', choices: [{ id: 'asked_bala', label: 'Ask Bala how he remembers every bend', reply: 'BALA: "You don’t remember tarmac, Tara. You remember who stood there."' }, { id: 'stay_quiet', label: 'Stay quiet and watch the fog lift', reply: 'BALA: "Good. Listen to the road before you name it."' }] },
  { id: 'S08', after: 'M08', speaker: 'ZOYA', prompt: 'At the bottom of Quarry Descent, Zoya pulls alongside in the rain.', choices: [{ id: 'acknowledge_zoya', label: '"Clean call backing out at the water."', reply: 'ZOYA: "Neither of us can afford a bent subframe before finals."' }, { id: 'keep_competitive', label: '"Next lap I’m braking ten metres later."', reply: 'ZOYA: "Try it on dry slate, not in monsoon runoff."' }] }
];

export const WATERLINE_NOTEBOOK: WaterlineNotebookEntry[] = [
  { id: 'NB-01', title: "Sulochana's Goats", after: 'M01', note: 'Quarry exit right-hander. Blind crest; Sulochana used to herd nine goats across at dusk.' },
  { id: 'NB-02', title: "Kamble's Chair", after: 'M03', note: 'Market Road hairpin. Old watchmaker’s bench marks the exact turn-in point.' },
  { id: 'NB-03', title: "Lalita's Washing", after: 'M05', note: 'Cloud Bends third apex. Tightens late after the stone culvert in fog.' },
  { id: 'NB-04', title: 'The Long Forgiveness', after: 'M07', note: 'Quarry Descent slate cut. Brake early in rain; front-left loads heavily.' },
  { id: 'NB-05', title: "Aji's Jackfruit", after: 'M09', note: 'Prakash’s workshop shade tree. Planted by Asha the year the shop opened.' },
  { id: 'NB-06', title: 'The Workshop Survey', after: 'M09', note: 'Three checks decide whether the low-road workshop can work: room to turn in, steady power, and how far rainwater reaches.' },
  { id: 'NB-07', title: "Bhosale's Gate", after: 'M10', note: 'Low Road barrier before the reservoir line. The last landmark before the climb.' }
];

export const WATERLINE_ENDINGS: WaterlineEnding[] = [
  { id: 'A', title: 'The Open Door', outcome: 'Tara qualifies cleanly for the city training programme on the agreed date; Prakash signs a workable workshop relocation plan.' },
  { id: 'B', title: 'The First Lesson', outcome: 'Tara delays departure briefly to help set up Prakash’s new workshop, then begins city training and teaching.' },
  { id: 'C', title: 'The Long Route', outcome: 'Tara takes a later city assessment slot, stays temporarily in Kharwadi, and begins local road-safety lessons with Bala’s notebook.' }
];

