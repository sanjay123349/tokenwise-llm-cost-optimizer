# Pricing sources

**Important data-integrity note:** The values in `src/lib/models.ts` are seeded demonstration values and are not certified as the providers' current prices on 2026-12-22. Do not represent them as verified current prices. The engine needs a proper provider-by-provider price snapshot before submission or production. Update each row with exact model-specific input/output rates, cache write/read rates, batch discount eligibility, currency, region, context-window tier, and the date/time checked.

Official pricing pages to verify (check the model name and pricing tier against the exact API SKU used):

## OpenAI
- Official API pricing: https://openai.com/api/pricing/ — **checked date: TODO; do not claim verified until reviewed**.
- Prompt caching documentation/pricing: https://platform.openai.com/docs/guides/prompt-caching
- Batch API: https://platform.openai.com/docs/guides/batch

## Anthropic
- Official pricing: https://www.anthropic.com/pricing — **checked date: TODO**.
- Prompt caching: https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
- Message Batches: https://docs.anthropic.com/en/docs/build-with-claude/batch-processing

## Google Gemini
- Official Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing — **checked date: TODO**.
- Context caching and batch prices are model-specific; verify on the same official page and documentation.

## Mistral
- Official pricing: https://mistral.ai/pricing — **checked date: TODO**.
- Verify API model IDs and any batch/caching feature eligibility before adding discounts.

## DeepSeek
- Official API pricing: https://api-docs.deepseek.com/quick_start/pricing — **checked date: TODO**.
- Verify cache-hit pricing and model aliases on the provider's official docs.

## Groq (hosted open-weight)
- Official pricing: https://groq.com/pricing — **checked date: TODO**.
- Verify rate limits, model availability, and whether any batch/caching discount is actually offered. Do not apply a discount where the provider does not publish one.

## Snapshot policy

Record one line per model in this format:

`- <exact API model ID>: input $X / output $Y per 1M tokens — <official URL> — checked YYYY-MM-DD HH:MM UTC`

Record cache write and cache read prices separately where applicable. The current engine's simplified schema does not yet represent cache-write token minimums, cache TTL, long-context surcharges, region pricing, free tiers, or provider-specific batch eligibility. Those are production hardening items. Never silently reuse a different model's price.
