// lib/calculator.ts
import { DATA, TEMPS, THICKNESSES, type Protein, type Temp } from './pasteurization-data';

export type TimeRow = { temp: Temp; minutes: number };

export function getPasteurizationTimes(
  protein: Protein,
  cut: string,
  thicknessInches: number
): TimeRow[] {
  const cutData = DATA[protein][cut];
  if (!cutData) throw new Error(`Unknown cut: ${protein}/${cut}`);

  return TEMPS.map(temp => ({
    temp,
    minutes: interpolate(cutData, thicknessInches, temp),
  }));
}

function interpolate(
  cutData: Record<number, Record<Temp, number>>,
  thickness: number,
  temp: Temp
): number {
  const thicknesses = [...THICKNESSES] as number[];

  if (thickness <= thicknesses[0]!) return cutData[thicknesses[0]!]![temp]!;
  if (thickness >= thicknesses[thicknesses.length - 1]!) {
    return cutData[thicknesses[thicknesses.length - 1]!]![temp]!;
  }

  const lower = thicknesses.filter(t => t <= thickness).at(-1)!;
  const upper = thicknesses.find(t => t > thickness)!;
  const ratio = (thickness - lower) / (upper - lower);

  return Math.round(
    cutData[lower]![temp]! + ratio * (cutData[upper]![temp]! - cutData[lower]![temp]!)
  );
}

export function formatTime(minutes: number): string {
  if (minutes === 0) return '0m';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}
