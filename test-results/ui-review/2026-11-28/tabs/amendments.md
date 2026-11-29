# Inventory amendments (initial-inventory.md remains immutable)

## A1 — before library UI observation, 2026-11-29T20:36:35.611Z

Parent disclosed a shared lead: another component might retain inherited direction after an ancestor's `dir` changes while mounted. This is not evidence about Tabs, and no sibling reports were opened. Added **TABS-QA-13 integration/interaction**: when ancestor HTML direction changes at runtime, Tabs' visual order and logical keyboard arrows must agree with newly inherited direction, as they do on a fresh static direction page and explicit Tabs `dir` control. Source: accepted native div props/inherited direction in public Tabs contract; HTML inheritance and user need to switch app locale without remounting. Derived, not an official MD3 numeric requirement. No exception identified for a live mounted tree. Verify fresh ltr→rtl and rtl→ltr versus static/explicit controls with real arrows and computed direction across three engines. Geometry tolerance0.5px; focus/selection exact. Root/native controls and source attribution follow only if the observation reproduces. This adds finite scenario9 and maps to RTL, behavioral and integration checklist rows.

## A2–A4 — post-observation record saved 2026-11-29T20:53:02.945Z

A2: original input-only Tab-exit diagnostic oracle invalid; APG/panel content structure supports panel stop. Invariant06 unchanged; original failures preserved and fresh full sequences rerun in raw/investigation-results.json.

A3: strict0.5px full-target reveal diagnostic fails by0.578125px in Chromium. Bare native flex scrollport with identical fractional widths reproduces exactly. No tolerance changed and that precision claim remains UNVERIFIED; local reveal/hit/page-scroll outcomes are separately evidenced.

A4: original Chromium expressive cadence50.5/50.9ms and separate reduced control51ms exceed predeclared50ms; retain limits. A separate normal primary46.1ms control passes its unchanged cadence. Native frames inspected. No spatial envelope or threshold was fitted to the observation.

Parent later disclosed a child-custom-ID association lead, after this audit had begun. No sibling reports/results were read or child defect assumed; default generated-ID evidence is scoped accordingly. The current optional panel-swipe gap was already identified as documented exclusion in the initial inventory; it is recorded only as a proposal, not a new violated invariant.
