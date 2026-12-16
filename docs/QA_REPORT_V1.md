# QA Report

Date: 2026-12-13. Environment: Chromium 158 (headless) via Playwright for Python 1.63, Python `http.server`, Node for syntax checks. Network access from the sandbox was disabled.
Automated suite: 88 checks, **88 passed** (re-run after adding the real portrait and CV: the absent-asset checks ran on a copy without them; the screenshot checks on a test-only copy; the delivered site was additionally checked to show the photo and CV button with no console error).

## Tests performed and results
| Area | Result |
|---|---|
| JS syntax (`node --check`, 4 files) | Pass |
| HTML structure (parsed with lxml): unique ids, no dangling `aria-*`/`for` refs, no dangling `#` links, one `<h1>`, JSON-LD parses | Pass |
| CSS: balanced braces, parsed by Chromium without effect loss | Pass (no dedicated CSS validator available) |
| Local asset references | All present |
| Load over http: no JS errors, 7 sections, default fr/ltr | Pass |
| Load over `file://`: renders, 9 cards, no JS error (only the missing-portrait request fails) | Pass |
| Navigation to every section | Pass |
| FR→EN→AR switching, `lang`/`dir` update, `document.title` | Pass |
| Language persistence after reload; invalid saved values `xx`, `constructor`, `__proto__`, ``, `toString`, `EN` → fr | Pass |
| Translation key parity FR/EN/AR (UI and every project field/array length); no empty `data-i18n` node in any language | Pass |
| Filters: all(9) / biz(1) / proto(4) / edu(2) / td(2), `aria-pressed`, keyboard activation keeps focus | Pass |
| Dialog, all 9 projects: opens by keyboard, has an accessible name, Esc closes, focus returns to the card | Pass |
| Dialog: focus enters dialog; content updates when language changes (EN, AR); focus returns after change + Esc; backdrop and × close | Pass |
| Mobile menu (375 px): open, `aria-expanded`, closes after link, Esc (focus → burger), outside click | Pass |
| Form: empty submit (3 errors, `aria-invalid`, focus first field), bad email, valid submit opens exactly one `mailto:` with correct address, subject without CR/LF, body with `&`, accents, emoji, Arabic; status says “not sent yet”; fields preserved; copy button writes clipboard; over-long message not opened but kept; status re-translated on language switch | Pass |
| Email / phone links (`mailto:`, `tel:+212621777129`) | Pass |
| CV absent → button hidden; present → shown with correct href | Pass |
| Portrait absent → initials; present → photo shown, initials hidden, alt set | Pass |
| Gallery (test copy): thumbnails on cards, stage image, localized alt, broken image removed, thumbnail switching, 16:10 fixed box, demo link rendered only when https, no JS errors | Pass |
| Viewports 320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920 × FR and AR: no horizontal overflow, no element outside viewport | Pass (20/20) |
| Dialog fits viewport at 320 and 375, FR and AR | Pass |
| Keyboard: first project card reachable by Tab; visible focus ring on cards | Pass |
| Contrast (computed): body 16.9:1, muted 7.4–8.9:1, accent text on surface ≥ 5.3:1, primary button 7.1:1, error 7.6–8.3:1 | Pass (WCAG AA) |

Screenshots of FR/AR at 320/375/768/1440 and the dialog were produced and visually inspected for AR 375 and FR 1280; other sizes were checked numerically (overflow) rather than by eye.

## Accessibility findings
Good: skip link, landmarks, section `aria-labelledby`, native `<dialog>` modal semantics with named title, labelled form with linked errors and live status, translated `aria-label`s, `aria-pressed` toggles, `aria-current` on active nav link, `lang` on language buttons, `dir="auto"` on technical chips, reduced-motion honoured, targets ≥ 44 px on mobile.
Not done: no axe-core / Lighthouse / screen-reader (NVDA, VoiceOver, TalkBack) run — none available offline. WCAG 2.2 AA is *targeted*, not certified.

## SEO findings
Title and description per language (JS-updated), `robots`, `theme-color`, Open Graph basics, JSON-LD `Person` (verified data only), favicon, `robots.txt`. Absent on purpose: canonical, `og:url`, `og:image` (unknown URL / no authentic image). Content is JS-rendered (see limitation).

## Performance findings
Site weight 103 KB uncompressed (HTML+CSS+JS, no images, system fonts, no third-party requests). `DOMContentLoaded` ≈ 150 ms on localhost. Images (when added) use `loading="lazy"`, `decoding="async"`, intrinsic `width/height`, fixed aspect-ratio boxes. No Lighthouse score was measured; do not quote one.

## Known limitations (not tested)
- Only Chromium was tested. Firefox, Safari/iOS, Samsung Internet, real phones and real mail clients were **not** tested (`mailto:` opening in a real client cannot be observed from automation; only the generated URL was verified).
- Video element is implemented but not exercised with a real video file.
- GitHub Pages / Cloudflare Pages deployment was **not** performed; instructions are standard but unverified.
- Browser console on a server shows two expected 404s (optional portrait, CV probe) until those files exist.
- Language switching while the dialog is open is only reachable programmatically (the modal makes the header inert); the code path is tested that way.
- Arabic text not proofread by a native reviewer.

## Honest quality assessment
Functionally solid for the verified scope: all 88 automated checks pass and the known defects are fixed. Confidence is moderate, not total: single-browser testing, no assistive-technology or Lighthouse run, no real-device test, several owner assets missing, and a few content decisions awaiting confirmation (see `TECHNICAL_AUDIT.md` §3). No numeric score is given.
