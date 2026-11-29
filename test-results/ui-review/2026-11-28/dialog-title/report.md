# UI QA report — DialogTitle

Task / original requirements: comprehensive independent catalog QA/backlog; dedicated public DialogTitle owner. Original request and orchestration brief are in ../orchestration/. Scope excludes standalone audit of Dialog/other composition parts; accepted composition is exercised as integration.

Component purpose/public contract: native H2 that registers the dialog name; optional decorative24px icon; native props/ref; passive heading except authored handlers/children. Intentionally client for Base UI context/IDs. No polymorphic render API.

Commit/worktree: 7d51532e4ab8785c9ccca063079a47de7272f435; original product HEAD unchanged. Initial status only orchestrator untracked issue-template directory. Reviewer: /root/qa_dialog_title, independent session. All artifacts stay under test-results/ui-review/2026-11-28/dialog-title; no product/test/baseline edits.

## UI Invariant Discovery — complete before testing

Initial inventory v1: [initial-inventory.md](initial-inventory.md), saved **2026-11-28T22:31:09.974Z**. First library-component UI observation **2026-11-28T22:34:24.944Z**. Mechanical record: raw/discovery-order.json. Initial file preserved. Incidental exposure to historical claims in design docs and parent environment details is disclosed there; no implementation/tests/library results/images were read before saving discovery. Exact MD3 source pages were read in a browser as reference consultation before inventory.

Six bases: official specification (MD3 exact specs/guidelines/accessibility, pinned AndroidX), purpose (task heading/name), public contract (native H2/icon/props/ref), spatial relationships (title/icon/body/parent containment), expected interaction (passive heading/native focus+close child), general quality (APG/WHATWG/WCAG). All are itemized with revisions/access/adaptations in initial inventory. Source access is evidenced in raw/official-access.json; official pages HTTP200,3,649/12,194/4,251 body characters. AndroidX v0_210/revision89d9aa6… fetched HTTP200. Figma was not accessed.

Anatomy/state/input map, user journeys, counterexamples and full scenario matrix: initial inventory. Seven categories map to DT-01…08: geometry02/03/05; layout03/05; motion05 (intrinsic N/A; parent coupling applicable); visual02/07; state01/04; interaction04/06; integration01/04/05/06/07/08. Numeric criteria were0.75px geometric rounding,0.05px computed metrics,1px scroll rounding; normal recording≥20 paired samples,≤50ms max gap,≥3 actual intermediate poses plus native frames. These were not altered after results.

Pre-test motion envelope: allow parent entry/exit translation/scale/expressive overshoot. H2 within actual popup, text/icon within H2, icon before text. No generic no-overshoot or viewport-anchor rule was imposed on this static part.

### Inventory amendments / source clarification

| Revision/time | IDs | Timing/trigger | Rationale/source | Preserved result and rerun |
| --- | --- | --- | --- | --- |
| DT-A01 / 2026-11-28T22:40:47.575Z | DT-01/04 | After observing hidden-case naming | W3C AccName1.1 Recommendation2018-12-18 computation2B before2C: valid labelledby takes precedence over label; directly referenced hidden heading may name modal. Initial explicit-label exception was imprecise. Hidden rendering criterion unchanged. | Original snapshots kept. name-source-control-v1 reran hidden/basic and hidden/full after amendment; standards-correct title-derived names are intended, not a new bug. |
| Scenario extension / 2026-11-28T22:36:24.381Z | DT-03/04 | After long title and immediate SPAN focus observation | Added concise200%/short viewport, settled keyboard focus and native hidden hit controls under existing invariants; no threshold change. | Original raw retained;15 cases reproduced3 engines. |
| Scenario extension / 2026-11-28T22:38:50.966Z | DT-03/05 | After clipping and normal cadence limit |100% vs200% same title, actual wheel/PageUp recovery and denser native-video entry/exit frames. | Same long-title loss confirmed; concise controls pass; original normal cadence remains inadequate. |

