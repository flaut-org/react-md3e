import {writeFile,appendFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';
const savedAt=new Date().toISOString();
const inventory=`# Switch bounded native uncontrolled form-reset discovery addendum

Mechanically saved before this follow-up UI observation: ${savedAt}. Original initial-inventory.md is preserved. Original audit completed; parent now requests only native uncontrolled reset closure. Exposure: parent reports a native-reset mismatch in Radio/RadioGroup and Checkbox. No other component results or code were read and no Switch outcome is inferred.

## Sources and criteria

Public SwitchProps explicitly accepts defaultChecked:boolean, name, value, form, inputRef and native form participation. docs/components/switch.md at audited HEAD says initial uncontrolled boolean and native checkbox submission, but explicitly directs applications to remount uncontrolled controls to restore initial state. Original SW-08 therefore tested app reset/remount only, never native uncontrolled reset. This addendum must not retrospectively expand that PASS.

Fresh official web sources read 2026-11-29: HTML Living Standard updated2026-11-27, https://html.spec.whatwg.org/multipage/input.html#the-input-element and https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form; React19.3 https://react.dev/reference/react-dom/components/input describes defaultChecked as initial uncontrolled checkbox/radio value. Prior accessible MD3 switch purpose/specs/keyboard sources remain unchanged; native browser reset is a web integration contract rather than an Android design prescription. No Figma or new motion/spec parity claim.

All six bases: official HTML native reset/checkbox checkedness + existing MD3 binary purpose; immediate setting purpose; accepted public uncontrolled/defaultChecked/form API and explicit remount limitation; visible handle/track versus native input/ARIA/FormData spatial/state representation; real toggle then reset-button/form.reset interactions; general honest state/accessibility/form consistency. Geometry/layout/motion/visual remain the existing SW-01/02/03/04 contracts (only settled reset poses checked, no new transition approval); state/interaction/integration add SW-13 below.

### SW-13 — integration (state, visual, interaction), derived consistency with explicit scope limitation

Preconditions: built public Switch uncontrolled with explicit defaultChecked=false and true; ordinary native form, no checked prop, app onReset state update/remount or form library; equivalent bare React native checkbox controls with the same defaults; real user toggles once, then native reset via actual type=reset button or form.reset(). Fresh page for each method.

Expected decision criteria: record native/defaultChecked, visible checked styling/thumb endpoint, role=switch aria-checked, FormData, callbacks and reset events after initial/toggle/settled reset. Representations must not silently disagree about the same binary setting/submitted value. Bare native controls reset defaults. No onChange/input/change event is required on reset; controlled state remains consumer-owned and is excluded. The explicit app-remount policy means automatic uncontrolled restoration is not claimed as an existing feature; if native input/data restore while proxy stays edited, classify the demonstrated gap as a documented missing native-reset integration capability, rather than pretending original SW-08 guaranteed restoration or treating another component's result as evidence.

Exceptions/counterexamples: canceled reset may preserve edits; controlled inputs are application-owned; application onReset+remount is a valid supported workaround (already verified). Neither a deliberate absence of reset callbacks nor using initial-only defaultChecked itself is a defect. Native input/data versus visible/ARIA divergence is the user-impact rationale for a backlog item even where restoration requires the documented workaround. If all representations reset together, bounded SW-13 PASS; if no reset occurs consistently, report documented limitation with narrow observed outcome; unresolved attribution remains UNVERIFIED.

Method/evidence adequacy: one immutable fresh harness version, real mouse toggles and reset button, actual DOM form.reset, 3 installed engines with versions, exact boolean/data/callback counts, settled 650ms (existing350ms finite spring) plus native task/rAF completion. Thumb center measured from actual bounding rectangles; existing0.5CSSpx geometry precision only, no fresh motion inference or thresholds fitted to output. Initial/toggled/reset screenshots captured and actually viewed if outcome has visual divergence. Save mechanical execution time and all raw observations at native-form-reset-control.json. No fieldset or broad reruns.
`;
await writeFile(base+'/native-form-reset-inventory.md',inventory);
await appendFile(base+'/report.md',`\n\n## Native uncontrolled reset follow-up — pre-observation contract\n\nMechanically recorded ${savedAt}. Parent exposed analogous Radio/Checkbox reset results after the original Switch audit. No Switch behavior inferred. Preserved original inventory; bounded SW-13 derivation, source conflict (explicit app remount policy), exceptions and decision criteria are in [native-form-reset-inventory.md](native-form-reset-inventory.md). Original SW-08 app reset/remount evidence does not establish native uncontrolled reset. Follow-up results pending.\n`);
console.log(savedAt);
