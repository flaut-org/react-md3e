# UI QA report — Chip

Task / original requirements: independent full-catalog QA/backlog; this session owns ONLY public Chip.
Original brief: ../orchestration/original-user-request.md and ../orchestration/agent-brief.md.
Purpose: four MD3 action/filter/input/suggestion kinds, selection/removal, passive tokens and native action forms.
Worktree: /Users/abriginets/react-md3e, HEAD7d51532e4ab8785c9ccca063079a47de7272f435. No product changes.
Reviewer: independent /root/qa_chip, audit conducted2026-11-29 UTC in the2026-11-28 catalog review.

## UI Invariant Discovery — complete before testing

Immutable initial inventory: [initial-inventory.md](initial-inventory.md), saved2026-11-29T21:30:09.497Z.
First library UI check:2026-11-29T21:34:04.894Z, mechanically retained in raw/first-ui-check.json.
Required design/architecture docs exposed implementer verification claims; no raw outcomes/screenshots,
sibling reports or library UI were inspected before discovery. Broad file listing exposed only sibling
artifact filenames. These limitations are explicitly recorded; this is not claimed as completely blind.

| Discovery basis | Consulted sources / scope |
| --- | --- |
| Official specification | Exact MD3 Chip overview, specs, guidelines and accessibility pages loaded HTTP200 in real Chromium. Pinned AndroidX token41.1.19 files, revision4d63fdedaa182525b5db9d25976cfd638d2ec35b, HTTP200. See source-access-control.json. No Figma access/parity claimed. |
| Component purpose | Task acceleration, filters, discrete tokens; understandable label and independent action/removal. |
| Public contract | docs/components/chip.md API/anatomy and chip.types.ts/exports at audit HEAD. |
| Spatial relationships | 32px surface,18px icon,24px avatar/remove painted circle, logical8px gaps; complete48px vertical hit reach and independently assessed48×48 official target requirement. |
| Expected interactions | Mouse/touch/Enter/Space, selection ownership/veto, independent Delete/Backspace, disabled/readOnly, forms and focus handoff. |
| General quality | WAI APG button pattern; HTML native hidden/form behavior; real keyboard/focus, accessible names, readable themes and constrained content. |

Anatomy, state ownership, inputs, journeys, counterexamples, all11 invariants, numeric tolerances,
scenario matrix and permitted motion envelopes are retained in the immutable initial inventory.
Geometry:C01/C02/C04; layout:C03/C09; motion:C08; visual:C01/C05/C08;
state:C06/C07; interaction:C04/C06/C07/C10; integration:C09/C10/C11. All seven categories applicable.

### Inventory amendments (original preserved)

| Revision / timing | IDs | Source/rationale and correction | Affected rerun / preserved evidence |
| --- | --- | --- | --- |
| v2, before first library UI, contract-amendment-v2.md | C04/C05/C07 | Exact official accessibility page confirms48×48 defaults, separate action labels and keyboard table. Records3:1 chip guidance versus ordinary text AA4.5:1 conflict. | All browser runs use v2. |
| v3, after observation, contract-amendment-v3.md | C05 | Initial wording overgeneralized mandatory filter check cue to input selection. Public types/docs only promise the check for filters; official input anatomy does not mandate it. Original broad input-cue assertion remains UNVERIFIED. Revised input oracle requires correct exposed pressed state. | final-support-v2: Space/Enter false→true→false in all3 engines. |
| Method repair, after observation | C04/C08 | First target grid merged neighboring owners. v2 isolates exact chip. Locator clicks waited through motion and scrolled original fixture; direct mouse proves original scenario stable, and compact control interrupts while15 normal native animations are running. No geometry tolerance was relaxed. | Original investigation/motion records retained; corrected investigation-v2 and motion control v3 run all3 engines. |

## Execution and invariant results

Environment: macOS arm64, Node26.13.1 via asdf exec, Playwright1.64.1. Actual browsers:
Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox uses isolated per-agent
CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-chip. All own browsers/commands closed.

Consumers: built Storybook6106; immutable harness-v1 on diagnostic Vite6206 imports built public package;
production Next3100 /chips and /chips/server. Marker verified, no Vite overlay, actual mobile CSS
viewport320px verified. Light/dark + forest, standard/expressive motion, normal/reduced,1280px and320px,
160px max-width token, RTL Arabic, transformed/scrolling/hidden parent, larger-font stress, nested
Dialog/Popover. Touch is emulated; no physical device or real assistive technology claim.

