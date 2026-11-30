# Experimentation Plan

> **Module 5 · ★ Deliverable 5.** Repo file `05-experimentation/experimentation-plan.md` — part of your submission.
> Do the lab in the **Module 5 · Exercise Guide** (linked from the Module 5 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Experimentation Plan** slide of your Module 6 final deck.

## Overview

_A high-level validation strategy to test your hypothesis before full-scale development._

Run a limited pilot of the disruption-review workflow after discovery confirms the problem, instrumentation is in place, and a baseline is available. Compare dispatcher shifts or matched operator teams using the current workflow with those using the prototype/MVP. Prefer randomized assignment where operationally practical; otherwise use a matched, pre/post design and document confounders. Set duration and sample size using baseline variance and a power calculation before starting. This test is intended to validate usability and directional impact, not claim broad generalizability.

## What you're testing

| Element | Detail |
|---|---|
| Hypothesis under test | The disruption-review workflow reduces median manual re-planning minutes per disruption by at least 20% for dispatchers, without materially reducing on-time delivery. |
| Experiment design (A/B, etc.) | Limited controlled pilot: randomized dispatcher shifts/teams if feasible; otherwise matched teams with pre/post measurement. Final design depends on operator setup and sample size. |
| Primary metric | Median manual re-planning minutes per disruption, measured from a defined disruption start to approved and communicated route change. |
| Guardrail metric | On-time delivery rate; stop and investigate if it declines by more than 2 percentage points versus baseline/control. Also monitor failed or uncommunicated route changes. |
| Decision rule (ship / kill / pivot) | Ship to a broader pilot only if the primary metric improves by at least 20%, the guardrail remains within the 2-point limit, and qualitative feedback shows dispatchers can safely review changes. Pivot if effort falls but reliability or trust suffers; stop if there is no meaningful improvement or a material safety/reliability issue. Confirm thresholds and sample size before launch. |

## Findings & decision _(after running it)_

**Not run.** No prototype, participants, baseline, or experiment data are available yet. Record sample size, dates, observed metric values, qualitative findings, deviations, and the decision after the pilot; do not fill in results in advance.
