# Axel Langenskiöld — Portfolio

Personal portfolio. Vite + React, no other runtime dependencies.

Live: https://axellangenskiold.github.io/axel-portfolio/

## Run

```sh
npm install
npm run dev      # http://localhost:5173/axel-portfolio/
npm run build    # static site in dist/
```

## Structure

- `src/data.js` — profile and all external links
- `src/sections/Axel.jsx` — PrivacyLLM, CrackedVPN
- `src/sections/Shared.jsx` — collaborations with Gustaf Jensen: SwingMatch, Find the Fraud!, Guess My Wrapped
- `public/media/` — app icons, App Store screenshots and preview videos

## Deploy

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