Commands/scripts and outcomes:

- source-probe.mjs / accessibility-source.mjs: exact official pages and pinned tokens accessible.
- browser-audit-v1.mjs: finite three-engine functional/input/visual/integration matrix completed.
  The diagnostic wrapper's PASS means the operation completed; measurement-only rows and axe arrays
  are NOT product pass assertions. Their raw deviations were examined independently below.
- investigation-v1.mjs: retained original boundary attempts; same-kind neighbors contaminated the
  summarized hit spans. v2 isolates owning chip, probes2px either side, and repeats real mouse/touch.
- motion-audit-v1.mjs: Node import-path error before checks; raw/motion-v1-failure.txt retained.
  v2 runs real motion but stable-waiting locator interaction produced scroll/interruption artifacts.
  v3 uses a fresh compact harness and direct real mouse; original-fixture scroll-control-v1 reproduces
  the sequence without scroll in all3 engines (scrollY0, stationary root).
- native-contact-v1.mjs: native25fps videos decoded to individual frames and labelled unscaled crops.
  Native frame labels are video timestamps; they are not a claim of exact document-clock alignment.
- production-v1.mjs: HTTP/Flight, JS-disabled render and hydration all3 engines completed.
- final-support-v1.mjs: Axe requires explicit newContext; error retained. v2 corrects only that tooling
  misuse; default native-control scope has zero axe violations in all3 engines. Full replacement-slot
  axe violations remain retained in original browser results, not hidden or converted into a pass.
- Final OS-level process enumeration was denied by the sandbox (raw/process-list-attempt.txt).
  Explicit browser/context closes and completed bounded commands are the closure evidence; no shared
  browser/process was killed to obtain cleanup confirmation.

| Invariant / version | Status | Expected vs observed / evidence / limits |
| --- | --- | --- |
| C01 v1 | PASS | Default baseline32px, icons18px, avatar24px, standard8px, font14/20/500; actual BCRs and viewed Storybook/overview/production images support the tested kind/slot scope. Unselected filter's collapsed leading slot is an explicit supported exception. |
| C02 v1 | PASS | Logical inset/gap relationships and24px delete circle centered around18px icon; label/edge gaps5px, circular hover and3px focus ring viewed. raw/investigation-v2-results.json and geometry rows. |
| C03 v1 | PASS | Long160px token ellipsizes, complete names retained in AX; removal remains reachable,320px page has no horizontal overflow. RTL/narrow/larger-font images viewed. Font-size token28px stress is not a complete browser200% text-zoom certification. |
| C04 v2 | FAIL | Independent actions work but actual remove hit spans≈33–34px wide throughout center/±23.5px vertical lines; short primary24px. Official48×48 requirement not met by compact documented adaptation. CH-QA-002. |
| C05 v2/v3 | UNVERIFIED | Selected filters/checks, native pressed state, circular remove hover/focus and light/dark/brand visual scope inspected. Original overbroad input-glyph oracle corrected explicitly. Chromium/Firefox forced colors settle to system Highlight. WebKit reports media match but does not support forced-color-adjust, so real high-contrast substitution unverified. Complete all-state contrast not measured. |
| C06 v1 | PASS | Mouse/Enter/Space exact-once actions; uncontrolled toggle, held controlled selection, false/new preventDefault/click veto; disabled block callbacks, readOnly/passive have no buttons. Ordinary onDelete never invokes primary. raw/browser-results.json. |
| C07 v2 | PASS | Ordinary native action keyboard and Backspace/Delete, retained-removal focus and synchronous next/preceding/empty handoff work. Fresh pointer-first and keyboard-first Tab/Shift+Tab work in each engine. Full ChipSet navigation is separately owned. Hidden failure belongs C10. |
| C08 v1 | UNVERIFIED | 36 compact real-clock records,2206 frames, all nontruncated, at least42 paired samples each, no spatial violations.34/36 meet50ms cadence. Chromium standard entry53ms and reduced entry53.2ms exceed declared limit. Native frames inspected; no implicit pass for gaps. Normal records show21–59 unique corner poses and15 running animations at70ms reversal; reduced has zero before reversal. Geometry uses actual root/label/delete paired rectangles, not transforms alone. |
| C09 v1 | PASS | Constrained/transformed/hidden/scrolled parent, RTL, resize, nested Dialog→Popover and emulated touch actions work in tested compositions; names and portals remain usable. Larger-font stress retains usable delete actions. |
| C10 v1 | FAIL | Both active and passive hidden roots remain display:flex/32px, visible in AX; active hidden chip accepts mouse/Space and actual Tab entry in all3 engines. Native hidden div remains display:none. CH-QA-001. Defaultbutton/submit/externalsubmit/FormData/reset/cancelledreset and fieldset first-legend controls match bare native buttons. Full custom delete slot replaces primitive; semantic span failure is caller responsibility/proposal, not a confirmed supported-slot defect. |
| C11 v1 | PASS | /chips/server has3 styled tokens, zero buttons before JS. Flight contains only Next framework client references, no ChipInteractive/ChipDelete; /chips contains the expected ChipInteractive reference. Passive dispatcher/content emitted modules lack use-client; active leaves retain it. /chips hydrates and toggles once, no hydration console/page errors all3 engines. Not a bare Node/RSC inference. |

