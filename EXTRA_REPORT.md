# Ryno “What Is Extra?” Review

**Scope:** Read-only subtraction review for the take-home brief: logistics homepage plus four KPI metrics—deliveries completed, on-time delivery rate, average delivery time, and fleet utilisation. No application files were changed for this review. This report is the only file created.

**Cost basis:** Source costs are approximate line counts from the current tree. Build costs use the existing production output: the main bundle is about **486 kB uncompressed / 153 kB gzip**, and the lazy 3D scene is about **947 kB uncompressed / 260 kB gzip**. Removing source files does not necessarily reduce the bundle unless their imports disappear.

## 1. Project map

### Page and section map

| Section | File | What it demonstrates | Logistics concept |
|---|---|---|---|
| Application shell | [`App.jsx`](./src/App.jsx:1) | Composition, semantic main landmark, component assembly | Single homepage flow |
| Navbar / skip link | [`Navbar.jsx`](./src/components/layout/Navbar.jsx:16), [`App.jsx`](./src/App.jsx:8) | Responsive navigation, keyboard Escape handling, focus entry | Navigation to quote, tracking, fleet, network, FAQ |
| Hero | [`Hero.jsx`](./src/components/home/Hero.jsx:74) | Lazy loading, error boundary, IntersectionObserver, responsive layout | Freight promise, India coverage, trust claims |
| Hero freight widget | [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:29) | Tabs, controlled forms, validation, live regions, keyboard roving tabs, local state | Quote, tracking, pincode serviceability, booking handoff |
| Services | [`Services.jsx`](./src/components/home/Services.jsx:46) | Data-driven card rendering, reusable `Section`/`Reveal` | Parcel, FTL/LTL, air, ocean, warehousing, last mile, cold chain, customs |
| Industry chips | [`IndustryChips.jsx`](./src/components/home/IndustryChips.jsx:20) | Small data-driven responsive list | E-commerce, pharma, automotive, FMCG, retail, manufacturing |
| Fleet | [`Fleet.jsx`](./src/components/home/Fleet.jsx:110) | Reusable cards, inline SVG illustrations, CTA parameter handoff | Vehicle capacity, dimensions, reefer range, indicative starting fare |
| How it works | [`HowItWorks.jsx`](./src/components/home/HowItWorks.jsx:131) | Scroll-linked animation, responsive mobile/desktop variants, reduced motion | Booking, pickup, line-haul, hub sort, last mile, e-POD/COD close-out |
| KPI / performance | [`KpiSection.jsx`](./src/components/kpi/KpiSection.jsx:10) | Filters, animated numbers, gauges, sparklines, live announcements | Required four KPIs plus operational quality metrics |
| Network map | [`NetworkSection.jsx`](./src/components/network/NetworkSection.jsx:10), [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:27) | Interactive SVG, responsive scaling, keyboard SVG controls, animation | Hubs, lanes, surface/air layers, connected routes |
| Hub selector and detail | [`HubChips.jsx`](./src/components/network/HubChips.jsx:5), [`HubPanel.jsx`](./src/components/network/HubPanel.jsx:8) | Selection state, accessible buttons, conditional detail rendering | Hub capacity, connected lanes, transit times |
| Network summary / regional coverage | [`NetworkStats.jsx`](./src/components/network/NetworkStats.jsx:5), [`CoverageByRegion.jsx`](./src/components/network/CoverageByRegion.jsx:5) | Count-up and derived data presentation | Cities, pincodes, warehouses, regional hub coverage |
| Partner | [`Partner.jsx`](./src/components/home/Partner.jsx:35) | Validated form, conditional form reveal, success state | Shipper benefits, transporter recruitment, SLA, insured cargo, integrations |
| Case study | [`Partner.jsx`](./src/components/home/Partner.jsx:165) | Semantic `aside`/blockquote and metric presentation | RTO, on-time delivery, delivery-time improvement |
| FAQ | [`Faq.jsx`](./src/components/home/Faq.jsx:7) | Accordion state, ARIA relationships, JSON-LD generation | e-way bill, volumetric weight, FTL/LTL, e-POD, COD, NDR, insurance |
| Footer | [`Footer.jsx`](./src/components/layout/Footer.jsx:27) | Forms, contact links, reusable CTA, status messaging | Office, phone, email, service/company navigation |

