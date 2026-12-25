# Automated tests

Run all tests with `npm test`.

| File | Test coverage |
|---|---|
| `tests/cost-engine.test.ts` | Per-million token arithmetic; frontier tier constraint; good-enough tier constraint; top-three option cap; non-negative optimized spend; no double counting across sequential levers; request-volume linearity; zero requests; aggregation across workloads. |
| `tests/intake-schema.test.ts` | Valid structured output; missing required fields; invalid percentage bounds. |

There are 12 assertions across the two files. Run `npm run typecheck` and `npm run build` as separate checks. Add route-level tests for timeout, malformed JSON, missing API key, rate limiting, Supabase failure, and public report PII exclusion before production.
