# UI QA report — Skeleton

Original requirements: comprehensive independent catalog audit/backlog, one auditor per public
component; audit only, no fixes/baseline changes. [Original request](../orchestration/original-user-request.md).
Scope: the passive decorative Skeleton public component, root/subpath built imports, loading
replacement and static modal integration. Other components exercised only as integration neighbors.
Worktree: `/Users/abriginets/react-md3e`, HEAD `7d51532e4ab8785c9ccca063079a47de7272f435`.
Reviewer: independent `/root/qa_skeleton`, macOS arm64, 2026-11-28.
Overall result: **FAIL — two confirmed medium/P2 defects**. No component/tests/baselines changed.

## UI Invariant Discovery — completed before testing

Immutable v1: [initial-inventory.md](initial-inventory.md), filesystem save
**2026-11-28T21:26:02Z**. The document used a rounded drafting time of21:25 UTC; this report records
the exact file timestamp. First UI check: **2026-11-28T21:29:26.688Z**.

All six bases, anatomy/state/input map, seven categories, legitimate counterexamples, predeclared
0.5px geometry tolerance, motion envelope/cadence/coverage and finite scenario matrix are retained
in the inventory. Shared motion documentation exposed general implementation verification claims
before inventory; no Skeleton outcomes/images were exposed. Those claims were not used as oracles.
Skeleton implementation/tests were first read after inventory preservation.

