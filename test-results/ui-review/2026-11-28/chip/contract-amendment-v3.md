# Chip inventory amendment v3 — after observation

Saved at 2026-11-29T21:42:31.535Z

Trigger: report/source review found that initial C05 overgeneralized the filter check cue to input
selection. Preserve initial C05 text. Public chip.types.ts only admits selectedIcon on filters, and
docs/components/chip.md says filter selection replaces the leading icon with a check. The official
Chip specs list leading/trailing input anatomy and selected color roles without mandating a check.
There is no independently supported oracle requiring a check glyph on selectable input tokens.

Correction: C05a requires a non-color check cue for selected filters; C05b requires aria-pressed to
track selection on interactive selectable inputs and retains documented input shape/color behavior.
The original broad non-color-input assertion remains UNVERIFIED as an unsupported oracle, rather
than passing the observed implementation. Affected selectable-input real Space/Enter and manual
name/state checks will rerun in each engine against C05b; no numerical criteria were relaxed.

Recorder correction: motion-v2 used stable-waiting locator clicks for an intended70ms interruption;
the native compact control v3 instead uses direct mouse input and records15 active native animations
before interruption in all normal runs, zero in reduced-motion runs. This is evidence-method repair,
not a component exception. Original records/violations and cadence failures remain retained. Target
grid v1 merged neighboring controls of the same kind; v2 requires the same owning chip and probes2px
inside/outside boundaries. Original raw evidence remains retained.
