# Architecture

## System diagram

```mermaid
flowchart TD
  U[Visitor] --> UI[Next.js workload UI]
  UI --> LS[localStorage draft]
  UI -->|optional description| API[/api/intake]
  API --> Z[Zod schema validation]
  Z --> LLM[OpenAI structured JSON]
  LLM --> Z
  Z -->|validated fields| UI
  UI --> CE[Deterministic cost engine]
  CE --> R[Results and lever breakdown]
  R -->|explicit email submit| LEAD[/api/leads]
  LEAD --> DB[(Supabase leads)]
  LEAD --> MAIL[Resend email]
  DB --> PUB[/report/:id public projection]
```

## Data flow

1. A visitor enters one or more workloads manually or describes them in plain English.
2. The intake route sends only the description to the configured LLM. The response is parsed and validated with Zod; invalid output, timeout, missing key, or provider error produces a clear manual-entry fallback.
3. Extracted values are displayed in editable form controls. The visitor must review them; the AI does not calculate costs.
4. The cost engine resolves the current model, filters model candidates by the requested quality tier, calculates baseline token spend, then sequentially applies model selection, cache, batch, routing, and capacity assumptions.
5. Results show current spend, optimized estimate, annualized savings, per-line comparisons, top candidate models, and per-lever contributions.
6. Only after the visitor submits an email does the lead route validate and store lead details plus a public report projection. The public report route selects only `public_report`, not email/company fields.

## Stack choice

Next.js + React + TypeScript provides typed UI code and server-only API routes in one deployable project. Zod validates untrusted LLM output. Supabase Postgres stores leads and reports; Resend is an optional transactional email provider. Vitest tests pure cost logic and intake validation. The interface uses CSS rather than a dashboard template to keep the public-facing calculator lightweight and accessible.

## Cost and latency bounds

- LLM is called only by explicit intake action; cost calculations never call an LLM.
- Description length is capped at 4,000 characters and the request has a 12-second timeout.
- Intake is unavailable when no server-side key is configured; manual mode still works.
- Lead endpoint limits each observed IP to five submissions per hour and payload size to 50 KB. This in-memory control is only a local MVP safeguard; use a distributed limiter in production.
- **Before production:** enforce a daily hard spend cap at the LLM gateway/provider layer (maximum $5/day per assignment), add per-IP intake limits, usage accounting, and a kill switch. Do not rely on UI controls for cost safety.

## Scaling to 10,000 reports/day

Move rate limits to Redis/Upstash, store reports in indexed Postgres with retention policies, queue email delivery, and use a CDN for static assets and cached public report reads. Add database connection pooling, structured logs, tracing, error monitoring, idempotency keys, and abuse detection. Cache model catalogue snapshots with an explicit checked-at timestamp. Separate lead PII from public report data and enforce RLS. Load-test report creation and read paths before increasing traffic.