### Component inventory

| Item | File | Label | Skill/industry value (1-5) | Customer value (1-5) | Cost (bundle KB, lines, complexity) | Remove / Keep / Merge / Simplify | Why |
|---|---|---|---:|---:|---|---|---|
| App shell | [`App.jsx`](./src/App.jsx:1) | ESSENTIAL | 4 | 5 | 36 lines; all page composition | Keep | It is the required homepage assembly and the clearest reviewer entry point. |
| App bootstrap | [`main.jsx`](./src/main.jsx:1) | ESSENTIAL | 3 | 4 | 16 lines; six CSS imports | Keep | Required React/Vite mount and global style ordering. |
| Section primitive | [`Section.jsx`](./src/components/ui/Section.jsx:1) | ESSENTIAL | 4 | 4 | 33 lines; used by all major sections | Keep | Demonstrates reusable semantic section structure and heading control. |
| Button primitive | [`Button.jsx`](./src/components/ui/Button.jsx:3) | ESSENTIAL | 4 | 4 | 34 lines; used across CTAs | Keep | Avoids repeated CTA markup and preserves button/link semantics. |
| Reveal wrapper | [`Reveal.jsx`](./src/components/ui/Reveal.jsx:1) | SKILL SHOWCASE | 3 | 2 | 20 lines; used by service/fleet/KPI/partner/FAQ cards | Simplify | Useful motion abstraction, but a reduced-motion-friendly CSS reveal or fewer uses would show the same care with less animation overhead. |
| Scroll progress | [`ScrollProgress.jsx`](./src/components/ui/ScrollProgress.jsx:1) | DECORATIVE ONLY | 2 | 1 | 22 lines; one fixed bar in [`App.jsx`](./src/App.jsx:19) | Remove | It communicates page position only weakly and adds no logistics meaning; the site already has scroll-linked How It Works and many animations. |
| Unused status component | [`StatusChip.jsx`](./src/components/ui/StatusChip.jsx:1) | DEAD | 1 | 1 | 38 lines; no import/use found | Remove | The file is not referenced anywhere. The CSS class is used directly elsewhere, so removing this component does not remove live styling. |
| Navbar | [`Navbar.jsx`](./src/components/layout/Navbar.jsx:16) | ESSENTIAL | 4 | 5 | 83 lines; state and custom event | Keep | Navigation and quote/track entry are core homepage behavior. |
| Footer | [`Footer.jsx`](./src/components/layout/Footer.jsx:27) | ESSENTIAL | 3 | 4 | 187 lines; contact, newsletter, badges, status state | Simplify | Keep contact and CTA; remove or defer newsletter/app-badge/legal placeholder UI because it is not live and adds little logistics proof. |
| Hero | [`Hero.jsx`](./src/components/home/Hero.jsx:7) | ESSENTIAL | 5 | 5 | 103 lines; lazy scene/error handling | Keep | It establishes the service and demonstrates production-minded fallback behavior. |
| 3D truck scene | [`TruckScene.jsx`](./src/components/home/TruckScene.jsx:1) | RISKY | 5 | 3 | 678 lines; 20.7 kB source; 947 kB build chunk | Simplify | Strong frontend signal, but the payload is disproportionate. Keep the visual concept while reducing geometry/materials or using a static fallback for most visitors. |
| Freight widget | [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:29) | ESSENTIAL | 5 | 5 | 550 lines; three forms, result states, booking integration | Keep | This is the strongest logistics interaction: quote, track, serviceability, validation, and state transitions. Split only if maintenance becomes a problem; do not delete flows. |
| Booking dialog | [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:47) | SKILL SHOWCASE | 5 | 4 | 235 lines; modal focus, validation, local persistence | Simplify | Valuable modal/form/accessibility signal, but the demo-only backend behavior should be clearly scoped rather than expanded. |
| Quote navigation glue | [`quoteNavigation.js`](./src/components/home/quoteNavigation.js:1) | ESSENTIAL | 3 | 4 | 12 lines; shared event bridge | Keep | It connects fleet/navbar/partner CTAs to the quote tab without duplicating navigation logic. |
| Services | [`Services.jsx`](./src/components/home/Services.jsx:27) | ESSENTIAL | 4 | 5 | 70 lines plus data | Keep | A logistics homepage needs a concise service catalogue; the data-driven cards are a useful reviewer signal. |
| Industry chips | [`IndustryChips.jsx`](./src/components/home/IndustryChips.jsx:20) | DUPLICATE | 2 | 3 | 40 lines plus six-icon map | Merge | Industry fit is useful, but this is a second catalogue immediately after eight service cards. Fold a short industry line into the services intro or partner proof area. |
| Fleet | [`Fleet.jsx`](./src/components/home/Fleet.jsx:31) | ESSENTIAL | 4 | 5 | 138 lines; inline SVG and CTA handoff | Keep | Fleet sizing, capacity, use case, and reefer information are meaningful logistics decisions. |
| How It Works | [`HowItWorks.jsx`](./src/components/home/HowItWorks.jsx:131) | ESSENTIAL | 5 | 5 | 251 lines; desktop scroll stage and mobile list | Keep | It directly explains the logistics lifecycle and proves responsive/scroll interaction skill. |
| KPI section | [`KpiSection.jsx`](./src/components/kpi/KpiSection.jsx:10) | ESSENTIAL | 5 | 5 | 78 lines; filtering and composition | Keep | The brief explicitly requires the KPI section and this is its main implementation. |
| KPI card | [`KpiCard.jsx`](./src/components/kpi/KpiCard.jsx:6) | ESSENTIAL | 4 | 5 | 46 lines; required KPI presentation | Keep | It renders the four required headline measures with accessible labels. |
| KPI filters | [`KpiFilters.jsx`](./src/components/kpi/KpiFilters.jsx:5) | SKILL SHOWCASE | 4 | 4 | 76 lines; roving keyboard radio control | Keep | Time range and region filters demonstrate interaction/accessibility and make KPI data meaningful. |
| Mini KPI cards | [`MiniKpi.jsx`](./src/components/kpi/MiniKpi.jsx:6) | DUPLICATE | 3 | 2 | 32 lines plus five extra KPI definitions | Simplify | First-attempt, RTO, damage-free, deadhead, dwell, and carbon are relevant, but the brief only needs four. Keep two operational quality metrics or move them into a compact footnote. |
| Animated count-up | [`CountUp.jsx`](./src/components/kpi/CountUp.jsx:4), [`useCountUp.js`](./src/components/kpi/useCountUp.js:4) | SKILL SHOWCASE | 4 | 2 | 55 lines together; shared by KPI/network stats | Keep | In-view animation, reduced-motion handling, and the no-zero fallback demonstrate good UI engineering. |
| Radial gauge | [`RadialGauge.jsx`](./src/components/kpi/RadialGauge.jsx:8) | SKILL SHOWCASE | 4 | 3 | 63 lines; SVG gauge animation | Keep | It visually differentiates percentage KPIs and demonstrates SVG animation without being purely decorative. |
| Sparkline | [`Sparkline.jsx`](./src/components/kpi/Sparkline.jsx:16) | SKILL SHOWCASE | 4 | 3 | 59 lines; SVG path and in-view animation | Keep | Compact trend context improves KPI interpretation and demonstrates data visualization skill. |
| KPI delta helper | [`kpiUtils.js`](./src/components/kpi/kpiUtils.js:1) | ESSENTIAL | 3 | 3 | 16 lines; shared icon/tone calculation | Keep | Small but prevents duplicated “better when higher/lower” logic. |
| KPI footnote | [`KpiFootnote.jsx`](./src/components/kpi/KpiFootnote.jsx:3) | SKILL SHOWCASE | 3 | 4 | 31 lines; definitions/details disclosure | Keep | Metric definitions are important logistics/data credibility, especially for utilisation and delivery time. |
| Network section | [`NetworkSection.jsx`](./src/components/network/NetworkSection.jsx:10) | SKILL SHOWCASE | 5 | 4 | 41 lines; coordinates five child features | Simplify | The map is a strong signal, but this section currently contains map, chips, stats, details, and regional coverage—too much for a take-home page. |
| SVG network map | [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:27) | SKILL SHOWCASE | 5 | 4 | 311 lines; SVG, ResizeObserver, keyboard hubs, animated lanes | Keep | This is one of the clearest frontend-plus-logistics demonstrations: network topology, hubs, lanes, layers, and selected connections. |
| Hub chips | [`HubChips.jsx`](./src/components/network/HubChips.jsx:5) | SKILL SHOWCASE | 3 | 3 | 22 lines; 14 selectable buttons | Keep | Provides a mobile-friendly alternative to clicking tiny map hubs. |
| Hub panel | [`HubPanel.jsx`](./src/components/network/HubPanel.jsx:8) | SKILL SHOWCASE | 4 | 4 | 72 lines; derived connected-lane detail | Keep | Shows meaningful operational data after hub selection. |
| Network stats | [`NetworkStats.jsx`](./src/components/network/NetworkStats.jsx:5) | DUPLICATE | 3 | 2 | 47 lines; five totals | Remove / merge | Cities, pincodes, warehouses, and fleet totals repeat the map/coverage story and are not in the brief’s four KPIs. |
| Regional coverage | [`CoverageByRegion.jsx`](./src/components/network/CoverageByRegion.jsx:5) | DUPLICATE | 2 | 2 | 16 lines plus derived CSS | Remove / merge | It repeats hub geography already visible through map selection and chips. Keep only if regional coverage is a core sales claim. |
| Partner section | [`Partner.jsx`](./src/components/home/Partner.jsx:35) | SKILL SHOWCASE | 4 | 3 | 183 lines; two cards, driver form, case study | Merge | The business card is useful; driver recruitment and proof can be merged into a shorter trust/CTA section without losing form-validation signal. |
| FAQ | [`Faq.jsx`](./src/components/home/Faq.jsx:7) | SKILL SHOWCASE | 4 | 4 | 64 lines; accordion + FAQPage JSON-LD | Keep | It answers real freight questions and demonstrates accessible disclosure/SEO work. |