Spatial limits: min42 actual paired samples/rule; no truncation and no violations across compact control
records. Per-frame max gaps and each transition are in raw/motion-control-summary.json. The native
videos are25fps and cannot establish sub-frame certainty. Original large-fixture locator scroll records
remain as failed diagnostic evidence; direct input control closes that as automation behavior, not a
new component exception. Two cadence misses retain UNVERIFIED scope despite viewed native frames.

## Anomalies and investigation beyond assertions

- **A01 / C10 — confirmed defect:** hidden roots visibly occupy32px, expose AX/button and accept real
  actions. Native hidden control stays absent. Reproduced Chromium/Firefox/WebKit, mouse+Space+Tab.
  Library extracted root display overrides hidden UA display. CH-QA-001, medium/P2. Ordinary author
  CSS can override hidden under HTML, but no consumer override was used; public native div prop
  acceptance supports the derived expectation. FAIL; no fix/reverification in audit-only scope.
- **A02 / C04 — confirmed specification deviation:** root-specific hit grid and real boundary mouse/
  touch probes distinguish primary/remove and show33–34px horizontal delete coverage,48px vertical.
  Longer-label and remove-only controls retain same narrow removal region. Source explicitly requires
  independent48×48 targets; compact-menu whole-chip exception cannot substitute for a different primary
  edit/select action. Public docs intentionally describe a compact adaptation, so this is a fidelity
  backlog issue, not an unanticipated regression or a claim of failing WCAG's24px criterion. Minimum88px
  is source guidance for achieving target separation, not a standalone universal CSS-width assertion.
  CH-QA-002, medium/P2. FAIL.
- **A03 / C10 — intended replacement boundary / improvement proposal:** slots.deleteButton bypasses
  Base UI and replaces the primitive; native button replacement works with three activations. Plain
  intrinsic/function spans accept only mouse, have no role/tab stop, and disabled span still invokes
  onDelete. Full-control replacements must own semantics; docs refer to a removal primitive. This does
  not establish a supported-span bug. The unrestricted ElementType and sparse public responsibility
  guidance make clarification/defensive validation worthwhile. CH-QA-003, low/P3/proposal. Original axe
  aria-prohibited-attr violations retained; default native-control scan separately zero, all3 engines.
- **A04 / C08 — diagnostic artifact:** original standard-motion locator interruption scrolls document
 169px and waits for stability before reversal. Compact direct-mouse control and same original fixture
  direct-mouse sequence have no scroll in all3 engines. The source change was not used as an oracle;
  raw ancestor scroll and independent input control discriminate. Original violations preserved.
- **A05 / C08 — unresolved measurement adequacy:** two compact Chromium recordings have53/53.2ms
  gaps against50ms. Native contact sheets show normal intermediate width/corner/check poses and reduced
  discrete states; no sampled spatial defect. Their full cadence claim remains UNVERIFIED. Not enough
  evidence to attribute scheduling gaps to component performance; no manufactured product finding.
- **A06 / C05 — closed timing observation / platform limit:** immediately after forced-color media
  change computed background still had old theme color while fast effects were running.500ms settled
  samples show system Highlight in Chromium/Firefox. WebKit CSS.supports('forced-color-adjust','none')
  false and native controls show platform limit; no WebKit high-contrast pass claimed.
- **A07 / C04 — recorder error:** original grid joined same-kind controls from neighboring chips;
  preserved v1. Root-specific v2 and actual separated input probes confirm A02 without relying on that
  invalid aggregate. Boundary0.5px rounding samples are not interpreted as independent target overlap.

