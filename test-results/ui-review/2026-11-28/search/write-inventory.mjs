import fs from 'node:fs/promises';
const savedAt=new Date().toISOString();
const text=`# Search — initial independent UI invariant inventory

Version: initial-v1. Saved mechanically at ${savedAt}. Reviewer: dedicated independent Search QA agent.
Worktree: /Users/abriginets/react-md3e, HEAD 7d51532e4ab8785c9ccca063079a47de7272f435.
Scope: public Search only; SearchBar is a separately assigned owner. Audit/backlog, no implementation/test/baseline edits.
Original requirements: orchestration/original-user-request.md and agent-brief.md (whole-library audit, all applicable workflow checks).
First library UI observation: NOT YET EXECUTED at this save. Official-site browser reading is reference consultation.
Exposure: README/architecture and Search design document contain implementation descriptions and claimed test coverage; these were read as public contract/provenance. No existing test outcomes, library screenshots, traces, audits or component execution were read. Discovery is independent of test outcomes but cannot claim ignorance of documented implementation claims. No Figma content accessed; no Figma parity claim.

## Six discovery bases

| Basis | Independently consulted source and expectation/gap |
|---|---|
| Official specification | Exact https://m3.material.io/components/search/specs, /guidelines, /accessibility rendered in Chromium before inventory (HTTP 200, metadata in source-access-control.json). Live, unversioned 2026-11-29 access. Contained round persistent 56dp bar, 360–720dp nominal widths, full-screen compact/docked larger layouts, separate suggestions, clear/back actions, executed-query text visible without editing focus. Exact Google Figma not accessed. AndroidX SearchBar.kt revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e fetched directly HTTPS200; native reference, not a web pixel oracle. |
| Component purpose | Find information via freeform query and app-owned suggestions/results without losing edits. Cancellation must allow return to content; filtering/network is application ownership. |
| Public contract | docs/components/search.md shared input/view/keyboard/forms sections and public search.types.ts + search-bar.types.ts at HEAD. Controlled/uncontrolled query/open, veto callbacks, layouts, loading/status/empty, refs/native props, one named hidden form input/reset, persistent input and modal focus. |
| Spatial relationships | Search entry remains in parent; focused header and results form separate visible surfaces. Results are below the header and scroll internally; modal blocks background. Interactive text/actions remain visible/hit-testable through morph; surrounding layout must not jump. |
| User interactions | Focus/pointer/touch opens; Arrow navigation enters results and returns to query; Enter submits once unless veto/IME, then focus leaves editing; Escape/back/scrim closes with documented modality-specific focus; typing during exit reverses; disabled/readOnly cannot activate. |
| General UI quality | W3C APG modal dialog pattern https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (web tool accessible 2026-11-29); dialog named, modal/inert background, contained tab sequence. WAI-ARIA1.2 searchbox linked by public docs. Native form reset/fieldset behavior is compared to bare controls; no arbitrary typography or color threshold beyond WCAG AA 4.5:1 normal text / 3:1 meaningful controls where measurable. |

## Anatomy, ownership, input and state map

Persistent div/root → round SearchBar → leading slot, searchbox, clear and trailing slot. Search owns query and expanded state unless controlled. Portal → modal dialog, opaque header → Back + expanded searchbox + clear/viewTrailing; results region → arbitrary consumer children/loading/status/empty. Exactly one named form value connects the two visible inputs. Popup has nearest ThemeProvider/container scope.

States: closed; opening; open editing; searched with results focus; closing; retained hidden; disabled/readOnly; loading/empty/results. Query and child retention are independent. Inputs: mouse/touch focus and surface hit; real keys (Tab/ShiftTab/Arrow/Home/End/Enter/Escape); IME/paste/composition native-event probes; programmatic controlled updates; form submit/reset; responsive resize; scroll; nested overlay.

## Invariants (all categories applicable)

Tolerances set before component observation: geometry ±1 CSS px for endpoint rounding at DPR1; spatial recorder ±1px; rAF gap maximum 50ms (allows up to about three 60Hz frames; any larger gap limits motion claims and requires native video); ≥8 paired samples per normal-motion relationship, ≥2 actual distinct intermediate poses per geometry transition excluding endpoints; reduced motion needs endpoint/input correctness but no interpolation. No pixel baseline parity. Finite transitions wait ≤1500ms for stable geometry/lifecycle based on documented 500–750ms themes plus browser scheduling, never extended CSS.

All verification requires console/event/focus/geometry logs and relevant visually inspected images; assertions alone cannot establish visual correctness. Every unexecuted/inadequate scenario stays UNVERIFIED. No registry Search IDs exist (rg search returned no matching seed requirement); IDs below are local.

### SRCH-01 — geometry (related layout/visual)
Scenario: persistent default bar, docked/fullscreen open, widths 1280/600/599/320 and constrained 240px parent.
Expected: default bar height56±1px and nominal width360±1px; max focused docked width720±1px plus documented outer-margin adaptation; root can shrink without horizontal page overflow. Fullscreen settled dialog covers viewport; auto layout switches at600px. Docked combined height ≤2/3 viewport or available height near edge; results scroll rather than displace header. Official minimum focused240dp is separately evaluated as a potential spec gap where content short, not silently imposed over documented content adaptation.
Exceptions: narrow parents/viewport shrink below360 is explicit web adaptation; author CSS overrides excluded. Source: explicit official specs + public docs, spatial usability derived. Method: actual rectangles, internal scroll, mouse activation and viewed endpoints; decision fail if documented measurable constraint breaks, official-min conflict recorded independently.
Checklist: visual/layout/responsive/browser.

### SRCH-02 — layout (related geometry/integration)
Scenario: long query/localized labels,50 results,320px,short landscape,200% text enlargement,theme/RTL,open resize.
Expected: actions remain usable without overlaps; input editing may horizontally scroll long query, result content may wrap/scroll; no unwanted page horizontal overflow; header remains accessible while results scroll. Resize preserves current query/focus without duplicate dialogs. Parent siblings retain their original rectangle (±1px) on modal open/close; intentional document scrollbar compensation allowed if page content was scrollable.
Exceptions: arbitrarily oversized consumer children can create their own overflow; verify intrinsic text/ordinary controls, not hostile fixed-width CSS. Source: derived purpose/spatial quality + official adaptive guidance. Method: geometry/hit tests,viewed images,real scroll/resize.

### SRCH-03 — state
Scenario: controlled/uncontrolled query/open;clear;close/reopen;keepMounted;direct controlled update;veto;disabled/readOnly/loading/empty.
Expected: onChange exactly once per native edit/clear with correct string/reason; controlled value/open remains supplied until parent updates; onClose before onOpenChange, false/preventDefault veto preserves open; direct prop changes emit no request; values persist; keepMounted retains child value and hides focus targets; disabled/readOnly do not activate/clear; loading exposes busy/status and empty fallback only when applicable.
Exceptions: consumer owns result choice/filtering, controlled reset and fetching. Source: explicit public docs/types. Method: real events + event-order/state/ref/DOM logs, accessibility inspection.

### SRCH-04 — interaction (related state)
Scenario: fresh pointer-first versus fresh keyboard-first entry;Escape/back pointer and keyboard/scrim;close then type/Enter/ArrowDown;rapidexit editing.
Expected: input receives initial editing focus; modal traps Tab/ShiftTab; Escape requests close unless disabled/veto; keyboard close restores persistent query without immediate reopening, pointer Back/scrim releases editing. New typing/paste/committed composition/Enter/ArrowDown reactivates without losing first character; reactivation Enter must not also submit.
Exceptions: platform WebKit ordinary Tab may skip native buttons; native/OptionTab control before attribution. Source: public keyboard/focus contract + APG, no unsupported global roving-tab model. Method: actual inputs, focus log, 5 bounded rapid cycles.

### SRCH-05 — interaction (related accessibility)
Scenario: query and ordinary enabled/disabled native button/link results, nested edit widget.
Expected: Down/Up enters first/last enabled result action; Up first returns query; Down/Up/Home/End navigates enabled actions; nested controls that preventDefault retain own keyboard behavior; editable fields are not intercepted. Enter executes search once and moves focus to results without hiding query; IME confirmation/false/preventDefault causes no submit/focus transfer.
Exceptions: children own result selection/routing and may provide custom composite semantics. Source explicit public docs + official accessibility navigation. Method native keyboard, input composition probes (synthetic composition identified), events.

### SRCH-06 — integration (related state/interaction)
Scenario: internal/external form owner;uncontrolled defaultValue;native reset;disabled and disabled fieldset with first-legend native controls;controlled reset nonupdating consumer.
Expected: FormData contains exactly one named value,visible and hidden query state agree;Enter submits once with current value;uncontrolled native reset restores default in closed/open state without inventing input/change callbacks;external form owner works;disabled controls omitted and inactive according to meaningful native semantics. First-legend native exception permitted. Controlled reset is parent-owned.
Exceptions: Search is a div composite but explicitly promises native shared form/reset; accepted root hidden semantics evaluated separately against native div where relevant. Source public API + native-control comparison, derived no duplicate serialization. Method actual form/reset button/requestSubmit/FormData with bare input controls.

### SRCH-07 — visual (related accessibility)
Scenario light/dark/forest/expressive,hover/focus/disabled/loading/RTL,forced colors.
Expected: round contained bar and separate results are recognizable, readable foregrounds and focus indicators; labels/actions named; back arrow mirrors RTL; portal inherits nearest theme; no doubled text/adornment/focus frame during handoff. Meaningful colors meet AA where measured. Forced-color acceptance requires UA/native control capability probe, not just media match.
Exceptions: native focus ring platform rendering and consumer decorative content; no Figma/pixel parity. Source official anatomy/color/guidelines, public theme/RTL/forced-color contract + derived perceivability. Method screenshots actually viewed, contrast/geometry/style probe, axe/manual.

### SRCH-08 — motion (related geometry/layout)
Scenario open/close both directions,docked/fullscreen,standard/expressive,RTL,wide/centered bar,equal source/target,interruption and reduced motion.
Expected spatial envelope: interactive header/text/Back/clear rectangles stay in viewport; input and controls stay contained by opaque header; source bar reserves original layout rectangle. Text and icons may translate/rotate/crossfade but native glyphs do not scale/fade and do not cross their clipping bounds. Results stay below opaque header (nonnegative gap; overlapping shadow excluded),internally scroll,not over header controls. Surface spring overshoot is allowed where content remains visible/contained; no generic no-overshoot rule, exact unconstrained decorative surface excursion remains an open hypothesis because official spec gives no web trajectory cap. Fullscreen final viewport coverage is endpoint-specific; no universal edge attachment during rectangle morph. On exit source appears only after header/text alignment (±1px endpoint tolerance); no exposed blank gap/doubled query. Reduced motion settles without animated intermediate travel. Normal real-clock recordings must contain actual intermediate poses, paired rectangles, nontruncation/cadence, and native frames reviewed. Source: public documented web adaptation + official persistent-round contained anatomy; clipping/continuity derived. Shared recordMotion + analyzeSpatialConstraints on actual rectangles, supplement native video. Any cadence failure → UNVERIFIED affected uninterrupted-motion claim, even if no sampled violation.

### SRCH-09 — accessibility
Scenario modal states,loading,clear,retained closed state.
Expected persistent searchbox named;aria-haspopup dialog;open aria-controls resolves named dialog aria-modal=true;visible dialog owns operative controls;results labeled region and polite status;background inert/focus unavailable;retained hidden controls not tabbable;no duplicate IDs or named visible inputs. Axe plus manual name/focus/hit tests. Consumer must provide correct semantics for arbitrary results,not forced listbox role. Source public docs/APG/official accessibility.

### SRCH-10 — integration
Scenario Search in nested Dialog with nested Popover,nearest dark theme/custom portal,constrained overflow parent,document scrolling.
Expected only top overlay handles Escape;closing child retains Search;closing Search leaves parent usable;focus/scroll lock recovered;custom container inside valid theme inherits;clipping root does not clip default portal. Transformed/custom container changing fixed containing block is documented consumer responsibility,not product defect by itself. Source public container/nesting contract,APG. Method actual nested mouse/keyboard/hit tests,scroll positions/theme styles.

### SRCH-11 — integration (SSR/hydration/RSC)
Scenario productionNext /search and /streaming,JS-disabled serverHTML,hydrated interaction,emitted client boundaries.
Expected persistent Search input/server-authored children can cross server-to-client boundary,portal appears only hydration;no hydration console mismatch;normal hydrated editing works;Search intentionally interactive client boundary,not falsely classified pureRSC. True Next RSC response/stream data + route source needed;plain SSRHTML alone insufficient. Native Node mixed barrel is not RSC oracle. Source architecture + public Search docs. Method HTTP/real browser/response/source inspection.

### SRCH-12 — state/API completeness (related specification)
Scenario official variants and accepted root/native div props.
Expected public known divided style absence can be proposed missing-feature backlog (official says contained recommended,so not a bug);accepted hidden/native attrs/ref meaningful forwarding compared with ordinary native div;root ref encloses input,view ref popup, input refs distinct. Search has no polymorphic render prop;non-native render test N/A by API. Source public types/docs/official style guidance. Method built API/ref/native comparison,source review after discovery.

## Planned finite matrix

| Cases | Environments/input | Protected IDs |
|---|---|---|
| A | Built Storybook Search default,loading,retained,disabled at1280x900;mouse + keyboard;Chromium | 01,03,04,07,09 |
| B | Isolated built-package harness query/open/state/veto/refs;form/external/reset/fieldset/native controls;Chromium+Firefox+WebKit | 03–06,09,12 |
| C boundary | 320x640 and599/600 widths;240px overflow-hidden parent;short900x320;long query/results/200%text;open resize | 01,02,07,08 |
| D | Real-clock docked/fullscreen standard/expressive opens/closes and interrupt,normal/reduced,paired geometry/native frames;Chromium full +other engines representative | 02,04,07,08 |
| E | Nested Dialog+Popover,custom nearest dark portal,scroll and theme switches,RTL Arabic+long content;all engines representative | 07,09,10 |
| F | Mobile emulatedtouch actual viewport assertion,open/type/clear/back/scroll;Chromium+WebKit if available | 01,02,04,07 |
| G | ProductionNext Search/streaming serverHTML/actualRSC hydration,console;Chromium | 11 |
| H | Contrast/forcedcolors native controls,axe and manual names/focus;crossbrowser ordinary native controls/OptionTab | 07,09 |

At least two independent boundary cases are C narrow long content and C short viewport/open-resize;B native-fieldset/reset andD exit-interruption are additional exploratory boundaries.
No component UI check has occurred. Source-only claims are not test outcomes. Initial file remains immutable;any post-observation amendment goes in report.md with reason/source/time and affected reruns.
`;
await fs.writeFile('test-results/ui-review/2026-11-28/search/initial-inventory.md',text,{flag:'wx'});
await fs.writeFile('test-results/ui-review/2026-11-28/search/discovery-meta.json',JSON.stringify({savedAt,version:'initial-v1',firstUiCheckAt:null},null,2));
console.log(savedAt);
