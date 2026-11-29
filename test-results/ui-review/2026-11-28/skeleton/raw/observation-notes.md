# Observations and discriminating follow-up

Initial UI run 2026-11-28T21:29:26.688Z to21:29:49.446Z, initial inventory file saved
at21:26:02Z (filesystem stat is Kyiv23:26:02; initial document rounded its drafting time to21:25).
Inventory is preserved unchanged. No expectation thresholds/exceptions changed after observation.

- SK-A01 / SK-02: direct text is visibly painted; wrapped text/controls are hidden. All engines.
  Competing explanations: intended text content vs CSS selector skipping text nodes vs fixture style.
  Follow-up uses identical direct/wrapped text and a natural multiline block in a new immutable v2
  module, without consumer Skeleton CSS overrides. Public docs explicitly say children are hidden.
- SK-A02 / SK-07: hidden=true Skeleton retains160x40 painted box; bare hidden span has no rect.
  Competing explanations: deliberate consumer display override vs default library display cascade.
  Follow-up uses equal native sizing and no explicit Skeleton display, plus source cascade review.
- SK-A03 / SK-03: WebKit initial Tab sequence skips even external native buttons. Could reflect
  native macOS keyboard policy, browser behavior, or interaction fault. Follow-up adds ordinary
  external text inputs before/after the hidden input subtree and tests Tab/Shift+Tab/Alt+Tab.
  Initial sequence alone does not establish a Skeleton keyboard defect or full keyboard PASS.
- Normal and reduced paired rectangle recordings were complete with max gaps below100ms and
  no spatial violations in all engines. Native Chromium screenshots viewed show actual moving
  wave bands and changing pulse paint; other engines' images pending visual review.
- Existing Skeleton tests exercise element children, dimensions, aria-hidden/inert, no-JS,
  reduced motion and outline CSS. They do not exercise direct text-node hiding or native hidden.

v2 adds discriminating controls and a native constrained modal integration case, plus normal-mode
replacement stress omitted by v1's reduced-only loop. These refine evidence within v1 SK-02,
SK-03, SK-07 and SK-08; no new correctness criterion is fitted to the observed implementation.
