# Akash Medicals — 3D-First Compliance Website

A mobile-first, responsive **React + JavaScript + Three.js** website built for **Akash Medicals** (Betiahata, Shastri Chowk Road, Gorakhpur), based on the Solverix pitch and tech brief.

## Key Features

- **Interactive 3D Glassmorphic Hero**: Procedurally rendered emerald glass medical cross, orbiting two-tone capsules, beveled tablets, orbital halo rings, and soft studio contact shadows (`@react-three/fiber` + `@react-three/drei`). Responsive on both desktop (pointer parallax) and mobile (`pan-y` scroll-safe touch).
- **Interactive 3D Counter QR Standee**: A real-time 3D acrylic A5 standee displaying a live scannable QR code mapped directly onto its face via `CanvasTexture`, plus a **print-ready A5 Standee preview modal** (`window.print()`).
- **Complete Compliance Structure**:
  - Header with working **Call**, **WhatsApp**, and **Check stock** actions
  - **Licence Details** (Firm name, Form 20, Form 21, Holder, Premises)
  - **Registered Pharmacist(s)** (supports multiple pharmacists + consent note)
  - **Medicine Stock Directory** (live search, status filter pills, mobile card view, desktop table — no online ordering)
  - **Location & Hours** with embedded map and direct Google Maps link
  - **Gorakhpur Local SEO** (`Pharmacy` JSON-LD schema + meta tags)
- **Zero TypeScript**: Pure React + JavaScript (`.js` / `.jsx`).
- **Easy Data Editing**: Update store details, licences, pharmacists, and stock in [`src/data/storeData.js`](src/data/storeData.js).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Easy Deployment

This is a pure static frontend build (`dist/`):

- **Vercel**: Import the repo → Framework preset: `Vite` → Build command: `npm run build` → Output: `dist`
- **Netlify**: Drag and drop the `dist` folder, or connect the repo with build command `npm run build` and publish directory `dist`
- **Cloudflare Pages**: Build command `npm run build`, output directory `dist`

## Pre-Launch Checklist

- [ ] Replace bracketed placeholders in `src/data/storeData.js` with verified details from original licence papers
- [ ] Add pharmacist photo(s) only after collecting written consent
- [ ] Confirm opening hours and WhatsApp number with the owner
- [ ] Remove/disable the demo notice banner in `src/App.jsx`
- [ ] Test scanning the printed A5 Counter QR standee on a phone