Spacing interpretation: official16px title gaps are typographic line-box/inset relationships. Actual inline Range boxes represent text ink/inline metrics; e.g. default icon-to-inline-box gap18px includes2px leading. We record this distinction rather than claim an18px glyph gap literally equals16px. H2/icon/body box decomposition and computed line height/padding support16px line-box spacing; no glyph-pixel parity claim.

## Execution and invariant results

Inventory v1 + DT-A01 source clarification. Main run 2026-11-28T22:34:24.853Z–2026-11-28T22:36:04.464Z. Chromium156.0.8078.4; Firefox157.0; WebKit27.2; macOS arm64; asdf Node26.13.1/Playwright1.64.1. Actual CSS viewports320–1280px, short400px and resize640×480; root16/32px; material/expressive, light/dark, Arabic RTL/CJK/German; mouse, keyboard, Chromium emulated touch and forced colors. Mobile viewport meta present and measured320px.

Commands: asdf exec node test-results/ui-review/2026-11-28/dialog-title/official-source.mjs; audit-v1.mjs; investigate-v1.mjs; native-frames-v1.mjs; final-controls-v1.mjs; name-source-control-v1.mjs. Local HTTP/browser operations used authorized require_escalated. Firefox launched with per-agent CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-dialog-title. No browser launch failures or stale harness versions observed. Immutable fresh harness-v1 marker checked. Main45 cases,15 follow-up cases,2 source-clarification reruns and2 long-title controls completed;33 modal-scoped axe scans returned zero violations. No observed console/page errors. These are evidence counts, not blanket PASS.

| Invariant/version | Status | Expected vs observed and evidence | Limits/anomalies |
| --- | --- | --- | --- |
| DT-01/v1+A01 | PASS | All engines: native H2 level2; title name updates to Updated itinerary and labelledby→updated-title; remount/reopen stable; nested-title independently names Discard changes?; decorative SVG label excluded. raw/audit-v1.json + name-source-control-v1.json. | AccName precedence amendment above; screen readers not tested. |
| DT-02/v1 | PASS | Basic24px/32px400 headline,24×24 icon secondary,24px top/inline inset;16px padding below line box, center with icon/start without. H2 height72px without icon/112px with; full concise header56px. Viewed Storybook/light/dark. | Glyph boxes have font leading; no Figma/pixel-parity claim. |
| DT-03/v1 | FAIL | CJK/Arabic/unbroken ordinary stress wraps without horizontal overflow; concise200% title fits at320×400.92-character German title264→936px at200%; popup692px, y=-328 vs24; wheel/PageUp cannot recover. raw/final-controls-v1.json; DT-F02. | Shared Dialog DLG-F02 contribution. Full-screen deliberately long header outside recommended placement is not a separate finding. |
| DT-04/v1+A01 | FAIL | id/lang/title/data/class/style/ref target H2; click once/no close, tabindex=-1 initial focus and settled Tab/Shift+Tab work. Basic hidden and bare hidden H2 correct. Full-screen hidden title display:flex/56px, child activatable. DT-F01. | Property forwarding itself works; cascade breaks ordinary hidden semantics. |
| DT-05/v1 normal | UNVERIFIED |132 paired visible samples/rule,75 actual parent rectangle poses, no spatial violations; native dense entry/exit frames visibly interpolate/couple. Max rAF50.200ms>declared50ms, nontruncated. raw/motion-no-preference.json and native sheets. | No threshold relaxation/retry-based PASS; no sub-frame certainty. Intrinsic title motion N/A. |
| DT-05/v1 reduced | PASS |102 paired samples/rule,2 rectangle poses, no spatial violations;49.400ms max gap, nontruncated. Native reduced frames show immediate state changes; no interpolation requirement. | Scoped Chromium parent coupling only. |
| DT-06/v1 | FAIL | Visible authored full-screen close works via Enter and emulated tap; plain text tap/click does not close. Hidden full-screen close still pointer-activatable; DT-F01. | No physical device/complete parent dismissal signoff. |
| DT-07/v1 | PASS | Light/dark/expressive, RTL and Chromium forced colors readable in viewed images. Computed heading contrast10.4125:1 light,12.9832:1 expressive dark,13.0890:1 material dark,21:1 forced colors. | Arbitrary consumer colors excluded; assistive hardware not tested. |
| DT-08/v1 | PASS | Built Storybook title/name/style, public-package harness, production /dialog server content and /streaming Dark collection24px title/name/theme; no runtime/hydration errors. Dist browser/node modules preserve use client, styles module statically imports extracted CSS. | Production checks Chromium; no global package checks/bundle performance claim. |

