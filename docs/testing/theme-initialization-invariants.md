# Theme initialization: initial invariant inventory

Recorded 2026-12-05 before implementation and before executing the new checks. Scope:
`fix/color-scheme-initialization`, based on `5c3cf21`; independent CSS-contract work is not included.
The reported Flaut defect and existing ThemeProvider implementation are known. This is not a blind
review, and existing screenshots, tests or implementation choices are not the correctness oracle.

## Sources and discovery bases

| Basis                  | Source and requirement                                                                                                                                                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Official specification | [CSS Color Adjustment](https://www.w3.org/TR/css-color-adjust-1/#color-scheme-prop) defines inherited `color-scheme`; [CSS Color 5](https://www.w3.org/TR/css-color-5/#light-dark) selects colors from that scheme. Existing investigation accessed these references on 2026-12-05. No Figma parity claim applies.        |
| Component purpose      | Preserve a saved light/dark choice before displaying a server-rendered application, without waiting for hydration or making presentation a client component.                                                                                                                                                              |
| Public contract        | User request and [theming](../theming.md): existing default `system`, explicit light/dark and nested themes remain supported; new `inherit` follows its parent. The optional bootstrap owns only the document's preference attribute and native scheme, not theme token generation.                                       |
| Spatial relationships  | Initialization must not add a layout box, hide content, move existing content or change the geometry of nested scopes.                                                                                                                                                                                                    |
| Expected interactions  | A consumer switch updates document scheme and storage; mounting its controller reads the initialized document and must not temporarily replace it with `system`. System mode follows OS changes without a media-query subscription.                                                                                       |
| General quality        | Failure to access storage, invalid saved values, script delimiters in configuration and CSP nonce use must preserve usable server content; input must not become executable markup. [MUI's bootstrap recipe](https://mui.com/material-ui/react-init-color-scheme-script/) is prior art, not an implementation dependency. |

Anatomy: one optional parser-executed inline script in the root layout, the document element,
one server-rendered inheriting ThemeProvider, independent nested scopes, and a consumer-owned
client switch. The script restores preference; CSS resolves colors; the switch owns user events.
Allowed variations include different palettes, viewports, directions, or independent nested system
themes. They must not be mistaken for failures to inherit the document's explicit preference.

## Invariants

| ID      | Categories                      | Preconditions and expected result                                                                                                                                                                                                                                                          | Method and evidence                                                                                                                                                                                |
| ------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TPI-001 | visual, state, integration      | Saved light with dark OS, or saved dark with light OS: the first rendered scope uses the saved scheme before React chunks are allowed to load. No intermediate opposite-scheme frame after the scope first exists. None identified exceptions while the bootstrap is permitted to execute. | Production browser route with framework scripts gated; pre-paint rAF/MutationObserver samples of document mode and resolved scope background, followed by release of hydration and console checks. |
| TPI-002 | state, integration              | Missing, invalid or inaccessible storage selects configured default; `system` remains live OS-following, with no bootstrap matchMedia listener. Entirely disabled JavaScript cannot read localStorage and intentionally uses server/system fallback.                                       | VM cases, blocked storage in browser, live emulated media changes, JavaScript-disabled production route.                                                                                           |
| TPI-003 | integration, visual             | An inheriting scope follows its nearest ancestor, but nested explicit light/dark/system scopes retain their independent semantics. Existing omitted colorScheme still means system.                                                                                                        | Nested production fixture in both OS schemes; SSR/type and computed-style checks.                                                                                                                  |
| TPI-004 | state, interaction, integration | Consumer controller mounts without overwriting bootstrap mode; user pointer/keyboard changes update document, saved mode and appearance consistently, including reload. Storage write failure leaves the chosen DOM appearance usable.                                                     | Real controls after hydration, attribute-change history and reload; unavailable-storage case.                                                                                                      |
| TPI-005 | integration, state              | Bootstrap is SSR/RSC-importable without hooks, context, browser APIs at module evaluation, CSS insertion or token generator imports; streamed content inherits the same document choice.                                                                                                   | Package graph/native react-server import assertions, production server HTML ordering and delayed Suspense content.                                                                                 |
| TPI-006 | integration, visual             | Nonce is forwarded unchanged; hostile storageKey characters cannot terminate the script or create another element; the configured script works when CSP requires its nonce.                                                                                                                | Static HTML/VM serialization checks and a production-response CSP test with hydration blocked.                                                                                                     |
| TPI-007 | geometry, layout, motion        | Script adds no visual/layout box and introduces no animation or artificial delay. Toggling scheme retains control and scope bounding boxes within 0.5 CSS px numerical tolerance. Reduced motion does not change initialization.                                                           | SSR DOM inspection, before/after rectangles and viewed browser evidence. Color interpolation is not required or forbidden for unrelated consumer animations.                                       |

Boundary/exploratory cases: invalid stored `inherit`/script text; denied storage getter; nested `system`
under a fixed document scheme; custom storage key containing a closing-script delimiter; reload after
switching with storage writes denied. Accessibility and RTL are preserved native consumer controls;
the bootstrap itself has no interactive semantics. Physical touch and full catalog visual parity
are outside this change and remain UNVERIFIED.

## Execution

Not started. Results and any post-observation inventory amendments are recorded in a separate
verification report; this dated initial inventory is retained unchanged.

## Subsequent verification

The [verification record](theme-initialization-verification.md) covers the initial failures,
the change in CSS ownership, the results for TPI-001 through TPI-007, and the nonce follow-up.
