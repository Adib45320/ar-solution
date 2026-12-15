# AR Solution — React Bits · Content & Client Cleanup (V22)

This release is the **real React 19 / TypeScript / Vite application**, not the simplified HTML preview. It adds the November 2026 brand/client content corrections requested for AR Solution. It preserves **all 16 original React Bits component files (plus their component styles)** from the source supplied by GPT Work. The refined dark-blue visual system is retained.

## Quick start (Windows)

1. Extract the ZIP. Do **not** open `index.html` by double-clicking it (Vite needs a server).
2. Install [Node.js](https://nodejs.org/) 22 or later if it is not already installed.
3. Double-click **`RUN_LOCAL.cmd`**. It installs packages if needed and starts Vite with the browser opened automatically.
4. To produce a Netlify Drop ZIP, double-click **`BUILD_FOR_NETLIFY.cmd`**. Once the build completes, upload the resulting **`AR_Solution_ReactBits_Netlify_Drop.zip`** to https://app.netlify.com/drop.

**DO NOT upload the source ZIP straight to Netlify Drop** — Netlify Drop expects a pre-built website. The previous standalone preview deliberately omitted React Bits and is superseded by this source.

## Deploy directly from Git (preferred)

Commit this project (not node_modules) to a Git repository and connect the repository in Netlify. `netlify.toml` provides:
- Build command: `npm run build`
- Publish folder: `dist`
- Node version: 22

Netlify installs dependencies and builds the real animated React app automatically on Git deployment. `scripts/static-pages.mjs` generates direct entrypoints for `/services/`, `/work/`, `/about/`, `/contact/`, and the 404 page.

## React Bits restored (source component names)

| Component | Usage |
| --- | --- |
| WebThreads | Hero atmospheric WebGL background |
| LightTunnel | Cinematic transition section |
| MagicBento | Services section |
| ScrollExpand | Suvastu feature |
| ScrollStack | Four-stage process |
| PillNav | Desktop navigation |
| StaggeredMenu | Mobile menu |
| LogoLoop | Partner carousel |
| SpecularButton | Main calls to action and contact form |
| SplitText | Hero heading |
| BlurText | Hero supporting text |
| GradientText | Hero emphasis |
| ScrollReveal | Intro statement |
| AnimatedContent | Entrance transitions |
| Magnet | Hero secondary CTA |
| GlareHover | Portfolio project previews |

These **real components** are imported by the corresponding React files and kept intact rather than replaced by CSS substitutes. The video in the Suvastu section is preserved as an authentic local asset.

## Tech notes

- `src/components/` — original component implementations, unchanged
- `src/sections/`, `src/layout/` — actual React sections and routes
- `src/style.css`, `src/refinement.css` — styling and refined design
- `public/assets/` — genuine media, logos and local video
- `npm run lint` / `npm run build` — development checks
- `netlify.toml` — Git-connected Netlify build configuration

## Verification and limitations

The restored package was structurally audited to verify all original React Bits implementations and usages, TypeScript/TSX syntax transpilation, media assets and deployment scripts. **A full npm install/build or live browser-based verification could not be completed in the provided environment because npm registry networking was unavailable.** Run `BUILD_FOR_NETLIFY.cmd` on your Windows PC to execute the full build before deployment. WebGL visuals require a WebGL2-capable browser; the app retains a tasteful static fallback without public-facing diagnostic text.

Do not deploy over the existing production domain without reviewing the new site first.

## V22 improvements

- Removed the decorative `AR/ INDEPENDENT DIGITAL STUDIO` ribbon and the old-website partner disclaimer.
- Deleted Exam Essentials from the carousel and the production assets.
- Put Suvastu Real Estate Ltd., Stickify BD, DARK 2.0 and Enzotec Filtration at the front of the brand/product belt.
- Used original project media to obtain Suvastu, Stickify and DARK brand marks. **Official Enzotec logo is still needed.** Until supplied, Enzotec appears as plain text, not an imitation mark.
- Corrected Suvastu's category filtering on the Work page; preserved Scroll Expand and fixed video lifecycle on filter changes.
- Replaced the Enzotec placeholder text with a purposeful type-led section.
- Removed debug-like technical captions around the Suvastu media and architecture concept.

## Verification

Run `npm run verify:content` without installing dependencies. It checks critical content and component preservation. For complete verification run `npm ci`, `npm run lint`, `npm run build` and inspect in a browser. The source package is **not** a pre-built Netlify Drop site.

## V23 — Legal / rights update

- Added three React pages: `/privacy/`, `/terms/`, `/intellectual-property/`.
- Linked them from every footer and from the contact form where relevant.
- Added copyright and third-party ownership qualifications; maintained existing client categories.
- Published the current direct email/WhatsApp enquiry behaviour rather than pretending the contact form sends automatically.
- Updated canonical URLs to `arsolutionbd.netlify.app` (arsolution.tech is no longer owned) and included all 8 routes in the static generator and sitemap.
- No React Bits animation files were removed or replaced.
- **Read `LEGAL_REVIEW_BEFORE_PUBLISHING.md` and `THIRD_PARTY_NOTICES.md` before publishing.** These drafts require owner verification and local legal review.