Spatial evidence: both records use shared recordMotion/analyzeSpatialConstraints on actual paired popup/title/text/icon rectangles.0 sampled violations; normal132/reduced102 paired samples per4 rules; no truncation. Native original videos in video-no-preference/ and video-reduce/; native-no-preference-contact, native-reduce-contact and dense entry/exit PNGs were actually viewed. Normal capture still fails its cadence criterion; image/video review narrows observation, not a silent PASS.

## Anomalies and investigation beyond assertions

**A-01 / DT-04/06 — confirmed defect DT-F01.** Unexpected visible hidden full-screen title despite zero axe violations. Competing explanations: prop not forwarded, intentional full-screen state ownership, deliberate CSS, or native cascade. All engines show hidden=true on H2; basic hidden title and bare hidden h2 disappear; consumer style only sets fontStyle. Source selector display:flex explains variant-specific cascade. Actual close-child hit test and click confirm user impact. No API special visibility ownership for title. Functional/visual/behavior/a11y/integration FAIL; fix/re-verification not performed.

**A-02 / DT-03 — confirmed shared defect contribution DT-F02/DLG-F02.** Beginning of translated title absent at200%, title geometry extends352px above clipped popup after autofocus. Competing explanations: deliberately truncated succinct headline, too-large authored content, focus compensation, or overflow defect.100% same content is complete; concise200% title remains complete; wheel/PageUp do not recover long title; all engines reproduce. This is a web text-enlargement/full-content access invariant, not an arbitrary ReactNode universal-fit guarantee or Android4-line requirement. Parent Dialog owner independently confirmed shared chrome-overflow mechanism. Preserve contribution, consolidate one Issue.

**A-03 / DT-04 — transient focus-guard observation, resolved recorder timing.** Immediate Shift+Tab snapshot showed SPAN rather than action. Settled150ms check on fresh pages in all engines ends on Save; forward Tab ends on first action; Escape returns opener. Original raw retained, follow-up raw/investigate-v1.json. Transient framework focus guard does not establish a keyboard defect. No claim about screen-reader effects of a transient guard.

**A-04 / DT-01 — intended standards behavior after oracle clarification.** Explicit aria-label coexists with valid generated aria-labelledby; hidden title remains the naming reference and can name modal even when display:none. W3C AccName1.1 supports precedence/hidden-reference behavior; actual reruns confirm. The visible-hidden full-screen defect is separate and remains FAIL. Full-screen authored close child contributes its accessible name to H2; intrinsic child semantics, not a decorative-icon regression.

**A-05 / DT-05 — unconfirmed cadence/environment anomaly, claim UNVERIFIED.** Normal rAF gap50.200ms exceeds50ms by0.200ms, with75 intermediate rectangle poses and native frames visibly interpolating. Competing explanations: host contention/encoder, ordinary scheduling gap, or animation/recording timing. No clock fixture used. Dense native frames show coupling, no sampled spatial violation; no attribution to product performance is established. Original failed samplingAdequate=false retained. Next check: isolated native/geometry recording on an idle target machine with same contract; not an instruction to raise threshold.

**A-06 / DT-03 — long full-screen header boundary, no separate defect claim.** Long localized200% header grows736px and squeezes body/actions. Official guidance recommends moving long/variable full-screen headlines into content. Evidence retained; no independent full-screen source-conformance judgment from this unrecommended placement. The basic-title text-enlargement defect is separately established.

Actively inspected beyond assertions: actual geometry/overflow, exposed ARIA snapshots, ref/events/focus, title/close hit testing, console, native frames and images; zero axe violations did not dismiss anomalies.

