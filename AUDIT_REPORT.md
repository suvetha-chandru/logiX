# Ryno Website Audit

**Scope:** Read-only audit of the React + Vite logistics site. I inspected the source tree, page/section components, local data, CSS, `package.json`, Vite config, rendered output at desktop and mobile widths, and the available npm scripts.

**Validation run:**

- `npm run build`: **passes**. Vite transforms 2,591 modules and emits a warning that the JavaScript chunks are large: `index` 485.69 kB gzip 152.41 kB and `TruckScene` 946.58 kB gzip 260.16 kB.
- `npm run lint`: **not available**. `package.json` has no `lint` script, so npm exits with `Missing script: "lint"`.
- Browser smoke check: rendered at 1024px, 390px, and 320px widths. No horizontal document overflow was observed at those widths. The current desktop stepper labels are fully inside the stage.
- No tests are defined in `package.json`.

> **Working-tree note:** `src/styles/sections.css` already had an uncommitted stepper CSS change before this audit turn. I did not modify application code during this review. The only file created for this audit is this report.

## 1. Project understanding

### Architecture and routing

This is a single-page Vite app. [`src/main.jsx`](./src/main.jsx) mounts [`App`](./src/App.jsx) under `React.StrictMode` and imports the token/base/section-specific CSS files. [`src/App.jsx`](./src/App.jsx) renders one document flow; there is no React Router, route table, server fallback, or 404 page.

The project uses local JavaScript data modules rather than a backend/API layer: cities, fleet, services, FAQs, process steps, shipments, KPIs, pincodes, hubs, industries, and map geometry live under [`src/data/`](./src/data/).

### Pages and sections found

There is one page/home experience with these sections, in order:

1. Sticky navbar and skip link — [`Navbar.jsx`](./src/components/layout/Navbar.jsx), [`App.jsx`](./src/App.jsx)
2. Hero with 3D truck visual and freight tools — [`Hero.jsx`](./src/components/home/Hero.jsx), [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx)
   - Get Quote
   - Track shipment
   - Check pincode serviceability
3. Freight services and industry chips — [`Services.jsx`](./src/components/home/Services.jsx), [`IndustryChips.jsx`](./src/components/home/IndustryChips.jsx)
4. Fleet cards and vehicle-specific quote entry — [`Fleet.jsx`](./src/components/home/Fleet.jsx)
5. How it works stepper — [`HowItWorks.jsx`](./src/components/home/HowItWorks.jsx)
6. Performance/KPI dashboard with period and region filters — [`KpiSection.jsx`](./src/components/kpi/KpiSection.jsx)
7. Network map, hub selector, lane details, and regional coverage — [`NetworkSection.jsx`](./src/components/network/NetworkSection.jsx)
8. Business/driver partner section, driver application, and illustrative case study — [`Partner.jsx`](./src/components/home/Partner.jsx)
9. FAQ accordion with FAQ structured data — [`Faq.jsx`](./src/components/home/Faq.jsx)
10. Footer with contact details and newsletter form — [`Footer.jsx`](./src/components/layout/Footer.jsx)

Reusable UI includes [`Section.jsx`](./src/components/ui/Section.jsx), [`Button.jsx`](./src/components/ui/Button.jsx), [`Reveal.jsx`](./src/components/ui/Reveal.jsx), [`ScrollProgress.jsx`](./src/components/ui/ScrollProgress.jsx), and [`StatusChip.jsx`](./src/components/ui/StatusChip.jsx).

## 2. Engineer scorecard

