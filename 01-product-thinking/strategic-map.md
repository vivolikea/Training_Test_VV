# Strategic Discovery Map — RouteLogic Velocity

> **Module 1 · Lab 1.** Strategic groundwork for the RouteLogic Velocity product concept. This map synthesizes the current problem hook, product-health evidence, journey, metrics, and roadmap. Research findings are directional; validate them with customers and operational data before committing investment.

## Strategic direction

**Business outcome:** Protect delivery reliability and operator margins, while preserving the enterprise reporting value customers already recognize.

**User outcome:** Drivers can complete routes and record delivery outcomes reliably; dispatchers can see the current operational state and coordinate route changes without rebuilding the picture across calls, texts, and spreadsheets.

**Strategic bet:** First make route execution and the shared driver-dispatcher state dependable. Then test whether a focused, dispatcher-reviewed disruption workflow reduces manual re-planning effort without harming on-time delivery. Route optimization by itself is not the strategy.

### Visual strategy map

```mermaid
flowchart TD
    E["Directional evidence<br/>Lost or offline routes<br/>Delayed assignments and stale status<br/>Slow or uncertain frontline tasks"]
    P["Core problem<br/>Route execution and shared operational state are not consistently dependable"]
    B["Strategic bet<br/>Restore dependable execution and trusted coordination before adding breadth"]
    N["NOW: Validate foundations<br/>Route continuity, current shared state,<br/>fast core tasks, clear confirmations"]
    D["NEXT: Test Disruption Review<br/>Dispatcher checks impact, approves or rejects,<br/>and communicates the change"]
    T["LIMITED PILOT<br/>Baseline + instrumentation + adequate sample<br/>Measure for the proposed 4 weeks"]
    G["DECISION GATE<br/>At least 20% less median re-planning time<br/>On-time delivery target: +3pp<br/>Guardrail: no decline greater than 2pp<br/>Changes are safe and reach drivers"]
    X["Expand cautiously"]
    I["Revise or stop<br/>If impact, reliability, or trust is insufficient"]
    L["LATER / EVIDENCE-DEPENDENT<br/>Automated route optimization<br/>More executive dashboarding"]
    O["Intended outcomes<br/>Drivers complete routes reliably<br/>Dispatchers coordinate from current state<br/>Protect delivery reliability and operator margins"]

    E --> P --> B
    B --> N --> D --> T --> G
    G -->|Criteria met| X --> O
    G -->|Criteria missed or risk found| I
    B -.->|Not the current priority| L

    classDef evidence fill:#fff4db,stroke:#a87500,color:#222
    classDef strategy fill:#eaf1ff,stroke:#356ac3,color:#122
    classDef gate fill:#f3eafd,stroke:#7e57a5,color:#222
    classDef defer fill:#f1f1f1,stroke:#777,color:#333
    classDef outcome fill:#e8f4ec,stroke:#27824a,color:#122
    class E,P evidence
    class B,N,D,T strategy
    class G,X,I gate
    class L defer
    class O outcome
```

*Evidence is directional, not a prevalence estimate. The pilot and decision thresholds are hypotheses; confirm the baseline, sample size, feasibility, and safety criteria before launch.*

| Strategic link | Current direction |
|---|---|
| User and buying context | Drivers are the primary frontline users; dispatchers coordinate assignments and exceptions; operations or regional managers are buyers and adoption/renewal stakeholders. The target of small and midsize operators is a working segment hypothesis, not yet established by the research sample. |
| User need | Keep the route available, complete common stop and proof-of-delivery tasks quickly, and receive or communicate route changes and status updates with confidence. |
| Core problem | Route execution can fail or become uncertain, while driver and dispatcher views fall out of sync. People compensate with paper, screenshots, calls, texts, and WhatsApp. |
| Product opportunity | Establish a dependable operational record and make disruption response easier to review and communicate. Use current route, stop, constraint, and status data; do not silently apply an unreviewed change. |
| Intended impact | Reduce median manual re-planning time per disruption by 20%, with on-time delivery as the customer outcome and a guardrail against reliability regression. Targets remain hypotheses pending baseline and pilot design. |

## Evidence-led problem map

| Moment | What the current evidence says | Strategic implication |
|---|---|---|
| Prepare and access route | A crash can lose remaining stops on Android 12/13 above about 40 stops (BUG-2031; UXR-03). Offline mode can show a blank stop list (BUG-2050; UXR-06); five of seven focus-group drivers keep a paper manifest (UXR-12). | Route continuity and offline access are prerequisites for any route-change workflow. |
| Complete a stop | Marking a delivery takes three screens (BUG-2055; UXR-01). Photo uploads can fail silently on weak signal (BUG-2061; UXR-07). Core actions are also reported as hard to find (BUG-2079; UXR-11). | Prioritize dependable, discoverable core tasks and clear confirmation before adding breadth. |
| Respond to a disruption | Reassignments may take 8–15 minutes to reach drivers, without a route-change push notification (BUG-2044; UXR-02). Dispatchers report using WhatsApp as the “real system.” | A dispatcher review flow is valuable only if approved changes reach drivers through a validated, reliable path. |
| Coordinate and reconcile | Driver statuses can lag 20–60 minutes on the dispatch board (BUG-2072; UXR-09). Drivers and dispatchers fall back to calls, texts, screenshots, and paper (UXR-01–03, UXR-06, UXR-12). | Treat shared state and communication as part of the end-to-end problem, not as a dashboard-only concern. |
| Trust route recommendations | Optimization may miss road closures, one-way streets, and loading-dock access, with no way to save local overrides (BUG-2068; UXR-05). | Validate data quality and operational constraints before investing in automated optimization. |

