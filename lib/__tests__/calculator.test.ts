// lib/__tests__/calculator.test.ts
import { describe, it, expect } from 'vitest';
import { DATA, CUTS, PROTEINS, TEMPS, THICKNESSES } from '../pasteurization-data';
import { getPasteurizationTimes, formatTime } from '../calculator';

describe('data integrity', () => {
  it('every protein/cut/thickness/temp returns a positive number', () => {
    for (const protein of PROTEINS) {
      for (const cut of CUTS[protein]) {
        for (const thickness of THICKNESSES) {
          for (const temp of TEMPS) {
            const entry = DATA[protein][cut]?.[thickness]?.[temp];
            expect(
              entry,
              `${protein}/${cut}/${thickness}/${temp}`
            ).toBeTypeOf('number');
            expect(
              entry,
              `${protein}/${cut}/${thickness}/${temp}`
            ).toBeGreaterThan(0);
          }
        }
      }
    }
  });
});

describe('getPasteurizationTimes', () => {
  it('returns 6 rows covering all temps in order', () => {
    const rows = getPasteurizationTimes('beef', 'Steak', 1.0);
    expect(rows).toHaveLength(6);
    expect(rows.map(r => r.temp)).toEqual([125, 130, 135, 140, 145, 150]);
  });

  it('returns exact minutes for a known thickness', () => {
    const rows = getPasteurizationTimes('beef', 'Steak', 1.0);
    expect(rows[0]).toEqual({ temp: 125, minutes: 270 });
    expect(rows[1]).toEqual({ temp: 130, minutes: 150 });
  });

  it('linearly interpolates a midpoint thickness', () => {
    // 1.0" → 125°F = 270min, 1.25" → 125°F = 300min
    // 1.125" is the midpoint → (270 + 300) / 2 = 285
    const rows = getPasteurizationTimes('beef', 'Steak', 1.125);
    expect(rows[0]).toEqual({ temp: 125, minutes: 285 });
  });

  it('clamps to minimum thickness when under range', () => {
    const at1 = getPasteurizationTimes('beef', 'Steak', 1.0);
    const atUnder = getPasteurizationTimes('beef', 'Steak', 0.5);
    expect(atUnder[0].minutes).toBe(at1[0].minutes);
  });

  it('clamps to maximum thickness when over range', () => {
    const at3 = getPasteurizationTimes('beef', 'Steak', 3.0);
    const atOver = getPasteurizationTimes('beef', 'Steak', 4.0);
    expect(atOver[0].minutes).toBe(at3[0].minutes);
  });

  it('higher temp always yields shorter time', () => {
    const rows = getPasteurizationTimes('beef', 'Steak', 1.5);
    for (let i = 0; i < rows.length - 1; i++) {
      expect(rows[i]!.minutes).toBeGreaterThan(rows[i + 1]!.minutes);
    }
  });

  it('chicken takes longer than beef at same thickness and temp', () => {
    const beef = getPasteurizationTimes('beef', 'Steak', 1.5);
    const chicken = getPasteurizationTimes('chicken', 'Breast', 1.5);
    expect(chicken[0]!.minutes).toBeGreaterThan(beef[0]!.minutes);
  });

  it('throws on unknown cut', () => {
    expect(() => getPasteurizationTimes('beef', 'NotACut', 1.0)).toThrow('Unknown cut: beef/NotACut');
  });
});

describe('formatTime', () => {
  it('formats minutes only', () => {
    expect(formatTime(45)).toBe('45m');
  });

  it('formats hours only', () => {
    expect(formatTime(120)).toBe('2h');
  });

  it('formats hours and minutes', () => {
    expect(formatTime(150)).toBe('2h 30m');
  });

  it('formats 1 minute', () => {
    expect(formatTime(1)).toBe('1m');
  });

  it('formats 0 minutes as 0m', () => {
    expect(formatTime(0)).toBe('0m');
  });
});