### Data inventory

| Item | File | Label | Skill/industry value (1-5) | Customer value (1-5) | Cost (bundle KB, lines, complexity) | Remove / Keep / Merge / Simplify | Why |
|---|---|---|---:|---:|---|---|---|
| Cities and distance model | [`cities.js`](./src/data/cities.js:1) | ESSENTIAL | 3 | 5 | 86 lines; route lookup/distance calculation | Keep | Powers quote inputs and fare/ETA logic. |
| FAQ copy | [`faqs.js`](./src/data/faqs.js:1) | SKILL SHOWCASE | 3 | 4 | 39 lines; structured FAQ content | Keep | The questions are logistics-specific, not generic filler. |
| Fleet catalogue | [`fleet.js`](./src/data/fleet.js:1) | ESSENTIAL | 3 | 5 | 60 lines; capacity/fare/use-case model | Keep | Directly supports vehicle choice and quote validation. |
| Hubs and lanes | [`hubs.js`](./src/data/hubs.js:1) | SKILL SHOWCASE | 5 | 4 | 219 lines; 14 hubs, 21 lanes, stats | Keep | The core network model behind the interactive map and hub panel. |
| India map geometry | [`indiaMap.js`](./src/data/indiaMap.js:1) | SKILL SHOWCASE | 5 | 3 | 61 lines; 9.2 kB generated path/coordinates | Keep | Required by the SVG map; it is compact at runtime. |
| Industry list | [`industries.js`](./src/data/industries.js:1) | DUPLICATE | 2 | 3 | 10 lines; only used by industry chips | Merge | Useful industry context, but can be represented as a shorter line or merged into service copy. |
| KPI definitions/data | [`kpis.js`](./src/data/kpis.js:1) | ESSENTIAL | 5 | 5 | 72 lines; four required plus five extras, seeded series | Keep / simplify | The four required definitions are non-negotiable. Trim the extra definitions only if the secondary KPI row is removed. |
| Pincode serviceability | [`pincodes.js`](./src/data/pincodes.js:1) | ESSENTIAL | 3 | 5 | 18 lines; serviceability lookup | Keep | A concrete logistics customer action, not decoration. |
| Process steps | [`process.js`](./src/data/process.js:1) | ESSENTIAL | 4 | 5 | 52 lines; six hand-off records | Keep | Supplies the How It Works lifecycle and captured-event copy. |
| Services catalogue | [`services.js`](./src/data/services.js:1) | ESSENTIAL | 3 | 5 | 60 lines; eight services/tags | Keep / simplify | Required homepage content, though eight cards could be compressed. |
| Demo shipments | [`shipments.js`](./src/data/shipments.js:1) | SKILL SHOWCASE | 3 | 4 | 52 lines; sample tracking events | Keep | Makes the tracking interaction demonstrable without a backend; label it clearly as demo data. |