## Component checklist

| Category | Status | Evidence/rationale/limits |
| --- | --- | --- |
| Functional correctness | FAIL | DT-01 name/text/ID/remount/reopen passes; DT-04 native hidden fails (DT-F01). |
| Behavioral correctness | FAIL | Plain title click once/no close; hidden full-screen child remains pointer-activatable (DT-F01). Mid-motion rapid interruption not separately run for static title. |
| Visual correctness | FAIL | Viewed official/basic/icon/theme/localized/native-frame evidence; hidden title visible and enlarged long title clipped (DT-F01/02). No Figma/pixel parity claim. |
| Motion correctness | UNVERIFIED | Intrinsic title motion NOT APPLICABLE. Parent coupling normal132 paired samples/75 poses/no violations, but max50.200ms exceeds declared50ms; native entry/exit frames viewed. Reduced102 paired/max49.400ms/no violations passes scoped coupling. |
| Layout stability | FAIL | Paper scroll keeps concise title y24 in all engines; enlarged long title overflows clipped parent (DT-F02). |
| Accessibility | FAIL | 33 modal-scoped axe scans had0 violations; heading/name/ref/decorative icon/manual semantics pass tested scope. Hidden heading exposure and enlarged text loss remain DT-F01/02. AT/physical screen reader UNVERIFIED. |
| Keyboard interaction | PASS | Three engines: title initialFocus/tabindex=-1 works, Tab→first control; settled Shift+Tab wraps to Save; Escape returns opener; visible full-screen authored close Enter works. Chromium hidden-state tab sequence retained as narrow control, not broad parent keyboard signoff. |
| Touch interaction | PASS | Chromium real emulated-touch320×740 has actual viewport320; title-text tap does not close; authored close tap closes once. Physical devices UNVERIFIED. |
| Responsive behavior | FAIL | 320px, CJK/Arabic, resize640×480 and200% concise controls exercised; long title clips after enlargement (DT-F02). |
| Integration | FAIL | Default portal escapes180×100 overflow-hidden origin; nested name scopes correct; full-screen hidden cascade and parent/title overflow fail DT-F01/02. Other parts have separate owners. |
| Theme compatibility | PASS | Material light, Expressive dark/light and Chromium forced colors inspected; title contrast10.41–13.09:1, forced21:1; token fonts/insets/icon roles inherited. Arbitrary themes UNVERIFIED. |
| RTL | PASS | Arabic dark320px in all engines: right/start alignment, complete exposed name, readable wrapped title, no horizontal popup overflow. Actual Chromium image viewed. |
| SSR and hydration | PASS | Production /dialog200: title mounts on open, valid registered ID and server content, no console/page errors; current Chromium evidence. Server portal HTML absence is documented. |
| RSC compatibility | PASS | Production /streaming supplies a24px Dark collection title with correct name/theme and no page errors; built browser/node title modules preserve use client. No independent server-only/no-JS title promise. Package-wide validation not rerun. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0 and WebKit27.2 ran14 common cases each. Both confirmed defects reproduce in all. Firefox isolated CFFIXED_USER_HOME workaround used; native mobile OS UNVERIFIED. |

## Images actually opened with vision tooling

- test-results/ui-review/2026-11-28/dialog-title/images/official-specs.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-storybook-icon.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-icon-scheme-dark-theme-expressive.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-mode-long-scale-2.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-mode-full-hidden.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-rtl-scheme-dark.png
- test-results/ui-review/2026-11-28/dialog-title/images/native-no-preference-contact.png
- test-results/ui-review/2026-11-28/dialog-title/images/native-reduce-contact.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-next-streaming-title.png
- test-results/ui-review/2026-11-28/dialog-title/images/firefox-mode-long-scale-2.png
- test-results/ui-review/2026-11-28/dialog-title/images/webkit-mode-full-hidden.png
- test-results/ui-review/2026-11-28/dialog-title/images/webkit-icon-scheme-dark-theme-expressive.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-investigation-short-200-short.png
- test-results/ui-review/2026-11-28/dialog-title/images/native-normal-entry-dense.png
- test-results/ui-review/2026-11-28/dialog-title/images/native-normal-exit-dense.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-long-control-scale-1.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-mode-cjk.png
- test-results/ui-review/2026-11-28/dialog-title/images/chromium-forced-colors.png