Outside assertions: actually examined geometry, full AX/name/state, event counts, activeElement,
hit-test domains, console/page errors, root/ancestor scroll, themes, clip/focus surfaces and native
motion frames. Native frame transient outline loss occurs as selected transparent outline switches
while the selected fill fades; endpoints have the prescribed independent selected/unselected anatomy
and remain readable. No additional detached/scaled/clipped control anomaly was observed in viewed scope.

## Component checklist

| Category | Status | Invariants / evidence / scope |
| --- | --- | --- |
| Functional correctness | FAIL | C06 ordinary ownership/cancellation/actions pass; C10 hidden active action violates visibility contract (A01). |
| Behavioral correctness | FAIL | C07 ordinary focus/removal pass; A01 hidden button still focusable/operable. |
| Visual correctness | FAIL | C01/C02/C03 reviewed; hidden tokens visibly remain (A01). No baseline/Figma parity approval. |
| Motion correctness | UNVERIFIED | C08 actual poses/native frames and34 adequate recordings;2 cadence failures retained. |
| Layout stability | FAIL | C08 tested geometry stable; hidden roots incorrectly occupy32px layout space (A01). |
| Accessibility | FAIL | A01 hidden AX exposure, A02 official independent target minimum; normal native scope axe zero. Custom-slot replacements separately caller-owned. |
| Keyboard interaction | FAIL | C06/C07 ordinary keys pass, but hidden chip reached by actual Tab in all3 engines (A01). |
| Touch interaction | FAIL | Real emulated taps work; default33–34px independent target widths violate official48px requirement (A02). Physical devices unverified. |
| Responsive behavior | PASS | C03/C09 tested320/1280px resize, narrowmax160, logical layouts and reachable ellipsized token actions. |
| Integration | FAIL | Native forms/fieldset/overlay/parent contexts pass; accepted native hidden integration fails (A01). |
| Theme compatibility | UNVERIFIED | Viewed light/dark/forest and normal/reduced schemes; WebKit forced-color behavior and complete all-state contrast unverified. |
| RTL | PASS | Logical avatar/text/remove placement, full Arabic names and real removal checked; no independent ChipSet keyboard claim. |
| SSR and hydration | PASS | C11 JS-disabled styling + hydrated single selection and no console/page errors, all3 engines. |
| RSC compatibility | PASS | C11 real Next Flight passive path and emitted boundaries; no own Chip client references for tested passive page. |
| Browser compatibility | FAIL | Same hidden and target violations in Chromium156/Firefox157/WebKit27.2; ordinary functional matrix works, motion/theme limits above. |

## Findings and handoff

Overall FAIL. findings.json has3 actionable items:2 confirmed findings (hidden handling; target fidelity)
and1 low-priority delete-slot contract proposal. Each has severity, invariant IDs, reproduction,
expected/actual, sources, local artifacts, acceptance criteria and regression recommendations. No fixes,
Issues, uploads, baseline updates or human signoffs performed. Independent fix re-verification pending.

Existing test audit: chip.browser.spec.ts covers many intended selection/removal/form/ripple paths but
has no hidden-versus-native control or supported custom-slot responsibility test; its target assertion
checks vertical48px only, missing independent horizontal minima. Its paused-animation endpoint sampling
does not prove natural interruption/cadence/spatial interpolation. Existing green results were not used.
Suggested regressions are in findings.json; do not weaken thresholds or approve new baselines.

Images actually viewed with tools.view_image (all paths relative to this directory):

- images/chromium-storybook.png; images/chromium-overview.png; images/firefox-overview.png.
- images/chromium-narrow-rtl.png; images/webkit-narrow-rtl.png; images/chromium-large-text.png.
- images/webkit-dark-brand.png; images/chromium-forced-colors.png; images/chromium-nested-overlay.png.
- images/chromium-remove-hover-v2.png; images/chromium-remove-focus-v2.png;
  images/firefox-hidden-proof-v2.png; images/chromium-production.png; images/native-probe.png.
- All9 images/control-{chromium,firefox,webkit}-{expressive-no-preference,standard-no-preference,expressive-reduce}-native-contact.png.

Native frames in the viewed contact sheets are manifest-linked unscaled crops from original videos;
captured-but-unviewed images do not receive visual signoff. Baseline candidate/human review UNVERIFIED;
no signoff route or identity supplied. Full Figma parity, real AT/touch devices, native Linux baselines,
complete contrast sweep, performance budgets/tree-shaking and unsupported forced-color behavior remain
outside claims. All wholesale external references are under source-local/ and MUST NOT be published;
source-access-control.json is sanitized metadata with exact source URLs/revision/access dates.
