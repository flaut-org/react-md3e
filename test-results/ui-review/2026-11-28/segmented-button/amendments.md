# Inventory amendments (initial preserved)

2026-11-29T18:49:28.503Z: Discovery after observation. SB-10 primary-category typo corrected to interaction, related visual/integration; accessibility is a checklist category, not an eighth discovery category. No behavioral criterion changes.

2026-11-29T18:49:28.503Z: v1 empty-composition check failed in all3 engines because the diagnostic Group helper used children||segments(), replacing false/empty children with defaults. Preserve raw-audit.json and harness-v1.tsx. v2 changes only diagnostic fallback to property-existence check, before affected empty rerun. No product change.

2026-11-29T18:49:28.503Z: v1 pointer-first Tab re-entry expected Day after a real click on Week; actual Week. Public contract promises initial first-enabled entry, while roving focus and pointer entry legitimately retain active item. Initial SB-02 itself required one composite tab stop, not a forced reset after prior pointer use. Preserve the mismatch; targeted fresh pointer click then immediate Tab and Shift+Tab will test exit without prior keyboard initialization, and re-entry may return last active enabled control. No relaxation of one-tab-stop requirement.

2026-11-29T18:49:28.503Z: axe main reported only red-on-white native forced-color probes (3.99:1) authored in the diagnostic fixture, not component nodes. v2 uses maroon probes and retains same forced-auto/none discriminator; rerun complete axe for product claims.

2026-11-29T18:52:41.436Z: v2 maroon fixture correction changed only the first forced-color probe; second remained red, so remaining axe finding is still diagnostic-only. v3 applies both. v2 hitTop probes were offviewport after clicking the lower clear/restore controls (root y negative); retain evidence and rerun with scroll top+inviewport assertions. No geometry threshold changes. WebKit pointer-origin Shift+Tab was observed without confirming actual pointer focus; compare bare native button and explicit actual focus. Dialog closing activeElement was sampled after fixed500ms; compare actual removal+focused opener with/without groups before attribution.
