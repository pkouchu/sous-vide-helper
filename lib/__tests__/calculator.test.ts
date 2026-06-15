// lib/__tests__/calculator.test.ts
import { describe, it, expect } from 'vitest';
import { DATA, CUTS, PROTEINS, TEMPS, THICKNESSES } from '../pasteurization-data';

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
