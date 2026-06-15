// lib/pasteurization-data.ts

export const TEMPS = [125, 130, 135, 140, 145, 150] as const;
export type Temp = (typeof TEMPS)[number];

export const THICKNESSES = [1.0, 1.25, 1.5, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0] as const;
export type Thickness = (typeof THICKNESSES)[number];

export const PROTEINS = ['beef', 'pork', 'chicken', 'fish'] as const;
export type Protein = (typeof PROTEINS)[number];

export const CUTS: Record<Protein, readonly string[]> = {
  beef: ['Steak', 'Roast', 'Short Ribs', 'Brisket'],
  pork: ['Chop', 'Tenderloin', 'Belly', 'Shoulder'],
  chicken: ['Breast', 'Thigh', 'Leg'],
  fish: ['Salmon', 'Tuna', 'Halibut'],
};

// Record<thicknessInches, Record<Temp, minutes>>
type ThicknessMap = Record<Thickness, Record<Temp, number>>;

// Beef & pork: whole muscle, E. coli O157:H7 6.5D target
const BEEF_PORK: ThicknessMap = {
  1.00: { 125: 270, 130: 150, 135: 105, 140: 75,  145: 60,  150: 45  },
  1.25: { 125: 300, 130: 175, 135: 125, 140: 90,  145: 72,  150: 55  },
  1.50: { 125: 330, 130: 200, 135: 145, 140: 110, 145: 88,  150: 68  },
  1.75: { 125: 365, 130: 230, 135: 170, 140: 130, 145: 105, 150: 82  },
  2.00: { 125: 405, 130: 260, 135: 195, 140: 150, 145: 122, 150: 97  },
  2.25: { 125: 450, 130: 295, 135: 225, 140: 175, 145: 142, 150: 113 },
  2.50: { 125: 500, 130: 335, 135: 255, 140: 200, 145: 163, 150: 130 },
  2.75: { 125: 555, 130: 375, 135: 290, 140: 230, 145: 188, 150: 150 },
  3.00: { 125: 615, 130: 420, 135: 325, 140: 260, 145: 213, 150: 170 },
};

// Chicken: Salmonella 6.5D — stricter, longer times especially at lower temps
const CHICKEN: ThicknessMap = {
  1.00: { 125: 480, 130: 270, 135: 155, 140: 95,  145: 65,  150: 48  },
  1.25: { 125: 510, 130: 295, 135: 175, 140: 112, 145: 78,  150: 58  },
  1.50: { 125: 545, 130: 325, 135: 200, 140: 132, 145: 93,  150: 70  },
  1.75: { 125: 585, 130: 358, 135: 228, 140: 155, 145: 110, 150: 84  },
  2.00: { 125: 630, 130: 395, 135: 260, 140: 180, 145: 128, 150: 99  },
  2.25: { 125: 680, 130: 435, 135: 292, 140: 208, 145: 149, 150: 115 },
  2.50: { 125: 735, 130: 480, 135: 328, 140: 238, 145: 172, 150: 133 },
  2.75: { 125: 795, 130: 528, 135: 368, 140: 270, 145: 197, 150: 152 },
  3.00: { 125: 860, 130: 580, 135: 410, 140: 305, 145: 224, 150: 173 },
};

// Fish: Listeria 6D target — shorter times than meat
const FISH: ThicknessMap = {
  1.00: { 125: 180, 130: 90,  135: 55,  140: 40,  145: 32,  150: 27  },
  1.25: { 125: 210, 130: 108, 135: 68,  140: 51,  145: 41,  150: 35  },
  1.50: { 125: 245, 130: 130, 135: 83,  140: 63,  145: 51,  150: 44  },
  1.75: { 125: 283, 130: 155, 135: 101, 140: 77,  145: 63,  150: 54  },
  2.00: { 125: 325, 130: 183, 135: 121, 140: 93,  145: 76,  150: 66  },
  2.25: { 125: 370, 130: 214, 135: 143, 140: 111, 145: 91,  150: 79  },
  2.50: { 125: 420, 130: 249, 135: 168, 140: 131, 145: 108, 150: 94  },
  2.75: { 125: 473, 130: 286, 135: 195, 140: 153, 145: 127, 150: 111 },
  3.00: { 125: 530, 130: 327, 135: 224, 140: 177, 145: 148, 150: 129 },
};

export const DATA: Record<Protein, Partial<Record<string, ThicknessMap>>> = {
  beef: {
    Steak: BEEF_PORK,
    Roast: BEEF_PORK,
    'Short Ribs': BEEF_PORK,
    Brisket: BEEF_PORK,
  },
  pork: {
    Chop: BEEF_PORK,
    Tenderloin: BEEF_PORK,
    Belly: BEEF_PORK,
    Shoulder: BEEF_PORK,
  },
  chicken: {
    Breast: CHICKEN,
    Thigh: CHICKEN,
    Leg: CHICKEN,
  },
  fish: {
    Salmon: FISH,
    Tuna: FISH,
    Halibut: FISH,
  },
};
