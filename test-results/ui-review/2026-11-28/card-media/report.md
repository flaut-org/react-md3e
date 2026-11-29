# UI QA report — CardMedia

Task / original requirements: comprehensive independent component audit and backlog only. Original request: ../orchestration/original-user-request.md. This session owns **CardMedia** and its diagnostic directory. Other Card parts are integration consumers with separate auditors. No component, existing test, baseline or implementation document was changed. No issue or approval was submitted.

Component purpose / public contract: a native image associated with a Card subject. The helper requires explicit alt, accepts native img props and ref, fills its available width and uses cover. Callers own source content, crop overrides, alternative text, error replacements and actions. Published types intentionally reject video, iframe, background-image aliases, polymorphic rendering and player controls.

Commit/worktree: `7d51532e4ab8785c9ccca063079a47de7272f435`. The unrelated untracked .github/ISSUE_TEMPLATE directory belongs to the parent. Reviewer: independent /root/qa_card_media. The assigned 2026-11-28 audit folder is retained; actual execution is 2026-11-29 UTC.

## UI Invariant Discovery — complete before testing

Initial version: [initial-inventory.md](initial-inventory.md), saved mechanically at **2026-11-29T00:46:22.854Z**. First library UI navigation: **2026-11-29T00:49:53.166Z**. Evidence: [raw/discovery-timestamp.json](raw/discovery-timestamp.json). The initial inventory is immutable and contains the full per-invariant preconditions, expected relationships, exceptions, sources, classification, decision criteria and planned evidence.

Prior exposure: original request/brief, required repository docs/config, public types/exports and shared testing utilities. The Card design document includes general implementer verification claims incidentally encountered while reading its public contract; those claims were not oracles. No component implementation, existing assertions/results, library screenshots or traces were inspected before saving discovery. Browser reading of official sources preceded library UI observation. The parent disclosed Card's hidden issue after this inventory; CM-08 had already been derived independently. A later Surface/WebKit comparison lead arrived after our corner observation and before our own native-control check.

| Discovery basis | Accessible sources / derived expectations / gaps |
| --- | --- |
| Official specification | Exact official MD3 Card specs, guidelines and accessibility pages loaded with HTTP 200 in real Chromium. Relevant anatomy, media and information semantics consulted. No fixed helper ratio was located. [Access metadata](source-access-control.json); website revision unavailable; Figma not accessed. |
| Component purpose | Display the image about one subject while keeping its content and surrounding Card useful. The caller owns what the image communicates. |
| Public contract | docs/components/card.md, CardMedia public types, family/root exports: native img, explicit alt, props/ref, full-width cover, server compatibility. Intentional image-only exclusions confirmed by local type checks. |
| Spatial relationships | Cover the parent content width, retain a flush image/content boundary and honor Card clipping. Couple media to parent resize; permit explicit crops and deliberate caller overrides. |
| Expected interactions | Passive image by default; supplied tabIndex/click/ref remain native. Browser loading/error/responsive candidates and caller source replacement; decorative action imagery avoids duplicate names. |
| General UI quality | HTML img, hidden and rendering contracts; CSS Images 3 cover; WAI alt guidance. Native controls, actual geometry, images and names complement axe. |

Anatomy/state/input map: one native img root. Browser owns pending/loaded/failed/decoded state and responsive source selection. Caller owns source, dimensions, styles, alt and callbacks; ancestors own layout, clipping and action/overlay state. Journeys include normal loading, reserved pending load, error/recovery, rapid source changes, informative/decorative names, native hidden, parent resize, constrained/scroll parents, overlays and server rendering.

Legitimate counterexamples: cropped content need not remain fully visible; no universal 16:9 applies; numeric height may deliberately fix a crop; missing dimensions cannot reserve an unknown image size; long failed alt may be painted differently by each browser while its full accessible name remains; lazy download timing and cancellation events remain native; plain img has no automatic button/disabled/form/reset model. Video can be composed directly into Card without extending this image helper.

