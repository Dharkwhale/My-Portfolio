# My-Portfolio

Personal portfolio of Salman Babatunde Sanusi, Frontend Engineer.

## Editorial Atelier · Light / Sunset / Dark

Branch `editorial-sunset-portfolio` carries the approved redesign for preview:
huge grotesk type with serif-italic accents, selected work with cover-first
screenshot sequences, an interactive check-in ticket, three hire paths with
matching CVs, and one elongated Light / Sunset / Dark toggle.

- Light = Burgundy Paper (ivory, wine, burgundy, blush)
- Sunset = peach, rose, coral sun and burgundy-plum; the sun lowers and the
  page deepens toward dusk as you scroll
- Dark = Graphite Rose (graphite, warm off-white, dusty rose)

## Run locally

```bash
git checkout editorial-sunset-portfolio
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Contact form

The EmailJS form only renders when `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID` and
`VITE_PUBLIC_KEY` are set in a local `.env` (never committed). Without them,
the contact section falls back to a working mailto and copy-email path.