### Stylesheets and build/config files

| Item | File | Label | Skill/industry value (1-5) | Customer value (1-5) | Cost (bundle KB, lines, complexity) | Remove / Keep / Merge / Simplify | Why |
|---|---|---|---:|---:|---|---|---|
| Design tokens | [`tokens.css`](./src/styles/tokens.css:1) | ESSENTIAL | 4 | 4 | 42 lines; colors, spacing, type, radii | Keep | Demonstrates a coherent design system and makes subtraction safer. |
| Base/global CSS | [`base.css`](./src/styles/base.css:1) | ESSENTIAL | 4 | 4 | 502 lines; reset, nav, footer, focus, responsive base | Keep / simplify | Shared foundations, skip link, focus styling, and responsive container are high-value. |
| Hero CSS | [`hero.css`](./src/styles/hero.css:1) | ESSENTIAL | 4 | 5 | 632 lines; widget states and hero layout | Keep / simplify | Supports the primary customer action and responsive quote/tracking/pincode states. |
| Section CSS | [`sections.css`](./src/styles/sections.css:1) | ESSENTIAL | 4 | 4 | 773 lines; services, fleet, How It Works | Keep | Contains core homepage and required process styling; trim only selectors belonging to removed secondary UI. |
| KPI CSS | [`kpi.css`](./src/styles/kpi.css:1) | ESSENTIAL | 5 | 5 | 647 lines; cards, gauges, sparklines, filters | Keep | Required KPI presentation and data-viz styling. |
| Network CSS | [`network.css`](./src/styles/network.css:1) | SKILL SHOWCASE | 5 | 4 | 723 lines; map/lane/hub responsive states | Simplify | Strong but large; keep map/hub styles and remove duplicate summary/coverage selectors if those components go. |
| Closing CSS | [`closing.css`](./src/styles/closing.css:1) | ESSENTIAL | 4 | 4 | 93 lines; partner, FAQ, booking dialog, newsletter | Simplify | Keep FAQ/modal/contact styles; remove styles for deleted placeholder/app/newsletter UI. |
| Vite config | [`vite.config.js`](./vite.config.js:1) | ESSENTIAL | 3 | 3 | 7 lines; React plugin | Keep | Required build configuration. |
| ESLint config | [`eslint.config.js`](./eslint.config.js:1) | ESSENTIAL | 4 | 2 | 25 lines; no-undef/no-unused-vars | Keep | Quality gate and reviewer confidence; not customer UI, but valuable engineering evidence. |
| Map build script | [`build-india-map.mjs`](./scripts/build-india-map.mjs:1) | SKILL SHOWCASE | 3 | 1 | Inspectable offline generation utility | Keep / archive | Demonstrates reproducible map-data generation, but it is not runtime code and can be moved out of the main submission if time is tight. |
| Map source artifact | [`india.geojson`](./scripts/data/india.geojson:1) | RISKY | 2 | 1 | 12.3 MB repository artifact; not imported by runtime | Archive / exclude | It is only needed to regenerate the already-generated 9.2 kB map path; it adds repository weight, not bundle value. |

