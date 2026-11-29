
## Amendment PI-13 — post-observation lead, pre-case contract

Parent reported a cross-owner LoadingIndicator percentage-size issue at 2026-11-29. This is exposure to another component's result, not evidence that ProgressIndicator fails. Independently reviewed ProgressIndicator's accepted CSSProperties['width'] size and public "circular diameter" wording: the allocated circular root must have equal width/height when a supported width resolves (numeric px and percentage). A percentage width should resolve against parent inline width, retaining the circular aspect in a rectangular definite parent. Counterexample considered: caller separately overrides style.blockSize or SVG preserveAspectRatio; those intentional overrides are exempt, absent from this case. CSS percentage width versus height have different containing-block bases, so assigning the same token to both axes is not sufficient evidence of a diameter. Verify actual root/SVG/paint at50% inside300x120 and300x300 against150px control, bothflat/wavy; ±0.5CSSpx. Category geometry/layout/API/integration. Compare equivalent CSS width+aspect-ratio intrinsic control. Exact savedAt recorded below mechanically before execution. No assumption of product failure yet.

Saved: 2026-11-29T19:35:21.577Z

## PI-08/09 recorder/oracle correction — after observation

Original normal records are adequate and retained, but motion-check.ts post-record center analysis has a variable-shadow ReferenceError (motion-command.log); reduced checks therefore moved to complete-check.ts. The standalone shape recorder remained armed during asynchronous JSON writing; its extra trailing samples can have teardown gaps and cannot share the main recorder's cadence claim. Reanalysis trims extra poses to the primary recorder's actual start/end time and uses primary SVG rectangle/transform samples for carrier direction. No numeric criterion changes.

The original additional reset assertion required the first rAF sample AFTER a loop reset to still have head<=0.5px. That is an invalid discrete sampling oracle: a pass can reset offscreen then move into the leading edge before the next frame. Preserve the flagged samples in motion-results.json/motion-reanalysis.json. Correct discriminator: tail decrease is a reset only when previous pass tail>=width (offscreen exit), next tail<0 at the leading side; within all visible non-reset pairs both tail/head must be nondecreasing. This leaves the original spatial/reset contract intact; exact reset instant remains between samples. Compare public2100ms monotonic choreography and native frames; no sub-frame assertion. Reanalysis records raw interval observations and no component bug follows from the invalid oracle alone.

## PI-14 — post-observation WebKit wavy linear investigation

WebKit27.2 screenshots AND screenshot-free native video show appearance=wavy linear mid-progress/unknown as a solid taller rectangle. Circular flat fallback is separately allowed by public CSS-d-support contract. Public wavy-linear promise does not name a flat fallback; expected active artwork has periodic non-flat wave and no tall solid slab at40% or unknown, for4/8px thickness. Categories visual/motion/browserintegration. Compare same data-SVG CSSmask on nativeSVGrect versus HTMLdiv, plus SVG-native mask control; inspect computed mask support and actual paint in fresh immutable diagnostic document. If native CSS-SVG masks are unsupported, identify underlying engine limitation and recommend product-compatible mask/fallback; do not attribute circular fallback as a defect. Source public design doc wavylinear + MD3 shape options; no exact pixel parity. This is a new diagnostic after observed appearance, not a blind invariant.

Correction/newcase saved: 2026-11-29T19:40:35.441Z

## PI-06 native focus clarification — after observed click behavior

Original inventory's "cannot mutate focus" wording was too broad for ordinary spans: a pointer click outside an input can blur that input. Added equivalent bare nonfocusable span control in last-controls.mjs; all three engines move activeElement to BODY for BOTH native span and ProgressIndicator; progress remains40. Correct criterion: ProgressIndicator does not focus itself or introduce a tabstop; ordinary native pointer blur is allowed. The original observation remains in cross-browser-results.json and the corrected control in last-controls-results.json. No component defect follows from native blur. Same run verifies reduced known80 renders256/320px with zero running animations, and reduced nested progress exposes80 with zero running animations. Immediate post-close DOM counts are retained (Chromium/WebKit1,Firefox0): exiting overlay content retention is allowed and count is not a ProgressIndicator focus/close oracle; no immediate-unmount claim is made.

## Source media access artifacts

Reference startup caption is a static illustration, not a video. First source screenshot was blank before lazy media populated. Explicit scroll+wait exposed its official CDN URL, then direct HTTPS returned a readable1352×620 PNG retained source-local/md3-startup-reference.png and viewed. The download's final metadata write initially used Fetch Response.status as a function and threw AFTER image writing; that diagnostic error is unrelated to source availability or component behavior. Initial blank/metadata artifacts retained; no blank screenshot is a conformance oracle.

Saved clarifications: 2026-11-29T19:47:41.777Z
