# Roadmap, PRD & Prototype

> **Module 4 · ★ Deliverable 4.** Repo file `04-roadmap/roadmap-prd-prototype.md` — part of your submission.
> Do the lab in the **Module 4 · Exercise 1 Guide** (linked from the Module 4 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Roadmap, PRD & Prototype** slide of your Module 6 final deck. (Your Module 4 · Exercise 2 PRD sprint lands in `prd-and-prototype.md`.)

## High-level product roadmap

_Future direction, key milestones, and phased execution over time._

**Working direction:** Help delivery dispatchers handle route disruptions with less manual effort while maintaining delivery reliability. The sequence below is a hypothesis, not a committed delivery schedule.

| Phase | Focus | Evidence / exit condition |
|---|---|---|
| Discover (Weeks 1–2) | Interview dispatchers; observe disruption handling; establish workflow and baseline measures. | Confirm the problem is frequent and costly enough to solve; identify data, constraints, and system dependencies. |
| Define (Weeks 3–4) | Prototype a disruption review and route-change workflow; test it with dispatchers. | Users can understand affected stops, evaluate a proposed change, and see how it will be communicated. |
| Pilot (Weeks 5–8) | Trial the smallest viable workflow with a limited operator group. | Measure re-planning time and on-time delivery against baseline; no material reliability regression. |
| Decide (Weeks 9–12) | Review results, operational readiness, and integration needs. | Expand, revise, or stop based on pre-agreed decision criteria. |

## PRD snippets

_The key elements of your simplified PRD._

**User:** Delivery dispatcher at a small or midsize operator. **Problem:** A disruption requires manual gathering of route and stop information, judgment about downstream effects, and coordination of changes. **MVP concept:** Show the affected route and stops, allow the dispatcher to review a suggested adjustment, and provide a clear way to communicate the approved change. **Success:** Reduce median manual re-planning minutes per disruption by 20% while on-time delivery rate does not fall by more than 2 percentage points. **Key dependencies:** Current route/stop data, operational constraints, integration access, and a reliable driver-notification path. **Open questions:** Which systems are authoritative? What constraints must never be violated? Who approves a change?

## Wireframes / prototype

_A visual or interactive model of your proposed solution._

**Low-fidelity concept (not an interactive prototype):**

```text
Disruption: Driver delayed | Route R-14
Affected stops: 8 | At-risk windows: 3

Current route       Proposed adjustment
Stop 12 -> 13       Move stop 13 after stop 16
ETA risk: 3 stops   Estimated impact: review required

[Review constraints] [Approve change] [Notify driver]
```

No prototype has been built or tested yet. Add the prototype URL or screenshot after creating and validating it.
