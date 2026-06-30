# Aura — Frontend Foundation

A living market-intelligence platform built on Magicbricks Research's PropIndex. This repository is the **Sprint 1 foundation**: the opening cinematic sequence (Earth-to-India descent), the floating navigation system, and a placeholder National Dashboard — built to be extended, not rebuilt.

No backend is implemented. All data in `lib/cities-data.ts` is static placeholder data shaped exactly like the real PropIndex feed will be, so wiring a backend later is a data-source swap, not a rewrite.

---

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15 (App Router) | Server Components by default, file-based routing, native Vercel deployment |
| UI runtime | React 19 | Required peer for current `@react-three/fiber` |
| Language | TypeScript (strict) | Domain types (`types/index.ts`) shared across data and components |
| Styling | Tailwind CSS + shadcn/ui primitives | Utility-first, themeable via CSS variables, no component library lock-in |
| Motion (DOM) | Framer Motion | Declarative scroll-reveal and state-driven UI motion |
| Motion (scroll/camera) | GSAP + ScrollTrigger | Scrubbed, frame-accurate camera animation tied to scroll position |
| 3D | React Three Fiber + Drei + three.js | Declarative WebGL scene graph, matches the component model of the rest of the app |
| Smooth scroll | Lenis | Normalizes scroll feel across browsers, syncs with GSAP ScrollTrigger |

---

## Folder Structure

```
aura/
├── app/
│   ├── layout.tsx          Root layout — fonts, metadata, providers, nav
│   ├── page.tsx             Home page — composes Hero + Dashboard + Footer
│   └── globals.css          Design tokens (CSS vars), base resets, utility classes
│
├── components/
│   ├── ui/                  Reusable shadcn-style primitives (Button, Card, Badge)
│   ├── navigation/           FloatingNav — the frameless glass nav island
│   ├── hero/                 Hero — opening cinematic section
│   ├── scene/                 All React Three Fiber scene logic, isolated from UI
│   │   ├── AuraScene.tsx       Canvas root, composes everything below
│   │   ├── IndiaGlobe.tsx       Wireframe + glow sphere
│   │   ├── CityPulses.tsx       Breathing city light nodes
│   │   ├── ParticleField.tsx     Ambient particle backdrop
│   │   └── CameraRig.tsx         Scroll-driven camera animation (GSAP)
│   ├── dashboard/             NationalDashboard — placeholder metrics + city ranking
│   ├── layout/                 SiteFooter
│   └── providers/              SmoothScrollProvider (Lenis + GSAP sync)
│
├── lib/
│   ├── utils.ts               cn() class-merge helper (shadcn convention)
│   ├── gsap.ts                 Centralized GSAP plugin registration
│   ├── geo.ts                  lat/lng → 3D sphere position math
│   └── cities-data.ts          Static placeholder dataset, shaped like real PropIndex data
│
├── types/index.ts             Shared domain types (CityNode, NationalMetric, ...)
├── tailwind.config.ts          Design tokens: void/gold/silver/bone palette, motion curves
└── components.json             shadcn/ui CLI configuration
```

**Why this structure:** `scene/` is fully isolated from `dashboard/` and `navigation/` — the 3D layer can be developed, tested, and performance-tuned independently of the rest of the UI. `lib/cities-data.ts` is the single seam where real PropIndex data will plug in; no component imports raw data directly, everything goes through `types/index.ts`-shaped objects.

---

## Installation

Requires Node.js 20+ and npm 10+.

```bash
git clone <your-repo-url> aura
cd aura
npm install
npm run dev
```

Visit `http://localhost:3000`. The dev server uses Turbopack (`next dev --turbopack`) for fast refresh on the 3D scene files.

### Production build (local check)

```bash
npm run build
npm run start
```

---

## Pushing to GitHub

```bash
cd aura
git init
git add .
git commit -m "Aura — Sprint 1 frontend foundation"
git branch -M main
git remote add origin https://github.com/<your-org>/aura.git
git push -u origin main
```

---

## Deploying to Vercel

**Option A — Dashboard (recommended for first deploy):**
1. Push the repo to GitHub (above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — accept the defaults (`next build`, `npm install`).
4. Deploy. No environment variables are required for this sprint (no backend).

**Option B — CLI:**
```bash
npm install -g vercel
vercel login
vercel        # preview deployment
vercel --prod # production deployment
```

`vercel.json` in this repo pins the framework and build commands explicitly, so deploys are reproducible regardless of dashboard project settings.

---

## Notes for the Next Sprint

- **Data:** `lib/cities-data.ts` is the seam to replace with a real PropIndex API/CMS fetch. Keep the `CityNode` / `NationalMetric` shapes in `types/index.ts` as the contract.
- **Camera system:** `CameraRig.tsx` currently animates a single dolly move (orbit → approach) across the Hero's scroll range. The full multi-stage descent (Scenes 1–6 from the experience architecture) should extend this same pattern — one ScrollTrigger-scrubbed timeline per stage — rather than introducing a second animation system.
- **Locality/Project altitudes:** not built in this sprint. The `CityPulses` → "descend into a city" interaction is the next logical extension point; it should reuse `CameraRig`'s scrub pattern, not a route change, per the no-pages architecture.
- **Performance:** `AuraScene` is dynamically imported with `ssr: false` and capped at `dpr={[1, 1.75]}`. If adding heavier geometry (real city skylines), introduce LOD swapping via `@react-three/drei`'s `<Detailed>` before increasing polygon budgets.
