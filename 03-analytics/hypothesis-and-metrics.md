# Hypothesis & Success Metrics

> **Module 3 · ★ Deliverable 3.** Repo file `03-analytics/hypothesis-and-metrics.md` — part of your submission.
> Do the lab in the **Module 3 · Exercise Guide** (linked from the Module 3 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Problem, Value & Hypothesis** slide of your Module 6 final deck.

## Finalized product hypothesis

> Draft to validate: Based on Diego's report that completing a delivery takes three screens in the rain, leading him to text his dispatcher instead (UXR-01; BUG-2055), and on the supplied snapshot data (drivers' Compliance CSAT of 2.8, a coordinator compliance task of 14.6 minutes versus a 3-minute benchmark, and daily time lost increasing from 9 to 31 minutes), I believe that making stop completion and compliance proof a one-tap flow for delivery drivers like Diego will result in more stops completed in-app instead of by text, cut daily time lost, and reduce complexity-driven churn. The primary measure is a 50% reduction in median time to complete a compliance check, from 14.6 minutes to approximately 7.3 minutes if that baseline is comparable. I will protect Core Dispatch CSAT at or above 4.0, compliance record completeness, and audit pass rate, and make a go/no-go decision after a 4-week pilot with at least 2 accounts and 5,000 completed stops.

The supplied attachment identifies compliance time and workflow completion as **coordinator data**, while the persona and proposed flow focus on drivers. Verify the source, definitions, measurement period, and applicability of all snapshot figures and the benchmark before the pilot. Confirm that 14.6 minutes is a comparable median for the task being tested; otherwise establish a driver baseline. The minimum account and stop counts are participation targets, not proof of adequate statistical power. Churn reduction is a longer-term hypothesis, not an outcome established by the four-week pilot.

## Success metrics

| Metric | Type | Target | Why it matters |
|---|---|---|---|
| Weekly frontline users completing the daily dispatch workflow in-app (Assign → Compliance → Handoff) | North-star (lagging outcome) | Proposed: reach 55% or more at shift handoff within 2 quarters; the attachment reports 31% at shift handoff | Tracks whether frontline work stays in RouteLogic. Confirm how the shift-handoff snapshot maps to weekly users and establish a comparable baseline and denominator. |
| Median time to complete a compliance check | Primary pilot metric (leading indicator) | Reduce by 50% versus the verified baseline in the 4-week pilot; 14.6 to approximately 7.3 minutes if the coordinator snapshot is comparable | Tests whether the flow reduces completion effort. The supplied 3-minute benchmark is 11.6 minutes below the snapshot; confirm task, role, start/end events, and benchmark comparability. |
| Drivers' Compliance CSAT | Secondary | Proposed: increase from 2.8 to at least 3.5 | Tests drivers' experience of compliance; confirm the scale, baseline, survey method, and pilot response count. |
| In-app stop completion versus text workarounds | Supporting | Increase the share completed in-app; establish baseline and target before the pilot | Tests whether drivers use the flow instead of texting dispatch. |
| Daily time lost | Supporting | Reduce versus verified baseline; snapshot reports an increase from 9 to 31 minutes | Tests the intended time-saving outcome; confirm the definition and measurement method. |
| Core Dispatch CSAT | Guardrail | At or above 4.0; supplied snapshot: drivers 4.3, coordinators 4.1 | Protects the dispatch experience; confirm scale, measurement method, and how the role scores are assessed. |
| Compliance record completeness | Guardrail | No drop versus a comparable baseline | Prevents a faster flow from producing incomplete compliance records; define required fields and measurement. The attachment reports a manager rating of 3.9 for compliance coverage, which is not a completeness baseline. |
| Audit pass rate | Guardrail | No drop versus a comparable baseline | Protects compliance quality; establish the baseline, audit criteria, and measurement window. |

The attachment also reports NPS declining from +18 to −12 and complexity-driven churn involving 4 of 5 accounts. Verify the underlying definitions, timeframe, and account denominator before using these as business baselines; they do not establish that the proposed flow will change churn. The attachment mentions 30%/10% thresholds without defining them, so they are not used as decision criteria.
