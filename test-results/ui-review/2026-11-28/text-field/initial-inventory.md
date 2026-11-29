# TextField independent UI Invariant Discovery v1

Saved: 2026-11-28T19:28:00Z, before first UI check. Reviewer: /root/qa_text_field.
Worktree: 7d51532e4ab8785c9ccca063079a47de7272f435; audit-only diagnostic changes in other agent directories.
Scope: TextField filled/outlined, native input/textarea and slots, public form/state/ARIA/ref contract.
No component implementation, test results, screenshots or traces observed yet. Public documentation
and parent task expose claims about resting-label clipping; those are contract input, not verification.

## Six discovery bases

| Basis | Sources/expectations and gaps |
| --- | --- |
| Official specification | https://m3.material.io/components/text-fields/specs fetched 2026-11-28: JS-only, inaccessible content. https://developer.android.com/develop/ui/compose/text/user-input accessed: Material filled/outlined input purpose and single-line horizontal/multiline vertical scrolling; Android platform, not a web DOM prescription. Pinned OutlinedTextFieldTokens.kt at 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e fetch failed; no independent pixel-parity claim. |
| Purpose | Enter, read and submit text while field name, value, validation and controls remain perceivable and usable. |
| Public contract | docs/components/text-field.md and text-field.types.ts read before observation. Native input attrs and controlled/uncontrolled/reset, label/helper association, 56px minimum, 280px constrained default, fullWidth, slots/ref, focus-only floating, disabled/readOnly distinction; documented absent counter/select/autosizing. |
| Spatial | Root contains input/adornments; label avoids end actions at rest and input text when floating; helper below control; textarea growth may resize parent. |
| Interactions | Typing, Tab, Shift+Tab, label click, end action focus, form submit/reset, readOnly/disabled, textarea input/resize, touch and interrupted focus. |
| General quality | WCAG 2.2 reflow https://www.w3.org/WAI/WCAG22/Understanding/reflow.html accessed: no loss at equivalent 320px; WCAG labels/name, keyboard operability and readable contrast derived. Long labels may truncate per public contract but accessible names remain intact. |

Anatomy: root > input-container (leading adornment, native control, floating label, outline/notch,
end adornment), helper. Value state owned by consumer or native input; focus/native placeholder/autofill
drive labels. Variants share semantics. Input types and textarea vary allowed behavior. No popup owned.
Journeys: enter+submit, inspect invalid/error, clear+blur, reset, manipulate end action, repeat focus,
narrow RTL form inside Dialog. Boundaries: 160/280px parent, 320px viewport, long word/helper, 200% text,
multiline, zero/number/defaultValue, empty placeholder, slot overrides, controlled refusal to update.
Counterexamples: textfield long values may horizontally scroll; labels may ellipsize; user-resized
textarea legitimately grows; browser native number/date controls have platform-specific affordances;
forced shrink=false may intentionally overlap a nonempty value and is not judged as automatic state.

## Invariants and predeclared decision criteria

All IDs are local; explicit means public contract, derived means purpose/web usability. Numeric
geometry tolerances are 1 CSS px for browser subpixel rounding; no endpoint fitting. Motion sampling
requires >=2 paired samples, no truncation and max gap <=100ms (diagnostic screen refresh allowance);
actual intermediate poses required to claim transition interpolation, and native frames viewed.

| ID / category | Preconditions | Expected / exceptions | Source / method / adequacy |
| --- | --- | --- | --- |
| TF-01 geometry | Default single-line normal font; both variants | Container >=56px, default width <=280px and <= parent; fullWidth fills parent within 1px. Parent narrower than insets+actions is a hypothesis needing usable fallback, not arbitrary strict width. | Explicit public doc; DOM rectangles, images; only tested variants PASS. |
| TF-02 layout | Automatic shrink; long label; >=160px parent; leading icon/end action(s), LTR/RTL and larger text | Resting label paint does not cover actionable end control; floating label avoids entered text and outline cuts; helper may wrap and parent may grow, no viewport horizontal scrolling at 320px from ordinary prose. Label truncation allowed, accessible name intact. | Explicit label rule + derived reflow; rectangles/range/paint hit tests and images. Geometric box overlap alone not proof of painted overlap. |
| TF-03 motion | Focus/blur empty field then typing, repeated/interrupted focus; normal/reduced | Root/control bounds remain stable within 1px; label transitions may translate/scale/overshoot but do not obscure end action or settled typed text. Leading-icon floating offset allowed by contract. Reduce removes nonessential label transition. | Explicit public doc + derived spatial usability; arm recordMotion before real focus; shared spatial containment/control stability; screenshots during action and actual label rectangles/animations; inadequate cadence UNVERIFIED. |
| TF-04 visual | Filled/outlined idle/focus/error/disabled; light/dark/forced-colors | Focus/error readable distinct indicators; outlined notch accommodates floating label; filled bottom corners square. No Figma exact match claim. | Explicit public doc; viewed images, computed styles, axe. Color token alone insufficient for contrast. |
| TF-05 state | Controlled refusing updates, uncontrolled default, form reset, readOnly/disabled|required | Controlled prop determines value; uncontrolled edits/reset restore default; disabled forbids edits/omits submission, readOnly includes value; required native validity; error sets aria-invalid. Input type constraints honored. | Explicit native behavior/public doc; real input, FormData and validity, event log; consumer owns controlled onReset. |
| TF-06 interaction | Labels/helper/explicit aria props; typing, Tab and end button focus | Label gives accessible name and click focus; helper aria-describedby; end button focus alone must not float empty label or input focus outline; events count one per native edit and no disabled action. | Explicit contract; ARIA DOM/name, keyboard/pointer/touch and event log. Physical AT/IME not claimed. |
| TF-07 integration | InputProps, inputProps + slotProps, refs; textarea; nested Dialog; RTL scope; production HTML | Native attrs route to actual control and htmlInput overrides inputProps; refs point to documented root/control; textarea accepts newlines and form value; nearest theme+direction survive; SSR associations present before JS, no hydration errors. | Explicit contract; standalone built consumer, real browser, prod /fields HTML/console. RSC graph inspection is separate; do not infer RSC from browser. |
| TF-08 layout | Multiline rows=3, long content, user resize, constrained parent | Rows gives fixed initial lines; internal vertical scrolling and vertical resize remain usable; root follows resize and helper stays below. Autosizing/minRows/maxRows not presently promised. | Explicit contract + Android differentiation; rectangles/images and user drag; manual native resize may vary by OS. |
| TF-09 integration | Firefox/WebKit/Chromium same public consumer | Core edit/reset/ARIA/native validity and native label readability usable in each engine; exact platform control appearance exempt. | Derived browser operability; actual engine launches/version and scope. Browser absence remains UNVERIFIED. |

All seven categories applicable (geometry TF01/02, layout TF02/08, motion TF03, visual TF04, state TF05,
interaction TF06, integration TF07/09). Browser/OS, axis, themes and input forms recorded per run.
Planned matrices: 3 engines × normal/reduced focus, form baseline; Chromium expanded visual light/dark,
320px/160px/RTL/large-text/forced-colors, native input types, textarea, Dialog, touch. Exact Figma
parity, physical touch/AT/IME, browser autofill credentials/password-manager behavior remain UNVERIFIED
unless evidence subsequently added. Missing counters/select/autosizing are proposals rather than defects.

First UI check date/time: recorded in execution report, never retroactively inserted here.
