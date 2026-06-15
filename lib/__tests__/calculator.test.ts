// lib/__tests__/calculator.test.ts
import { describe, it, expect } from 'vitest';
import { DATA, CUTS, PROTEINS, TEMPS } from '../pasteurization-data';

describe('data integrity', () => {
  it('every protein/cut/thickness/temp returns a positive number', () => {
    const thicknesses = [1.0, 1.25, 1.5, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0];
    for (const protein of PROTEINS) {
      for (const cut of CUTS[protein]) {
        for (const thickness of thicknesses) {
          for (const temp of TEMPS) {
            const entry = DATA[protein][cut][thickness]?.[temp];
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
