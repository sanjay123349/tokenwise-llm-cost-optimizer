# Security and abuse controls

- Secrets are read only from server environment variables.
- Intake description is capped at 4,000 characters and the provider call times out after 12 seconds.
- Lead submission is capped at 50 KB and a basic in-memory five-per-hour per-IP throttle.
- Supabase service role access is server-side only; RLS is enabled and the public route selects only the public report JSON.
- No raw user description is persisted by the intake endpoint.

**Production blockers:** implement a shared/distributed rate limiter for both endpoints, a hard $5/day LLM spend cap with usage accounting and kill switch, email verification/anti-bot protection, retention/deletion policy, strict report schema validation, and security review. The in-memory map is not a reliable distributed abuse control.