| Area | Score /10 | Evidence |
|---|---:|---|
| Code structure and folder organization | **8** | Clear separation between `home`, `layout`, `network`, `kpi`, `ui`, `data`, and `styles`; [`App.jsx`](./src/App.jsx:1) is a readable composition root. The absence of routes is appropriate for this one-page scope but limits future page growth. |
| Component reusability and naming | **7** | [`Section.jsx`](./src/components/ui/Section.jsx:1) and [`Button.jsx`](./src/components/ui/Button.jsx:3) are useful primitives, and cards are data-driven. [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:29) is 549 lines and owns three flows, storage integration, focus handling, validation, and rendering, making it the clearest oversized-component boundary. |
| Styling consistency | **7** | [`tokens.css`](./src/styles/tokens.css:4) provides strong colors, type, spacing, radius, and container tokens, and most CSS consumes them. Consistency drops in compact one-line rules and repeated raw values such as `0.68rem`, `0.75rem`, `62px`, and fixed viewport heights across [`closing.css`](./src/styles/closing.css:77) and [`sections.css`](./src/styles/sections.css:504). |
| Responsiveness | **7** | There are intentional breakpoints at 520/600/700/760/900/1000/1024/1100/1200px across the stylesheets, and 320px/390px smoke checks showed no horizontal document overflow. The desktop How It Works experience switches at 900px in [`HowItWorks.jsx`](./src/components/home/HowItWorks.jsx:134), so tablet behavior is effectively split into mobile or desktop rather than a distinct tablet layout. |
| Performance | **5** | [`Hero.jsx`](./src/components/home/Hero.jsx:5) correctly lazy-loads the Three.js truck scene and uses visibility gating, but the production output still contains a 946.58 kB `TruckScene` chunk and 485.69 kB main chunk. The network map also animates many SVG paths and eight pulse lanes in [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:169), which is expensive on lower-end mobile devices. |
| Accessibility | **7** | Good fundamentals: skip link and global focus outline in [`base.css`](./src/styles/base.css:52), labeled form controls and error descriptions in [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:224), roving tab behavior for tabs in [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:95), and keyboard-selectable map hubs in [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:216). The interactive SVG groups are custom `role="button"` elements rather than native buttons, and there is no visible map-hub focus rule until [`network.css`](./src/styles/network.css:167), so this pattern needs careful cross-browser testing. |
| State management and data handling | **7** | Local state is scoped sensibly to each feature and the display is driven by structured data modules. However, bookings are only stored in browser `localStorage` in [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:116), and quote/tracking/pincode data are demo-local, so the UX implies a real logistics system without a durable service boundary. |
| Error handling and edge cases | **6** | Quote, pincode, booking, GSTIN, driver, and newsletter validation are present; storage failures are caught in [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:142). There is no route-level error/404 experience, no server/API failure model, and no explicit empty-state component for data modules that become empty. |
| SEO basics | **6** | [`index.html`](./index.html:5) has viewport, description, theme color, title, and `lang="en"`; the page has one h1 and section h2s. It lacks canonical/Open Graph/Twitter metadata, sitemap/robots evidence, meaningful route-level metadata, and the footer legal links do not lead to legal pages ([`Footer.jsx`](./src/components/layout/Footer.jsx:129)). |
| Code cleanliness | **7** | Naming is generally consistent and there are no TODO/FIXME markers or debug statements found in `src`; the `console.error` in [`Hero.jsx`](./src/components/home/Hero.jsx:14) is intentional error-boundary reporting. The 678-line [`TruckScene.jsx`](./src/components/home/TruckScene.jsx:1), compressed one-line blocks in [`closing.css`](./src/styles/closing.css:77), and the missing lint script reduce maintainability confidence. |

**Engineer subtotal: 67/100**

## 3. Customer scorecard

