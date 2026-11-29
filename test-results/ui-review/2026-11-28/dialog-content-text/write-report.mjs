import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

const base=new URL('./',import.meta.url).pathname;
const relative='test-results/ui-review/2026-11-28/dialog-content-text/';
const timeline=JSON.parse(await readFile(`${base}raw/timeline.json`,'utf8'));
const run=JSON.parse(await readFile(`${base}raw/run-v2.json`,'utf8'));
const priorReport=await readFile(`${base}report.md`,'utf8');
const initial=await readFile(`${base}initial-inventory.md`,'utf8');
const now=new Date().toISOString();
const imagesViewed=[
 'images/storybook-default.png','images/chromium-long-320-end.png','images/chromium-unbroken-token.png',
 'images/v2/chromium-default.png','images/v2/firefox-default.png','images/v2/webkit-default.png',
 'images/v2/chromium-rtl-dark-enlarged.png','images/v2/firefox-rtl-dark-enlarged.png','images/v2/webkit-rtl-dark-enlarged.png',
 'images/v2/chromium-forced-colors.png','images/v2/chromium-touch.png','images/v2/production-next-dark.png',
 'images/v2/firefox-long-320-end.png','images/v2/webkit-long-320-end.png','images/normal-native-contact.png','images/reduced-native-contact.png',
 'native-frames/normal/007.png','native-frames/normal/009.png','native-frames/normal/032.png','native-frames/normal/034.png','native-frames/reduced/006.png',
 'images/200-percent-long-end.png',
].map(path=>relative+path);
const checklist={
 'Functional correctness':{status:'UNVERIFIED',evidence:['DCT-01/02/09: all3 native p/ref/props, description update/remount/reopen/keepMounted pass'],limits:'DCT-A01: explicitly supplied undefined aria-describedby suppresses auto-description; intended override semantics unresolved, owned by Dialog.'},
 'Behavioral correctness':{status:'UNVERIFIED',evidence:['raw/run-v2.json','raw/controls.json','raw/supplement-v2.json'],limits:'Own finite content/ref/focus/repetition cases pass. Optional-ARIA integration policy remains open.'},
 'Visual correctness':{status:'PASS',evidence:['DCT-04/05/06: 22 images actually viewed; BodyMedium 14/20px, regular, .2px and margin0; readable wrapping; native frames reviewed'],limits:'Accessible MD3/AndroidX token comparison; no Figma/pixel parity or platform baseline approval.'},
 'Motion correctness':{status:'PASS',evidence:['DCT-08: raw/motion-analysis.json, normal/reduced native contact sheets and full native frames'],limits:'Chromium expressive parent enter/exit coupling only; intrinsic paragraph animation NOT APPLICABLE. Parent trajectory/standard scheme audit belongs to Dialog.'},
 'Layout stability':{status:'PASS',evidence:['DCT-04/08: 320/390/1000CSSpx wrapping, 200% text, short paired containment with no violations'],limits:'Vertical parent scrolling intentionally permitted; no claim on every parent variant/trajectory.'},
 'Accessibility':{status:'FAIL',evidence:['DCT-02/06 pass narrow short semantics, native props, contrast5.23–7.15 and short axe controls; DCT-A02 / cross-owner DC-F01 remains a confirmed integration defect','raw/v2-chromium-axe.json','raw/v2-firefox-axe.json','raw/v2-webkit-axe.json'],limits:'DC-F01 owned by separate DialogContent auditor; own scans show scrollable-region-focusable on Content, not paragraph. No screen-reader speech certification. DCT-A01 policy unresolved.'},
 'Keyboard interaction':{status:'FAIL',evidence:['DCT-03 link/ref/Tab/Shift+Tab/Enter/Escape pass; WebKit Option+Tab matches bare-native control','DCT-A02 / DC-F01: overflowing plain text lacks default keyboard scrolling route (separate Content audit)'],limits:'Native platform preference is not a DCT defect; parent-owned scrolling defect is not duplicated.'},
 'Touch interaction':{status:'PASS',evidence:['DCT-03: Chromium emulated 390x700CSSpx actual viewport validated, opener/link/close taps and exact callback'],limits:'Emulation only; physical devices/long-text swipe gestures unverified.'},
 'Responsive behavior':{status:'PASS',evidence:['DCT-04: compact320/390/large1000 with resize while open, short480 and700px heights, 200% LTR/RTL font, final text reachable by mouse wheel all3'],limits:'Parent variants beyond finite matrix not re-audited.'},
 'Integration':{status:'FAIL',evidence:['DCT-07 passes nested description isolation, theme, accepted root/subpath composition, constrained220x90 overflow-hidden ancestor; DCT-A02 / DC-F01 confirmed parent-owned scrolling issue'],limits:'DCT-A01 optional aria undefined semantics UNVERIFIED. Nested Popover is not duplicated; nested Dialog covered.'},
 'Theme compatibility':{status:'PASS',evidence:['DCT-05/06: Material/forest light/dark actual colors and custom font scope; Chromium forced-colors capture viewed; all3 forced-colors API visible-p checks'],limits:'Other brand palettes and OS high-contrast implementations not independently certified.'},
 'RTL':{status:'PASS',evidence:['DCT-04/07: Arabic explicit native dir/lang at200% font across all3 with images viewed and no horizontal overflow'],limits:'Parent dynamic inherited-dir changes not an owned or verified DCT behavior.'},
 'SSR and hydration':{status:'UNVERIFIED',evidence:['DCT-10: production Next /dialog HTTP200; server-authored DCT text serialized in payload, closed portal absent from HTML as promised; opened scoped client description works without console errors'],limits:'Initially-open server-authored or streamed DCT hydration not exercised.'},
 'RSC compatibility':{status:'UNVERIFIED',evidence:['DCT-10: browser/native-Node distributed modules preserve use client; production server route imports/composes closed DCT successfully'],limits:'Full export/import graph/package-validation and streamed DCT not executed; not a server presentation component.'},
 'Browser compatibility':{status:'UNVERIFIED',evidence:run.browsers,limits:'Core native/layout/registration cases pass Chromium156.0.8078.4,Firefox157.0,WebKit27.2 macOS arm64. Optional-ARIA policy remains open and Content integration defect applies. No physical iOS/Linux baseline claim.'},
};
const summary={
 component:'DialogContentText',slug:'dialog-content-text',reviewer:'/root/qa_dialog_content_text',commit:'7d51532e4ab8785c9ccca063079a47de7272f435',...timeline,
 reportSavedAt:now,initialInventorySha256:createHash('sha256').update(initial).digest('hex'),
 overallResult:'FAIL',componentOwnedResult:'UNVERIFIED',overallReason:'No unique confirmed DialogContentText defect. Accepted composition retains confirmed cross-owner DialogContent keyboard-scroll defect DC-F01; optional Dialog ARIA semantics and server-streamed boundary remain unverified.',
 browsers:run.browsers,checklist,findingsCount:0,
 crossOwnerObservations:[
  {id:'DCT-A01',owner:'Dialog',disposition:'unconfirmed anomaly',status:'UNVERIFIED',description:'Omitted aria-describedby auto-registers; explicit undefined suppresses; explicit string wins. No source resolves intended override semantics; route to Dialog lead, no DCT defect attribution.',evidence:[relative+'raw/run.json',relative+'raw/controls.json']},
  {id:'DCT-A02',owner:'DialogContent',ownerFindingId:'DC-F01',disposition:'confirmed defect in separate owner audit',status:'FAIL',description:'Overflowing static prose container lacks default keyboard route. Own axe scans flag Content; owner independently confirms all3 and tabindex0 control. Preserve owner finding, do not create duplicate DCT issue.',evidence:[relative+'raw/v2-chromium-axe.json',relative+'raw/v2-firefox-axe.json',relative+'raw/v2-webkit-axe.json',relative+'images/v2/chromium-rtl-dark-enlarged.png']},
 ],
 methodologyGaps:[
  'Diagnostic optional ARIA keys must distinguish omission from explicit undefined, rather than treating them as equivalent preconditions.',
  'Use fresh bare-native controls before treating macOS WebKit plain-Tab behavior as a component defect; Option+Tab reflects platform preference.',
  'One giant wheel event is not a portable promise to scroll to the end; record actual progress and compare native controls. Original failure retained.',
  'Existing Dialog tests cover basic description once, but not DCT native hidden/ref effects, update/remount/nested registration, enlarged/localized/token content or paired paragraph spatial motion. No DCT-specific registry requirements yet.',
  'Whole-popup axe findings need ownership attribution; an owner-level Content issue must not be reported as a duplicate text-part defect.',
 ],
 unverified:[
  'DCT-A01 intended explicit-undefined aria-describedby policy (Dialog owner).',
  'Initially-open or streamed server-authored DCT hydration and full package module graph.',
  'Physical assistive technology speech, real touch hardware, all themes/OS high-contrast modes and non-macOS browser platforms.',
  'Parent Dialog standard scheme, all variants, nested Popover and rapid animation reversal delegated to parent owners; DCT itself is static.',
  'Figma parity and human visual baseline signoff; no candidates generated or approved.',
 ],
 imagesViewed,
};
const report=`# UI QA report — DialogContentText

Task / original requirements: comprehensive independent catalog QA and backlog, no fixes or baseline changes. Scope is the public DialogContentText only; parent and composition parts have distinct reviewers. Reviewer: /root/qa_dialog_content_text. Worktree: ${summary.commit}; unrelated untracked issue template pre-existed. Only this diagnostic directory was written.

Overall: **FAIL for accepted composition because of cross-owner DialogContent finding DC-F01**; **UNVERIFIED for complete DialogContentText signoff**. No unique confirmed defect or proposed feature gap is attributed to DialogContentText (findings.json is empty). Its tested native paragraph, description registration with omitted ARIA override, typography, wrapping, content updates and parent-coupled motion satisfy the retained contract. Optional Dialog ARIA override policy and streamed server composition remain open.

## UI Invariant Discovery — completed before testing

Immutable [initial-inventory.md](./initial-inventory.md), v1, saved ${timeline.discoverySavedAt}; first library UI check ${timeline.firstUiCheckAt}. SHA256 ${summary.initialInventorySha256}. Exact official-source browser consultation preceded library observation (raw/official-access.json). Prior exposure and independence limits are disclosed in the initial inventory: public design docs included implementation self-descriptions, but no component UI, test results, screenshots or implementation had been inspected. Those claims were not used as correctness evidence.

The initial inventory records all six discovery bases, seven categories, paragraph anatomy/state/input map, legitimate native/scrolling/expressive-motion exceptions, numeric tolerances and finite matrix. Public API is native p props with React19 ref, a short description registered to Dialog, root and /dialog exports. No polymorphic render API or standalone owner-free usage is promised. Static text has no intrinsic finite animation, form value/validation/disabled state, composite arrow navigation or independent viewport anchor.

Sources accessible and actually consulted: MD3 dialog [specs](https://m3.material.io/components/dialogs/specs), [guidelines](https://m3.material.io/components/dialogs/guidelines), [accessibility](https://m3.material.io/components/dialogs/accessibility), HTTP200 in real Chromium, titled Dialogs–MaterialDesign3, accessed 2026-11-28T23:02:52.169Z/23:02:59.648Z/23:03:07.146Z. Supporting text is dialog anatomy; content must remain readable/accessibly reachable. AndroidX [DialogTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DialogTokens.kt) v0_210 and [TypeScaleTokens.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt), directly retrieved at that exact revision: BodyMedium/OnSurfaceVariant; default14/20/.2CSSpx is a web adaptation. [Base UI Dialog](https://base-ui.com/react/components/dialog)1.9.0 documents paragraph description and nested modal composition. [WHATWG p](https://html.spec.whatwg.org/multipage/grouping-content.html#the-p-element) and [hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), Living Standard2026-11-27, establish native content/visibility semantics. [W3C APG Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) supports short simple description and omitting it for rich content. WCAG22 [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) support the declared readability criteria. No Figma node was accessed; no parity claimed. Full third-party source downloads are local consultation files ending -local, not proposed public issue attachments.

## Inventory amendments / execution corrections

No accepted invariant, tolerance or exception was weakened. The original initial inventory is preserved. Execution controls, discovered after observation, were saved before their affected reruns:

${priorReport.substring(priorReport.indexOf('| Revision / date-time |'),priorReport.indexOf('Report in progress.'))}

- Supplemental giant-wheel failure was retained in raw/supplement-initial-failure.json; its manually transcribed engine label is explicitly corrected as unverified. The script aborted before persisting engine geometry. A fresh Firefox reproduction and bare-native control both scroll283px after a30000px wheel event and remain there after1250ms (raw/wheel-control.json); the original assumption that one wheel event reaches end was invalid. Repeated real wheel actions reach the last text all3 without changing the0.5px criterion (raw/supplement-v2.json). This is a diagnostic input assumption, not a paragraph defect.
- WebKit keyboard control consulted [Apple Safari keyboard guidance](https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac) after observation. Bare-native Tab remains BODY; Option+Tab traverses native button/link controls, and the DCT link composition follows that same model. Original failed Tab assertions remain in raw/run*.json; controls.json records the native and component comparison.
- Unbroken-token hypothesis: actual224px paragraphs and equivalent bare paragraphs wrap the179-character URL in all3; inspected Chromium screenshot and measured widths show no loss/horizontal overflow. No post-hoc wrapping requirement or defect was invented.

## Execution and invariant results

Commands: asdf exec node source-access.mjs; run.mjs; run-v2.mjs; motion.mjs; controls.mjs; supplement.mjs (aborted assertion retained); supplement-v2.mjs; wheel-control.mjs. All are isolated in this directory and import components from built public package. Local HTTP/browser commands used authorized escalation. No global builds/tests/baseline updates/formatters. Firefox uses isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-dialog-content-text per environment control. Vite harness-v1/v2 use immutable filenames/markers; both markers were verified. Mobile meta viewport and actual innerWidth/clientWidth390 were verified. Node26.13.1, Playwright1.64.1, macOS arm64; Chromium156.0.8078.4,Firefox157.0,WebKit27.2.

raw/run.json retains initial failures, raw/run-v2.json the omitted-key control. Every observed warning/error was reviewed. Both core runs reported no browser console warnings/errors or page errors. A script's PASS label for observation-only token capture means completion, not an assertion of whole-component correctness. Geometry/images were judged separately against the inventory.

| Invariant v1 | Status | Expected versus observed / evidence / limits |
| --- | --- | --- |
| DCT-01 | PASS | All3 HTMLParagraphElement/ref same p; id,class,title,data,lang,dir/style; one real paragraph click callback. Native props plus root/subpath component identity verified in raw/run-v2.json. Unsupported polymorphism not tested or claimed. |
| DCT-02 | UNVERIFIED | Omitted ARIA key: exact title/name and description, auto/custom IDs, live text, removal with no dangling registration, re-add and repeat pass all3. Explicit string wins. Explicit undefined suppresses generated attribute (DCT-A01), expected policy unresolved; no blanket default/native-prop equivalence claimed. |
| DCT-03 | PASS | Default p no tabindex; explicit-1 ref.focus reaches p; hidden=true matches bare p display:none and restores. Native phrasing link activates via keyboard/mouse/touch. Chromium/Firefox Tab and WebKit native Option+Tab traversal/exit verified. Content scroll route remains separate DC-F01. |
| DCT-04 | PASS | Natural Ukrainian/German long prose and Arabic at2x wrap within224px inline box at320 viewport; documentWidth320, no text horizontal overflow; final ordinary and2x LTR text visible after content scroll/real wheel all3. URL wraps too. Intentional vertical scrolling is not clipping loss. Keyboard reading remains parent integration defect. |
| DCT-05 | PASS | Default all3 14px font/20px line-height/400/.2px tracking/margin0; native italic override and200% style honored; forest body font Arial vs Material Roboto. Viewed state captures. No exact cross-platform glyph/pixel parity asserted. |
| DCT-06 | PASS | Actual normal-text ratios Material light5.236/dark7.145, forest light5.228/dark7.126 in Chromium/WebKit controls; all3 visual theme checks and zero color-contrast violations in enlarged scans. Short DCT axe0 in Chromium/WebKit. Chromium forced-colors text black on white and visible boundary viewed. Broader popup axe FAIL is DC-F01, not text-color/semantics success. |
| DCT-07 | PASS | Nested child registers own generated ID; parent retains own description before/during/after; active IDs unique all3. Root/subpath accepted; keepMounted close retains hidden p/id, closed text update reopens current description all3. Explicit paragraph RTL/lang pass. Parent dynamic inherited dir was not audited. |
| DCT-08 | PASS | Shared recorder+spatial utilities used actual paired rectangles. Short p contained in content and content in popup through Chromium expressive normal/reduced enter/exit; no intrinsic paragraph animation. Native frames/contacts actually viewed, no text detachment. Exact coverage below; not parent full motion certification. |
| DCT-09 | PASS | Five sequential rapid content updates and3 close/reopen cycles maintain exact current description/no stale nodes all3; no own browser console errors. No performance benchmark/latency claim. |
| DCT-10 | UNVERIFIED | Production Next /dialog200 and no hydration errors while opening scoped text; server-authored closed description serialized in Flight payload and absent visible HTML as expected; browser/native-Node modules preserve use client. Initially-open/streamed server-authored DCT and full graph not executed. |
| DCT-11 | UNVERIFIED | All3 native/constraints/registration/hidden/ref and observed visuals exercised; /dialog and root identity equal. Optional ARIA policy DCT-A01 and parent-owned Content integration defect prevent a blanket compatibility signoff; physical iOS/Linux untested. |

Spatial contract remained parent-relative, with parent expressive overshoot permitted; no viewport no-overshoot rule was introduced. Rules: paragraph containment in paired Content, Content containment in paired popup;0.5CSSpx numerical tolerance,>=3 paired samples, max rAFgap100ms, nontruncated/monotonic. Normal entry58 paired samples/29 distinct poses/9 partial-opacity samples/maxgap43ms; normal exit35/29/9/maxgap22.8ms. Reduced entry58 paired samples and maxgap44.4ms; exit4 and18.7ms, no interpolation requirement. Both containment rules have0 observed violations, complete records. Intrinsic paragraph animations0. Real clock used, no clock fixtures. Native WebM retained; all75 normal and61 reduced extracted frames represented in viewed contact sheets plus5 full native frames. Sampling/native video cannot establish subframe certainty. Parent variants, schemes and rapid animation reversal are separate owner work.

## Anomalies and investigation beyond assertions

**DCT-A01 / DCT-02,11 — optional Dialog ARIA override.** Initial fixture supplied aria-describedby=undefined. All3 show valid paragraph but empty accessible description; Storybook/Next without that key pass. Immutable v2 omission control and explicit-string control isolate this: omitted -> qa-description; undefined -> attribute absent; explicit string -> alternate-description. Exact data raw/controls.json; initial failures raw/run.json. Installed BaseUI Popup merges native props after generated description, explaining mechanism; implementation is not the oracle. Competing explanations: intentional native override/description opt-out versus surprising undefined default handling. Public docs/APG allow explicit description/omission but do not prescribe this optional-key distinction. **Unconfirmed anomaly**, expected policy unresolved, routed Dialog owner; affected integration claims UNVERIFIED, no DCT bug claimed. Next discriminating action: Dialog lead establish/document native optional-ARIA precedence and retain regression for chosen contract.

**DCT-A02 / DCT-04, integration discovery gap — overflowing static prose keyboard access.** All3 unchanged axe scans flag scrollable-region-focusable on Content (.dd6j2b1), including after omission control. Dark enlarged prose images visibly require scrolling, mouse-wheel last text is reachable. Parent relayed independent DialogContent confirmation **DC-F01**, all3 keyboard route failure and tabindex0 control resolves. Classification: **confirmed cross-owner integration defect**, Content auditor owns reproduction/severity/fix regression; do not duplicate in findings.json. Accessibility/keyboard/integration checklist rows FAIL for accepted composition. Own short-text axe controls0 do not clear this defect. Root cause/fix and independent re-verification remain with DialogContent; no product fix in this audit.

**DCT-A03 / DCT-03 — WebKit fresh Tab.** Plain Tab initially fails to reach native opener; same on bare HTML four times. Option+Tab native comparator and DCT link work; Apple source supports platform-dependent keyboard navigation. **Intended platform behavior/environment control**, original failed assertion retained, corrected input model verified; no DCT defect.

**DCT-A04 / DCT-04 — giant wheel.** Single event did not reach enlarged text end. Native Firefox control reproduces same283px step; repeated real events reach end all3. **Diagnostic input assumption**, original assertion retained with attribution correction and affected reading scenario rerun. No typography/scroll loss defect.

Observations outside assertions reviewed: default/native typography, paragraph margins/line breaks, theme contrast/forced colors, Arabic shaping/RTL, final text ranges, nested IDs and focus, event counts/hit operability, short and enlarged axe reports, browser console, actual normal/reduced native frames. Native diagnostic action buttons are consumer bare HTML and not library Button appearance findings.

## Component checklist

| Category | Status | Evidence / limits |
| --- | --- | --- |
${Object.entries(checklist).map(([category,value])=>`| ${category} | ${value.status} | ${value.evidence.map(item=>typeof item==='string'?item:JSON.stringify(item)).join('; ')}. ${value.limits} |`).join('\n')}

## Visual evidence actually viewed

${imagesViewed.map(path=>`- ${path}`).join('\n')}

Views checked readable BodyMedium supporting prose, no unintended default margin, default light and brand dark presentation, intentional long-content scroll clipping with reachable final text, RTL/enlarged shaping, forced-color visibility, emulated touch link state, production font/theme and intermediate parent-coupled poses. Contact crops are diagnostic focus views; full selected native frames establish surrounding surface/context. No screenshot equality/baseline signoff was inferred.

## Findings and handoff

Unique component findings: **0** (findings.json=[]). Cross-owner DC-F01 must remain in consolidated backlog; DCT-A01 remains a Dialog policy investigation, with evidence but no claimed violation. Reusable test gaps: native hidden/ref/event forwarding, description update/removal/keepMounted/nested identity, long/localized/enlarged/token text and actual paragraph/content paired motion are absent from current Dialog-specific coverage; basic description is asserted once, refs only type checked. Registry contains no DCT-specific requirement IDs. Existing tests were inspected only after initial discovery; no outcomes used as oracle and no tests edited.

Remaining limits are explicit in summary.json: no streamed/initial-open server-authored DCT runtime test, full module graph, physical AT/touch hardware, Figma parity, whole-parent conformance or non-macOS baselines. No baseline candidates generated; human baseline signoff UNVERIFIED and no approval performed. No fixes were authorized or made; follow-up fixes require independent re-verification against preserved inventory and affected scenarios.
`;
await writeFile(`${base}report.md`,report);
await writeFile(`${base}summary.json`,JSON.stringify(summary,null,2));
await writeFile(`${base}findings.json`,'[]\n');
await writeFile(`${base}raw/visual-review.json`,JSON.stringify({at:now,imagesViewed,reviewedBy:'/root/qa_dialog_content_text',contactSheetsRepresentAllNativeFrames:true,limitations:'Contact crops and5 full native frames viewed; no Figma/baseline approval'},null,2));
console.log(JSON.stringify({savedAt:now,checklistRows:Object.keys(checklist).length,imagesViewed:imagesViewed.length,findingsCount:0,overallResult:summary.overallResult},null,2));
