# Retained diagnostic / oracle failures

- run-audit-v1 keyboard: all engines initially stopped on aria-expanded null vs true after keyboard-open. Pinned Base UI1.9.0 intentionally omits expanded on macOS keyboard entry for VoiceOver announcement compatibility. This does not prove AT correctness. Original results/screens retained; subsequent keyboard-rest scenarios exercised remaining paths.
- run-audit-v1 pointer-tab-disabled: failed Shift+Tab expectation rootclosed; reproduced both inputs/allengines and Storybook; this remains confirmed specification deviation.
- run-audit-v1 preventOpen keyboard: event already defaultPrevented at callback; initial oracle did not satisfy public newly-prevented precondition. Hover unprevented/sameevent test independently confirmed a different cancellation defect.
- run-audit-v1 / investigate-v1 lateHost: locator waited for zero-size empty host visibility and timed out. Corrected to state:attached + actual host ref; no original timeout attributed to component.
- run-audit-v1 touch: Playwright locator.tap waits for aria-disabled target enabled and timed out. Corrected to actual coordinate touchscreen.tap; no original timeout attributed to component.
- motion-v1 rapid normal reopen: finalchildfalse because untargeted ArrowRight arrived before exit focus restoration. Preserved JSON/video; target-specific real-key control v2 reopens and satisfies retained spatial contract. No native clock fixture used.
- contact composition initial Python failed ModuleNotFoundError:PIL. Installed sharp successfully produced contacts without installing dependencies.
- final-ax-control.mjs initial setup failed `Please use browser.newContext()` because browser.newPage convenience context prevents axe's sibling-page analysis. Reran final-ax-control-v2.mjs with explicit context, preserved script and setup failure here. No rules disabled.

- ffmpeg metadata-only -i probes intentionally had no output destination and printed its corresponding message; every actual native-frame seek completed with exit0.
