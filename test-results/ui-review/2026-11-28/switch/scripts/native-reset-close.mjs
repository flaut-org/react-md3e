import {readFile,writeFile,appendFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';
const data=JSON.parse(await readFile(base+'/native-form-reset-control.json','utf8'));
const summary=JSON.parse(await readFile(base+'/summary.json','utf8'));
const findings=JSON.parse(await readFile(base+'/findings.json','utf8'));
const closedAt=new Date().toISOString();
const viewed=[
 `${base}/images/native-reset-chromium-reset-button-initial.png`,
 `${base}/images/native-reset-chromium-reset-button-toggled.png`,
 `${base}/images/native-reset-chromium-reset-button-after-reset.png`,
 `${base}/images/native-reset-firefox-reset-button-after-reset.png`,
 `${base}/images/native-reset-webkit-reset-button-after-reset.png`,
];
data.reviewedAt=closedAt;
data.imagesViewed=viewed;
data.outcome='FAIL SW-13 derived state consistency: all 6 engine/reset-method cases restore native checked/FormData defaults while visible checked styling, thumb and aria-checked remain edited.';
data.disposition={classification:'Confirmed documented missing native-reset integration capability',severity:'medium',priority:'P2',findingId:'SW-FIND-04',documentationException:'docs/components/switch.md explicitly requires remounting uncontrolled controls to restore defaults; this is acknowledged, not relabeled as an existing automatic-restoration guarantee.',controlledScope:'Consumer-owned and excluded from this follow-up.',callbacks:'No additional onChange on reset in Switch or bare controls, as expected.',attribution:'Own fresh immutable built-public-package harness; explicit defaultChecked=false/true; no checked prop or application reset state/remount; native reset event not canceled; equivalent bare controls restore defaults.',noInferredFamilyBehavior:true};
await writeFile(base+'/native-form-reset-control.json',JSON.stringify(data,null,2));

const finding={
 id:'SW-FIND-04',component:'Switch',title:'Native uncontrolled reset leaves Switch appearance and ARIA out of sync with submitted data',category:'missing feature',severity:'medium',priority:'P2',confidence:'confirmed',
 description:'Native uncontrolled reset is a documented capability gap: the Switch docs require applications to remount uncontrolled controls to restore initial values. Independently, both a real reset button and form.reset() reset the hidden native inputs and FormData to defaultChecked, while visible checked styling/thumb position and aria-checked retain the edited values. This is a confirmed mismatch and backlog item, not a claim that the original docs promised automatic uncontrolled restoration. Applications using native reset can submit a setting opposite to the value shown and announced.',
 steps:['Render an ordinary form with one uncontrolled Switch defaultChecked={false}, another defaultChecked={true}, distinct names and values, and a native type=reset button. Do not pass checked or add app reset state/remount.','Render equivalent bare native checkbox controls with the same defaults as comparators.','Use real pointer clicks to toggle each Switch and bare checkbox once.','Click the native reset button, wait for finite transitions to settle, and inspect visible/ARIA state, inputRef.current.checked/defaultChecked and actual FormData.','Repeat on a fresh page using HTMLFormElement.reset().'],
 expected:'A native-reset integration should keep visible/ARIA state, native input and submitted value consistent; restoring uncontrolled initial defaults is the requested missing capability. Controlled reset remains application-owned, and native reset need not emit onChange. The currently documented remount workaround remains acknowledged.',
 actual:'Chromium, Firefox and WebKit, for reset button and form.reset(): false-default input resets to unchecked/omitted FormData but Switch stays visibly on with aria-checked=true/36px thumb center; true-default input resets to checked/submitted but Switch stays visibly off with aria-checked=false/16px thumb center. Bare controls restore default presentation and submission. Public Switch change count stays 2 before/after reset, as expected; one uncanceled reset event occurs. Both defaults fail consistency in all 6 cases.',
 environment:{...summary.environment,followUpStartedAt:data.startedAt,followUpFirstUiCheckAt:data.firstUiCheckAt,viewports:['900x700'],browsers:data.browsers},invariantIds:['SW-13'],
 sources:[{url:'docs/components/switch.md',note:'At audited HEAD: accepts defaultChecked/native form participation; explicitly documents app remount to restore uncontrolled defaults. Limitation retained in classification.'},{url:'https://html.spec.whatwg.org/multipage/input.html#the-input-element',note:'Input reset restores default checkedness; accessed 2026-11-29, Living Standard updated 2026-11-27.'},{url:'https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form',note:'Native form reset algorithm and cancelable reset event; accessed 2026-11-29.'},{url:'https://react.dev/reference/react-dom/components/input',note:'React 19.3 defaultChecked denotes initial uncontrolled checkbox/radio state; controlled reset is excluded.'}],
 evidence:[`${base}/native-form-reset-control.json`,`${base}/native-form-reset-inventory.md`,`${base}/native-form-reset-v1.tsx`,...viewed],
 rootCause:'The ordinary native reset restores the hidden input checkedness, while the uncontrolled Switch model/presentation does not reconcile from the native form reset. No application state reset/remount is supplied, matching the documented limitation.',
 suggestedSolution:'Add deliberate native uncontrolled form-reset integration so the model, native checkedness, ARIA, presentation and FormData agree after reset, while preserving canceled-reset and consumer-controlled-state semantics. Keep the current remount workaround documented until supported.',
 acceptanceCriteria:['Real reset-button and form.reset restore both false and true uncontrolled defaults consistently in visible/ARIA/native checked/FormData state.','No onChange callback is required or fabricated for native reset; canceled reset preserves edited state.','Controlled checked remains consumer-owned; app reset/remount behavior remains supported.'],
 regressionRecommendations:['Use explicit false/true defaults, real user edits, both native reset methods and equivalent bare checkboxes.','Assert native/defaultChecked, actual FormData, ARIA, selected markers, settled thumb endpoint and callback counts; app reset/remount tests alone do not cover native reset.'],affectedComponents:['Switch'],
};
if(!findings.some(x=>x.id===finding.id)){findings.push(finding);}
await writeFile(base+'/findings.json',JSON.stringify(findings,null,2));
summary.reportedAt=closedAt;
summary.findingsCount=findings.length;
summary.findingsBySeverity={high:findings.filter(x=>x.severity==='high').length,medium:findings.filter(x=>x.severity==='medium').length};
summary.nativeFormResetClosure={invariantId:'SW-13',status:'FAIL',scope:'Native uncontrolled only; documented missing capability, app reset/remount and controlled policy unchanged',firstUiCheckAt:data.firstUiCheckAt,completedAt:data.completedAt,reviewedAt:closedAt,browsers:data.browsers,cases:data.cases.length,artifact:base+'/native-form-reset-control.json',findingId:'SW-FIND-04'};
summary.imagesViewed=[...new Set([...summary.imagesViewed,...viewed])];
summary.dispositions.confirmedCapabilityGaps=[...new Set([...(summary.dispositions.confirmedCapabilityGaps??[]),'SW-FIND-04'])];
for(const row of summary.checklist){
 if(['Functional correctness','Behavioral correctness','Visual correctness','Accessibility','Integration','Browser compatibility'].includes(row.category)){
  row.status='FAIL';row.note+=' Native uncontrolled reset follow-up SW-13 also confirms native/data versus visible/ARIA mismatch, with documented app-remount limitation acknowledged.';row.evidence.push(base+'/native-form-reset-control.json');
 }
}
summary.methodologyGaps.push('Original app reset/remount verification did not cover native uncontrolled reset. Even a documented reset limitation needs actual native input/FormData versus proxy consistency evidence. Bounded SW-13 closes that gap.');
summary.unverified=summary.unverified.map(x=>x.replace('all3 findings','all 4 findings'));
await writeFile(base+'/summary.json',JSON.stringify(summary,null,2));

const rows=data.cases.map(c=>{
 const a=c.afterReset.controls.false.switch,b=c.afterReset.controls.true.switch;
 return `| ${c.engine} ${data.browsers[c.engine]} | ${c.method} | ${a.nativeChecked} / ${a.ariaChecked} / ${a.thumbCenterFromRoot}px | ${b.nativeChecked} / ${b.ariaChecked} / ${b.thumbCenterFromRoot}px | switch-true + native-true | ${c.resetCallbacks.switchBefore} → ${c.resetCallbacks.switchAfter} | FAIL |`;
}).join('\n');
const section=`
## Native uncontrolled form-reset closure — ${closedAt}

Original-owner bounded follow-up only. Discovery addendum saved mechanically 2026-11-29T00:06:26.534Z, first fresh Switch UI check ${data.firstUiCheckAt}, completed ${data.completedAt}. Initial inventory is unchanged. The analogous-family lead was exposed before the addendum and was not used as Switch evidence. This closes a separate scenario; original SW-08 app reset/remount evidence remains intact.

**SW-13: FAIL derived native/proxy state consistency.** Both native methods in all 3 engines restore native checkedness/FormData to defaults while Switch appearance/ARIA stay edited. **SW-FIND-04, medium/P2, confirmed missing native-reset integration capability** is added to findings.json. The public design doc explicitly requires remounting uncontrolled controls; this known limitation is acknowledged, not presented as a regression against an automatic-restoration promise. Controlled reset is consumer-owned and excluded. No new change callback is demanded: the Switch and bare controls correctly emit no extra change callback during reset.

Sources actually read for the addendum: docs/components/switch.md and SwitchProps at the audited HEAD; HTML Living Standard input/reset algorithms (updated 2026-11-27) and React 19.3 input defaultChecked docs, exact URLs in findings.json/native-form-reset-inventory.md. Native reset is a web integration criterion, not a new MD3 motion claim.

Method: immutable native-form-reset-v1.tsx (built public package), explicit false/true uncontrolled defaults, equivalent bare React checkbox controls, real pointer edit of every control, actual type=reset button and native HTMLFormElement.reset() on fresh pages; no checked prop, app reset state update or remount. onReset only logs the uncanceled event. Measure after 650ms + 2rAF. Accepted API, mechanical times, observations/callbacks/FormData/source classification are in [native-form-reset-control.json](native-form-reset-control.json); script is scripts/native-form-reset.mjs. No fieldset or broad rerun occurred.

| Browser | Reset method | False default after reset: native / ARIA / thumb center | True default after reset: native / ARIA / thumb center | Actual FormData | Switch callbacks before → after | SW-13 |
| --- | --- | --- | --- | --- | --- | --- |
${rows}

Initially Switch and bare checkbox defaults agree. After edits both pairs invert and FormData contains switch-false/native-false. After native reset FormData reverts to switch-true/native-true and bare controls visibly revert, while Switch stays opposite: the false-default Switch is visually/ARIA on but omitted, true-default Switch visually/ARIA off but submitted. Exactly one uncanceled reset event and unchanged public callback totals occur per case. No page or execution errors. Competing fixture/default/native interpretation explanations are discriminated by explicit defaultChecked, both defaults, native comparators, actual native input/defaultChecked readings, both reset methods and unique version marker. Attribution is established independently for Switch.

Actually viewed follow-up images:

${viewed.map(x=>`- ${x}`).join('\n')}

Anomaly disposition: confirmed documented missing capability, not an unresolved suspicion or automatic-reset regression claim. No changes or fixes were made; post-fix independent re-verification remains pending. No additional motion, fieldset, broader browser or baseline approval claim follows from this closure. Checklist functional/behavioral/visual/accessibility/integration/browser rows remain FAIL and now include SW-13; other previously scoped rows unchanged.

**Latest handoff total: 4 actionable findings — 3 original confirmed defects plus 1 confirmed documented native-reset capability gap (1 high, 3 medium).** Overall remains FAIL.
`;
await appendFile(base+'/report.md',section);
const report=await readFile(base+'/report.md','utf8');
await writeFile(base+'/report.md',report.replace('# UI QA report — Switch\n',`# UI QA report — Switch\n\nLatest bounded reset closure ${closedAt}: 4 actionable findings (3 original defects + 1 documented native-reset capability gap); see final closure section and summary.json.\n`));
console.log({reviewedAt:closedAt,outcome:data.outcome,findingsCount:findings.length,browsers:data.browsers,imagesViewed:viewed.length});
