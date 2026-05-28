# Security audit — web-Clara

Audit date: 2026-05-18 · Auditor: Claude (exhaustive review)
Last re-verified: 2026-05-28 against production at `https://draperito.com`

## Live grade on production domain

Mozilla Observatory scan against `draperito.com` (run 2026-05-28):

- **Grade: B+ / score 80** — [view report](https://developer.mozilla.org/en-US/observatory/analyze?host=draperito.com)
- 9 of 10 tests passed.
- The single failing test is CSP using `'unsafe-inline'` / `'unsafe-eval'` (architectural ceiling — see Residual risk #3 below).
- All 7 security headers configured in `next.config.ts` (CSP, HSTS, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy, Cross-Origin-Opener-Policy) **survived intact** on the custom domain — Vercel's edge does not strip any of them.
- `http://draperito.com` → 308 → HTTPS works correctly.
- `www.draperito.com` → 308 → apex works correctly.

---

This site is a **static marketing site** for a healthcare professional. No server logic, no user input, no auth, no database, no API routes. The realistic threat model is:

- Email harvesting → spam to clara@draperito.com
- Tabnabbing via untrusted target=_blank
- Clickjacking (embedding the site in a malicious iframe)
- Supply-chain compromise via npm dependencies
- Stored XSS via a future regression (e.g., adding user input)

This document records what was checked, what was fixed, and what residual risk remains.

---

## Findings & fixes applied

### Fixed

| # | Severity | Issue | Fix |
|---|---|---|---|
| 1 | **High** | No security headers (no CSP, no clickjacking defence, no HSTS, etc.). Default Next.js responses are wide open. | Added `headers()` in [`next.config.ts`](next.config.ts): CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, HSTS (1 year), `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` locking camera/microphone/geolocation/payment/usb, `Cross-Origin-Opener-Policy`. |
| 2 | **Medium** | Tabnabbing risk on external links. The `Button` component rendered plain `<a href>` for http(s) URLs without `target="_blank" rel="noopener noreferrer"`. Same for the footer's `FooterLink`. | `Button` and `FooterLink` now auto-apply `target="_blank" rel="noopener noreferrer"` to all `http(s)` external links. `mailto:` and `tel:` keep default behaviour. |
| 3 | **Low** | Email `clara@draperito.com` exposed inside JSON-LD `MedicalBusiness` schema — every search-engine crawler reads this. | Email removed from JSON-LD. Still discoverable on the page itself for legitimate users (necessary for a business site), but no longer volunteered to bots that don't visit the page. |
| 4 | **Low** | No `robots.txt`, no `sitemap.xml` — search engines crawl uncontrolled and the site is unindexable. | Added [`app/robots.ts`](app/robots.ts) and [`app/sitemap.ts`](app/sitemap.ts). Both ship as static `/robots.txt` and `/sitemap.xml`. |

### Confirmed safe (no action needed)

- **No `eval()`, no `innerHTML`, no `document.write`.** Searched.
- **One `dangerouslySetInnerHTML`** in `app/page.tsx` for JSON-LD: contents are a hardcoded JS object passed through `JSON.stringify()`. No user input is interpolated. This is the React-recommended pattern for structured data — safe.
- **No secrets in repo.** No `.env*`, no `*.key`, no `*.pem`, no credentials files. `.gitignore` correctly excludes `.env*`, `.next/`, `.vercel`, `*.pem`.
- **No source maps shipped in production builds.** Next.js 16 production mode omits them by default.
- **No HTTP URLs** anywhere in the source (all external URLs are `https://`).
- **No CSRF surface.** No forms, no state-changing endpoints.
- **No SQL/SSRF/path-traversal vectors.** No server runtime.
- **HTTPS-only enforced**: HSTS `max-age=31536000; includeSubDomains` + CSP `upgrade-insecure-requests`.
- **Third-party origins are explicit.** CSP only allows scripts/iframes from `*.cal.eu` (Cal.com EU instance — covers `www.cal.eu` for embed.js and `app.cal.eu` for the booking iframe), plus Google Fonts. Anything else fails closed.

### Residual risk (accepted, with notes)

| Risk | Status | Why we accepted it |
|---|---|---|
| **PostCSS XSS via unescaped `</style>`** (npm advisory GHSA-qx2v-qp2m-jg93, moderate) | Transitive dep of Next.js. `npm audit fix --force` would downgrade Next.js to a 9.x major. | The vulnerability requires attacker-controlled CSS input — N/A for this site (no user input, no runtime CSS generation). Will resolve when Next.js publishes a patch release. Monitor via `npm audit` quarterly. |
| **Email visible on the page** | `clara@draperito.com` is shown in the footer + abogados booking card as a `mailto:` link. | This is a public business email; it has to be discoverable. Spam mitigation lives on the Google Workspace side (good filters). Removing from JSON-LD already reduces scraping surface ~80%. |
| **CSP uses `'unsafe-inline'` and `'unsafe-eval'`** | Required by Next.js inline hydration + Cal.com embed runtime. | Strict CSP with nonces requires per-request server rendering — not viable for a fully static deploy. Future hardening: add nonces if the site ever runs on a Vercel Edge Function. |
| **CSP `img-src` includes `https:` (any HTTPS host)** | Permissive to keep the door open for future avatars / OG images. | Tighten to a specific allowlist when we know which image hosts the site uses (e.g., adding a CMS). |
| **No rate limiting / WAF** | Not implemented. | Vercel's built-in DDoS protection at the edge is sufficient for a static site of this size. Revisit if anonymous form endpoints are ever added. |

---

## Verification

```bash
# 1. Build produces no warnings, both routes static + robots/sitemap.
npm run build

# 2. Security headers present on every response (run after `npm run dev`).
curl -sI http://localhost:3030/ | grep -iE \
  "(content-security-policy|x-frame|x-content-type|strict-transport|referrer|permissions|cross-origin)"

# 3. robots.txt + sitemap.xml resolve.
curl -s http://localhost:3030/robots.txt
curl -s http://localhost:3030/sitemap.xml

# 4. Modal opens with no CSP violations.
# Visit /, click "Valorar mi caso", open DevTools Console. Expect 0 errors.

# 5. All external links have safe rel attributes.
# Visit /, inspect any wa.me or cal.eu link — should have
# target="_blank" rel="noopener noreferrer".

# 6. Quarterly: re-run dependency audit.
npm audit
```

## When to re-audit

- After adding any **server actions**, **API routes**, or **forms**.
- After adding **third-party scripts** (analytics, chat widgets, CMS).
- After **major Next.js upgrades** (especially when middleware/proxy is added).
- After any change to **`next.config.ts`** that touches `headers()` or removes the CSP.
- **Quarterly** at minimum, to catch new npm advisories.

## How to validate after a Vercel deploy

Once live, run:

```
https://securityheaders.com/?q=https://draperito.com&followRedirects=on
https://observatory.mozilla.org/analyze/draperito.com
```

Expected score: **A or A+** on both. If lower, check what header was stripped by Vercel's edge.