| Invariant category | IDs / applicability |
| --- | --- |
| geometry | CM-01 natural width/ratio, CM-02 authored crops, CM-07 coupled parent geometry |
| layout | CM-01, CM-03 loading reservation, CM-07 constraints/resize, CM-08 native hidden |
| motion | Own motion NOT APPLICABLE: static native img. CM-07 samples caller-owned resize integration without approving its parent transition. |
| visual | CM-02 crop/content, CM-06 informative/decorative presentation, CM-07 clipping/themes/RTL |
| state | CM-03 native source success/error/recovery, CM-08 visibility |
| interaction | CM-04 native props/ref/events, CM-05 passive and caller input, CM-06 names |
| integration | CM-06 composition, CM-07 constraints/overlays, CM-09 SSR/RSC/CSS |

Planned boundaries were executed: 160 px media parents with long failed alt and enlarged RTL text; deterministic delayed/error/recovery sources with native peers; native hidden controls; constrained scrolling/hidden ancestors; compact resize; nested Dialog/Popover. Built Storybook was also run in every engine.

Pre-test spatial envelope: during caller-authored linear 300 ms width changes between 260 and 180 px, media left/right edges attach to Card, media stays contained and its bottom touches CardContent top. Rounded paint is permitted; consumer crops are permitted. The caller authored no overshoot in this scenario; no global restriction on expressive parent motion is inferred. Numerical tolerance **0.5 CSS px**, minimum **10 paired samples**, maximum rAF gap **100 ms**, nontruncated records. Normal caller motion needs actual nonendpoint widths and viewed native frames; reduced caller motion may jump. CardMedia has no owned interpolation requirement.

### Inventory amendments

Original failures are preserved; no thresholds, baselines or product tests were changed.

| Revision / date-time | IDs | Timing / trigger | Correction or retained limit | Source / affected rerun |
| --- | --- | --- | --- | --- |
| v2 / 2026-11-29T00:50:59.780Z | CM-03 | after library UI observation — All three engines render explicit width400 height200 as320x200; equivalent native image with same presentation does the same. | Replace proportional-box expectation only for an explicit numeric height with native height behavior: height attribute remains200 CSSpx under full-width320 box; cover preserves source aspect ratio while cropping content. Consumer style height:auto requests responsive box ratio. Preserve v1 failures. | HTML rendering attributes for embedded content and images; CSS Images3 object-fit4.5. No public responsive-height guarantee. Equivalent native peer; height:auto variant; pending/success/error/recovery unchanged; all3 engines. |
| v2 / 2026-11-29T00:50:59.780Z | CM-06, CM-07 | after library UI observation — Axe scrollable-region-focusable targets diagnostic .scroll-parent, not CardMedia. | New immutable harness-v2 adds tabIndex=0, role=region and accessible name to caller-owned scrolling div. No product/test/baseline changes; retain original axe failures. | Axe scrollable-region-focusable, native caller-owned scrolling region. All3 engine axe scan on corrected fixture, manual names/keyboard unchanged. |
| v3 / 2026-11-29T00:56:59.744Z | CM-07 | after observation — WebKit rounded transparent corner elementFromPoint returned IMG while Chrome/Firefox did not. | The additional diagnostic no-corner-hit assertion was overbroad for passive/native image semantics. Both direct CardMedia and equivalent bare native overflow:hidden/border-radius CSS receive identical WebKit corner clicks and both paint rounded edges. Original failure retained; no own nonrectangular hit contract was promised. | Native image and bare CSS comparison in raw/corner-controls.json; viewed images/webkit-corner-native-control.png. Parent Surface lead disclosed after own observation and before control; own native comparison executed. Three engines actual corner click/native controls completed. Media own default passive behavior unchanged. |
| v3-limit / 2026-11-29T00:56:59.744Z | CM-07 | after native video viewing — Firefox native-resize video frame0.8s shows heading but omits media+content despite complete paired geometry. | No criterion relaxation: retain raw frame and mark continuous Firefox paint during caller-owned resize UNVERIFIED. Screenshot-free bare-native repeat with3 toggles showed intermediate images in viewed frames; original single frame did not reproduce. Recorder/platform vs paint cause unresolved, no component defect assigned. | images/firefox-native-0.8.png, raw/firefox-clean-normal-resize.json, firefox-native-paint-control.mjs, raw/firefox-paint-control.json and viewed controls Bounded3-toggle equivalent native repeat completed; further independent capture pipeline needed to settle original one-off. |

