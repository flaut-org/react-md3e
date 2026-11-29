# UI QA report — MenuGroup

Task / original requirements: comprehensive independent catalog audit, one reviewer per public component. This session owns **MenuGroup only**, with finite parent integration. Original request and execution controls: [original-user-request.md](../orchestration/original-user-request.md), [agent-brief.md](../orchestration/agent-brief.md).
Component purpose / public contract: noninteractive named grouping of related commands; optional ReactNode caption; native div attributes/ref except role; standard or direct-child grouped surfaces. Menu owns state, focus, selection, portal and motion.
Commit: `7d51532e4ab8785c9ccca063079a47de7272f435`. Worktree `/Users/abriginets/react-md3e`; pre-existing untracked orchestration files belonged to others. Reviewer: independent MenuGroup session. No component/test/docs/baseline/shared-service edits.

## UI Invariant Discovery — completed before testing

Initial v1: [initial-inventory.md](initial-inventory.md), saved **2026-11-29T18:21:17.672Z**; first library UI observation **2026-11-29T18:24:32.944Z**. SHA256 in summary.json. Initial inventory preserved unchanged. Official-source browsing occurred before the first component observation.
Prior exposure: required design/architecture docs describe earlier verification and reference measurements; their claims were not oracles. No existing screenshot, trace, outcome or implementation body was read before v1. Parent's padding source-anatomy lead arrived after v1 and matched an already recorded source conflict.

| Discovery basis | Consulted source / derived expectation / gap |
|---|---|
| Official specification | Exact MD3 Menu overview/specs/guidelines/accessibility in real Chromium, including expanded Common table; live November2025 Expressive label, no immutable page revision. Pinned AndroidX33b3d2d… Menu/MenuDefaults/SegmentedMenuTokens. Fixed gap2, grouping purpose; gap-on-web is an explicit library adaptation. |
| Component purpose | Related actions remain scannable and meaningfully named; a group adds no popup/action/focus model. |
| Public contract | docs/components/menu.md, public menu.types.ts: ReactNode label, native div props/ref,4px grouped padding,2px gap,8px inner and16px outer corners. No render/as or form/selection/reset API. |
| Spatial relationships | Caption precedes child commands; groups align; caption growth avoids overlap; grouped surfaces/caption move with parent unfolding. |
| Expected interactions | Native group handlers bubble; caption is inert; shared arrow navigation crosses groups without caption stops; real keyboard/pointer/touch controls. |
| General UI quality | WAI-ARIA1.2 group/labeling; HTML native hidden; WCAG2.2 reflow/resize source for readable localized/enlarged caption; contrast and real forced-color controls. |

Seven categories: geometry MG-G1/G2; layout MG-L1/L2; motion MG-M1; visual MG-V1; state MG-S1; interaction MG-I1; integration MG-X1. Own selection/form/reset/error/gesture transitions are NOT APPLICABLE: no such MenuGroup public API. Render-function polymorphism is NOT APPLICABLE: MenuGroup intentionally accepts native div props rather than render/as.
Anatomy/input/state map, counterexamples, per-invariant sources, exceptions, criteria, tolerances and planned matrix are preserved in v1. Common settled geometry tolerance0.5CSSpx; compensated text/body variation1CSSpx; no tolerance for lost names/events/native hidden. Normal expressive overshoot is permitted up to documented scale1.05. Motion sampling contract: nontruncated, paired≥3, max rAF gap50ms, actual intermediate poses and native frames.

### Inventory amendments

[Append-only amendments](inventory-amendments.md) contain mechanical save times and discovery timing. A1 records the padding source-version conflict; A2 adds localized caption reflow after unbroken text observation; A3 corrects fresh-entry evidence; A4 corrects the nested locator; A5 records extraction/tool corrections. A6 preserves the initial clipping suspicion and narrows the confirmed caption issue to **two-dimensional scrolling in an already vertically scrolling menu**, using the independent WCAG reflow rationale before that rerun. No numeric threshold was fitted to output.

The pinned SegmentedMenuTokens VERSION24.1.2 says GroupPadding4dp, while the same revision's runtime MenuDefaults uses horizontal0/vertical2dp and the live Common table says2dp.4px satisfies the explicit library contract and has pinned token support; latest official numerical parity remains UNVERIFIED. It is not reported as a confirmed numeric defect. Common item typography14/20 is mapped to menu-item anatomy, not silently imposed on the group caption; pinned group-label code has a TODO and recommends labelLarge. Exact caption/Figma token parity is outside the evidence.

## Execution and invariant results

