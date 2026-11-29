import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url);
const prefix='test-results/ui-review/2026-11-28/menu-submenu/';
const s=JSON.parse(await readFile(new URL('summary.json',root),'utf8'));
const texts=[
 'MS-04 / QA-MS-02: hover cancellation fails. Controlled/default state, native popup props/ref and persistence were exercised. MS-09 contradictory controlled ownership remains unresolved.',
 'MS-02 / QA-MS-01 and MS-04 / QA-MS-02 fail. Pointer safe transit, one-action activation, nested Escape and targeted rapid reopen work in the tested cases.',
 'MS-07/MS-11 / QA-MS-03: late custom host uses the wrong theme. Ten images/contact sheets actually viewed. Ordinary typography, shapes and themes are readable; no Figma parity claim.',
 'MS-06: actual expressive/standard entry, exit and targeted rapid reopen, plus reduced motion; paired spatial analysis and native frames viewed. Chromium ordinary LTR motion only.',
 'MS-05/MS-06: paired surface/parent/glyph geometry, hidden transformed ancestor, live resize and long/short scrolling. Subframe and other-engine motion are not claimed.',
 'MS-02 backward Tab violates composite exit. Chromium/Firefox axe had no violations. WebKit submenu focus guards expose unnamed buttons; shared finding routed to parent. Actual VoiceOver remains unverified.',
 'MS-02 / QA-MS-01: one Shift+Tab fails to exit in all three engines. Fresh entry, arrows, Home/End, typeahead, Space, nested Escape and Enter selection otherwise verified.',
 'MS-01/MS-03: actual emulated touchscreen tap/open/select and disabled coordinate control at 320×640; coarse targets retain 48px. Physical devices unverified.',
 'MS-05: 1000×800, 600×500 open resize, 320×300 long labels/150% typography and 320×640 touch. Final command remained reachable, without page horizontal overflow.',
 'MS-08/MS-11 / QA-MS-03: stable callback ignores late host. Default constrained ancestor and nested Dialog Escape order passed.',
 'MS-07/MS-08/MS-11 / QA-MS-03: requested dark host ignored. Ordinary light/dark, forest, vibrant, inheritance/override, both motion schemes and Chromium forced colors exercised.',
 'MS-02/MS-05/MS-07/MS-08: all three engines verify mirrored arrow, 4px logical trigger gap, directional placement and reversed open/close keys. RTL motion was not separately recorded.',
 'MS-10: production Next /menus HTTP 200, server-authored submenu, real hydrated keyboard action and no relevant console errors. No no-JS popup claim.',
 'MS-10: real server-authored Next composition and emitted use-client boundary checked. Interactive leaf server purity is not promised. Package-wide export/RSC suite was not rerun.',
 'All three engines exercised keyboard, pointer, RTL, cancellation and late host. QA-MS-01/02/03 reproduce. Firefox used isolated app data. Intermediate motion depth was Chromium only.'
];
s.checklist.forEach((r,i)=>r.evidence=texts[i]);
s.environment='macOS 27.2.1 (26B131), arm64; Node 26.13.1 / npm 11.20.0; Playwright 1.64.1; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; built package HEAD 7d51532e4ab8785c9ccca063079a47de7272f435';
s.methodologyGaps=['No Menu seed requirement IDs currently match these regressions; local IDs retained for promotion.','Existing menu tests omit one-Shift+Tab submenu exit, repeated native hover-event cancellation and initially null stable container callbacks.','Existing motion tests slow/seek transitions; complete real-clock paired trajectories, cadence and native frames require separate evidence.','Diagnostic PASS rows indicate capture completion; successful captures can contain confirmed component failures.'];
s.unverified=['Actual VoiceOver announcement effect of the macOS expanded-state omission.','WebKit focus-guard semantic tradeoff routed to the parent Menu owner; raw axe/AX evidence retained.','Controlled-child ancestor visibility contract when the consumer ignores close requests.','Physical touch/assistive devices, other operating systems and CI/Linux pixel parity.','Full Figma/video pixel parity, baseline approval and package-wide export/performance checks.','Intermediate motion in Firefox/WebKit, RTL and constrained collision transitions; endpoint/input coverage only.'];
s.crossOwnerObservations[0].disposition='Child-closed control: zero guards and no axe violations. Child-open control: AX exposes four unnamed buttons; two guards inside the parent cause aria-command-name and aria-required-children violations. Routed to parent for shared-owner consolidation; actual AT intent remains unresolved.';
await writeFile(new URL('summary.json',root),JSON.stringify(s,null,2));
const f=JSON.parse(await readFile(new URL('findings.json',root),'utf8'));
for(const item of f){item.environment=s.environment;for(const field of ['description','expected','actual','rootCause','suggestedSolution']){item[field]=item[field].replaceAll('Returningfalse','Returning false').replaceAll('eventId1','event ID 1').replaceAll('child count stays0','child count stays 0').replaceAll('returningfalse','returning false');}}
await writeFile(new URL('findings.json',root),JSON.stringify(f,null,2));
const rows=s.checklist.map(r=>`| ${r.category} | ${r.status} | ${r.evidence} |`).join('\n');
const images=s.imagesViewed.map(x=>`- ${x}`).join('\n');
const report=`# UI QA report — MenuSubmenu

Task / original requirements: independent catalog QA and backlog only; original request at ../orchestration/original-user-request.md. This audit owns only public MenuSubmenu and the composition needed to exercise it. No component, test, baseline or implementation documentation was changed. Reviewer: /root/qa_menu_submenu, independent session.

Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435. Tracked tree was clean at discovery. Environment: ${s.environment}.

## UI Invariant Discovery — complete before testing

Immutable initial inventory MS-v1: [initial-inventory.md](initial-inventory.md), mechanically saved **${s.discoverySavedAt}**. First library UI observation: **${s.firstUiCheckAt}**. Parent acknowledged and hash-captured the initial inventory. Official-reference browser reading was separately identified before that observation.

The initial file contains all six discovery bases, the anatomy/state/input map, all seven categories, ten component-specific invariants, sources, explicit/derived/hypothesis distinctions, counterexamples, tolerances, a finite eight-scenario matrix and transition envelopes. It remains unchanged. Additional MS-11 was recorded before execution in [pre-test-amendment.md](pre-test-amendment.md).

Accessible sources: exact official MD3 Menu overview/specs/guidelines/accessibility pages rendered with HTTPS 200, identifying the November 2025 update; pinned AndroidX Menu.kt revision 33b3d2d28722bf91670634ab0e707192330de497 for FastSpatial/FastEffects only; WAI APG Menu pattern; Base UI public Menu documentation and pinned v1.9.0 source; public library types, README, architecture, menu/motion design documents and QA utilities. Exact URLs/access metadata: [source-access-control.json](source-access-control.json). Figma was not consulted; no parity claim. Full reference bodies and the Next HTML payload in **source-local/** are local-only and must not be published.

Prior exposure: design/architecture documents contain implementation descriptions and verification claims. This exposure was recorded before testing; claims were not accepted as correctness. No library UI, sibling reports, existing test outcomes, screenshots or traces were examined before discovery. Parent disclosed shared container/accessory leads only after discovery; no unsupported trailing-shortcut API was imposed on MenuSubmenu.

### Inventory amendments

| Revision / timing | IDs | Correction, independent rationale and affected rerun |
| --- | --- | --- |
| MS-v1.1, after discovery / before execution | MS-11 | Public container callback lead. Compare early committed host with stable initially null callback, attached ref and reopen. Continuous live reactivity while open was not assumed. |
| MS-v2, 2026-11-29T20:25:59.986Z, after observation | MS-01 | Initial expanded=true assertion failed after macOS keyboard entry. Pinned Base UI source documents an announcement workaround for VoiceOver. Preserve the failure; verify pointer expanded state, names, haspopup and first-command focus independently. Actual AT effectiveness stays UNVERIFIED. |
| MS-v2, same amendment | MS-04 | First keyboard cancellation oracle received an event already prevented before consumer execution. That does not satisfy the documented newly-prevented condition. A separate fresh hover/event-identity control confirmed QA-MS-02. |
| MS-v2, same amendment | MS-11/MS-03 | An empty valid host has zero dimensions, so waiting for visible was invalid. Corrected to attached + ref identity. Disabled locator.tap refuses disabled targets; corrected to real coordinate touch. Original failures retained. |
| MS-v2, same amendment | MS-02/MS-06 | Shift+Tab contract retained and rerun in all engines/Storybook. Untargeted rapid reopen arrived before focus restoration; target-specific real-key control establishes a genuine reopen using unchanged geometry criteria. |
| MS-v3, final investigation | MS-09 | Held child open=true outlives the parent, but the consumer ignored delivered close requests. Default and accepting-controlled controls close normally. Ancestor-visibility guarantee is not explicit; retain UNVERIFIED and a low coordination proposal, not a confirmed controlled-state defect. |

Details/failures remain in [post-observation-amendments.md](post-observation-amendments.md) and [recorder-failures.md](recorder-failures.md). No implementation criteria were silently relaxed. Geometry tolerance remains 0.5 CSS px, glyph tolerance 1px, maximum rAF gap 50ms and at least three distinct intermediate opening poses for normal motion.

## Execution and invariant results

Ran isolated source probe, built-package Vite harnesses, built Storybook and production Next checks. Scripts and raw diagnostics are in this directory. Browser/loopback commands used authorized escalation. Node/npm ran through asdf. Firefox used per-owner CFFIXED_USER_HOME, without changing real HOME/browser data. Harness v1/v2 use immutable module names and verify actual data-harness-version markers. No global builds/tests/cleaners, visual updates or shared-service changes.

Primary commands: run-audit-v1.mjs (28 captures; nine retained assertion/setup failures), investigate-v1.mjs, run-followup-v2.mjs, integration-v1.mjs, run-motion-v1.mjs, run-motion-v2.mjs, run-motion-standard.mjs, last-control-v1.mjs and final-ax-control-v2.mjs. Native frames were extracted with installed Playwright ffmpeg and contacts composed with installed sharp. Python PIL was absent; the failed attempt is retained. The first final-AX script used browser.newPage and failed axe setup; the explicit-context v2 rerun kept all rules enabled.

| Invariant / contract | Status | Expected versus observed / evidence and limits |
| --- | --- | --- |
| MS-01 / v1+v2 | UNVERIFIED | Names, roles, haspopup, pointer expanded state, first-command focus and disabled inertness verified. macOS keyboard expanded omission has a specific upstream compatibility rationale; actual VoiceOver remains untested. WebKit guard semantics are unresolved shared integration evidence. |
| MS-02 / v1 | FAIL | Directional keys, Space/Enter, Home/End/typeahead, deeper Escape and command activation work. One Shift+Tab closes only the child and focuses Share in the still-open root. All three engines and Storybook reproduce QA-MS-01. |
| MS-03 / v1 | PASS | Fresh pointer entry, safe diagonal transit, one click action, coarse tap selection and disabled coordinate tap exercised. Targeted rapid reopen completes coherently. Hover veto failure is separately assigned to MS-04. |
| MS-04 / v1+v2 | FAIL | Controlled held/accepted states, defaultOpen, false veto, close veto, direct prop updates without synthetic events, native popup/ref props and native hidden comparison exercised. Same-event hover cancellation fails QA-MS-02. |
| MS-05 / v1 | PASS | Ordinary child width 150.156px, default 48px targets and 4px trigger gap. Fine density -3 gives 36px; coarse retains 48px. Constrained transformed/hidden ancestor, open resize and 320×300 long/150% text cases keep a hit-tested last command reachable. Scroll/collision exceptions apply. |
| MS-06 / v1+v2 | PASS | Ordinary LTR Chromium expressive/standard entry, exit, targeted interruption and reduced motion satisfy paired surface/parent/glyph bounds. Real intermediate poses and native frames inspected. Other-engine and collision trajectories remain unverified. |
| MS-07 / v1 | FAIL | Ordinary appearance is readable; 14/20 typography, active 16px child and inactive 8px parent, focus, themes and forced colors inspected. Late custom host uses the wrong theme under QA-MS-03. No Figma/pixel parity claim. |
| MS-08 / v1 | FAIL | Default portal escapes constrained ancestor; nested Dialog Escape closes child, root, then dialog. Resize/RTL inheritance work. Stable late container callback ignores the requested host: QA-MS-03. |
| MS-09 / v1+v3 | UNVERIFIED | Default keepMounted preserves descendant selection and hidden content is absent from AX; keepMounted=false remounts. Held-controlled child hierarchy guarantee is unresolved; QA-MS-04 is a proposal. |
| MS-10 / v1 | PASS | Production Next /menus HTTP 200, real server-authored composition/client reference, hydrated focus/action and no relevant console errors. Emitted MenuSubmenu retains use-client; CSS loads automatically. Package-wide export/performance suites were not rerun. |
| MS-11 / v1.1 | FAIL | Early host contains child and supplies dark forest theme. Late committed callback target contains no popup on first open or reopen; actual popup stays light. All three engines reproduce QA-MS-03 after correcting the empty-host wait. |

### Motion and spatial evidence

Shared recordMotion and analyzeSpatialConstraints used paired actual rectangles for child, trigger, parent and glyph. The predeclared contract allows vertical overshoot to 1.05×settled height, stable x/width/top, stable parent, a 4px trigger gap and natural-size glyphs. No global no-overshoot rule was used.

Expressive settled height is 206px; peak observed 216.2999878px fits the 216.3px allowance. Entry has five distinct intermediate poses; targeted rapid reopen has eight. Standard peak is 206.2946px; entry has seven intermediate poses, rapid reopen ten. Reduced motion has no intermediate poses and reaches the correct state. All twelve recorded phase analyses are nontruncated with adequate paired coverage and zero sampled spatial violations; maximum rAF gap is 21.1ms against 50ms declared. The first untargeted rapid sequence did not actually reopen, so that interaction claim was limited and rerun correctly.

Clean native video frames for entry, exit, rapid reopen and reduced motion were actually viewed. They show changing row spacing, natural-size glyphs, allowed overshoot, fading/compressing exit and reopening. Cadence alone was not treated as interpolation proof. No clock fixture or screenshot interference was used during native recording. Raw files: motion-analysis-v1.json, motion-analysis-v2.json, motion-analysis-standard.json and artifacts/*motion.json. Seek metadata: native-frame-metadata.json and other-native-metadata.json. Claims exclude subframe certainty, physical velocity preservation and unrecorded RTL/collision/other-engine trajectories.

### Images actually opened with vision tooling

Contact sheets contain labelled native frame crops or fitted screenshots. Only files below were directly opened; existence of other captures is not visual signoff.

${images}

## Anomalies and investigation beyond assertions

- **A01 / MS-01:** keyboard-open expanded attribute omitted on macOS; pointer control reports true and first child command receives focus. Pinned upstream source identifies a VoiceOver announcement reason. Disposition: intended compatibility adaptation; actual AT/normative effectiveness UNVERIFIED. Original assertion failure retained.
- **A02 / MS-02 / QA-MS-01:** fresh keyboard/pointer entry and 650ms settling rule out initialization/exit timing. All engines and independent built Storybook leave the root open after one Shift+Tab; the second exits. Confirmed web composite-exit defect, FAIL. Raw: investigation-v1.json and followup-results-v2.json.
- **A03 / MS-04 / QA-MS-02:** fresh trusted mousemove event ID 1 arrives unprevented, is newly prevented, then invokes a second request using the same object already prevented. The child opens in all engines. Returning false and controlled-held-false controls stay closed. Confirmed cancellation defect, FAIL. Raw: followup-results-v2.json.
- **A04 / MS-11 / QA-MS-03:** initial zero-size-host timeout was diagnostic error. Attached/ref controls then show an actual host choice failure; early-host control works, late-host first/reopen fail in all engines. Optional open-refresh dependency is absent from the MenuPopup hook call. Confirmed derived container/theme violation, FAIL. Raw: audit-results-v1.json and followup-results-v2.json. Shared-hook duplicate candidate for parent consolidation.
- **A05 / MS-01 / integration:** WebKit child-closed control has zero guards/axe violations; child-open AX exposes four unnamed guard buttons, with two inside the parent menu causing aria-command-name and aria-required-children violations. Command names themselves remain correct. Actual AT guard tradeoff unresolved; evidence routed to parent Menu/shared-guard owner. Raw: final-ax-control.json; no axe rules disabled. Accessibility cannot receive clean WebKit PASS.
- **A06 / MS-09 / QA-MS-04:** held open=true child remains visible/actionable near the viewport origin after root closes. Delivered close requests are ignored by the consumer; default and accepting-controlled consumers close. Not automatically a product bug. Coordination/ancestor-visibility contract unresolved, UNVERIFIED; low proposal retained. Raw: last-control-results.json.
- **A07 / MS-06:** initial normal rapid-reopen input preceded focus return. Explicit trigger-targeted real-key control genuinely reopens in expressive/standard schemes and meets unchanged spatial bounds. Input/recorder interpretation corrected; original retained, no silent PASS.
- **A08 / MS-05:** compact long content internally scrolls and the child repositions below the parent. This is source-supported collision/scroll behavior under insufficient side space. Last command is hit-tested and activates once. Intended for this tested boundary; no global overlap exemption inferred.

Console/page errors, focus/event logs, geometry, hit testing, AX and appearance were examined beyond assertions. Relevant console arrays were empty. A diagnostic row marked PASS means capture completed; it does not override an observed invariant failure.

## Component checklist

| Category | Status | Evidence / rationale / limit |
| --- | --- | --- |
${rows}

Native form reset/fieldset behavior and polymorphic render are **NOT APPLICABLE**: MenuSubmenu owns no form value/default/reset contract or render/tag API. All seven invariant categories otherwise apply.

## Findings and handoff

**Overall FAIL.** Three confirmed medium findings: QA-MS-01 backward-Tab exit, QA-MS-02 repeated hover-event veto bypass and QA-MS-03 stable late-container fallback. One low proposal, QA-MS-04, covers controlled submenu coordination. [findings.json](findings.json) contains severity, priority, reproduction, expected/actual behavior, sources, evidence, root cause/uncertainty, acceptance criteria and regression recommendations. [summary.json](summary.json) has numeric findingsCount=4 and all fifteen workflow rows. A05 shared WebKit guard evidence was routed to parent instead of duplicated as a new independent finding here.

Existing test audit: Menu tests cover forward Tab/root dismissal, submenu arrows/Escape/actions, hover and RTL, but omit one-Shift+Tab exit, repeated-event preventDefault hover veto and stable initially-null host callbacks. Motion tests slow/seek transitions and inspect geometry; these do not establish a complete real-clock submenu trajectory/cadence/native-frame contract. Promote local regression IDs into the specification inventory during fixes. QA did not edit tests or registry.

Baseline candidate review/signoff is UNVERIFIED. No candidates or approvals were generated. No fixes performed; independent re-verification remains pending against the retained contract. Physical devices/AT, Figma parity, CI/Linux pixel parity, other OSes, other-engine intermediate motion and package-wide export/performance checks remain UNVERIFIED. No performance conclusions were inferred from Vite root imports. All own browser/command sessions closed; shared services left running.
`;
await writeFile(new URL('report.md',root),report);
console.log('Final report and readable summaries saved.');
