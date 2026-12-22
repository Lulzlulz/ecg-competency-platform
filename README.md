# ECG Interpretation Competency Platform

Open-source educational platform to improve and measure ECG interpretation ability.

**Educational tool only. Not a medical device. Not for clinical decision-making.**

## Deploy to Vercel

1. Go to https://vercel.com/new
2. Import this repository (`Lulzlulz/ecg-competency-platform`)
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

`vercel.json` is already included for SPA routing.

## Local development
```bash
npm install
npm run dev
```

## Notes
- Current ECG image is an educational schematic only.
- Scoring weights are experimental educational metrics.
- Progress is stored locally in the browser (IndexedDB).