Inventory used: v1+A1–A6. Environment: **macOS Darwin27.2.0 arm64; Node26.13.1; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2; public built package HEAD7d51532e4ab8785c9ccca063079a47de7272f435.** Firefox used the authorized unique `CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-menu-group`; no real profile was changed. Loopback/browser/primary HTTPS commands used authorized escalation. All owned browser contexts were closed.

Commands: `asdf exec node` for scripts/read-sources, read-tokens-v2, audit, motion, production, followups, validate, reflow-check, analyze, production-followup, final-contacts; Python stdlib for report/native-frame orchestration. Global builds/suites/formatters and snapshot updates were not run. All consumer harnesses import the **built public package**. Harness revisions v1/v2/v3 use new immutable module filenames and checked DOM markers; mobile contexts include a viewport meta and assert actual CSS viewport dimensions. Main run35 cases;8 discriminating followups;8 validation cases;4 short-reflow controls; one representative normal/reduced pair; real production Next server composition.

Raw results: [audit.json](artifacts/audit.json), [followups.json](artifacts/followups.json), [validation.json](artifacts/validation.json), [reflow.json](artifacts/reflow.json), [checks.json](artifacts/checks.json), [production.json](artifacts/production.json), [production-followup.json](artifacts/production-followup.json), [DOM props](artifacts/dom-props.json). Preserved failures/corrections: [diagnostic-attempts.json](artifacts/diagnostic-attempts.json).

| Invariant / version | Status | Expected versus observed / adequacy |
|---|---|---|
| MG-G1 /v1 | PASS | Resting grouped siblings align at240px width; gap2px; first16/8 and last8/16 corner hierarchy, single16all corners; standard groups have0padding/transparent surfaces.3engine geometry plus viewed states. |
| MG-G2 /v1+A1 | UNVERIFIED | Explicit public4px geometry PASS. Latest live2dp versus pinned4dp token/runtime vertical2dp source mapping remains unresolved; no parity inference. |
| MG-L1 /v1 | PASS | Breakable long/Arabic captions wrap and grow without first-item overlap or horizontal range escape at200% text.320wide/240short and1024→320 resize sampled. Vertical scrolling is allowed; final command is reached/activated. |
| MG-L2 /A2+A6 | FAIL | Realistic German compound caption produces scrollWidth304/clientWidth240 plus vertical scrolling. Real wheels reach x64,y75–80 in3engines; same-word item wraps. Consumer wrapping control has width240/240 and vertical-only scroll. MG-F02. |
| MG-V1 /v1 | UNVERIFIED | Viewed light/dark standard/vibrant and custom-brand RTL captions; contrast5.79light,8.09dark-standard,6.08dark-vibrant,10.51brand,21forced. Chromium/Firefox native forced-color auto/none controls discriminate substitution. WebKit unsupported adjustment prevents genuine UA-forced-color PASS. Known visual violations are separately FAIL. |
| MG-S1 /v1 | FAIL | String/rich/zero/ARIA/external naming, DOM ref/id/data/class/style and updated caption pass. Native hidden is forwarded yet remains display:flex with a real rectangle/AX group and actionable child; bare div hidden is display:none0×0. MG-F01. |
| MG-I1 /v1+A3 | FAIL | Ordinary captions are inert; mouse/touch command once; group callback bubbles once; fresh keyboard-first3engines traverse to item-final without caption stops and Tab/ShiftTab close after exit. Hidden child incorrectly focuses/activates. MG-F01. |
| MG-M1 /v1 | PASS | Shared utilities on actual rectangles, real clock. Normal83frames/59paired,5enter+4exit intermediate poses, maxgap43.6ms; reduced84/39paired, maxgap42.7ms.13constraints have no violations, no missing pairs/truncation. Observed maximum scale1.05 is permitted. Native25fps frames viewed; no sub-frame guarantee. |
| MG-X1 /v1+A4 | FAIL | Named groups/commands work through transformed overflow-hidden ancestor inside alertdialog; after command menu closes and parent remains. ProductionNextHTML/RSC/client boundary and no hydration errors pass. Accepted native hidden integration fails. |

Spatial evidence: [motion-analysis.json](artifacts/motion-analysis.json), [motion-no-preference.json](artifacts/motion-no-preference.json), [motion-reduce.json](artifacts/motion-reduce.json), [checks.json](artifacts/checks.json). Sibling x/width, gap0–2.1px, parent envelope, parent-coupled x, caption bodies and text dimensions were checked. Text1 height16–16.000015px normal and16px reduced. No clock fixture or screenshot sampling interfered with recording. Paired sampling alone was not used as proof of interpolation: real normal intermediate poses and native entry/exit frames were inspected. No violating frame/time exists for the tested motion rules.

### Images actually opened with vision tooling