### Dependencies

| Item | File | Label | Skill/industry value (1-5) | Customer value (1-5) | Cost (bundle KB, lines, complexity) | Remove / Keep / Merge / Simplify | Why |
|---|---|---|---:|---:|---|---|---|
| React | [`package.json`](./package.json:13) | ESSENTIAL | 5 | 5 | Core runtime | Keep | Required framework for the assignment. |
| React DOM | [`package.json`](./package.json:14) | ESSENTIAL | 4 | 5 | Core browser renderer | Keep | Required to mount the app. |
| Vite | [`package.json`](./package.json:21) | ESSENTIAL | 4 | 4 | Build/dev tool | Keep | Required project tooling. |
| Vite React plugin | [`package.json`](./package.json:20) | ESSENTIAL | 3 | 3 | Build transform | Keep | Required JSX/React Vite integration. |
| Framer Motion | [`package.json`](./package.json:15) | SKILL SHOWCASE | 5 | 3 | Used across hero, stepper, map, KPI, reveal, tabs | Keep / simplify | It visibly proves animation and reduced-motion handling, but reduce the number of simultaneous effects rather than removing the dependency. |
| Three.js | [`package.json`](./package.json:18) | RISKY | 5 | 2 | Dominant 947 kB lazy chunk | Simplify | Strong 3D signal but the bundle cost is too high for its customer value; keep a lighter scene or static poster fallback. |
| React Three Fiber | [`package.json`](./package.json:12) | RISKY | 5 | 2 | 3D renderer dependency | Simplify with scene | Only removable if the 3D scene is removed; doing that would lower the strongest visual frontend signal. |
| Drei | [`package.json`](./package.json:11) | RISKY | 4 | 2 | 3D helper dependency; used by scene | Simplify with scene | Remove unused helpers after reducing the scene, not as an isolated deletion. |
| Lucide React | [`package.json`](./package.json:16) | ESSENTIAL | 4 | 4 | Shared icon library throughout UI | Keep | Icons support forms, map controls, status, fleet, and accessibility labeling consistently. |
| ESLint | [`package.json`](./package.json:23) | ESSENTIAL | 4 | 1 | Dev-only | Keep | It is a reviewer-visible engineering quality signal. |
| globals | [`package.json`](./package.json:24) | ESSENTIAL | 2 | 1 | Dev-only ESLint config support | Keep | Required by the current flat ESLint configuration. |

