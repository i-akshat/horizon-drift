export type SupportedLocale = 'en';

export interface LocaleMeta {
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
  dir: 'ltr';
  intlTag: string;
}

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr', intlTag: 'en-US' }
};

export const SUPPORTED_LOCALES: ReadonlyArray<SupportedLocale> = ['en'];

/**
 * Typed English UI message dictionary and numeric/time formatting helpers.
 */
const MESSAGES = {
  en: {
    'menu.title': 'RACE CONTROL',
    'menu.records': 'COURSE RECORDS',
    'menu.garage': '46-CAR GARAGE',
    'menu.settings': 'SETTINGS',
    'menu.notebook': 'NOTEBOOK',
    'menu.credits': 'CREDITS',
    'menu.exit': 'EXIT',
    'records.clearAction': 'CLEAR ALL RECORDS...',
    'records.keep': 'KEEP RECORDS',
    'records.confirmClear': 'CLEAR EVERYTHING',
    'records.cleared': 'ALL COURSE RECORDS CLEARED',
    'records.empty': 'NO RECORD YET',
    'records.exportJson': 'EXPORT GHOST',
    'records.importJson': 'IMPORT GHOST',
    'records.exportCopied': 'GHOST JSON COPIED',
    'records.importOk': 'GHOST IMPORTED',
    'records.importInvalid': 'INVALID GHOST DATA',
    'ghost.label': 'GHOST',
    'ghost.on': 'GHOST ON',
    'ghost.off': 'GHOST OFF',
    'ghost.saved': 'GHOST SAVED',
    'ghost.none': 'NO GHOST',
    'ghost.ahead': 'AHEAD',
    'ghost.behind': 'BEHIND',
    'hud.brakeFault': 'FL BRAKE FAULT',
    'hud.tyreTemp': 'TYRE',
    'units.lapOne': '{count} LAP',
    'units.lapMany': '{count} LAPS',
    'units.kmh': '{value} KM/H'
  }
} as const;

export type MessageKey = keyof typeof MESSAGES.en;
export type MessageParams = Record<string, string | number>;

export function parseLocale(_raw: unknown): SupportedLocale {
  return 'en';
}

export function getActiveLocale(): SupportedLocale {
  return 'en';
}

export function translate(key: MessageKey, params?: MessageParams): string {
  const template: string = MESSAGES.en[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
  );
}

export function formatLapLabel(count: number): string {
  const safe = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  return translate(safe === 1 ? 'units.lapOne' : 'units.lapMany', { count: safe });
}

export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat(LOCALE_META.en.intlTag, options).format(value);
}

export function formatLapTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '--:--.-';
  const mins = Math.floor(seconds / 60);
  const rem = seconds - mins * 60;
  const whole = Math.floor(rem);
  const tenth = Math.floor((rem - whole) * 10 + 1e-6);
  const carriedWhole = tenth >= 10 ? whole + 1 : whole;
  const carriedTenth = tenth >= 10 ? 0 : tenth;
  const finalMins = carriedWhole >= 60 ? mins + 1 : mins;
  const finalWhole = carriedWhole >= 60 ? 0 : carriedWhole;
  return `${finalMins}:${String(finalWhole).padStart(2, '0')}.${carriedTenth}`;
}

export function formatDelta(deltaSeconds: number): string {
  if (!Number.isFinite(deltaSeconds)) return '±0.00s';
  const sign = deltaSeconds < -0.005 ? '−' : deltaSeconds > 0.005 ? '+' : '±';
  return `${sign}${Math.abs(deltaSeconds).toFixed(2)}s`;
}

export function formatSpeed(kmh: number): string {
  const safe = Number.isFinite(kmh) ? Math.max(0, Math.round(kmh)) : 0;
  return translate('units.kmh', { value: formatNumber(safe, { maximumFractionDigits: 0 }) });
}
