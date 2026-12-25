# Unit economics (illustrative assumptions)

These figures are a planning model, not Meterline financial data. The company is fictional in the assignment. Validate contract size, gross margin, and sales cycle with the actual business before relying on this analysis.

## Customer value

Assume a converted customer commits to $12,000/month of API capacity spend. At a 12% gross margin after provider and infrastructure costs, gross profit is $1,440/month or $17,280/year. If the average retained contract lasts 18 months, gross-profit lifetime value is approximately $25,920 before support, onboarding, and sales overhead. Use a conservative 18-month horizon rather than assuming indefinite retention.

## Acquisition cost by channel

The no-paid-budget GTM plan has three acquisition motions. Costs include founder/engineer time valued at $50/hour, even when no cash changes hands.

| Channel | Assumed effort | Cost | Expected qualified leads | CAC per qualified lead |
|---|---:|---:|---:|---:|
| Community education posts | 12 hours | $600 | 20 | $30 |
| Founder/engineer outreach | 10 hours | $500 | 15 | $33 |
| Opt-in bill teardown | 15 hours | $750 | 10 | $75 |

These are acquisition-cost estimates, not measured results. The blended planning cost is $1,850 / 45 = about $41 per qualified lead. A paying-customer CAC must also account for sales calls and follow-up; assume another $500 of sales time per closed customer.

## Funnel required for profitability

Assume 30% of qualified visitors complete a report, 20% of completed reports save an email, 25% of saved reports book a call, and 20% of calls become customers. The combined report-to-customer conversion is 20% × 25% × 20% = 1%. Thus 100 completed reports produce one customer in this base case. If each completed report costs $2 in infrastructure and support, 100 reports cost $200; add approximately $500 sales time, yielding an estimated $700 acquisition cost per customer. Against $25,920 gross-profit LTV, this is attractive on paper, but only if the assumed contract and retention are real.

## What must be true for $1M ARR in 18 months

At $12,000/month committed capacity spend and 12% gross margin, annual gross profit per customer is $17,280. $1M ARR is revenue, not gross profit: at the assumed spend level, Meterline would need about seven customers if the full $12,000/month is recognized as Meterline revenue, but that is likely not the correct accounting interpretation for pass-through API capacity. A safer planning interpretation is $1M in annual gross profit: $1,000,000 / $17,280 = 58 retained customers. If 1% of completed reports convert, approximately 5,800 completed reports are needed over 18 months, or 322/month. If the report-to-customer rate is only 0.3%, the requirement rises to about 19,334 completed reports.

The key risks are sales cycle length, capacity utilization, provider price changes, discount depth, churn, and the gross margin actually retained by Meterline. Before scaling, instrument source-to-report, report-to-call, call-to-contract, contract size, realized margin, and retention cohorts. Do not optimize for leads if those leads cannot be served profitably.
