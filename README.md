# AURELE — Luxury Smart Hardware React Landing Page

A modern, responsive React + Tailwind CSS v4 product landing page template built for flagship consumer hardware and audio products.

**Live demo:** https://aurele-three.vercel.app/

## Features
- **Dark & Light Mode**: Persistent theme toggle with custom CSS design tokens (`src/index.css`).
- **Real-Time 3D Products**: Every demo has a coded 3D model (three.js + React Three Fiber) with drag-to-rotate, auto-spin, studio lighting and live finish colors. Lazy-loaded, paused off-screen, and falls back to the product photo without WebGL.
- **3D Engineering Inspector**: Selecting a component turns the model to face it.
- **Interactive Finish Switcher**: Switch colorways & pricing in real time — the 3D material animates to the new finish.
- **Modern Motion Design**: 3D tilt cards with pointer spotlight, animated gradient borders, glass panels; respects `prefers-reduced-motion`.
- **Pre-Order Bag Drawer**: Slide-over cart with quantity controls and reservation confirmation.
- **5 Product Demos**: Headphones (`/`), Smart Ring (`/smart-ring`), Smartwatch (`/smartwatch`), Speaker (`/speaker`), E-Bike (`/ebike`).
- **Per-Demo Inner Pages**: Specs and Journal for every product (`/specs`, `/smart-ring/specs`, `/smartwatch/journal`, …), plus Contact (`/contact`) and a 404 page.

## Quick Start
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Customization
- **Colors & Theme Tokens**: Edit `:root` and `.dark` variables in `src/index.css`.
- **Product Data**: Every demo (finishes, hotspots, features, editions, testimonials, FAQs, press names, specs, journal posts) lives in `src/data/demosData.js`. Add a new object to `DEMOS` and its home, specs, and journal routes are created automatically.
- **Images**: Replace files in `public/images/`.
- **3D Models**: Each product model lives in `src/components/three/ProductModels.jsx`; size, resting angle, shadow height and hotspot camera angles are set in `src/components/three/modelRegistry.js`. Add `accent: "#hex"` to a finish to change its metal trim color.

## Documentation
Full buyer documentation is included in the download package, in the separate `Documentation` folder (open `index.html` in a browser).

## Linting
```bash
npm run lint
```
ESLint 9 flat config lives in `eslint.config.js` (React Hooks + React Refresh rules).

## Requirements
Node.js 20.19+ or 22.12+ (see `.nvmrc`).

## Deploy
```bash
npm run build                    # site at the domain root
npm run build -- --base=/shop/   # site in a sub-folder
```
Upload the contents of `dist/`. Rewrite rules for client-side routing are included for Netlify / Cloudflare Pages (`public/_redirects`), Vercel (`vercel.json`) and Apache (`public/.htaccess`). Full instructions are in the documentation that ships with the download package.

## Licence
See `LICENSE.md`.
