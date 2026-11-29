# Canonical Linux NavigationDrawer failure triage

Review recorded mechanically: 2026-11-29T23:03:22.798Z. Scope saved before retained-result inspection: canonical-followup-scope.md, 2026-11-29T22:56:12.761Z. Reuses immutable NDQ-06 and original 0.5px/100ms criteria. Parent disclosed the failures before this review; this is not blind discovery. Original source HEAD remains 7d51532e4ab8785c9ccca063079a47de7272f435.

**Classification: inadequate canonical recording; Linux motion UNVERIFIED. No new component geometry defect confirmed.** The two unchanged cadence assertions remain FAIL. Neither legal sampled rectangles nor native images convert the failed cadence to PASS. Existing independent host motion PASS remains limited to its original macOS/browser matrix.

Original canonical environment: Chromium 156.0.8078.80, Playwright 1.64.1, Linux x64, Node v26.13.1, chromium-light; parent ran pinned linux/amd64 Docker. Trace-embedded drawer test, Storybook fixture and motion/spatial utilities SHA-match the unchanged workspace files (trace-curated-v1.json). No new browser command, build, service, test run or baseline operation was performed by this follow-up. Parent's 30/32 suite total and unchanged 22 baseline hashes are disclosed parent evidence, not additional drawer image approval.

| Case | Frames / drawer+backdrop pairs | Sole >100ms gap | Sampled travel / interpolation | Original / additional spatial violations | Linux motion status |
| --- | --- | --- | --- | --- | --- |
| ND-001 | 46 / 42 | 1825→2078ms; 253ms | [-360, 0]px; 12 intermediate x poses | 0; 0 additional | UNVERIFIED |
| ND-002 | 94 / 82 | 1458→1709ms; 251ms | [-334, 0]px; 27 intermediate x poses | 0; 0 additional | UNVERIFIED |

For both cases, the gap begins with no drawer/backdrop and ends with a newly mounted drawer fully offscreen, opacity 1, and zero running animations; backdrop is full viewport with opacity 0. Ancestor scrollLeft/scrollTop remain zero. At the recorded poses, logical-start attachment/travel, top/bottom attachment and backdrop containment hold. Recordings are finite, monotonic and nontruncated, with sufficient original relationship sample counts. The missing first-mount interval still fails the original global cadence contract. Maximum gaps between samples containing the drawer in both endpoints are 72ms and 70ms; these are explanatory diagnostics, **not filtered replacement passes**. Original data has no nav/child target, so canonical child coupling is not established.

ND-001 only reached expressive LTR 1000×720 entry. Its failure stops execution before exit/remaining size, direction or scheme cases. ND-002 only reached expressive LTR 390×700 repeat 0: first entry interruption, close, reopen, close. Its failure stops remaining repeats/directions/schemes. They cannot inherit the other platforms' executed scopes.

## Anomaly and discriminating investigation

**NDQ-CA01 / NDQ-06, integration and motion: unresolved first-mount cadence anomaly.** Original analysis-v1.json reproduces 253ms and 251ms maxima with the unchanged shared analyzer and zero sampled geometry violations. Missing observations are an adequacy failure, not a verified edge-detachment event. No frame is removed or permitted an exception. The failed original assertions are retained in canonical output/error-context.md and parent log lines 4034 onward.

Competing explanations remain cold-mount/runtime initialization, trace/snapshot/video overhead, two-worker/emulation contention, clock-controller scheduling/observation, or a true first-use runtime performance problem in that environment. Source and trace controls narrow these explanations:

- ND-001 record arm is trace 41116.148–41126.385ms; initial click 41129.755–41434.496ms. Its first screenshot starts 41577.010ms. ND-002 initial click is 44215.447–44498.194ms, and its recording has no screenshot API. Therefore captureFrames' screenshots cannot be the common initiating cause.
- ND-002 second click takes 101.773ms and does not produce another >100ms recorder gap. This suggests first-mount specificity but does not identify component, clock or environment cost.
- The fixture actually calls clockSetFixedTime. Installed primary Playwright 1.64.1 code installs/resumes its clock controller; the API schedules requestAnimationFrame through clock.addTimer and wraps performance with real-time synchronization. A statement that this preserves *literal native callback identity* would be inaccurate. This implementation fact does **not** prove that it caused either missing interval; a Linux real-clock/native-recorder control would be required for that attribution. No clock operation was changed in this review.
- Original intermediate PNG and native/trace frames show offscreen-to-open poses attached to the start edge, plus the interrupted/returned opener states. A thin translated sheet with clipped text in the entry PNG is intended offscreen travel, not a detachment. Native video is fixed 800×576/25fps, with compact viewport scaled/letterboxed; exact event alignment is not inferred from its creation time or PTS. Trace JPEGs provide additional timestamped paint evidence but do not fill every absent rAF interval.

**Disposition:** inadequate recording with unresolved cause; affected Linux NDQ-06 claims UNVERIFIED, unchanged test cadence assertion FAIL. The current evidence does not justify a new geometry bug or blame the timing fixture/emulation exclusively. No bounded rerun was requested because this classification follows directly from retained evidence; it would not be appropriate to seek a green rerun merely to replace the original failure. Future causal investigation should compare native/real-clock observation under the same built story/environment and retain failed controls, without altering the 100ms contract.

## Images actually viewed

- test-results/ui-review/2026-11-28/canonical-comparison/output/src-components-navigation--40f26-tached-to-the-viewport-edge-chromium-light/expressive-ltr-1000-entry-0.png
- test-results/ui-review/2026-11-28/canonical-comparison/output/src-components-navigation--40f26-tached-to-the-viewport-edge-chromium-light/test-failed-1.png
- test-results/ui-review/2026-11-28/canonical-comparison/output/src-components-navigation--f590a--edge-constraints-and-focus-chromium-light/test-failed-1.png
- test-results/ui-review/2026-11-28/navigation-drawer/canonical-followup/ND-001-native-contact-v1.png
- test-results/ui-review/2026-11-28/navigation-drawer/canonical-followup/ND-002-native-contact-v1.png
- test-results/ui-review/2026-11-28/navigation-drawer/canonical-followup/ND-001-trace-contact.png
- test-results/ui-review/2026-11-28/navigation-drawer/canonical-followup/ND-002-trace-contact.png

The native and trace contacts contain unaltered decoded browser frames, scaled for a labelled sheet. The original videos/PNGs/trace archives were read only and remain in canonical-comparison/output. Individual component snapshots beyond those listed were not independently viewed or approved.

## Report/checklist qualification

This follow-up adds Linux scope to the original 15-row summary. Motion correctness is now UNVERIFIED across the combined audit scope: original host sub-scope PASS is preserved, canonical Linux sub-scope is UNVERIFIED. Browser compatibility retains existing FAIL and adds incomplete Linux motion coverage. Layout/behavior observations from these samples are narrow evidence only. Functional/visual/integration findings NDQ-F01/02 and the separate AT investigation NDQ-F03 are unchanged; findingsCount remains 3. No Issue, source/test/config/threshold/baseline edit, baseline approval or component fix was made.
