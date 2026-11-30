# Competitive Analysis & Journey Map

> **Module 2 · Lab 2 — ★ Deliverable 2.** Repo file `02-discovery/competitive-and-journey.md` — part of your submission.
> Do the lab in the **Module 2 · Exercise 2 Guide** (linked from the Module 2 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Competitive Analysis & Journey Map** slide of your Module 6 final deck. Builds on your `ai-synthesis.md` and your Module 1 `problem-hook.md`.

## Responses

- **Role, who are you solving for?:** Primary user: delivery drivers completing routes in varied conditions (rain, rural/offline areas, dense urban areas). Key operational partner: dispatchers who assign routes and rely on current driver status. Buyer/stakeholder: operations or regional managers who value reporting and are accountable for adoption and renewal.
- **Goal, what is this user ultimately trying to achieve?:** Drivers need to load and complete their route, record delivery/proof, and handle exceptions quickly even when connectivity is poor. Dispatchers need route changes and completion statuses to reach and return from drivers in time to coordinate work.
- **Friction, the main barrier (moment of misery) stopping them:** The app is not consistently dependable or efficient at the moment of execution: routes can be lost or unavailable offline, reassigned routes and statuses arrive late, and common actions are buried or take several steps. Users compensate outside the product.
- **External tools the user is forced to use:** Directly evidenced workarounds are texting the dispatcher (UXR-01), a WhatsApp group used as the “real system” (UXR-02), phone calls to recover a route (UXR-03), screenshots of routes (UXR-06), and paper manifests (UXR-12). UXR-07 also reports repeated photo attempts; no specific third-party tool is named.
- **The process, the 3–5 manual steps they take:** Evidence-based draft journey: (1) driver loads or backs up the route before starting (some screenshot it or keep a paper manifest); (2) driver navigates to a stop and attempts to record delivery and proof; (3) if the app is slow, offline, crashes, or gives no upload confirmation, driver retries or calls/texts dispatch; (4) dispatcher reassigns routes or monitors statuses, but the driver may continue on stale information and the board may remain out of date; (5) dispatcher and driver use WhatsApp, calls, or manual workarounds to reconcile the actual route and status.
- **Core frustration, where the process feels most "broken":** Both sides lose confidence in the app as the live operational record. Drivers cannot reliably access or complete core work; dispatchers cannot trust that assignments or statuses are current. Workarounds become the dependable system, increasing coordination effort and obscuring the true state of deliveries.
- **The evidence, a quote or behavior from the research:** UXR-02: “We keep a WhatsApp group as the real system.” UXR-03 lost the remaining stops after a crash and spent 20 minutes calling the office. UXR-12: five of seven drivers keep a paper manifest, and all seven prioritized core-action speed over new features. BUG-2044 records 8–15 minute reassignment propagation; BUG-2050 reports blank routes offline; BUG-2055 confirms the three-screen delivery flow. These are supplied qualitative reports and bug records, not a representative prevalence study.
- **Journey map, a shareable link or the map file you committed:** Draft map in this file; no separate visual or shareable prototype exists yet.

| Stage | Driver experience | Dispatcher experience | Evidence / breakdown |
|---|---|---|---|
| Prepare | Loads route; may screenshot or keep a paper backup. | Assigns routes and expects current status. | Offline route list can be blank (BUG-2050); paper backup used by 5/7 focus-group drivers (UXR-12). |
| Execute stop | Navigates, marks delivered, uploads proof. | Waits for reliable status and proof. | Three-screen completion (UXR-01 / BUG-2055); photo upload can fail silently (UXR-07 / BUG-2061). |
| Handle exception | Needs the remaining route and current instructions. | Reassigns a route and monitors progress. | Crash can lose remaining stops (UXR-03 / BUG-2031); reassignment can take 8–15 minutes (UXR-02 / BUG-2044). |
| Reconcile | Calls or texts when app state is missing or unclear. | Uses WhatsApp/calls and a lagging dashboard to confirm reality. | WhatsApp becomes the “real system” (UXR-02); dashboard can lag 20–60 minutes (BUG-2072 / UXR-09). |

## Competitive read

- **Current product's evidenced strength:** Enterprise reporting was a purchase driver for the regional manager (UXR-10). Preserve this value while addressing frontline execution.
- **Competitive threat signal:** An enterprise operations manager says they are evaluating an unnamed, leaner competitor focused on routing (UXR-04). The notes do not identify the vendor or verify its capabilities, so no feature-by-feature comparison is supportable yet.
- **Workaround competition:** WhatsApp, texting, phone calls, screenshots, and paper manifests are already competing with the product for operational trust. The product must be more dependable and faster for core tasks than these fallback behaviors.
- **Strategic implication:** The evidence points to improving reliability, synchronization, and discoverability of frontline tasks before expanding feature breadth. Validate with customer interviews and usage data; do not assume that “leaner” alone is the winning proposition.