## Execution and invariant results

Environment: Node 26.13.1 / npm 11.20.0; Playwright 1.64.1; macOS arm64. Actual Chromium **156.0.8078.4**, Firefox **157.0**, WebKit **27.2**. Firefox used the documented isolated CFFIXED_USER_HOME browser profile path. Built Storybook 6106, diagnostic Vite 6206, production Next 3100. Desktop 1200 × 1000 and 1000 × 1000; compact 390 × 700; light/dark, RTL, 200% text, real-clock normal/reduced media; real mouse/keyboard and Chromium emulated touch. Mobile viewport meta and actual innerWidth/clientWidth of 390 were verified.

Commands executed (scripts retained here): source-probe.mjs; run-audit.mjs; followup-audit.mjs; corner-control.mjs; motion-native-control.mjs; firefox-native-paint-control.mjs, each via asdf exec node with its repository-relative path. Harnesses consume the built public package. Shared recordMotion/analyzeSpatialConstraints/expectSpatialConstraints record actual paired boxes. Native frames were extracted with the installed Playwright ffmpeg. No global build, test suite, formatter or baseline command ran.

Local public-type validation passed with `asdf exec node node_modules/typescript/bin/tsc --noEmit --strict --jsx react-jsx --module NodeNext --moduleResolution NodeNext --target ES2022 --skipLibCheck false test-results/ui-review/2026-11-28/card-media/accepted-types.tsx`. [Output](raw/typecheck.txt). An earlier `asdf exec tsc` invocation exited 126 because that wrapper did not resolve the local binary; the corrected command passed without product changes.

