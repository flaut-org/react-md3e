# Chip inventory amendment v2 — before first library UI observation

Saved at 2026-11-29T21:34:00.571Z

Trigger: parent requested exact official Chip accessibility consultation. Chromium loaded
https://m3.material.io/components/chips/accessibility HTTP200 at2026-11-29T21:32:16.285Z.
No library UI has yet been observed. Immutable v1 retained.

- C04: this additional official source confirms48×48 CSS-pixel best-practice targets and advises
  against reducing them by default. Compact-target adaptation is assessed as a fidelity conflict;
  it is not explained by density opt-in in the public Chip contract.
- C05/C07: official Chip keyboard table confirms Tab entry, Enter/Space activate/select, input
  Delete/Backspace remove, arrows group navigation. Separate accessible labels are required for
  additional actions; chip name is its visible label. Remove-only input may have a single focusable
  action covering its entire chip; compound input has two distinct actions. C07 tests will inspect
  focusable-action coverage as well as names and exact events.
- C05: official chip-specific label contrast threshold is3:1, but WCAG ordinary14px text AA is4.5:1;
  record any source conflict explicitly. Axe plus manual sampled colors can verify tested states;
  complete all-state contrast remains UNVERIFIED if no measured evidence.

No original failure or observed behavior prompted this amendment. Affected checks run againstv2.