- [contact-states.png](artifacts/contact-states.png)
- [contact-hidden.png](artifacts/contact-hidden.png)
- [contact-boundaries.png](artifacts/contact-boundaries.png)
- [contact-motion-no-preference.png](artifacts/contact-motion-no-preference.png)
- [contact-motion-reduce.png](artifacts/contact-motion-reduce.png)
- [production-groups.png](artifacts/production-groups.png)
- [chromium-followup-unbroken.png](artifacts/chromium-followup-unbroken.png)
- [chromium-followup-nested.png](artifacts/chromium-followup-nested.png)
- [chromium-storybook.png](artifacts/chromium-storybook.png)
- [contact-themes-final.png](artifacts/contact-themes-final.png)
- [contact-reflow-final.png](artifacts/contact-reflow-final.png)
- [native-no-preference-3.png](artifacts/native-no-preference-3.png)
- [native-no-preference-6.png](artifacts/native-no-preference-6.png)
- [chromium-hidden.png](artifacts/chromium-hidden.png)

Contact sheets preserve labelled source states; native-frame sheets contain10normal+6reduced unaltered sought frames. Two normal intermediate frames were also opened at original800×640. The initial contact-states grouped cell is correctly closed after an outside update click, so dedicated grouped-rest/theme images establish its resting visual evidence. Capturing files alone was not treated as signoff.

## Anomalies and investigation beyond assertions

- **MG-A01 / MG-S1,I1,X1 — confirmed defect (MG-F01).** Hidden reaches DOM/ref; competing prop-forwarding/fixture/UA explanations were distinguished with a bare hidden div,3engines, standard/grouped, keyboard/pointer and emulated touch. CSS display:flex overrides native hiding. Manual AX snapshot still exposes named group; scoped axe does not flag this public-contract failure. Functional/interaction/integration claims FAIL.
- **MG-A02 / MG-G2 — unconfirmed source/parity anomaly.**4px observed; public docs and pinned GroupPadding4 support it, while live2 and pinned runtime vertical2 differ. No same-anatomy/revision mandate permits a confident numerical defect. Public geometry passes; latest official parity UNVERIFIED. Next check: reconcile the live token revision and intended per-side consumption in design provenance.
- **MG-A03 / MG-L2 — confirmed defect in the bounded2D condition (MG-F02).** Initial “irreversible clipping” suspicion was not established: popup overflow-x:auto allows horizontal recovery. This competing explanation was retained. Before the short rerun, A6 established a narrower independently justified no-two-axis reflow contract.3engines plus actual wheel logs and wrapping/item controls confirm the horizontal burden added by the caption. No whole-app WCAG-conformance verdict is made.
- **MG-A04 / MG-I1 — recorder/oracle artifact, corrected.** Earlier pointer initialization made the initially named keyboard-fresh case unsuitable; actual fresh Tab/ArrowDown paths now cover3engines. WebKit ordinary Tab skips the bare utility buttons and lands on the opener, consistent with the supplied platform control; group navigation itself remains normal.
- **MG-A05 / MG-X1 — locator artifact, corrected.** Expected role=dialog locator timed out; exact testid reveals parent alertdialog. Rerun shows grouped popup escapes the constrained ancestor, activates final command, and leaves parent visible. No MenuGroup defect attributed to the parent's role.
- **MG-A06 — extraction artifacts, corrected.** PIL missing, ffmpeg1011 lacks VP9 decoder, and contact composition initially lacked the frame-index file. Installed1013 extracted unchanged native recordings; images were subsequently viewed. Scripts and failures retained; motion claims use successful evidence only.
- **MG-A07/MG-A09 — source-supported intended parent lifecycle.** Outside Update click dismisses a nonmodal Menu; immediate isVisible can remain true during retained exit. Fresh delayed controls show closed menu/restored opener. These observations do not establish a new group defect and were not suppressed.
- **MG-A08 / MG-V1 — platform limit, UNVERIFIED.** WebKit matches forced-colors media but does not support forced-color-adjust and native auto/none controls retain the same authored colors. CSS-forced branches render; real UA substitution is not verified.
- **MG-A10 / discovery gap outside ownership.**200% shared text tokens make the Button trigger exceed320px in contact-boundaries. Routed to parent; no Button contract/control audit was performed here. It is not a MenuGroup finding.

Console/event/focus/hit observations were inspected beyond assertions. No page errors in the valid component cases; scoped WCAG-tag axe scans had0violations in all3engines and the enlarged Chromium case. This does not override the manual failures above. Label0, rich content, external naming, updates, three repeat cycles, native refs/props, nested hit/command outcomes, text ranges and scroll offsets were examined.