Other captured PNGs/videos are retained as raw evidence but not automatically declared viewed. Contact sheets were decoded from native WebM frames in Chromium canvas, not reconstructed from bounding boxes. Screenshot candidates/baselines were not created or approved.

## Accessible references

- specs: https://m3.material.io/components/dialogs/specs
- guidelines: https://m3.material.io/components/dialogs/guidelines
- accessibility: https://m3.material.io/components/dialogs/accessibility
- hidden: https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute
- resize: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- name: https://www.w3.org/TR/accname-1.1/#mapping_additional_nd_te
- api: https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/dialog.md
- tokens: https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DialogTokens.kt
- APG: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (web accessed2026-11-28).
- Native H2: https://html.spec.whatwg.org/multipage/sections.html#the-h1,-h2,-h3,-h4,-h5,-and-h6-elements (Living Standard2026-11-27, accessed2026-11-28).
- Base UI: https://base-ui.com/react/components/dialog (1.9.0 current public API, accessed2026-11-28).
- Contrast: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (accessed2026-11-28).

MD3 exact article render metadata/timestamps are raw/official-access.json; pinned token content retained locally. Local full official source text is research-only and should not be uploaded wholesale as Issue evidence.

## Findings and handoff

Overall **FAIL**: DT-F01 medium/P2 native hidden cascade, plus DT-F02 medium/P2 contribution to shared DLG-F02 enlarged chrome overflow. Complete reproduction/source/expected/actual/artifact/acceptance fields are findings.json. No root component fixes; independent post-fix reruns pending. Parent should deduplicate DT-F02 with DLG-F02 and consider DT-F01 with other proven native-hidden cascade findings, preserving its full-screen-only reproduction.

Existing source tests were read only after discovery/execution began. They cover nominal heading font/name through Dialog, basic constraints, body scrolling, full-screen/nesting and streaming. They do not protect live title-ID/remount registration, full-screen native hidden rendering/activation,200% translated-title overflow, or actual intermediate title-parent geometry. Add requirement IDs for regressions in the implementation/fix session; this reviewer did not alter tests/registry.

Methodology gaps: Registry has no DialogTitle-specific requirements; source tests omit live title-ID/remount naming, native hidden variant controls, enlarged title overflow and actual title-parent intermediate spatial contracts. Automated axe remained green for both visual/native-prop failures; attribute checks or green accessibility scans alone are inadequate. An initial exception for aria-label was imprecise; W3C precedence/hidden-reference clarification is recorded after observation and affected scenarios rerun. No new defect claimed from standards-correct naming. Normal-motion max-rAF-gap criterion failed by0.200ms; native video inspected and original inadequate result retained. No threshold changes or blanket motion PASS.

Remaining limits: Normal-motion coupled geometry remains UNVERIFIED under the original50ms sampling criterion despite zero sampled spatial violations and viewed native interpolation. Physical touch, real assistive technology, Figma parity, non-macOS browsers and canonical Linux pixel baselines were not verified. Rapid parent-motion interruption was not separately executed; DialogTitle has no intrinsic motion API. Parent Dialog audit owns comprehensive transition coverage. Production SSR/RSC/streaming checks ran in Chromium only; harness is CSR, not production performance evidence. Long full-screen header stress is outside MD3 recommended concise-header placement; recorded as a boundary, not a separate full-screen defect or arbitrary-content fit guarantee. No implementation fixes or independent post-fix reruns performed; no baselines generated/approved; no GitHub actions from this owner.

Baseline human review/signoff: **UNVERIFIED**; no baseline candidates or human approval requested/submitted. No Figma parity claim. No release/merge approval. Required next workflow: fixes by component owners, then independent affected-check re-verification against preserved v1 and recorded amendments.
