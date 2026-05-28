# web-Clara — Dra. Clara Vidal Millet

🌐 **Production**: [draperito.com](https://draperito.com) — `www.draperito.com` permanently redirects (308) to the apex. `draperitocom.vercel.app` is kept as a backup URL.

Marketing site for **Dra. Clara Vidal Millet**, a Valencia-based forensic medical expert ("perito médico") specializing in personal-injury valuation. Built from the v2 design bundle exported from Claude Design.

Two routes:

- `/` — **Home** for injured individuals seeking a case valuation (CTA: *Valorar mi caso · 50 €*)
- `/abogados` — **Landing Abogado** for lawyers and law firms (CTA: *Reunión profesional · gratuita*)

The Landing Particular from the original design was intentionally dropped — it duplicated the Home content.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** · **TypeScript 5**
- **Tailwind CSS v4**
- Fonts via `next/font/google`: **Newsreader** (serif), **Public Sans** (sans), **JetBrains Mono** (mono)
- Static prerendering — both routes ship as static HTML, no server runtime needed

## Local development

```bash
npm install     # first time only
npm run dev     # → http://localhost:3030 (port set in package.json)
```

The dev server uses Turbopack and hot-reloads on save.

## Production build

```bash
npm run build   # outputs static pages
npm run start   # serve the build locally on 3000
```

The build report should show both `/` and `/abogados` as `○ (Static)`.

## Project layout

```
app/
  layout.tsx           Root layout, fonts, global metadata
  page.tsx             Home route (/)
  abogados/page.tsx    Landing abogado (/abogados)
  globals.css          Tokens + Tailwind v4 @theme + custom utility classes
components/
  shared/              Header, Footer, Button, Icon, Portrait, Verify, Eyebrow, FloatingActions
  home/                Hero, LawyerBanner, Situations, HowIWork, AboutClara, FAQ, FinalCTA
  abogados/            Breadcrumb, Hero, WhyClara, Fees, StartCollab
```

## Design tokens

Defined in `app/globals.css` as CSS variables, exposed to Tailwind via `@theme inline`. The CVM2 palette:

| Token | Hex | Tailwind class |
|---|---|---|
| `--bg` | `#FAF8F4` | `bg-paper` |
| `--bg-alt` | `#F3F0E8` | `bg-paper-alt` |
| `--ink` | `#13233A` | `bg-ink` / `text-ink` |
| `--text-mute` | `#5B6778` | `text-mute` |
| `--line` | `#E4DFD5` | `border-line` |
| `--accent` | `#B8664B` | `bg-accent` / `text-accent` |
| `--accent-ink` | `#8A4A34` | `text-accent-ink` |

Special utility classes (CSS, not Tailwind): `.font-serif`, `.font-mono`, `.eyebrow`, `.verify`, `.wrap` (1280px content container).

## What's pending — `VERIFICAR` markers

The design intentionally surfaces missing data as dashed terracotta badges that say `VERIFICAR`. Search the codebase for `<Verify>` to find them, or visually scan the footer and the lawyer-contact card. Items pending:

- **Teléfono** (footer · abogados card)
- **Dirección de consulta** + CP (footer · listed as 46000 placeholder)
- **Horario de atención** (footer)
- **Email principal** — `hola@[dominio]` is a stub
- **Email despachos** — `despachos@[dominio]` is a stub
- **Portrait photo** — hero + about section both render the hatched `<Portrait>` placeholder
- **WhatsApp number** — all `https://wa.me/` links need the real number appended

Replace these in-place when the real data is available. The `Verify` component is in `components/shared/Verify.tsx`.

## CTAs and booking flow — single source of truth

All booking and WhatsApp links are driven by a single config file:

- [`lib/config.ts`](lib/config.ts)

What lives there:

```ts
WHATSAPP_NUMBER          // international format, no '+' or spaces (e.g. '34600123456')
WHATSAPP_MESSAGE         // prefilled message ('Hola Clara, tengo la siguiente duda...')
CAL_VALORACION_LINK      // Cal slug for the paid 50 € valuation
CAL_ABOGADOS_LINK        // Cal slug for the free professional meeting
EMAIL_CONTACT            // clara@draperito.com
CONSULTA_ADDRESS_LINE1/2 // footer address
COLEGIADO_NUM            // 462875302
```

### Booking flow — Cal.com modal embed

All primary booking CTAs (`Valorar mi caso`, `Reservar valoración`, `Reunión profesional · gratuita`, `Elegir hora`) use the `@calcom/embed-react` library and open Cal.com as a **modal overlay on top of the site**. The user never leaves the page.

Implementation lives in [`components/shared/BookingCTA.tsx`](components/shared/BookingCTA.tsx) — a thin client component that wraps the shared `<Button>` with an onClick handler that calls `cal("modal", ...)`. The fallback `href` still points to the full `https://cal.eu/...` URL, so the CTAs work without JavaScript (graceful degradation).

Cal config (theme, brand colour, layout) is initialised once per page and inherits by all subsequent modal opens. The embed JS is loaded from `https://cal.eu/embed/embed.js` (EU instance, GDPR data residency).

To swap event slugs, change `CAL_VALORACION_LINK` / `CAL_ABOGADOS_LINK` in `lib/config.ts` — no other code changes needed.

### WhatsApp

The WhatsApp number is empty by default; the link still opens WhatsApp with the prefilled message but no recipient. Drop the number into `WHATSAPP_NUMBER` and it propagates to:

- Floating green FAB (bottom right)
- "Antes, dudas por WhatsApp" button in the home hero
- "Antes, una duda rápida" button in the final CTA
- Footer link

## LLM discoverability

The site publishes two LLM-readable files at the root, following the [llms.txt convention](https://llmstxt.org):

- [`/llms.txt`](app/llms.txt/route.ts) — concise markdown index (H1, summary, sections of linked resources).
- [`/llms-full.txt`](app/llms-full.txt/route.ts) — full markdown body of every page concatenated, ~3000 words, no HTML/CSS chrome.

LLM-capable agents that know the convention (Claude web search, Perplexity, etc.) will preferentially read these files and produce cleaner citations. Crawlers that don't know about llms.txt still index the HTML normally — there's no failure mode.

`robots.txt` also explicitly allows the major LLM bots (GPTBot, ClaudeBot, Google-Extended, PerplexityBot, CCBot, etc.) as a positive discoverability signal.

> **Important — keep these files in sync.** The content in `app/llms.txt/route.ts` and `app/llms-full.txt/route.ts` is **duplicated** from the JSX pages. When you edit any visible page copy, update the matching strings in these route files too. A future refactor could pull both from a shared `lib/content/` source; for now, the duplication is small and contained.

## Scroll animations

The site uses pure-CSS scroll-driven reveals (`animation-timeline: view()`) on every section below the hero — each section fades in + slides up 20px as it enters the viewport. The animation is in `app/globals.css` under `.reveal`. Sections opt in by adding the `reveal` class.

Browser support: Chrome 115+, Edge 115+, Safari 26+. Older browsers ignore `animation-timeline` and the element is shown statically — no broken state. The animation also respects `prefers-reduced-motion: reduce`.

> Note: scroll-driven animations do **not** render in the Claude Code preview's embedded browser due to an Electron runtime limitation. Test in a real Chrome or Safari window (`npm run dev`, open `http://localhost:3030` in your browser) or after deploying to Vercel.

## Navigation

The nav lists 7 items (Sobre mí, Servicios, Áreas, Honorarios, Abogados, Blog, FAQ). Only **Abogados** points to a real route. The others resolve to in-page anchors (`/#sobre`, `/#servicios`, `/#areas`, `/#honorarios`, `/#blog`, `/#faq`) — the Home page has those IDs on its sections, but standalone pages (Sobre mí, Servicios, Blog, etc.) aren't built yet.

---

## Deploy to Vercel

Vercel auto-detects Next.js — zero config needed. The domain (`draperito.com`) is already attached and serving production. Subsequent deploys happen automatically on `git push origin main`.

### Option A — Git-based (recommended)

Every `git push origin main` deploys to production. Feature branches get preview URLs.

1. **Create a GitHub repo** for this project (private is fine) and push.
2. **In Vercel dashboard** → *Add New… → Project* → import the repo.
3. Vercel detects Next.js. Click **Deploy**. First deploy ≈ 1–2 min.
4. **Attach the domain**: Project → Settings → Domains → Add your domain. One click if it's already in your Vercel account.

### Option B — Vercel CLI (no Git required)

Quick first-time deploy without a repo.

```bash
npm i -g vercel        # one-time
vercel                 # preview deploy (prompts for project name on first run)
vercel --prod          # promote to production
```

Attach the domain in the dashboard the same way as Option A.

### Next.js settings on Vercel

- **Build command**: `next build` (default — no change)
- **Output**: default (server output; both routes are pre-rendered statically anyway)
- **Node version**: 20 or 22 (default is fine)
- **Env vars**: none required for v1. Add `NEXT_PUBLIC_*` vars when wiring WhatsApp / Calendly.

### DNS

- Domain already in your Vercel account → automatic DNS + SSL.
- Domain elsewhere → Vercel shows the A/CNAME records to add at your registrar. SSL provisions after propagation.

## License

Private project. All rights reserved.
