export type WaterlineEndingId = 'A' | 'B' | 'C';

export interface WaterlineSurveyResult {
  inspected: number;
  missed: number;
}

function recalledBendCount(value: string | undefined): number | null {
  if (!value) return null;
  const parts = value.split(',').map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
  return Math.max(0, Math.min(3, Math.floor(parts[0])));
}

export function readWaterlineSurvey(value: string | undefined): WaterlineSurveyResult | null {
  if (!value) return null;
  const parts = value.split(',').map(Number);
  if (
    parts.length !== 2 ||
    parts.some((part) => !Number.isInteger(part) || part < 0 || part > 3) ||
    parts[0] + parts[1] !== 3
  ) return null;
  return { inspected: parts[0], missed: parts[1] };
}

export function deriveWaterlineEnding(choices: Readonly<Record<string, string>>): WaterlineEndingId {
  const correctBends = recalledBendCount(choices['OBJECTIVE:M06']);
  const survey = readWaterlineSurvey(choices['OBJECTIVE:M09']);
  let score = 0;
  if (correctBends !== null) score += correctBends >= 2 ? 2 : Number(correctBends === 1);
  if (choices['OBJECTIVE:M07'] === 'excellent') score += 2;
  else if (choices['OBJECTIVE:M07'] === 'steady') score += 1;
  if (survey) score += survey.inspected === 3 ? 2 : Number(survey.inspected >= 2);
  if (choices.S03 === 'named_father') score += 1;
  if (choices.S08 === 'acknowledge_zoya') score += 1;
  return score >= 4 ? 'A' : score >= 2 ? 'B' : 'C';
}
