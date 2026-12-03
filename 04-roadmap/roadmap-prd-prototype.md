# Roadmap, PRD & Prototype

> **Module 4 · ★ Deliverable 4.** Working roadmap and PRD summary for RouteLogic Velocity. The detailed feature specification is in [prd-and-prototype.md](./prd-and-prototype.md); the interactive roadmap is in [velocity-roadmap.html](./velocity-roadmap.html).

## High-level product roadmap

**Working direction:** Help delivery drivers complete stops and compliance proof quickly and reliably, without compromising dispatch or compliance quality. This sequence is a proposal, not a committed delivery schedule. Team: four engineers, one designer, and one CS lead; two-week sprints.

| Phase | Focus | Evidence / exit condition |
|---|---|---|
| Before pilot | Validate driver baseline, proof requirements, instrumentation, audit criteria, account availability, and sample adequacy. Prototype and test the smallest safe flow. | Confirm readiness before launch; replan if prerequisites or capacity are not met. The 14.6-minute snapshot is coordinator data, not an established driver baseline. |
| **NOW — Pilot (4 weeks, 3 accounts)** | Test a limited One-Click Compliance Checklist for driver stop completion and proof. Target 5,000 completed stops. | Measure compliance-check time and guardrails against comparable baselines; the account and stop counts do not guarantee sufficient power. |
| **NEXT — GA release (weeks 5–8)** | Harden the checklist based on pilot findings. Consider a step progress indicator only if driver testing supports it. | Proceed only if median check time improves by at least 50%, guardrails hold, and safe use and operational readiness are demonstrated; otherwise revise, extend, or stop. |
| **LATER — Backlog** | Reassess driver alerts, handoff assistance, audit export, and the prior Disruption Review concept against evidence and obligations. | Reprioritize if discovery, legal requirements, or operational dependencies justify it; no delivery commitment. |

**Cut for now:** AI daily-report autofill, coordinator dashboard redesign, contextual AI ETA, new fleet analytics view, and coordinator training. Preserve existing reporting and revisit mandatory legal requirements independently of the value-effort score.

## PRD snippets

**User:** Delivery driver completing stops and proof in varied conditions. **Problem:** Diego reports navigating three screens in the rain to mark a stop delivered and texting dispatch instead (UXR-01; BUG-2055). **MVP concept:** On the current stop, complete in one tap when required proof is already present; otherwise show missing requirements and block incomplete submission. Confirm success or clearly show failure. **Success:** Reduce median compliance-check time by 50% against a verified comparable driver baseline. **Guardrails:** Core Dispatch CSAT at or above 4.0; no decline in compliance record completeness or audit pass rate. **Dependencies:** Defined proof requirements, a comparable baseline, instrumentation, and reliable production persistence and auditability.

The earlier dispatcher-focused **Disruption Review** remains an unscored backlog concept, not the current pilot feature. It requires current route data, visible impacts and constraints, dispatcher approval, a decision record, and a validated driver-notification path; never silently apply a change.

## Wireframes / prototype

**Low-fidelity concept (not an interactive prototype):**

```text
CURRENT STOP
Stop 12 | Required proof: complete
[Complete stop]       <- one tap when ready

If proof is missing:
COMPLIANCE CHECKLIST
Required proof: missing | [Enter required information]
[Complete stop]       <- enabled only when valid

On successful simulated save:
STOP COMPLETE
Stop 12 | Proof recorded in prototype session
[Return to route]
```

[Open the high-fidelity prototype](./compliance-prototype/dist/index.html). Its `useState`-only simulated records do not persist or constitute production compliance records. Share the entire `dist` folder, including its assets and third-party license. The core paths have been browser-checked, but the prototype has not been tested with drivers.
