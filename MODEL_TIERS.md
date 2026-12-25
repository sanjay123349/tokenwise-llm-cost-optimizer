# Model quality tiers

**Status: provisional heuristic, not benchmark-validated.** Tier 1 = frontier/complex; Tier 2 = capable mid-tier; Tier 3 = compact/low-cost. The current engine uses this broad tier number as a guardrail, not as proof that models are interchangeable. Task-specific evaluation is required before making real routing decisions.

| Task | Tier 1 | Tier 2 | Tier 3 | Judgment / validation required |
|---|---|---|---|---|
| Chat | GPT-4.1, Claude Sonnet 4, Gemini 2.5 Pro, Mistral Large | GPT-4.1 mini, Claude Haiku, Gemini Flash, DeepSeek V3, Llama 3.3 70B | GPT-4.1 nano, Gemini Flash-Lite, Ministral 8B, Llama 3.1 8B | Evaluate instruction following, safety, latency, and domain-specific preference data. |
| Classification/extraction | Frontier model for ambiguous/high-risk records | GPT-4.1 mini, Claude Haiku, Gemini Flash, DeepSeek V3 | Nano/Flash-Lite/8B models | Usually easiest to validate with labelled examples, precision/recall, and schema validity. |
| Summarisation | Frontier for long, nuanced synthesis | Sonnet/Flash/DeepSeek V3 class | Nano/Haiku/8B for short routine summaries | Measure factual consistency, omission, and long-context performance. |
| Code generation | GPT-4.1, Claude Sonnet 4, Gemini 2.5 Pro | DeepSeek reasoning/V3, Llama 70B | Small models only for boilerplate or constrained snippets | Run unit tests and repository-specific coding tasks; do not infer equivalence from general benchmarks. |
| RAG/Q&A | Frontier for complex multi-hop answers | GPT-4.1 mini, Sonnet/Haiku, Gemini Flash, Llama 70B | Small models for answer formatting/simple retrieval | Evaluate groundedness, citation correctness, abstention, and retrieval context. |
| Agentic/multi-step | Frontier models preferred | Strong reasoning models after tool-use evaluation | Not recommended by default | Evaluate tool selection, recovery, multi-step success, and cost per completed task. |

## Public evidence to review before finalizing placements

- LMSYS Chatbot Arena leaderboard: https://lmarena.ai/ — preference evidence; not a substitute for task-specific tests.
- Artificial Analysis model intelligence and price/latency comparisons: https://artificialanalysis.ai/ — useful comparative evidence; confirm methodology and model version.
- LiveBench: https://livebench.ai/ — contamination-resistant benchmark dimensions; use relevant task categories.
- SWE-bench: https://www.swebench.com/ — software engineering task evidence; only relevant to coding workflows.
- Provider model cards and official model documentation: use the exact model version documentation for capabilities, context limits, and known limitations.

## Important caveat

The list is a provisional product hypothesis, not a claim that every model in a tier has equal quality. Before launch, replace generic tier assignments with dated benchmark evidence per placement, state the task-specific threshold, and allow users to test representative prompts. Several model IDs in the demo catalogue may be aliases or illustrative placeholders; verify current availability and exact IDs against each provider's API docs.