## 2. Classification conclusions

### ESSENTIAL

Keep the shell, navigation, hero message, quote/tracking/pincode actions, services, fleet, How It Works, the four KPI definitions/cards, KPI filters, quote/booking validation, contact details, FAQ, design tokens, base/hero/section/KPI styles, and core React/Vite/icon dependencies. These either satisfy the brief directly or represent core logistics decisions a customer would make.

### SKILL SHOWCASE

Keep the SVG network map, selected hub details, keyboard-accessible controls, KPI gauges/sparklines, reduced-motion-aware reveal/animation system, FAQ structured data, and the process stepper. These are the parts that make the submission look like a frontend engineering take-home rather than a static marketing page.

### DUPLICATE

The clearest duplicates are industry chips after eight service cards, the secondary KPI row beyond the four brief metrics, NetworkStats beside the map and regional coverage, and CoverageByRegion beside the map/hub chips. Merge before deleting: each contains some legitimate logistics context, but the page repeats “coverage/quality/network” proof in several forms.

### DECORATIVE ONLY

The global scroll-progress bar is the cleanest example. It has little customer meaning, does not prove a unique skill once the stepper/map/KPI animations remain, and adds fixed-position visual noise.

### RISKY

The 3D truck, Three.js stack, animated SVG map pulses, and 12.3 MB GeoJSON source are risky because their cost/complexity is high relative to their incremental value. The 3D scene and map should be simplified rather than reflexively deleted because they carry the strongest frontend skill signal.

### DEAD

`StatusChip.jsx` is unused, and the two empty `.gitkeep` files under [`components/home`](./src/components/home/.gitkeep) and [`components/kpi`](./src/components/kpi/.gitkeep) add no runtime or reviewer value. No runtime dependency in `package.json` is currently unused by the source tree.

## 3. Safe-to-remove list

These are the only removals I consider safe under the strict condition that the four KPI brief and the visible frontend/logistics skill signal remain intact.

