# One-Click Compliance Checklist

**Author:** Vince Vollebergh · **Status:** Draft · **Target:** High-Fidelity Prototype

## 1. THE BIG PICTURE

### Vision

Make routine delivery completion fast and dependable for drivers, without sacrificing compliance or trust in the operational record.

### Press Release

RouteLogic Velocity proposes a simpler way for drivers to complete a stop. Instead of navigating three screens in the rain and texting dispatch, a driver can complete a stop with one tap when all required proof is already present.

When proof is missing, the driver sees what is needed before completing the stop. A clear confirmation or failure state replaces uncertainty, while the required compliance record remains intact. This is a proposed experience, not a released or validated capability.

### Success Metrics

- **Primary:** Reduce median compliance-check completion time by **50%** versus a verified comparable driver baseline during the four-week pilot. The reported **14.6 minutes** is coordinator data; **7.3 minutes** is a target only if that baseline is comparable.
- **Guardrail:** Compliance record completeness must **not decline** versus a comparable baseline; define required fields and measurement before the pilot.

Core Dispatch CSAT must also remain at or above 4.0, and audit pass rate must not decline; see the [full metrics](../03-analytics/hypothesis-and-metrics.md).

## 2. THE DETAILS

### User Stories

1. **As a delivery driver, I want to complete an eligible stop with one tap so that I can move on without texting dispatch.**
   - **Acceptance:** On the stop entry screen, a stop with all required proof has an enabled **Complete stop** action; one tap saves the simulated completion and opens confirmation.
2. **As a delivery driver, I want to see and supply missing required proof so that I can complete the stop without an incomplete compliance record.**
   - **Acceptance:** A stop with missing proof shows what is missing and opens the checklist; completion remains disabled until all required fixture fields are supplied. No field is invented or silently bypassed.
3. **As a delivery driver, I want a clear result after submitting so that I know whether the stop was recorded.**
   - **Acceptance:** A successful simulated save shows the stop and completed status; a failed save shows an error without a success confirmation or a completed record.

### Screens to Build

Exactly three screens; the checklist is conditional so a ready stop does not require the driver to navigate through all three.

1. **Entry point — Current stop:** Stop identifier and destination; required-proof status; **Complete stop** when ready; **Review required proof** when incomplete; accessible error message if a save fails.
2. **Feature core — Compliance checklist:** Stop identifier; visible required fields and existing proof; clearly labeled controls to enter missing fixture information; missing-field guidance; **Complete stop** enabled only when valid; accessible save-error message; **Back to stop**.
3. **Success / confirmation:** Stop identifier; simulated completed status; summary of recorded proof; **Return to route** action that returns to the entry screen.

### Functional Requirements

1. The entry screen displays the current fixture stop and its required-proof status; it exposes one completion action when all required fields are valid.
2. One tap on that action for a ready stop triggers one simulated submission and, on success, opens the confirmation screen without a mandatory checklist visit.
3. If any required field is missing or invalid, the entry screen offers checklist review; the checklist identifies every missing or invalid field and disables completion until all are valid.
4. The checklist displays only information supplied by the fixture or explicitly entered by the driver; it never fabricates proof or marks an absent requirement complete.
5. A successful simulated submission updates the stop status and its complete proof record together in session state; confirmation identifies that same stop and proof.
6. A simulated submission failure leaves the stop and record uncompleted, displays an actionable error, and does not display a success confirmation.
7. Repeated taps during submission or after completion cannot create duplicate simulated completion records.

The actual required proof fields, validation rules, and retention requirements must be agreed with operations and compliance before pilot implementation.

### Smart Behaviors

| Situation | Outcome |
|---|---|
| All required proof is already present and valid | Enable **Complete stop**; one tap submits and, on simulated success, confirms completion. |
| Required proof is missing or invalid | Offer checklist review, identify missing fields, and block completion until resolved. |
| Existing proof is available in the fixture | Display it without changing its value; do not infer missing evidence. |
| Simulated save fails | Keep the stop incomplete, show the error, and let the driver return to the stop without claiming success. |
| Driver taps again during or after submission | Do not create another completion record. |
| Page is refreshed or closed | Session state is lost; do not imply that prototype data was persisted. |

### Technical Constraints

- Build a high-fidelity **React prototype using `useState` only** for application state. Use local, clearly labeled fixture data and simulated save outcomes.
- **No external APIs, no login, no backend, and no persistent storage.** Do not collect real personal or compliance data.
- Confirmation represents a simulated session-state update, **not** a durable submission or an audit-ready record. Production use requires validated persistence and auditability outside this prototype.

## 3. THE LOGISTICS

### Features Out

- AI-generated compliance data or automated compliance decisions.
- Coordinator dashboard, reporting, and shift-handoff redesign.
- Route optimization and predictive ETAs.
- Offline synchronization unless discovery establishes it as essential to the pilot.

Verified prefill, improved mobile ergonomics, and safe retry are **Should Have** if sprint capacity permits; saving incomplete submissions and optional proof shortcuts are **Could Have** for V2. None may weaken required evidence or the guardrail.

### Edge Cases

- **Missing or invalid proof:** Show the exact missing requirement; block completion rather than create an incomplete record.
- **Save failure:** Show a failure message; preserve the uncompleted state. A retry mechanism is a Should Have, not a prerequisite for this prototype.
- **Repeated tap:** Ignore subsequent submissions while saving and prevent a second completion after success.
- **Safety / hallucination guard:** Use only fixture or driver-entered values; never generate evidence, assume compliance, or present simulated success as a real saved record.
- **Refresh or offline use:** Session data is not retained and offline synchronization is out of scope; the prototype must not imply either is supported.

### Decision Log

1. **One tap only when ready:** Missing mandatory proof requires checklist input; speed cannot override compliance completeness.
2. **Prototype the driver flow, not the platform:** Use fixtures and simulated saves; defer integrations, offline sync, and dispatcher workflow expansion until validated.

### Evals

These are proposed prototype evaluation targets, not observed results. Test with representative driver scenarios and record sample size and failures.

| Eval | Proposed target | How to assess |
|---|---|---|
| Record accuracy | **100%** of simulated successful submissions match the selected stop and contain all required fixture proof. | Compare each resulting session record with the fixture and driver inputs. |
| Time on task | Median compliance-check time **50% lower** than a comparable driver baseline. | Measure the same start/end events for baseline and prototype; do not use 14.6 minutes unless comparability is established. This is a directional usability test, not the four-week pilot result. |
| Safety triggers | **100%** of missing-proof and simulated-save-failure scenarios block completion and show no success confirmation. | Run each unhappy-path fixture, including repeated taps, and inspect resulting state and messages. |

**Pilot / release context:** The roadmap proposes a four-week pilot with three accounts and a target of 5,000 completed stops, subject to readiness and adequate sample size. A high-fidelity prototype alone cannot establish pilot performance or production compliance.

**Prototype:** [Open the standalone HTML](./compliance-prototype/routelogic-compliance-prototype.html) or the [built prototype](./compliance-prototype/dist/index.html). Both use fictional fixtures and simulated session-only saves. The standalone file is a shareable snapshot; it must be regenerated separately after source changes. To rebuild the multi-file version, run `npm ci` and `npm run build` in `04-roadmap/compliance-prototype/`; share its entire `dist` folder, including assets and third-party license. Browser checks cover the core and failure paths; the prototype has not been tested with drivers.
