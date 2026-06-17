# Sous Vide Pasteurization Helper

A calculator that tells you how long to hold meat at a given sous vide temperature to achieve safe pasteurization. Pick a protein, cut, and thickness — the app shows total bath times across 125°F–150°F in 5° increments.

Data is sourced from Douglas Baldwin's *A Practical Guide to Sous Vide Cooking* (2008). Whole muscle cuts only.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables or API keys required.

## Tests

```bash
# Unit tests (calculator logic + data integrity)
npm run test:unit

# End-to-end tests (requires dev server or will start one automatically)
npm run test:e2e

# Typecheck + lint
npm run typecheck
npm run lint
```

## Tech Stack

- **Next.js 16** (pages router) + TypeScript strict
- **Vitest** — unit tests for the pasteurization calculator and data integrity
- **Playwright** — E2E tests across protein/cut/thickness combinations
- **GitHub Actions** — typecheck/lint → unit → 3-shard parallel Playwright

## Data

Pasteurization times are pre-computed total bath times from 40°F refrigerator temperature:

| Protein | Target pathogen | Reduction |
|---------|----------------|-----------|
| Beef, Pork | *E. coli* O157:H7 | 6.5D |
| Chicken | *Salmonella* | 6.5D |
| Fish | *Listeria* | 6D |

Times for thicknesses between table data points are linearly interpolated.