Raw diagnostic outcomes: initial three-engine run had 17/20 checks passing in each engine. Its failures remain in raw/*-audit.json: CM-08 is a confirmed defect; CM-03 was an invalid explicit-height oracle; axe identified the diagnostic scroll region. Immutable v2 corrected only the harness region, and all three axe scans then reported zero violations. Followup Chromium and Firefox had 9/9 control checks passing; WebKit had 8/9 because the additional corner hit assertion was too broad and matched native browser behavior. Those controls do not erase CM-08.

Console review found intentional 404 image-source failures, with matching native onError outcomes. No unexpected page errors were observed in the retained logs. Source access did not become unavailable during execution. Existing tests and component implementation were read only after discovery and our own first observation.

| Invariant / inventory | Status | Expected vs observed / evidence / adequacy limits |
| --- | --- | --- |
| CM-01 / v1 | PASS | Loaded default image 320 × 160, portrait 160 × 320; full available width and flush content boundary in three engines. Three loaded media per built Storybook. raw/*-audit.json; viewed *-sizing.png and *-storybook.png. Default intrinsic case excludes caller dimensions. |
| CM-02 / v1 | PASS | Authored square 160 × 160 and fixed 160 × 120 cover crops respected; marked left/center images show the requested crop and round source markers. Viewed all three sizing images. Crop content may be omitted deliberately. |
| CM-03 / v1 → v2 | PASS amended scope | Initial proportional explicit-height assertion failed and remains recorded. Native peers and HTML/CSS establish fixed numeric height: both 320 × 200; caller height:auto gives both 320 × 160. Delayed load, failure, recovery, rapid replacement, responsive candidates and per-root native callbacks passed. No custom fallback or lazy download deadline is claimed. |
| CM-04 / v1 | PASS | Native HTMLImageElement refs, class/data/title/decoding/loading/dimensions/srcSet/sizes/style and native callbacks survive. Accepted and intentionally rejected public types passed local validation. |
| CM-05 / v1 | PASS | Real Tab sequence after-passive → opt-in → after-opt-in in all three engines; two supplied mouse clicks and one parent action; emulated touch gives one each. Default img has no installed button role/tab stop. |
| CM-06 / v1 + fixture v2 | PASS scoped | Complete informative/long alt, decorative omission and text-only action name verified manually. Corrected axe scans: zero violations in all three engines. Failed image pixels vary by native engine; full accessible names remain. Physical AT unverified. |
| CM-07 / v1 + v3 limit | UNVERIFIED overall | All sampled attachment/containment/zero-gap relationships pass in normal/reduced modes; resting constraints, compact resize, dark RTL and nested overlays pass their image scope. WebKit corner behavior matches native control. Continuous Firefox paint remains unverified because of A-CM-05. |
| CM-08 / v1 | FAIL | hidden=true retains a 244 × 122 px block and exposed image name. Bare hidden img has zero layout and no name. Removing generated class restores hiding; native authored display:block reproduces the mechanism. CM-F01; three viewed confirmation images and raw/*-followup.json. |
| CM-09 / v1 | PASS scoped | Production server HTML contains three styled images; all three engines work with JS enabled/disabled. Flight response contains native IMG host output and no Media client reference. Emitted Media modules have no client directive/hooks; CSS import and CSS-free Node counterpart inspected. Streaming media fixture absent. |

Spatial evidence from clean, screenshot-free native controls:

| Engine | Normal / reduced paired samples per rule | Maximum rAF gap | Violations / truncation | Poses |
| --- | --- | --- | --- | --- |
| chromium | 43 / 43 | 41.90 / 18.60 ms | None; nontruncated | 17 normal intermediate widths; reduced endpoint jump |
| firefox | 84 / 84 | 10.00 / 11.00 ms | None; nontruncated | 35 normal intermediate widths; reduced endpoint jump |
| webkit | 44 / 45 | 27.00 / 20.00 ms | None; nontruncated | 18 normal intermediate widths; reduced endpoint jump |

No sampled excursion or gap exceeded the declared 0.5 px tolerance. Raw frames include paired media, Card and content bounds; native videos and extracts are retained. Viewed normal frames show actual intermediate widths in each engine; reduced samples jump as the caller fixture requests. Native video seek times do not claim exact event alignment or subframe certainty. A-CM-05 prevents a blanket Firefox paint PASS despite adequate sampling.

## Anomalies and investigation beyond assertions

- **A-CM-01 / CM-08 — confirmed defect, CM-F01.** Hidden media remains painted, occupies space and is exposed as img. Competing explanations were an attribute forwarding problem, caller CSS, platform hidden behavior and generated CSS override. Actual DOM, native peers, true/false toggling and removing only the generated class isolate the unconditional display rule. Affected claims remain FAIL. No fix or independent fix verification was performed.
- **A-CM-02 / CM-03 — invalid oracle corrected.** Both component and equivalent native image render explicit height 200 when CSS narrows width to 320. HTML dimension rendering and CSS cover separate the box from the fitted content. Both become 160 px high with caller height:auto; pending/load/error boxes remain stable. Original failure is retained and amendment v2 preceded the affected rerun. This is native behavior, not a product defect.
- **A-CM-03 / CM-06 — diagnostic fixture error.** Axe's scrollable-region-focusable finding targeted the harness's .scroll-parent. Immutable v2 adds an accessible named, focusable region. Its actual DOM was verified and axe rerun in all three engines. No rule was disabled; no product finding is inferred.
- **A-CM-04 / CM-07 — native compatibility and overbroad diagnostic hit criterion.** WebKit hits/clicks the image at a rounded transparent corner; Chrome/Firefox do not. An equivalent bare native image with overflow:hidden and radius 12 gives the same result. Viewed paint is correctly rounded. Native img promises no special nonrectangular activation model; the extra assertion failure is retained without classifying a CardMedia defect. [Controls](raw/corner-controls.json).
- **A-CM-05 / CM-07 — unconfirmed native paint or recorder anomaly.** [Firefox native frame 0.8 s](images/firefox-native-0.8.png) shows the section heading but omits media and content; paired geometry is present with opacity 1 and adequate cadence. Possible causes include browser painting, screencast/codec capture, fixture updates or component paint. A screenshot-free three-toggle bare-native comparison did not reproduce the original omission in viewed frames. The original video/frame and controls remain. Attribution is unresolved: continuous Firefox paint during this caller transition is UNVERIFIED. A synchronized independent capture pipeline is the next discriminating check; no product issue is claimed from this one-off.
- **A-CM-06 / CM-06 — native error presentation.** WebKit paints a broken-image glyph without visible alt text in the fixed error box; the equivalent native image does the same, while both retain the full accessible name. Firefox/Chromium paint wrapped alternative text. The public API promises no custom error fallback. Viewed *-narrow-error.png supports native behavior.
- **A-CM-OUT01 — outside-owner observation.** The viewed Firefox Storybook screenshot has partial sibling heading/button text omissions while Media SVG content remains painted. This may be capture/paint or sibling behavior; it was routed to the parent with evidence, without attributing a Typography/Button defect or approving their visuals. [Image](images/firefox-storybook.png).

Actual focus, native callbacks, hit testing, geometry, console and viewed pixels were inspected beyond assertions. All observed unexplained deviations above are retained; green spatial or axe checks did not close unrelated claims.

## Component checklist

| Category | Status | Invariants / evidence / rationale / limits |
| --- | --- | --- |
| Functional correctness | FAIL | CM-01/02/03-v2/04 pass native image sizing, source states and props. CM-08 fails ordinary native hidden semantics in all three engines. |
| Behavioral correctness | FAIL | Real click, Tab and rapid source replacement agree with native controls. Toggling hidden back to true leaves the media visible (CM-08). |
| Visual correctness | FAIL | Intrinsic, portrait, crop, error, theme and nested-overlay images were viewed. The hidden image remains painted (CM-08). A-CM-05 also limits Firefox continuous paint. |
| Motion correctness | NOT APPLICABLE | CardMedia is a static native img with no owned animation or transition. Caller-owned resize has separate geometry and native-frame evidence; this does not approve parent motion. |
| Layout stability | FAIL | CM-01/03-v2/07 sampled layout and reserved load space pass. CM-08 fails: a hidden image still occupies 244 × 122 CSS px. |
| Accessibility | FAIL | CM-05/06: informative/decorative/long alt names pass; corrected fixture axe scans have zero violations in three engines. CM-08 exposes a hidden image. Physical assistive technology was not tested. |
| Keyboard interaction | PASS | CM-05: actual Tab skips passive img, enters caller tabIndex img and exits to a text input in all three engines. No button, arrow or dismissal model belongs to native img. |
| Touch interaction | PASS | CM-05: Chromium emulated touch at an actual 390 × 700 CSS-pixel viewport gives one supplied click and one parent action. Physical touch and iOS were not tested. |
| Responsive behavior | PASS | CM-01/02/07: desktop to 390 px resize, 160 px parents, 200% RTL text, natural proportions and explicit crops were exercised. Explicit caller height remains fixed as native CSS requires. |
| Integration | UNVERIFIED | CM-04/06/09 and resting CM-07 composition pass. One Firefox native frame omits media and content during caller-owned resize; attribution is unresolved after a native comparison (A-CM-05). |
| Theme compatibility | PASS | CM-02/06/07: viewed light, dark, RTL and enlarged-text compositions; production forest scope also verified. Media has no own color tokens or guarantee for arbitrary caller-authored image contrast. |
| RTL | PASS | CM-06/07: full width and native names retained with RTL and enlarged Arabic text. Directional image mirroring is not promised. |
| SSR and hydration | PASS | CM-09: production Next server HTML has three styled images in all three engines, with JavaScript enabled and disabled. No unexpected hydration page errors observed. A media streaming fixture is absent. |
| RSC compatibility | PASS | CM-09: real Flight output contains native IMG host output and no CardMedia client reference. Emitted Media modules have no own client directive or hooks; automatic CSS and CSS-free Node variants were inspected. Media streaming remains unverified. |
| Browser compatibility | FAIL | Actual Chromium 156.0.8078.4, Firefox 157.0 and WebKit 27.2 on macOS arm64. CM-08 fails all three. WebKit corner hits match native controls; Firefox has the A-CM-05 recording limit. |

## Findings and handoff

**CM-F01 — medium / P2 / confirmed: CardMedia remains visible and exposed to accessibility when hidden is true.** The accepted native attribute should remove ordinary media from layout and accessibility. Generated display:block prevents this. Reproduce in the hidden comparison of harness-v2.html; three-engine native and class-removal controls confirm the cause. [Finding details](findings.json).

Viewed finding evidence: [Chromium](images/chromium-hidden-confirmation.png), [Firefox](images/firefox-hidden-confirmation.png), [WebKit](images/webkit-hidden-confirmation.png), with raw/*-followup.json and raw/distribution-boundary.json. Suggested fix: preserve ordinary native hidden presentation while retaining deliberate caller display overrides. Regression should test true → false → true using actual geometry and ARIA image queries against a bare native img. No fix identity exists yet; independent re-verification is pending.

Existing test/oracle gaps:

- Existing Card browser tests check object-fit, but omit direct Media hidden, native load/error/recovery, dimension reservation and ref checks. No CardMedia requirement is registered in ui-requirements.json.
- Native image dimensions plus full-width CSS need a native-control oracle. The initial proportional-height expectation was wrong for an explicitly supplied numeric height; the original failures are retained with a sourced amendment.
- The initial axe failure belonged to the harness scrolling region. An immutable v2 fixture corrected its native focusability and naming; all three engine scans were rerun without disabling rules.
- Complete paired rAF geometry cannot establish continuous painting. The unexplained Firefox native-frame omission remains a verification limit despite passing spatial assertions.

Remaining limits:

- A-CM-05: continuous Firefox painting during caller-owned resize. One original frame omitted media/content; a bounded three-toggle bare-native comparison did not reproduce it. Recorder, platform and paint attribution remain unresolved.
- Physical touch, physical keyboard hardware, screen readers, actual forced-colors UA substitution and non-macOS platforms were not tested.
- Media-specific streamed Suspense output is absent from the existing fixture; ordinary SSR and real framework RSC were independently verified.
- Figma parity, baseline comparison and human baseline signoff are unverified. No baseline candidates were produced.
- Video, iframe, CSS background alias, custom render component and Next Image APIs are explicitly outside the public image-only contract: NOT APPLICABLE, not missing supported behavior.

Baseline candidates and human image review: UNVERIFIED; none generated and no signoff route invoked. Overall result **FAIL** for CM-F01, with a separate explicit Firefox integration paint limit. Passing scopes are limited to the executed matrix.

## Images actually opened with vision tooling

- [chromium-sizing.png](images/chromium-sizing.png)
- [chromium-hidden.png](images/chromium-hidden.png)
- [chromium-failed.png](images/chromium-failed.png)
- [chromium-dark-rtl-large-text.png](images/chromium-dark-rtl-large-text.png)
- [firefox-hidden-confirmation.png](images/firefox-hidden-confirmation.png)
- [webkit-hidden-confirmation.png](images/webkit-hidden-confirmation.png)
- [webkit-sizing.png](images/webkit-sizing.png)
- [firefox-narrow-error.png](images/firefox-narrow-error.png)
- [webkit-narrow-error.png](images/webkit-narrow-error.png)
- [chromium-next-server-media.png](images/chromium-next-server-media.png)
- [webkit-nested.png](images/webkit-nested.png)
- [webkit-corner-native-control.png](images/webkit-corner-native-control.png)
- [chromium-native-0.4.png](images/chromium-native-0.4.png)
- [chromium-native-0.5.png](images/chromium-native-0.5.png)
- [chromium-native-0.6.png](images/chromium-native-0.6.png)
- [chromium-native-0.7.png](images/chromium-native-0.7.png)
- [chromium-native-1.3.png](images/chromium-native-1.3.png)
- [chromium-native-1.4.png](images/chromium-native-1.4.png)
- [firefox-native-0.5.png](images/firefox-native-0.5.png)
- [firefox-native-0.6.png](images/firefox-native-0.6.png)
- [firefox-native-0.7.png](images/firefox-native-0.7.png)
- [firefox-native-0.8.png](images/firefox-native-0.8.png)
- [firefox-native-1.4.png](images/firefox-native-1.4.png)
- [webkit-native-0.5.png](images/webkit-native-0.5.png)
- [webkit-native-0.6.png](images/webkit-native-0.6.png)
- [webkit-native-0.7.png](images/webkit-native-0.7.png)
- [webkit-native-0.8.png](images/webkit-native-0.8.png)
- [webkit-native-1.4.png](images/webkit-native-1.4.png)
- [firefox-paint-control-0.6.png](images/firefox-paint-control-0.6.png)
- [firefox-paint-control-0.7.png](images/firefox-paint-control-0.7.png)
- [firefox-paint-control-0.8.png](images/firefox-paint-control-0.8.png)
- [firefox-paint-control-0.9.png](images/firefox-paint-control-0.9.png)
- [firefox-paint-control-1.0.png](images/firefox-paint-control-1.0.png)
- [firefox-paint-control-1.3.png](images/firefox-paint-control-1.3.png)
- [firefox-paint-control-1.4.png](images/firefox-paint-control-1.4.png)
- [firefox-paint-control-1.8.png](images/firefox-paint-control-1.8.png)
- [firefox-native-1.7.png](images/firefox-native-1.7.png)
- [webkit-native-1.7.png](images/webkit-native-1.7.png)
- [chromium-storybook.png](images/chromium-storybook.png)
- [firefox-storybook.png](images/firefox-storybook.png)
- [webkit-storybook.png](images/webkit-storybook.png)
- [firefox-sizing.png](images/firefox-sizing.png)
- [chromium-hidden-confirmation.png](images/chromium-hidden-confirmation.png)
- [chromium-touch-constraints.png](images/chromium-touch-constraints.png)

## Accessible references and publication curation

- Official MD3 [Card specs](https://m3.material.io/components/cards/specs), [guidelines](https://m3.material.io/components/cards/guidelines), [accessibility](https://m3.material.io/components/cards/accessibility): exact pages loaded in Chromium with HTTP 200; access timestamps in source-access-control.json. No website revision or Figma parity claimed.
- HTML Living Standard: [img](https://html.spec.whatwg.org/multipage/embedded-content.html#the-img-element), [hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), [dimension rendering](https://html.spec.whatwg.org/multipage/rendering.html#attributes-for-embedded-content-and-images), updated 2026-11-27; accessed 2026-11-29.
- [CSS Images 3 object-fit](https://www.w3.org/TR/css-images-3/#the-object-fit), 2023-12-18 CRD; [WAI alt decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/), accessed 2026-11-29.
- Public design/types/exports and required workflow at audited HEAD. Component implementation and existing tests read only after discovery. AndroidX numerical Card surface tokens are not required for native image semantics; no inherited token claims are made.
- **Local-only, do not publish:** source-local/ contains wholesale official reference bodies. Public-safe source-access-control.json contains access metadata and short paraphrases. Own harnesses, assets, raw diagnostics and screenshots may be curated by the parent. This session uploaded no assets.
