# LogiX project brief

## Project

LogiX is a logistics company website for a frontend take-home assignment. The homepage introduces the logistics service and includes a KPI section for deliveries completed, on-time delivery rate, average delivery time, and fleet utilisation. Deadline: Wednesday 9 December 2026, 2:00 PM IST.

## Stack

- React + Vite, JavaScript only (no TypeScript)
- Plain CSS (no Tailwind)
- `framer-motion`, `lucide-react`
- `three`, `@react-three/fiber@9`, `@react-three/drei@10`
- Single page, no router
- Do not add runtime dependencies without asking first

## Palette

Use the CSS variables from `src/styles/tokens.css` only:

- `--navy-900: #0b1b33`
- `--navy-700: #14305a`
- `--accent: #ff8a1f`
- `--accent-soft: #fff1e0`
- `--bg: #f6f8fb`
- `--surface: #fff`
- `--text: #0f1b2d`
- `--muted: #5b6b82`
- `--ok: #1fa971`
- `--warn: #e5a100`
- `--bad: #d64545`

Sections alternate dark and light. Orange is reserved for CTAs, key numbers, and active states.

## Rules

- Mobile-first; no horizontal page scroll at 375px.
- Use semantic HTML, keyboard accessibility, and visible focus states.
- Respect `prefers-reduced-motion` everywhere; show final values immediately.
- Keep exactly one WebGL canvas on the page: the hero truck.
- Keep mock data in `src/data/` and components small and reusable.
- Use realistic Indian logistics terms and sample data.
- For each task, change only the files named by the user; prefer targeted edits.
- After each task, run `npm run build` and report the result. If browser layout checks are unavailable, provide a short manual checklist instead of claiming verification.
- Accepted warning: Vite reports a large lazy `three.js` chunk (about 946 kB).

## Completed so far

- Base tokens/base styles, UI primitives (`Button`, `Section`, `Reveal`, `ScrollProgress`, `StatusChip`), navbar with mobile menu, footer, and skip link.
- Hero copy and tabbed widget for Get Quote, Track, and Check Pincode with validation and demo data (`fleet.js`, `cities.js`, `pincodes.js`, `shipments.js`).
- Lazy-loaded 3D truck in `TruckScene.jsx` with one canvas, scroll rotation, pointer parallax, off-screen pause, error boundary, and reduced-motion static mode. Leave it alone.
- Services and Fleet sections. “Book this vehicle” and the navbar Track link share the `logix:open-track` custom event to switch the hero widget, preselect the vehicle, and focus the field. Do not add another mechanism.
- How It Works sticky scroll-driven timeline with desktop travelling truck, mobile vertical list, reduced-motion support, and stage height `calc(100svh - 68px)`.
- KPI/Performance section in `src/components/kpi/`: deterministic data in `kpis.js`, filters, count-up, SVG gauges, sparklines, secondary KPIs, KPI definitions footnote, and `betterWhen`-aware deltas.
- Network section in `src/components/network/` with 14 hubs, lanes, hub chips, hub panel, coverage-by-region card, and stats. The map uses the generated India silhouette with shared hub coordinates, contained pulses, clipped dot grid, and responsive frame sizing.
- Network map Phase 7c complete: DataMeet Survey of India silhouette, generated shared-projection hub coordinates, clipped dot grid, contained SVG pulses, responsive frame sizing, and attribution.
- Phase 8 complete: dark Ship/Drive partner section with quote CTA, driver application form, illustrative case study, seven-question FAQ accordion with FAQPage JSON-LD, and wired footer links/newsletter.
- Phase 8b complete: consistent one-jump quote navigation, native shipment-booking dialog with local demo bookings and Track integration, recent-booking chips, balanced network coverage card, responsive FAQ/closing layout, and the registered office map link.
- Phase 8c complete: Network stats are a full-width row above the map, the map and hub panel share a stretched two-column area, and coverage is a full-width regional strip with responsive hub chips.

## Next phases

- Phase 9: accessibility, Lighthouse, README, and deployment.