| Discovery basis | Applied source / access / gap |
| --- | --- |
| Official specification | [MD3 catalog](https://m3.material.io/components) accessed2026-11-28: text tool returned JavaScript requirement. Local contract explicitly identifies Skeleton as a web utility without a standalone MD3 catalog entry. [HTML interaction](https://html.spec.whatwg.org/multipage/interaction.html#the-inert-attribute), Living Standard updated2026-11-27; [ARIA1.2](https://www.w3.org/TR/wai-aria-1.2/#aria-hidden), REC2023-06-06; [MQ5](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion), WD2026-02-19, actually accessed through web tooling. No Figma or AndroidX Skeleton prescription accessed. |
| Component purpose | Decorative reserved loading space; dummy content must not appear or become an action. |
| Public contract | `docs/components/skeleton.md`, `skeleton.types.ts` at audited HEAD: variants, sizing, animation, native span attrs/ref, hidden/inert children, reduced motion/forced colors, RSC. |
| Spatial relationships | Parent containment, stationary sibling markers during paint, matched replacement slot; gradient paint clipped inside silhouette. |
| User interactions | No Skeleton action; real native inputs prove hidden subtree skipping and app controls remain functional. |
| General quality | Coherent shape/theme/RTL/narrow rendering; native hidden compared with bare span; no invented decorative contrast or official pixel oracle. |

Anatomy: one inert decorative span with optional intrinsic children; consumer owns load/retry/error
state and status text, CSS owns continuous paint. Cancellation/dismissal/selection and finite spring
overshoot are **NOT APPLICABLE** to this passive component. Static modal placement tests containment;
nested overlay focus ownership is not duplicated as a Skeleton contract.

| Invariant category | Applicable retained IDs |
| --- | --- |
| geometry | SK-01, SK-04, SK-08 |
| layout | SK-01, SK-02, SK-04, SK-08 |
| motion | SK-04, SK-05; finite entry/exit overshoot NOT APPLICABLE |
| visual | SK-02, SK-05, SK-06 |
| state | SK-02, SK-03, SK-05, SK-07, SK-10; no controlled widget state |
| interaction | SK-03, SK-07; no intrinsic action/dismissal |
| integration | SK-06 through SK-10 |

Inventory amendments/evidence expansions (no criterion or tolerance relaxed):

| Revision / timing | IDs | Trigger / rationale | Preserved evidence / affected rerun |
| --- | --- | --- | --- |
| v1 retained; after observation,21:31 UTC | SK-02, SK-07 | Direct/wrapped and equal-size bare hidden controls distinguish node-type and CSS-cascade explanations. New immutable harness-v2 adds controls. | v1 outputs retained; v2 reproduced both defects in all 3 engines. |
| v1 retained; after observation,21:31 UTC | SK-03 | WebKit skipped ordinary external buttons on Tab; add external inputs and Alt+Tab to discriminate native navigation policy. | v1 sequence retained; v2 confirms hidden input skipped in both directions while native inputs remain reachable. |
| v1 retained; after observation,21:31–21:35 UTC | SK-08, SK-10 | v1 replacement loop ran reduced mode; add normal-mode loop, bounded native modal and real mouse/keyboard state stress. | Independent normal recordings, modal evidence and exactly 10 real mouse toggles per engine. |
| Source-access amendment; after observation,21:38 UTC | Source gap / SK-01 through SK-10 | Parent demonstrated that Chromium can render MD3 despite the text tool's JavaScript shell. This audit independently opened the exact MD3 catalog and progress-indicator guidelines in Chromium. | Both returned200 with rendered content/no failed requests; catalog has loading/progress entries and no Skeleton entry, guidelines contain no Skeleton prescription. No invariant/exception/threshold changed; no affected rerun needed. |

## Execution and invariant results

Browsers actually run: **Chromium156.0.8078.4, Firefox157.0, WebKit27.2** on macOS arm64.
Node 26.13.1/Playwright 1.64.1; `asdf exec`. Firefox uses the supplied isolated
`CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-skeleton` workaround; no launch failure was
encountered in this audit. Viewports1000×1000,1000×1100,320×900,1200×1000; Chromium emulated touch
390×844 with verified390px CSS viewport. Light/dark/nested themes, RTL and200% surrounding font.

Commands executed from repository root (all output/artifacts isolated here):

- `asdf exec node .../skeleton/audit-v1.mjs`: five built Storybook stories, three-browser normal/
  reduced geometry/paint, axe/manual semantics, mouse/keyboard, replacement, forced colors,
  resize/RTL/larger text; Chromium emulated touch, production no-JS and hydrated fixture.
- `asdf exec node .../skeleton/investigate-v2.mjs`: discriminating direct/wrapped/bare controls,
  native keyboard policy, normal replacement and constrained transformed/clipped native modal.
- `asdf exec node .../skeleton/native-input-stress.mjs`:10 real mouse load toggles per engine,
  wave→false→pulse prop cycle, keyboard Enter on external native button.
- `asdf exec node .../skeleton/artifact-check.mjs`, `node --conditions=react-server ...`:
  ordinary Node SSR, actual react-server subpath import and passive built module graph.
- Local HTTP fetch retained production `/essentials` HTML; `make-contact.mjs` rendered evidence
  contact sheets from unmodified captures. No global build, formatter, existing suite or update run.

Setup failures retained in `raw/setup-failures.txt`: initial output redirection preceded raw/
creation, so no browser ran; Vite root404 was an absent index, exact harness URL succeeded.
Python PIL was unavailable during contact-sheet tooling discovery; browser-rendered contact sheets
were used. These are infrastructure observations, not product defects or suppressed checks.

| Invariant / inventory | Status | Expected vs observed and evidence | Adequacy / limits |
| --- | --- | --- | --- |
| SK-01 / v1 | PASS | All3 engines rectangular/rounded/circular160×40, square circle48×48; percentage180px, calc160×32, zero0×0; subpath/ref is SPAN. `raw/*-results.json`. | Numeric/CSS cases tested only; text paint compression explicitly allowed. |
| SK-02 / v1 | FAIL | Direct text remains visibly painted; wrapped text hidden. At180px multiline direct block16px versus95px equivalent natural/wrapped block in all 3 engines. `raw/investigation-v2.json`, `images/cross-browser-defect-contact.png`. | Confirmed SK-A01 / SK-F01; no consumer Skeleton style override. |
| SK-03 / v1 | PASS | aria-hidden/inert, no hidden names/actions in ariaSnapshot; axe0 violations in all 3. Programmatic child focus remains on external After, child click/touch emits no action. v2 Tab/Shift+Tab bridges external inputs past hidden input; WebKit Alt+Tab reaches native controls. | Manual DOM/axe and real input; physical AT/device unverified. |
| SK-04 / v1 | PASS | Actual paired roots/parents/markers stationary and contained;0 spatial violations; normal pulse spans approximately0.4–1. Native poses show pulse and wave paint changing inside shape. `raw/*-normal-motion.json`, viewed `images/motion-contact.png`. | All3 real clock, full sampled observation; no sub-frame certainty or pixel parity. |
| SK-05 / v1 | PASS | animation=false no animation; reduced mode pulse/wave both none, opacity1, stationary visible shapes. Return to normal re-enables effects; consumer cycles wave→false→pulse. `raw/*-results.json`, native/reduced contact rows, `raw/native-input-stress.json`. | Continuous paint only, no finite transition required. |
| SK-06 / v1 | PASS | Viewed rectangular/rounded/circle/line shapes, nested light/dark scopes, and forced-color boundaries in all 3 engines. `images/*-initial.png`, `images/*-forced.png`, dark/RTL image. | Shape/tint/outline qualitative contract only; exact MD3 token/Figma parity UNVERIFIED. |
| SK-07 / v1 | FAIL | hidden=true Skeleton is display:block and has visible160×40 box; equal-sized bare hidden span is display:none/no box. id/data/ref forward correctly. `raw/investigation-v2.json`, defect contact. | Confirmed SK-A02 / SK-F02; default library CSS, not explicit consumer display. |
| SK-08 / v1 | PASS (matched-size scope) |320px viewport has320px scroll width in all 3;180px percentage/calc constraints; resize1200px no new page overflow. Normal and reduced10-toggle recordings keep following marker fixed, no paired violations. | Direct-text intrinsic reservation and hidden flow failures remain FAIL under SK-02/07; this PASS does not cover them. |
| SK-09 / v1 | PASS | Built Storybook/public root+subpath styled; production no-JS has 4 styled inert Skeletons, then 4 after hydration without errors. Browser module imports static extracted CSS; Node/react-server imports succeed, no Skeleton client directive/hooks/runtime style insertion. | `raw/artifact-check.json`, `raw/react-server-import.json`, `raw/essentials-server.html`, viewed `images/production-nojs.png`. Streaming-specific fixture not executed. |
| SK-10 / v1 | PASS (tested stress) |10 real clicks produce10 toggles, corresponding busy/load states, wave→false→pulse; Enter external control fires once; no hidden child events or console warnings/errors/pageerrors. Constrained modal width220px equals parent in all 3, close control receives focus. | Bounded stress only, no performance benchmark or other-component approval. |

Spatial evidence (real `recordMotion`, `analyzeSpatialConstraints` and `expectSpatialConstraints`):

| Browser | Normal frames / max rAF gap | Reduced frames / max rAF gap | Replacement normal / reduced max gap |
| --- | --- | --- | --- |
| Chromium |152 /18.1ms |79 /17.7ms |19.3 /17.6ms |
| Firefox |303 /12ms |153 /12ms |12 /24ms |
| WebKit |156 /23ms |79 /24ms |19 /20ms |

No truncation, missing paired-rule coverage or violating frames. Normal observations exceed 2400ms,
reduced exceed 1200ms, predeclared60/30 minimum samples met. Native screenshot sequences show
intermediate paint states, independent of callback cadence. `images/motion-contact.png` displays all
21 native captures; Chromium's retained video is optional supplementary evidence and **was not
played/viewed**. No native-video fallback was needed because cadence had no gaps above100ms.

Images actually opened with vision tooling (paths relative to this directory):

- `images/chromium-initial.png`, `images/firefox-initial.png`, `images/webkit-initial.png`.
- `images/chromium-normal-native-0.png`, `images/chromium-normal-native-1.png`,
  `images/chromium-normal-native-2.png` individually; all normal/reduced poses through
  `images/motion-contact.png`.
- `images/cross-browser-defect-contact.png` (all 3 focused defect controls).
- `images/chromium-forced.png`, `images/firefox-forced.png`, `images/webkit-forced.png`.
- `images/chromium-narrow-rtl-dark-large.png`, `images/touch.png`,
  `images/native-modal-integration.png`, `images/production-nojs.png`.
- `images/firefox-narrow-rtl-dark-large.png`, `images/webkit-narrow-rtl-dark-large.png`.
- `images/story-wave.png`, `images/story-text.png`.
- `images/official-md3-catalog.png` (actual rendered official source).
- `images/official-md3-loading-catalog.png` (premature blank capture retained),
  `images/official-md3-loading-catalog-settled.png` (rendered loading/progress section).

Source-access correction: the text-tool JavaScript-only result is **not** evidence that the MD3
website is inaccessible. `official-source-check.mjs` independently rendered
[the catalog](https://m3.material.io/components) (4221 visible characters) and
[progress-indicator guidelines](https://m3.material.io/components/progress-indicators/guidelines)
(8139 characters) at 21:37:55–21:37:58 UTC with HTTP200 and no failed requests. The loaded catalog
lists loading/progress components without a Skeleton entry; the guidelines discuss indicator status,
placement, duration/process choice and responsive/RTL behavior, without a Skeleton prescription.
The public decorative web adaptation remains the applicable component-specific contract; no new
source conflict or numeric Skeleton oracle was found. `raw/official-source-check.json` records the
actual headings and limited relevant excerpts; the initial source gap is retained historically.
The catalog exposes 36 component links with no Skeleton entry (`raw/official-catalog-links-settled.json`).
The first capture immediately after external-site scrolling was blank; it is retained. Repeating
the source check after 1500ms native settling displays the loading/progress section and heading at
y474px. The capture timing observation affects that external reference image, not the earlier
Skeleton measurements. No claim depends on the blank image or on an exact source-side animation cause.

## Anomalies and investigation beyond assertions

**SK-A01 / SK-02 — confirmed defect, SK-F01.** Direct text is visible while element children are
hidden, despite the public decorative contract. Initial dimensions/axe/spatial assertions pass;
they do not cover visual child-node hiding. Equal text in direct vs wrapped Skeleton, plus
180px natural multiline block, reproduced all 3. Direct rectangular text16px vs natural/wrapped95px
shows lost intrinsic reservation. Source explains both: `& > *` hides only element children and
`:has(> *)` enables intrinsic sizing only for element children. This is not intended placeholder
text, an official-token exception, or a fixture transform. Viewed focused contact and raw geometry
provide adequate evidence. Status FAIL; unchanged implementation, fix/reverification pending.

**SK-A02 / SK-07 — confirmed defect, SK-F02.** `hidden` reaches the DOM but cannot hide the surface.
Equal width/height native controls rule out sizing or user style differences. Skeleton root default
`display:block` overrides native hidden display cascade. HTML explicitly notes author display rules
can override hiding; public acceptance of native span attributes supplies the component requirement.
The defect leaves stale loading decoration and unwanted flow space. All3 reproduce; FAIL. Parent
may consolidate this mechanism with independently verified component owners; this audit proves
Skeleton only.

**SK-A03 / SK-03 — resolved native behavior, not a Skeleton defect.** Initial WebKit Tab skipped
even external buttons. v2 native input controls show Tab and Shift+Tab crossing the hidden subtree;
Alt+Tab additionally reaches external links/buttons. Mouse-clicked bare buttons also do not acquire
focus in WebKit, while the same programmatic focus/Enter control works. This control comparison
supports macOS/WebKit native focus policy rather than a Skeleton trap. Firefox's end-of-document
sequence and Alt+Tab behavior differ as native browser behavior. Hidden inputs/actions remain
unreachable in every tested path. No expectation or threshold was relaxed.

Other observations examined: shape/radius/tints, intermediate wave clipping, static gradient under
reduced motion, ARIA snapshot, focus/event/hit logs, resize widths, native CSS imports, console and
production rendering. Text-variant visual compression and non-square circular ellipse are allowed
v1 counterexamples; neither was relabeled as a defect. No unresolved component anomaly remains in
this finite matrix.

## Component checklist

| Category | Status | Invariant/evidence / limitation |
| --- | --- | --- |
| Functional correctness | FAIL | SK-02/SK-07 direct children and native hidden violate public contract. |
| Behavioral correctness | PASS | SK-03/SK-10 hidden subtree suppressed, bounded state/repeated native input, modal neighbor focus. |
| Visual correctness | FAIL | SK-A01/A02 visibly demonstrated in viewed all-engine focused contact. |
| Motion correctness | PASS | SK-04/05 complete real-clock geometry plus viewed normal/reduced native poses; continuous paint only. |
| Layout stability | FAIL | Direct text16px vs95px intrinsic reservation; hidden retains40px flow. Matched explicit-size loops separately pass. |
| Accessibility | PASS | SK-03 three-engine axe0/manual aria-hidden/inert/accessible status + focus; physical AT unverified. |
| Keyboard interaction | PASS | Native Tab/Shift+Tab/Alt+Tab controls and focus attempt; no intrinsic keyboard widget contract. |
| Touch interaction | PASS | Chromium emulated touch suppresses child action and activates external control; physical/iOS devices unverified. |
| Responsive behavior | PASS | SK-08320px RTL/larger text and1200px resize, no extra horizontal overflow, constrained percentage sizing. |
| Integration | FAIL | SK-02/07 violate intrinsic-content and native-attribute composition; theme/native modal/known-size replacement checks pass. |
| Theme compatibility | PASS | SK-06 light/dark/nested tint and forced-colors media-boundary scope viewed; no official pixel parity. |
| RTL | PASS | Tested static logical layout and mirrored inline placement at 320px; no directional Skeleton input semantics. |
| SSR and hydration | PASS | Four styled Skeletons before JS and after production hydration, no hydration/console errors. |
| RSC compatibility | PASS | Actual react-server import, passive built module graph and production Server Component route; streaming scenario unexecuted. |
| Browser compatibility | FAIL | Two invariant violations reproduce in all 3 current installed engines; all actual versions recorded above. |

## Findings and handoff

**SK-F01 — medium/P2, bug:** Plain-text children remain visible and fail intrinsic-height sizing.
Render `<Skeleton animation={false}>Hidden placeholder text</Skeleton>` and180px multiline content
without explicit height. Expect concealed content with intrinsic reservation; actual readable text
and16px single-line block versus95px wrapped/bare reference. Affected SK-02. Evidence:
`images/cross-browser-defect-contact.png`, `raw/investigation-v2.json`, harness-v2 source.

**SK-F02 — medium/P2, API inconsistency:** Native hidden leaves Skeleton visible and in layout.
Render `<Skeleton hidden variant="rounded" width={160} height={40} animation={false}/>` next to
equal-sized bare hidden span. Expect no painted/layout box; actual visible160×40 block, bare no rect.
Affected SK-07. Evidence same focused contact/raw controls; root default display cascade identified.

Structured issue-ready detail/acceptance criteria/regression recommendations: [findings.json](findings.json).
Existing tests lack direct Text-node/number/fragment hiding, natural multiline reservation and actual
native hidden-vs-bare semantics. Add those focused regressions in implementation follow-up. This
audit does not alter source, tests or requirement registry. No fixes were requested/applied; both
findings require independent re-verification against retained v1 after fixes.

Methodology gaps: computed size/inert assertions and a green axe scan cannot expose text paint;
native attribute presence cannot prove native behavior; browser platform focus policies need bare
controls; diagnostic watcher cache can invalidate edited harnesses (prevented via immutable v1/v2
modules and explicit DOM version checks). No new QA infrastructure defect was discovered here.

Baseline candidates/human image-diff review/signoff: **UNVERIFIED; none generated or approved**.
Other unverified scope: exact MD3/Figma Skeleton measurements (no Skeleton entry in the accessible catalog), physical AT/touch/iOS, canonical
Linux baseline parity, streaming fixture and production tree-shaking/performance. These are explicit
limits and do not weaken the two confirmed failures. No claim that this audit approves release/merge.
