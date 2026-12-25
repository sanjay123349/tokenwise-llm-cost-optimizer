# Tokenwise — LLM Cost Optimizer

Tokenwise is a free workload estimator for engineering teams that want to understand and reduce their monthly LLM API spend. It compares model tiers and applies deterministic estimates for model selection, prompt caching, batch pricing, smart routing, and an illustrative committed-capacity discount.

> **Status:** functional MVP scaffold. The cost engine and manual workflow are implemented; provider price data is a demo snapshot and must be verified before production use. Supabase and Resend integrations require credentials. A real deployment, screenshots, demo video, and customer conversations must be added by the candidate.

## Screenshots and demo

Add at least three real screenshots after running the app:

- `docs/screenshots/01-workload-input.png`
- `docs/screenshots/02-results-dashboard.png`
- `docs/screenshots/03-lead-capture.png`

Demo video: **TODO — record a real walkthrough and replace this line with its public URL.**

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The manual calculator works without an OpenAI key. AI extraction requires `OPENAI_API_KEY`.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | No | Server-side plain-English intake |
| `OPENAI_MODEL` | No | Intake model; defaults to `gpt-4o-mini` |
| `NEXT_PUBLIC_SUPABASE_URL` | For lead capture | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | For lead capture | Server-only Supabase service key |
| `RESEND_API_KEY` | No | Transactional report email |
| `LEADS_FROM_EMAIL` | For email | Verified sender address |
| `NEXT_PUBLIC_APP_URL` | Production | Canonical deployed URL |

Never expose `SUPABASE_SERVICE_ROLE_KEY` or `OPENAI_API_KEY` to the browser.

### Supabase setup

Run `supabase-schema.sql` in the Supabase SQL editor. Keep RLS enabled and do not grant public access to the `leads` table. The server route uses the service role key.

### Tests and checks

```bash
npm test
npm run typecheck
npm run build
```

### Deploy

1. Push this repository to GitHub.
2. Import it into Vercel (or another Next.js-compatible host).
3. Add production environment variables.
4. Run the Supabase schema.
5. Set `NEXT_PUBLIC_APP_URL` to the deployed origin.
6. Verify the manual flow, AI fallback, lead storage, and email delivery in production.

## Decisions

1. **Next.js App Router over a client-only SPA:** server routes keep the LLM key and Supabase service key off the client and provide a natural home for shareable report URLs.
2. **Deterministic math instead of LLM-generated estimates:** token arithmetic and pricing levers are auditable; the LLM only extracts user-provided workload facts.
3. **Manual form remains first-class:** AI extraction is optional and failure returns a clear message rather than blocking the core product.
4. **Sequential lever application:** downgrade, caching, batch, routing, and committed capacity operate on the remaining bill. This makes the displayed lever contributions reconcile to the total and avoids double counting.
5. **Local form persistence:** workload inputs are saved in localStorage so a refresh does not erase work. Lead/report persistence is separate and only occurs after explicit email submission.

## Known limitations before submission

- Model prices and tiers are seeded illustrative values, not a verified live price catalogue. Replace and date-check every value using official pricing documentation.
- Quality tiers are coarse heuristics; task-specific benchmark evidence is required in `MODEL_TIERS.md`.
- The demo router uses a simple 35%/15% easy-request assumption and a generic lowest-cost tier-3 model. Production routing must be task/provider-aware and quality-tested.
- Public report route and lead storage require Supabase configuration. The report page currently reads the saved JSON record.
- In-memory IP throttling is not distributed and resets on server restart. Replace with a shared limiter (e.g. Upstash/Redis) for production.
- Add a persistent daily LLM spend cap, request telemetry, a transactional email retry path, and a generated Open Graph image before public launch.
- Add actual screenshots, demo recording, deployed URL, green CI run, and genuine customer research.