## Strategic priorities

1. **Now — validate and address route continuity and shared state.** Establish which route and status data are authoritative; test route availability, assignment propagation, and status freshness in the target operating context.
2. **Now — simplify high-frequency frontline tasks.** Investigate the smallest changes to stop completion, proof-of-delivery confirmation, and action discoverability that remove evidenced workarounds.
3. **Next — test Disruption Review.** Let dispatchers inspect affected stops and delivery-window impact, review and approve or reject a proposed adjustment, record the decision, and communicate an approved change. Handle stale or missing data, infeasible suggestions, and notification failure explicitly.
4. **Later / evidence-dependent — automated optimization and broader analytics.** Optimization remains a “Should” until constraints, data quality, and dispatcher trust are understood. New executive dashboards are not the current strategic answer; preserve existing reporting value.

These are strategic sequencing choices, not a committed delivery schedule. Discovery may change the order or the target workflow.

## Strategic measures and decision rules

| Measure | Current hypothesis / rule | Validation needed |
|---|---|---|
| Median manual re-planning minutes per disruption | Reduce by 20% versus baseline. Define consistent start and end events, including when a change is approved and communicated. | Collect a pre-pilot baseline and confirm the workflow actually addresses the measured work. |
| On-time delivery rate | Aim to improve by 3 percentage points; do not accept a decline greater than 2 percentage points versus baseline/control. | Confirm baseline, attribution, feasible target, sample size, and measurement window before the pilot. |
| Change and status reliability | Monitor failed or uncommunicated route changes and freshness of driver status; investigate failures as a safety and trust concern. | Define instrumentation and operational thresholds before piloting. |
| Pilot decision | Consider broader rollout only if re-planning time improves by at least 20%, the on-time guardrail holds, and dispatchers can safely understand and review changes. | Run the proposed limited four-week pilot only after discovery, instrumentation, baseline, and adequate sample size are in place. |

## Assumptions, risks, and open questions

- **Evidence is not prevalence:** Interviews and bug records identify credible failure modes but do not establish how common they are across customers. The focus-group result is five of seven participants, not a population estimate.
- **Segment fit is unproven:** The problem hook targets small and midsize operators, while the supplied interviews include varied roles and an enterprise account. Confirm that the disruption and reliability problems apply to the intended segment and buyer.
- **Problem framing needs reconciliation:** The problem hook centers dispatcher re-planning; the synthesis adds substantial evidence about route loss, offline access, sync, and core-action friction. Determine whether these are one connected operational problem, sequential priorities, or distinct problems.
- **Commercial claims need validation:** Renewal risk and competitor evaluation are qualitative signals (UXR-10, UXR-04); the competitor is unnamed, and the evidence does not establish that a specific issue caused renewal risk.
- **No solution is validated yet:** The proposed Disruption Review is a concept, not a tested prototype. Confirm that dispatchers need it, that the necessary data and integrations exist, and that notifications can be trusted.

**Next discovery questions**

1. How often do disruptions occur, how much dispatcher time do they consume, and what workarounds are used today?
2. Which route, stop, constraint, and status sources are authoritative, and how fresh must they be to support a safe change?
3. Which operational constraints must never be violated, and who approves a proposed adjustment?
4. What do dispatchers and drivers need to see or receive to trust that an approved change is current?
5. Can the target operators support a measurable pilot with a reliable baseline and adequate sample size?

## Module 1 reflection

- **Feature with no strategic answer (why is it a 12-week priority?):** Live traffic-aware route optimization. It may help, but current evidence points first to route availability, synchronization, core-task friction, and dispatcher coordination. Do not prioritize it until discovery validates the need, constraints, and measurable impact.
- **Feature that looks “correct” but has little strategic weight now:** A customizable executive dashboard with more charts. Existing reporting is valued (UXR-10), but more dashboard polish does not directly address the evidenced frontline breakdown or test the current re-planning hypothesis.
- **Baseline idea vs. current direction:** The broad idea was “optimize delivery routes.” The current direction narrows the bet to dependable frontline execution and dispatcher-reviewed disruption handling. This is a more testable framing, not proof that the narrowed concept is useful; validate it with users and route-operation data.

## Related project artifacts

- [Problem hook and value proposition](./problem-hook.md)
- [AI synthesis and product-health evidence](../02-discovery/ai-synthesis.md)
- [Competitive analysis and journey map](../02-discovery/competitive-and-journey.md)
- [Hypothesis and success metrics](../03-analytics/hypothesis-and-metrics.md)
- [Roadmap, PRD, and prototype](../04-roadmap/roadmap-prd-prototype.md)
- [Disruption Review PRD sprint](../04-roadmap/prd-and-prototype.md)
- [Experimentation plan](../05-experimentation/experimentation-plan.md)