## Component checklist

| Category | Status | Invariant / evidence / limitation |
|---|---|---|
| Functional correctness | FAIL | MG-S1. Native hidden fails; named string/rich/zero/ARIA labels, props/ref and caption updates pass in tested scope. No own form/value/reset API. |
| Behavioral correctness | FAIL | MG-I1, MG-S1. Hidden child remains actionable; ordinary caption press is inert, one action per input,3cycles preserve two named groups. |
| Visual correctness | FAIL | MG-G1, MG-G2, MG-V1, MG-L2. Viewed states confirm hidden exposure and localized caption overflow. Current live/pinned padding parity unresolved; no baseline/Figma parity. |
| Motion correctness | PASS | MG-M1. Bounded Chromium real-clock parent integration only; no own animation/state machine, no velocity/sub-frame or other-engine motion claim. |
| Layout stability | FAIL | MG-L1, MG-L2, MG-M1. Breakable200% captions and coupled motion pass; long unbroken caption adds horizontal overflow to vertically scrolling menu. |
| Accessibility | FAIL | MG-S1, MG-L2, MG-V1. Scoped WCAG-tag axe scans in3engines have0violations; manual native hidden/AX exposure and reflow fail. Physical AT not tested. |
| Keyboard interaction | FAIL | MG-I1, MG-S1. Fresh keyboard-first3engines cross group boundary without caption stop and exit after settling. Hidden commands incorrectly focus/activate. |
| Touch interaction | FAIL | MG-I1, MG-S1. Actual Chromium emulated taps preserve inert caption and invoke normal command once; hidden child also invokes once. Physical devices unverified. |
| Responsive behavior | FAIL | MG-L1, MG-L2. 320wide,240short,200% text,1024→320open resize tested; caption-induced two-axis overflow is confirmed. |
| Integration | FAIL | MG-X1, MG-S1. Named groups work through constrained transformed/hidden ancestor within alertdialog; command closes menu and retains parent. Native hidden integration fails. |
| Theme compatibility | UNVERIFIED | MG-V1. Light/dark standard/vibrant, custom brand/RTL and Chromium/Firefox forced colors sampled. WebKit real UA forced-color substitution unsupported by native control; no all-platform forced-color PASS. |
| RTL | PASS | MG-G1, MG-L1, MG-V1. Inherited RTL group/caption alignment and Arabic200% breakable text preserved. No independent directional key behavior owned by this static group. |
| SSR and hydration | PASS | MG-X1. Real productionNext server-authored composition:HTML200, browser groups/names/action, no hydration errors. Popup mounts client-side as documented. |
| RSC compatibility | PASS | MG-X1. Actual Next text/x-component200 includes MenuGroup client reference and server-authored grouped children. Client boundary preserved; pure server execution/streaming of the group itself is not claimed. |
| Browser compatibility | FAIL | MG-S1, MG-L2, MG-X1. Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 on macOSarm64; both defects reproduce. No realSafari/iOS/Android/Linux/CI claim. |

## Findings and handoff

**FAIL: two confirmed medium/P2 defects.** [findings.json](findings.json) provides English issue-ready titles, severity, reproduction, expected/actual, source/rationale, raw artifact paths, root cause, acceptance criteria and regression recommendations.

1. **MG-F01 — MenuGroup overrides native hidden and leaves commands visible/actionable.** Local reproduction and native control in3engines; pointer/keyboard/touch evidence. Fix must preserve ordinary hidden presentation and skip child navigation/activation.
2. **MG-F02 — Long localized captions introduce two-dimensional scrolling in compact menus.** Caption-specific wrapping gap; realistic German word, item/control comparison, actual320×240 CSS viewport and real wheel input. Fix must preserve full caption naming, growth and inverse motion compensation.

No product fix was made, so post-fix independent re-verification remains UNVERIFIED. Regression additions belong to the implementation phase and should add requirement IDs to docs/testing/ui-requirements.json. Existing Menu tests cover grouped gaps/corners, ordinary Formatting naming and item unfolding; they do not cover native-hidden group semantics or long-caption2D reflow, and endpoint/item tests cannot certify caption glyph or native attribute behavior. No existing outcome/snapshot defined the oracle.

Baseline candidates/human review: UNVERIFIED; none generated or approved. No signoff route/human/review URL applies. Physical AT/touch devices, real platform Safari/mobile, Linux/CI baselines, Figma parity and full parent Menu behavior remain outside executed claims. Source payloads under source-local are **local-only / do not publish**; [source-access-control.json](source-access-control.json) contains sanitized exact URLs/revisions/access metadata. Summary lists all actually viewed images and publication exclusions.