| Exact removal | What could break | Estimated saving |
|---|---|---|
| Delete [`StatusChip.jsx`](./src/components/ui/StatusChip.jsx:1) because no source imports it. | Nothing at runtime; live markup uses the CSS class directly, not the component. | 38 source lines; effectively 0 bundle bytes because it is already unreachable. |
| Delete both empty [`home/.gitkeep`](./src/components/home/.gitkeep) and [`kpi/.gitkeep`](./src/components/kpi/.gitkeep). | Nothing; directories already contain tracked files. | 0 source lines and two empty files. |
| Remove [`ScrollProgress.jsx`](./src/components/ui/ScrollProgress.jsx:1), its import/render in [`App.jsx`](./src/App.jsx:11), and `.scroll-progress` rules in [`base.css`](./src/styles/base.css:138). | Only the thin top-of-page progress bar; no navigation or section behavior. | 22 source lines plus roughly 8 CSS lines; small bundle reduction; less visual noise. |
| Remove the placeholder App Store/Google Play block in [`Footer.jsx`](./src/components/layout/Footer.jsx:57) and its `.app-badges`/`.app-badge` selectors in [`base.css`](./src/styles/base.css:308). | Only the non-live app-install affordances and their “Coming soon” status. | Roughly 35–45 JSX lines plus about 30 CSS lines; small bundle reduction and a shorter footer. |
| Remove the footer newsletter form/state in [`Footer.jsx`](./src/components/layout/Footer.jsx:27) and the newsletter selectors in [`base.css`](./src/styles/base.css:379). | Only local/demo newsletter validation and status messaging; contact links remain. | Roughly 35 JSX lines plus about 45 CSS lines; modest footer height reduction. |
| If the submission is intentionally brief-first, remove `NetworkStats` and `CoverageByRegion`, their imports/children in [`NetworkSection.jsx`](./src/components/network/NetworkSection.jsx:4), `networkStats` in [`hubs.js`](./src/data/hubs.js:211), and their CSS blocks in [`network.css`](./src/styles/network.css:649). | The map remains; you lose summary totals and regional bars, not hub/lane interaction. | About 63 component lines plus derived CSS/data; approximately 250–400px less network-section scroll height. |

The GeoJSON is safe to exclude from a **built submission** because it is not imported at runtime, but it is not unconditionally safe to delete from the repository: it breaks the documented map regeneration path in [`README.md`](./README.md:7). Archive it or keep it outside the delivered app rather than deleting it casually.

## 4. Do-not-touch list

| Item | Why it looks extra | Why it carries the skill signal |
|---|---|---|
| 3D truck scene | It is visually elaborate and creates a 947 kB chunk. | [`Hero.jsx`](./src/components/home/Hero.jsx:5) shows lazy loading, visibility gating, context-loss handling, Suspense fallback, and an error boundary—excellent frontend judgment even if the scene is later simplified. |
| How It Works scroll stepper | It consumes a lot of page height. | [`HowItWorks.jsx`](./src/components/home/HowItWorks.jsx:140) demonstrates scroll progress, responsive alternate layout, active states, reduced motion, and a logistics lifecycle with LR, OTP, geofence, scan, e-POD, and COD concepts. |
| SVG network map | It is a large feature for a marketing page. | [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:91) demonstrates geometry, responsive scaling, SVG animation, layer toggles, selected connections, keyboard interaction, and actual hub/lane domain modeling. |
| KPI filters | The brief could be met with static numbers. | [`KpiFilters.jsx`](./src/components/kpi/KpiFilters.jsx:10) proves controlled state, roving keyboard radio behavior, region filtering, and live announcements. |
| KPI data visualisation | Gauges and sparklines may seem ornamental. | [`RadialGauge.jsx`](./src/components/kpi/RadialGauge.jsx:8) and [`Sparkline.jsx`](./src/components/kpi/Sparkline.jsx:16) make operational numbers interpretable and show SVG/data-viz ability. |
| Form validation | It adds lines to the demo. | [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:110) and [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:86) show route, weight, mobile, date, declared-value, GSTIN, pincode, and booking validation—good logistics edge-case thinking. |
| Accessibility work | ARIA attributes and focus refs can look verbose. | Tabs, live regions, focus restoration, error descriptions, skip link, modal focus, and keyboard map hubs appear across [`HeroWidget.jsx`](./src/components/home/HeroWidget.jsx:184), [`BookingDialog.jsx`](./src/components/home/BookingDialog.jsx:66), [`base.css`](./src/styles/base.css:52), and [`NetworkMap.jsx`](./src/components/network/NetworkMap.jsx:216). This is a major hiring signal. |
| FAQ | It is below the conversion path. | [`Faq.jsx`](./src/components/home/Faq.jsx:35) combines accessible disclosure state and FAQ structured data with genuinely logistics-specific questions. |

## 5. Simplify, do not delete