| Area | Score /10 | Reasoning |
|---|---:|---|
| First impression | **8** | Within five seconds the hero says “Move freight across India” and presents quote, tracking, and pincode tools directly ([`Hero.jsx`](./src/components/home/Hero.jsx:80)). The 3D truck is memorable, though it adds load cost before the visitor has acted. |
| Clarity of messaging and copy | **7** | The core promise, service types, hand-offs, and e-POD language are clear. The page tries to serve shippers, transporters, drivers, and enterprise buyers at once, which makes the primary audience less focused ([`Partner.jsx`](./src/components/home/Partner.jsx:74)). |
| Visual design and brand trust | **8** | Strong navy/orange system, consistent cards, clear hierarchy, and operational vocabulary create a credible logistics tone. Trust claims such as “ISO 9001:2015”, “Insured cargo”, and “SLA-backed” are presented without linked verification or supporting detail ([`Hero.jsx`](./src/components/home/Hero.jsx:67)). |
| Ease of navigation | **7** | Sticky navigation, anchor sections, skip link, mobile menu, and “Back to top” are useful ([`Navbar.jsx`](./src/components/layout/Navbar.jsx:33)). The Track link points to `#top` and relies on a custom event rather than navigating to a dedicated tracking location ([`Navbar.jsx`](./src/components/layout/Navbar.jsx:7)); that is functional but surprising and fragile. |
| Main action: quote / booking / tracking | **8** | Quote is immediately available, validates route and weight, preserves the estimate through booking, and provides demo tracking IDs ([`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:110)). Booking is explicitly a demo with no payment or pickup, so it is a good prototype flow but not a production conversion path ([`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:170)). |
| Mobile experience | **7** | The mobile form stacks cleanly, the menu becomes a compact control, the fleet becomes a horizontal layout where applicable, and 320px had no document overflow. The page is very long, with dense operational sections and a large interactive map still competing for attention on a small screen. |
| Loading speed and smoothness | **5** | Lazy loading helps, but the 946.58 kB Three.js chunk, animated map, Framer Motion transitions, and Google Fonts create a heavy first impression on slower Indian mobile connections ([`Hero.jsx`](./src/components/home/Hero.jsx:5), [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:149)). |
| Trust signals | **5** | Contact address, phone, email, KPI claims, insurance language, and an illustrative case study are present. The case study is labeled “Illustrative”, app badges are not actual app links, and legal/privacy destinations are placeholders ([`Partner.jsx`](./src/components/home/Partner.jsx:165), [`Footer.jsx`](./src/components/layout/Footer.jsx:57)). |
| Would I book? | **Maybe** | I would request a quote for a low-risk comparison because the flow is easy and pricing is transparent. I would not yet commit a commercial shipment because the booking is explicitly demo-only, there is no real account/order backend, and the legal/trust content is incomplete. |

**Customer subtotal: 55/80 = 69/100**

## 4. Section-by-section verdict

