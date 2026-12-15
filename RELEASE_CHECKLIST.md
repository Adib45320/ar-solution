# AR Solution — Client Belt & React Bits Polish (V22)

## Completed

- Removed the top-of-hero `AR/ INDEPENDENT DIGITAL STUDIO` label, including its markup.
- Removed the old-site provenance label from the logo carousel, including its markup.
- Replaced wordy collaborator area with a concise title and restyled authentic media-based logo marks.
- Deleted Exam Essentials from current partner content, source metadata, and published assets.
- Added Suvastu Real Estate Ltd., Stickify BD, Enzotec Filtration, DARK 2.0 to the brand/product belt.
- Preserved the 16 React Bits component source files exactly (unchanged).
- Fixed the Work page Suvastu featured project filter logic and video lifecycle after filtering.
- Replaced the Enzotec text placeholder with a designed industrial-themed client feature without pretending to have its official mark or completed screenshot.
- Removed internal-looking video and architecture readout labels.
- Included dependency-free verification (`npm run verify:content`).

## Brand asset status

- Suvastu Real Estate Ltd.: provided official white logo, in original source.
- Stickify BD: original logo extracted from the authentic Stickify website screenshot in the existing source. It is lower-resolution than an official logo file.
- DARK 2.0: original logo extracted from the authentic DARK 2.0 app screenshot in the existing source. It is lower-resolution than an official logo file.
- **Enzotec Filtration: official logo not available in source and could not be verified via web.** A plain-text typographic name is used in its place. Replace after the client supplies the approved PNG/SVG.

## Tests run

- `npm run verify:content`: PASS (16 components, 15 listed brands, assets, blocked copy and featured categories).
- All TypeScript/TSX files: parsed/transpiled with globally installed TypeScript: PASS (syntax only, not full type-check).
- Updated CSS parsed with tinycss2: PASS (syntax only).
- Full `npm run build`: **NOT VERIFIED**. The sandbox's nominal node_modules directories contain incomplete packages, and the npm registry is unreachable. Build on a networked computer.
- Browser screenshot and performance tests: **NOT VERIFIED** in a running React app; should be completed before production.

## Windows preview / release

1. Extract ZIP to its own folder.
2. Install Node.js 22+.
3. Double-click `RUN_LOCAL.cmd` to run the real React app and inspect it.
4. Check homepage, Work filters, carousel, mobile menu, the video, all routes, and the contact handoff.
5. Double-click `BUILD_FOR_NETLIFY.cmd`; only upload the *generated build ZIP* to Netlify Drop if the production build passes.
6. First deploy to a staging Netlify URL. Do not overwrite arsolutionbd.netlify.app until you approve the design.

The source ZIP cannot be deployed using Netlify Drop without building. A Git-connected Netlify site can build from this source using `netlify.toml`.
