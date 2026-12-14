# AR Solution V23 — Legal & rights release

## Delivered

- `/privacy/` — privacy policy reflecting the actual email/WhatsApp enquiry handoff, hosting and third-party connection information, retention and rights requests.
- `/terms/` — public website terms that explicitly do not replace signed client contracts.
- `/intellectual-property/` — copyright, client-owned brands and media, React Bits credits and notice/removal channel.
- Copyright and legal links in the footer on all pages.
- Privacy and Terms links adjacent to contact form explanation.
- All 8 routes in static page generator and sitemap; canonical URLs now point to `arsolution.tech`.
- Safe baseline Netlify security headers.
- No React Bits visual component modified or removed; project imagery and carousel brands unchanged pending owner-provided media.

## Tested

- V22 original component presence and content checks.
- Legal route/footer/contact link integration checks.
- TypeScript/TSX syntax transpilation: 26 files passed.
- Stylesheet syntax checked.
- 26 React Bits component/style files byte-for-byte match V22.

## Not verified

- Production `npm run build` or actual browser rendering, due to npm registry DNS/network failure in this environment.
- Legal compliance of the operator and asset permissions (see `LEGAL_REVIEW_BEFORE_PUBLISHING.md`).

## To run on Windows

1. Extract this ZIP.
2. Double-click `RUN_LOCAL.cmd` (requires Node.js 22+ and a working npm connection).
3. Use `BUILD_FOR_NETLIFY.cmd` to compile the actual React website and produce the **Netlify Drop ZIP**.
4. Do not upload the source ZIP or open its `index.html` directly as a file.
5. Review `/privacy/`, `/terms/`, `/intellectual-property/` on the running website before publication.
