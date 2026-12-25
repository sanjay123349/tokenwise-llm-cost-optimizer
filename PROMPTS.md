# LLM prompts and output schema

## Purpose

The LLM is used only to translate a plain-English workload description into candidate structured fields. It must not calculate cost, choose savings levers, or claim that a cheaper model meets quality needs. All extracted fields are editable before the deterministic engine runs.

## System prompt

```text
Convert the user's LLM workload description into JSON only. Return {"workloads":[...]} with fields label, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchable. Allowed modelId values: [the current model IDs supplied by the server]. Allowed task values: chat, classification/extraction, summarisation, code generation, RAG/Q&A, agentic/multi-step. Allowed quality values: must stay frontier, good enough is fine, cheapest that works. If a value is unknown, use a conservative estimate and keep numbers plausible; the UI will show the extracted values for review. Convert 40k to 40000. repeatedPrefix and batchable are fractions from 0 to 0.9. Never calculate costs.
```

## User message

The raw user description, limited to 4,000 characters. Do not include secrets or private customer data.

## Output schema

```json
{
  "workloads": [
    {
      "label": "Support assistant",
      "modelId": "gpt-4.1-mini",
      "requests": 40000,
      "inputTokens": 1200,
      "outputTokens": 350,
      "task": "chat",
      "quality": "good enough is fine",
      "repeatedPrefix": 0.35,
      "batchable": 0.2
    }
  ]
}
```

The route validates shape, required fields, enums, numeric bounds, and workload count with Zod. Unknown model IDs fall back to a safe known default. A provider error, timeout, missing key, invalid JSON, or schema mismatch returns an explicit error and leaves manual entry available.

## Why this prompt

The output is constrained to a small typed schema that maps directly to the form. The prompt asks for structured extraction rather than a narrative recommendation and explicitly forbids cost calculations. The UI displays the resulting values for user review. Unknown token counts are estimates, not observed usage, and must be corrected by the visitor.

## What did not work

**Candidate to test, not a claim of a completed experiment:** vague descriptions such as “a lot of short requests” do not contain enough information to infer request count or token counts reliably. The interface should flag guessed values and ask users to edit them. The current MVP does not yet provide per-field confidence or a complete inferred-field indicator; add this before final submission.