| Section | Verdict | Score /10 | Why | Fix |
|---|---|---:|---|---|
| Navbar / skip link | GOOD | 8 | Sticky navigation, mobile menu, keyboard Escape close, and skip link are implemented in [`Navbar.jsx`](./src/components/layout/Navbar.jsx:16) and [`App.jsx`](./src/App.jsx:8). | Give Track a real target section or dedicated route instead of `#top` plus a global event. |
| Hero / freight tools | GOOD | 8 | Clear value proposition and three high-value tools are above the fold ([`Hero.jsx`](./src/components/home/Hero.jsx:74), [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:182)). | Split the widget into smaller feature components and communicate demo/live status more prominently. |
| Services / industries | GOOD | 8 | Data-driven cards cover a credible logistics offering and the industry chip row adds relevance ([`Services.jsx`](./src/components/home/Services.jsx:27)). | Reduce the eight-card scan burden or add service detail links; cards currently cannot be explored beyond static copy. |
| Fleet | GOOD | 8 | Vehicle capacity, dimensions, use case, indicative price, accessible SVG label, and quote handoff are useful ([`Fleet.jsx`](./src/components/home/Fleet.jsx:76)). | Add route-aware pricing assumptions and make the “starts at” caveat more visible. |
| How it works | GOOD | 8 | The process is unusually specific about captured events, timing, GPS, OTP, and e-POD ([`HowItWorks.jsx`](./src/components/home/HowItWorks.jsx:20)). | Keep desktop and mobile content models aligned while reducing scroll-stage complexity and testing reduced-motion transitions more deeply. |
| Performance dashboard | OKAY | 6 | Filters, KPI deltas, gauges, sparklines, and live announcements show product thinking ([`KpiSection.jsx`](./src/components/kpi/KpiSection.jsx:10)). | Clearly label metrics as sample/demo data; the initial animated zero values can read as broken loading. |
| Network map | MESSY | 6 | Interactive hub selection and lane detail are impressive but dense, animation-heavy, and visually crowded on mobile ([`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:73)). | Offer a static/lightweight mobile map or list-first view, and prioritize the selected hub over all decorative motion. |
| Partner / driver form | OKAY | 6 | The business CTA and driver application are distinct and validated ([`Partner.jsx`](./src/components/home/Partner.jsx:52)). | Separate shipper conversion from driver recruitment in the information architecture; connect submissions to a real endpoint. |
| Illustrative case study | OKAY | 6 | Metrics and quote add social proof, and the “Illustrative” label is honest ([`Partner.jsx`](./src/components/home/Partner.jsx:165)). | Replace with a verified customer story, logo, date, lane, and methodology or merge into a trust section. |
| FAQ | GOOD | 8 | Useful operational questions, accessible accordion state, and FAQ structured data are present ([`Faq.jsx`](./src/components/home/Faq.jsx:9)). | Add links to policy/support destinations and confirm structured data is emitted as intended in production. |
| Footer / newsletter | MESSY | 5 | Contact details and a newsletter affordance are useful ([`Footer.jsx`](./src/components/layout/Footer.jsx:84)). | Make app badges real links, add real Privacy/Terms destinations, and clarify that newsletter submission is local/demo-only. |

## 5. Bugs and visual issues

### Confirmed issues

1. **Legal links are functionally wrong.** Both “Privacy” and “Terms” navigate to `#faq`, so customers land on the FAQ rather than legal content ([`Footer.jsx`](./src/components/layout/Footer.jsx:129)).
2. **App store badges are not links.** They are `<div role="img">` elements with no click behavior, URL, or download action, despite appearing as app-install calls to action ([`Footer.jsx`](./src/components/layout/Footer.jsx:57)).
3. **Booking is explicitly non-production.** A customer can complete a booking and receive an LR-like identifier, but the UI says “Demo booking: no payment is taken and no pickup is scheduled” ([`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:170)); the record is only stored in local browser storage ([`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:142)).
4. **Driver application is not submitted externally.** A successful application only generates a random client-side reference and clears local state; there is no network submission ([`Partner.jsx`](./src/components/home/Partner.jsx:68)).
5. **Tracking data is demo/local.** Tracking searches only the imported sample shipments plus localStorage bookings ([`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:147)), so a real LR number cannot work.
6. **No 404 or route-level error experience.** The app has one root render and no router or fallback boundary around the application ([`App.jsx`](./src/App.jsx:1)). A future invalid URL cannot produce a meaningful not-found state.
7. **Trust claims are unverified in-product.** ISO, insurance, SLA, and performance claims are presented as badges/copy without certificate, policy, methodology, or customer evidence ([`Hero.jsx`](./src/components/home/Hero.jsx:67); [`Partner.jsx`](./src/components/home/Partner.jsx:19)).

### Visual checks that passed

- The previously vulnerable desktop How It Works endpoint labels are currently inside the stage at 1024px; the route track is inset and the stage is overflow-visible in [`sections.css`](./src/styles/sections.css:503).
- No horizontal document overflow was found at 320px, 390px, or 1024px in the rendered app.
- Global focus styling exists, and specific focus styles cover tabs, KPI controls, network controls, and network hubs ([`base.css`](./src/styles/base.css:52); [`network.css`](./src/styles/network.css:90)).

## 6. Top 10 improvements ranked by impact vs effort

| Rank | Fix | Impact | Effort | Why this codebase needs it |
|---:|---|---|---|---|
| 1 | Replace demo booking/tracking/driver flows with explicit backend/API contracts and honest environment states. | High | High | Current behavior is local-only in [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:116), [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:147), and [`Partner.jsx`](./src/components/home/Partner.jsx:68). |
| 2 | Split or defer the Three.js hero and reduce its payload. | High | Med | The build’s 946.58 kB scene chunk is the largest performance risk; the scene is already lazy-loaded, so the next step is asset/code reduction ([`Hero.jsx`](./src/components/home/Hero.jsx:5)). |
| 3 | Add real Privacy, Terms, support, and insurance/certification destinations. | High | Med | Footer links currently point to FAQ and trust claims are unsupported ([`Footer.jsx`](./src/components/layout/Footer.jsx:129)). |
| 4 | Add a real lint script and CI checks. | High | Low | `npm run lint` is unavailable, leaving JSX/style regressions unguarded. |
| 5 | Refactor `HeroWidget` into quote, tracking, pincode, and shared result/form components. | Med | Med | At 549 lines, it is the main maintenance hotspot ([`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:29)). |
| 6 | Make mobile Network a list-first experience and disable decorative pulses by default on small screens. | Med | Med | The current SVG map animates many paths and pulses on all non-reduced-motion screens ([`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:169)). |
| 7 | Label KPIs as sample/demo data and avoid showing animated zero as the initial business value. | Med | Low | Current CountUp output begins at zero while the accessible value is separate ([`KpiCard.jsx`](./src/components/kpi/KpiCard.jsx:14)). |
| 8 | Replace fake app badges with real links or remove them. | Med | Low | Current badges imply unavailable apps ([`Footer.jsx`](./src/components/layout/Footer.jsx:57)). |
| 9 | Add Open Graph, Twitter, canonical, robots, and sitemap metadata. | Med | Low | [`index.html`](./index.html:5) only covers basic title/description/theme metadata. |
| 10 | Add route-level or component-level empty/error states and a not-found fallback. | Med | Med | Current error handling focuses on form validation and the 3D scene, not the application shell ([`Hero.jsx`](./src/components/home/Hero.jsx:7)). |

### Quick wins under 30 minutes

- Add `eslint` plus a `lint` script and run it in CI.
- Change Privacy/Terms from `#faq` to real destinations or remove them until those pages exist.
- Turn app badges into links only if app URLs exist; otherwise remove the misleading affordance.
- Add `og:title`, `og:description`, `og:type`, `og:url`, `twitter:card`, canonical, and `robots` metadata in [`index.html`](./index.html).
- Add a small “Demo data” label beside KPI, tracking, and booking outputs.
- Add `aria-describedby` IDs to driver form errors so invalid inputs announce their exact error, matching the stronger pattern already used by [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:228).
- Add `type="email"` and browser validation semantics are already present for the newsletter; then connect its success copy to an actual subscription service or label it as a demo.

### Remove or simplify

- Remove the fake App Store/Google Play badges until there are real destinations ([`Footer.jsx`](./src/components/layout/Footer.jsx:57)).
- Merge the illustrative case study into a verified trust/proof section unless it can be backed by a real customer ([`Partner.jsx`](./src/components/home/Partner.jsx:165)).
- Consider merging the separate KPI and network storytelling blocks if the product is not actually selling analytics/network visibility; together they create a long, data-heavy middle of the page.
- Defer or simplify decorative network pulses on mobile ([`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:169)).
- Split the oversized `TruckScene` and `HeroWidget` modules before adding more flows.

### Three ideas to stand out as a logistics brand

1. **Operational proof, not just badges:** let a visitor enter a lane and see a transparent sample milestone timeline, SLA definition, exception policy, and e-POD artifact preview tied to that lane.
2. **India lane intelligence:** turn the network map into a useful lane explorer showing typical transit windows, cutoff times, seasonal constraints, COD availability, and serviceability for a selected origin/destination.
3. **Trust center:** publish real certificate links, insurance terms/exclusions, anonymized on-time methodology, claims process, customer logos, and a dated case study rather than generic trust badges.

## 7. Final scorecard

- **Engineer score: 67/100**
- **Customer score: 69/100**
- **Overall score: 68/100**

### Three strongest points

1. The hero makes the core logistics promise and primary tools immediately understandable ([`Hero.jsx`](./src/components/home/Hero.jsx:80)).
2. The codebase has a coherent component/data/style organization with reusable section and button primitives ([`Section.jsx`](./src/components/ui/Section.jsx:1); [`Button.jsx`](./src/components/ui/Button.jsx:3)).
3. The operational detail is stronger than average for a take-home: OTP, GPS, geofences, hub scans, e-POD, COD, fleet capacities, and serviceability are represented in the UX ([`process.js`](./src/data/process.js:1); [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:321)).

### Three weakest points

1. The product promise exceeds the implementation: booking, tracking, and driver applications are client-only demos ([`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:170); [`Partner.jsx`](./src/components/home/Partner.jsx:68)).
2. Performance is materially weak for a logistics landing page because of the 946.58 kB Three.js chunk and additional animated map work ([`Hero.jsx`](./src/components/home/Hero.jsx:5); [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:149)).
3. Trust and production polish are incomplete: fake app badges, placeholder legal links, unsupported claims, and no lint/404 path ([`Footer.jsx`](./src/components/layout/Footer.jsx:57); [`package.json`](./package.json:1)).

### Honest take-home summary

This is a thoughtful, visually polished prototype with above-average logistics-specific content and a strong interactive demo surface. The author shows good frontend instincts around component boundaries, local data modeling, accessibility labels, reduced motion, validation, lazy loading, and responsive layouts. It falls short of production readiness because the most important actions are explicitly simulated, the main bundle is heavy, trust/legal affordances are placeholders, and the project has no lint or test command. I would advance the candidate for a frontend product interview, but I would ask them to prioritize real service boundaries, performance budgets, and production-quality trust flows before shipping.
