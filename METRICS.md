# Product metrics

## North Star metric

**Monthly verified savings opportunity identified (USD)**: the sum of savings estimates from completed reports that pass basic input validation and are subsequently confirmed by a user or a controlled sample review. It connects product value to Meterline's lead-generation goal without rewarding inflated estimates. Until validation exists, label the metric “estimated savings identified” and do not call it realized savings.

## Three input metrics

1. **Qualified report completion rate:** completed reports / qualified landing sessions. This measures whether visitors understand the workload form and can reach value.
2. **Evidence completeness:** share of reports with a known model ID, non-zero token estimates, and explicit cache/batch assumptions. This predicts whether savings estimates can be trusted.
3. **High-intent save/call rate:** email saves and booked calls per completed report, segmented by estimated monthly spend band. This tests whether the tool attracts teams that may benefit from Meterline.

## What to instrument first

Track anonymous session start, intake method (manual or AI), workload-line count, validation errors, calculation completion, result band, lever contribution, report-save action, email verification/delivery status, and call-booking click. Avoid logging raw prompts, emails, or sensitive workload text in analytics. Record price-catalogue version and timestamp on every report so results can be reproduced. Add explicit consent and a deletion path for stored leads.

## Direction-change threshold

If fewer than 15% of qualified visitors complete a report after 200 qualified sessions, revisit the intake UX and token-estimation help before adding more features. If more than 40% of completed reports show less than $50/month savings, narrow distribution toward higher-volume teams or reposition the tool around price monitoring and model selection rather than claiming large savings. If a meaningful share of users disputes the estimates, pause lead-generation promotion and prioritize pricing provenance and task-specific validation.

Daily active users is not a useful North Star for a tool people may use only a few times per year. Track completed, trusted reports and downstream commercial intent instead.
