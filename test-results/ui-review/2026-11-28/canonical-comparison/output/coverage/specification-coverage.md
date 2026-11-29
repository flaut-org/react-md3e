# Specification coverage

Only this invocation and registered requirements; not the complete component catalog or code coverage.
Projects: chromium-light, chromium-dark-compact.

Functional Coverage: 1/2 (50%).
Behavioral Coverage: 3/5 (60%).

| Requirement | Category | Status | Evidence |
| --- | --- | --- | --- |
| DP-001 | functional | PASS | chromium-light: [DP-001] section entry selects and advances each section without separators |
| DP-002 | behavioral | PASS | chromium-light: [DP-002] icon does not transiently focus input or move its label |
| DP-003 | motion | PASS | chromium-light: [DP-003] year/day height is stable on intermediate native animation frames |
| DP-004 | integration | PASS | chromium-light: [DP-004] nested dialog calendar stays visible and clickable without grid scrollbars |
| DP-005 | visual | PASS | chromium-light: [DP-005] range preview dashes across adjacent days and fractional cell widths; chromium-dark-compact: [DP-005] range preview dashes across adjacent days and fractional cell widths |
| DP-006 | responsive | PASS | chromium-light: [DP-006] overlay near top-left survives constraints and viewport resize; chromium-light: [DP-006] overlay near top-right survives constraints and viewport resize; chromium-light: [DP-006] overlay near bottom-left survives constraints and viewport resize; chromium-light: [DP-006] overlay near bottom-right survives constraints and viewport resize |
| DP-007 | behavioral | PASS | chromium-light: [DP-007] keyboard, rapid reopen and accessible modal content |
| DP-008 | theme | PASS | chromium-light: [DP-008] date entry, focus and calendar themes; chromium-dark-compact: [DP-008] date entry, focus and calendar themes |
| DP-009 | rtl | PASS | chromium-light: [DP-009] RTL, localized long label and enlarged font remain operable |
| DP-010 | integration | PASS | chromium-light: [DP-010] scroll parent and nested popovers support dynamic content and dismissal |
| DP-011 | touch | UNVERIFIED |  |
| DP-012 | visual | UNVERIFIED |  |
| DP-013 | ssr-hydration | UNVERIFIED |  |
| DP-014 | theme | PASS | chromium-light: [DP-014] RTL localized calendar in forest theme; chromium-dark-compact: [DP-014] RTL localized calendar in forest theme |
| DP-015 | functional | UNVERIFIED |  |
| LIB-001 | rsc | UNVERIFIED |  |
| BTN-001 | visual | PASS | chromium-light: [BTN-001] default, disabled, hover and keyboard focus states; chromium-dark-compact: [BTN-001] default, disabled, hover and keyboard focus states |
| DP-016 | behavioral | PASS | chromium-light: [DP-016] rapid toggles interrupt entry motion without stale state |
| TF-001 | layout | PASS | chromium-light: [TF-001] long resting label reserves trailing icon space in LTR and RTL |
| AC-001 | integration | PASS | chromium-light: [AC-001] multiple autocomplete keeps wrapping tags and its floating label |
| DP-017 | accessibility | PASS | chromium-light: [DP-017] settled modal content passes the automated accessibility scan |
| ND-001 | motion | FAIL | chromium-light: [ND-001] drawer entry and exit remain attached to the viewport edge |
| ND-002 | behavioral | FAIL | chromium-light: [ND-002] interrupted drawer motion preserves edge constraints and focus |
| NR-001 | motion | UNVERIFIED |  |
| RIP-001 | behavioral | UNVERIFIED |  |
| RIP-002 | motion | UNVERIFIED |  |

Visual snapshot equality does not establish Material/Figma parity or independent visual approval.