1. **3D:** Keep [`TruckScene.jsx`](./src/components/home/TruckScene.jsx:626) as an art-directed low-poly hero, but remove secondary geometry/material detail and reduce environment/contact-shadow work. Keep the lazy import, visibility gate, fallback, and context-loss handling. Target a materially smaller scene chunk rather than removing Three.js outright.
2. **Network map:** Keep the map, selected hub, lane highlighting, and chip selector. Disable animated lane drawing/pulses by default on mobile and keep only the selected-connection animation. The domain story remains while the map becomes cheaper and less visually busy.
3. **How It Works:** Keep the six process records and mobile list, but reduce the desktop scroll height from the current 400vh in [`sections.css`](./src/styles/sections.css:528) to a shorter staged interaction. This preserves scroll-linked state while reducing page fatigue.
4. **KPI breadth:** Keep the four required headline KPIs. Move first-attempt delivery and RTO into a compact “service quality” row; remove or hide deadhead, hub dwell, carbon, and damage-free until there is a business reason to expose them ([`kpis.js`](./src/data/kpis.js:18)).
5. **Network breadth:** Keep `NetworkMap`, `HubChips`, and `HubPanel`; merge `NetworkStats` and `CoverageByRegion` into one compact proof block or remove both for the take-home. The map already demonstrates the stronger interaction and the panel already supplies operational detail.
6. **Partner section:** Keep the shipper card and one CTA. Move the driver form and illustrative case study into a shorter proof/partner block; the current 183-line component ([`Partner.jsx`](./src/components/home/Partner.jsx:35)) is doing two audiences and a case study at once.
7. **Animation system:** Keep `Reveal` and reduced-motion behavior, but use it on section-level groups rather than every card. The page currently spreads motion across reveal, KPI, map, stepper, tabs, and 3D scene.

## 6. Final recommendation

### Recommended section count and order

1. **Hero + quote/track/serviceability widget**
2. **Services + fleet** — combine the industry line into this section rather than a separate visual block.
3. **How It Works** — keep as the central logistics explanation.
4. **Performance** — keep only the four required headline KPIs plus a compact quality note.
5. **Network** — keep the interactive map, hub chips, and selected hub panel; drop duplicate summary blocks for the take-home.
6. **Trust / FAQ / partner CTA** — merge the business CTA, verified proof, and FAQ; omit the driver recruitment form unless the brief explicitly values two-sided marketplace behavior.
7. **Footer** — contact, navigation, and real/legal links only; remove placeholder app/newsletter UI until live.

### Estimated subtraction

For the safe-to-remove set, excluding the map GeoJSON from the delivered repository:

- **Source:** approximately **130–180 lines** plus **80–100 CSS lines**, depending on whether the duplicate network blocks are removed.
- **Bundle:** likely only a few kB gzip because the biggest costs are retained; removing the unused component itself saves effectively zero. Removing duplicate network/footer code should be validated with a fresh build.
- **Repository:** excluding the unused-at-runtime `india.geojson` removes approximately **12.3 MB**, but only after preserving an external/regeneration source.
- **Scroll length:** roughly **250–600px**, mainly from duplicate network summaries, footer UI, and secondary KPI content. Reducing the stepper from 400vh is a further UX improvement but is a simplify change, not a safe delete.

### Top 5 removals by benefit / risk

| Rank | Removal | Benefit | Risk | Recommendation |
|---:|---|---|---|---|
| 1 | Delete unused [`StatusChip.jsx`](./src/components/ui/StatusChip.jsx:1) | Medium cleanliness | None | Do immediately. |
| 2 | Remove [`ScrollProgress.jsx`](./src/components/ui/ScrollProgress.jsx:1) and its 8 CSS lines | Low bundle, less noise | Very low | Do if the goal is a tighter page; it does not affect logistics comprehension. |
| 3 | Remove duplicate `NetworkStats` + `CoverageByRegion` blocks | High scroll reduction | Low to medium: loses secondary network proof | Do for a brief-focused submission; retain map/hub panel. |
| 4 | Remove footer app badges/newsletter placeholder UI | Medium credibility improvement | Low: loses minor footer polish | Do until these actions are real. |
| 5 | Trim secondary KPI definitions/cards | Medium scroll and cognitive-load reduction | Medium: loses some metric breadth | Keep first-attempt/RTO; remove the less customer-facing metrics first. |

### Verdict

**Yes—the site is over-built for a take-home, but its best work should be trimmed, not discarded: preserve the four KPI requirements, forms/accessibility, stepper, and map interaction while removing duplicate proof blocks, placeholder footer features, and decorative progress UI.**
