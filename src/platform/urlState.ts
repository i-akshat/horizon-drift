import { TRACK_PROFILES, type TrackProfileId } from '../game/track/trackProfiles';
import { type SupportedLocale } from '../i18n';

export interface UrlState {
  course?: TrackProfileId;
  lang?: SupportedLocale;
  car?: number;
}

const VALID_TRACK_IDS = new Set<string>(TRACK_PROFILES.map((profile) => profile.id));
const MAX_CAR_INDEX = 45;

/**
 * Parse shareable deep-link query params (`?course=monsoon-ascent&car=12&lang=hi`).
 * Invalid or out-of-range values are ignored rather than throwing.
 */
export function parseUrlState(search: string): UrlState {
  const state: UrlState = {};
  if (!search || typeof search !== 'string') return state;
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);

  const course = params.get('course');
  if (course && VALID_TRACK_IDS.has(course)) {
    state.course = course as TrackProfileId;
  }

  const lang = params.get('lang');
  if (lang === 'en' || lang === 'hi') {
    state.lang = lang;
  }

  const carRaw = params.get('car');
  if (carRaw !== null && /^\d{1,2}$/.test(carRaw)) {
    const car = Number(carRaw);
    if (Number.isInteger(car) && car >= 0 && car <= MAX_CAR_INDEX) {
      state.car = car;
    }
  }

  return state;
}

export function buildUrlStateSearch(baseSearch: string, patch: UrlState): string {
  const params = new URLSearchParams(baseSearch.startsWith('?') ? baseSearch : baseSearch ? `?${baseSearch}` : '');

  if (patch.course && VALID_TRACK_IDS.has(patch.course)) params.set('course', patch.course);
  if (patch.lang === 'en' || patch.lang === 'hi') params.set('lang', patch.lang);
  if (typeof patch.car === 'number' && Number.isInteger(patch.car) && patch.car >= 0 && patch.car <= MAX_CAR_INDEX) {
    params.set('car', String(patch.car));
  }

  const out = params.toString();
  return out ? `?${out}` : '';
}

export function applyUrlStateToStorage(search: string): UrlState {
  const state = parseUrlState(search);
  try {
    if (typeof localStorage === 'undefined') return state;
    if (state.course) localStorage.setItem('hd-track-profile', state.course);
    if (state.lang) localStorage.setItem('hd-language', state.lang);
    if (typeof state.car === 'number') localStorage.setItem('hd-car', String(state.car));
  } catch {
    // Ignore storage errors (private browsing / quota limits).
  }
  return state;
}

export function syncUrlStateParam(patch: UrlState): void {
  try {
    if (typeof window === 'undefined' || !window.history?.replaceState) return;
    const nextSearch = buildUrlStateSearch(window.location.search, patch);
    const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  } catch {
    // History API may be restricted in sandboxed frames.
  }
}
