# NewCo: Technical POV (MarginWise)

A private, password-gated portal that lays out MarginWise's technical + commercial point of view for
**NewCo**, prepared for Liv. Built as a Next.js app so it can be hosted on Railway via GitHub.

- **Overview**: the POV in one screen + the diagram legend / `[DH]` convention
- **Service Layer**: Concierge Orchestration built on **Front** (Pillar II)
- **Inventory Access**: the GDS / host-agency / PCC / negotiated-rate path to API-driven inventory (Pillar I)
- **Architecture**: API-first, mapped to the four surfaces / three pillars
- **Approach**: first-90-days sequencing + discussion agenda

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4. Content is typed data under `data/`
rendered through presentational components; diagrams are hand-rolled SVG (`components/ArchFlow.tsx`,
`components/Timeline.tsx`). No component or charting libraries.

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
| `SITE_PASSWORD` | The password you share with Liv to unlock the portal. |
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

- The company is referred to only as **"NewCo"** throughout (source material is confidential).
- `[DH]` margin notes are Davis Handler's commentary. The diagram color legend is consistent across every diagram.
