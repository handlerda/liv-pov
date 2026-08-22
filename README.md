# NewCo — A Technical POV

A private, password-gated **single-page technical brief** — Davis Handler's point of view on how he'd build
NewCo — prepared for Liv. Built as a Next.js app so it can be hosted on Railway via GitHub.

The brief (one scrolling page with a sticky scrollspy nav):

- **Thesis** — build NewCo as an SDK + API + hosted pages (not a native app); the two bets to de-risk
- **Experience** — a Polymarket-style mockup of the white-label member experience (Desktop / iPhone toggle),
  every region annotated with the SDK / API surface that renders it
- **Architecture** — API-first, mapped to the four surfaces / three pillars
- **Service SDK** — Concierge Orchestration as a Front SDK loop (Chat SDK, Core API, webhooks, Plugin SDK)
- **GDS APIs** — host-agency / PCC / negotiated-rate path to API-driven inventory (Amadeus, Sabre, NDC, EPS)
- **Approach** — first-90-days sequencing + open questions

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4. Content is typed data under `data/`
rendered through presentational components. Diagrams use **React Flow** (`@xyflow/react`) via
`components/FlowDiagram.tsx`; the sequencing timeline and the hero stack are lightweight CSS
(`components/Timeline.tsx`, `components/HeroStack.tsx`). Fonts: Fraunces + Inter (`next/font`).

The brief is **desktop-first**: on phones it shows a "Best viewed on desktop" card (the login page stays
fully responsive).

## Local development

```bash
npm install
cp .env.example .env.local   # then edit the two values
npm run dev                  # http://localhost:3000
```

`npm run build && npm start` reproduces the production server locally. `npm run type-check` runs `tsc --noEmit`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `SITE_PASSWORD` | The password you share with Liv to unlock the brief. |
| `SITE_SESSION_SECRET` | Secret used to sign the session cookie. Generate with `openssl rand -hex 32`. |
| `PORT` | Set automatically by Railway; falls back to `3000` locally. |

The login gate lives in `middleware.ts` + `lib/auth.ts` (HMAC-signed cookie, Edge-compatible).

## Deploy on Railway (via GitHub)

1. Push this repo to GitHub.
2. In Railway: **New Project → Deploy from GitHub repo**, and select it.
3. Railway auto-detects Next.js. Build: `npm run build`. Start: `npm start` (binds to `$PORT`).
4. Add the environment variables **`SITE_PASSWORD`** and **`SITE_SESSION_SECRET`** in the service's Variables tab.
5. Generate a domain under **Settings → Networking** and share the URL + password with Liv.

## Notes

- The company is referred to only as **"NewCo"** (source material is confidential). The Polymarket mockup uses
  the Polymarket name/branding purely as a visual reference for the member experience.
- `[DH]` orange callouts are Davis's own notes. Diagram node colors follow one legend, shown under the thesis.
