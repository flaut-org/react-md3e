import { readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const rel='test-results/ui-review/2026-11-28/card-media/';
const json=async name=>JSON.parse(await readFile(path.join(base,name),'utf8'));
const dates=await json('raw/discovery-timestamp.json');
const amendments=await json('raw/amendments.json');
const initial=await Promise.all(['chromium','firefox','webkit'].map(b=>json(`raw/${b}-audit.json`)));
const followup=await Promise.all(['chromium','firefox','webkit'].map(b=>json(`raw/${b}-followup.json`)));
const motion=await json('raw/native-motion-controls.json');
const imagesViewed=[
  'chromium-sizing.png','chromium-hidden.png','chromium-failed.png','chromium-dark-rtl-large-text.png',
  'firefox-hidden-confirmation.png','webkit-hidden-confirmation.png','webkit-sizing.png','firefox-narrow-error.png','webkit-narrow-error.png','chromium-next-server-media.png','webkit-nested.png','webkit-corner-native-control.png',
  'chromium-native-0.4.png','chromium-native-0.5.png','chromium-native-0.6.png','chromium-native-0.7.png','chromium-native-1.3.png','chromium-native-1.4.png',
  'firefox-native-0.5.png','firefox-native-0.6.png','firefox-native-0.7.png','firefox-native-0.8.png','firefox-native-1.4.png',
  'webkit-native-0.5.png','webkit-native-0.6.png','webkit-native-0.7.png','webkit-native-0.8.png','webkit-native-1.4.png',
  'firefox-paint-control-0.6.png','firefox-paint-control-0.7.png','firefox-paint-control-0.8.png','firefox-paint-control-0.9.png','firefox-paint-control-1.0.png','firefox-paint-control-1.3.png','firefox-paint-control-1.4.png','firefox-paint-control-1.8.png','firefox-native-1.7.png','webkit-native-1.7.png',
  'chromium-storybook.png','firefox-storybook.png','webkit-storybook.png','firefox-sizing.png','chromium-hidden-confirmation.png','chromium-touch-constraints.png',
].map(name=>`${rel}images/${name}`);
for(const file of imagesViewed){await access(path.join(base,'images',path.basename(file)));}
const findings=[{
  id:'CM-F01',component:'CardMedia',title:'CardMedia remains visible and exposed to accessibility when hidden is true',category:'bug',severity:'medium',priority:'P2',confidence:'confirmed',
  description:'CardMedia accepts native img attributes, but its unconditional display:block CSS overrides the native hidden presentation. A caller using hidden={true} still gets a painted image, occupied layout space and an img in the accessibility tree. This is independently reproduced in Chromium, Firefox and WebKit.',
  steps:['Open the immutable harness-v2.html in the CardMedia diagnostic directory.','Inspect the Native hidden comparison row: CardMedia and a bare img both receive hidden=true, with no caller display override.','Compare visible output, rendered boxes and accessible names. Toggle hidden twice or remove only the generated CardMedia class as a discrimination control.'],
  expected:'An ordinary hidden native image has no rendered box, contributes no layout space and is absent from image semantics; hidden=false restores it.',
  actual:'CardMedia hidden=true is display:block with a244×122 CSSpx rendered box and an exposed Hidden library image name. Bare img hidden=true is display:none with0×0 geometry and no image name. Removing only CardMedia class restores hiding. A deliberately display:block bare native control reproduces the override mechanism.',
  environment:'macOS arm64; Playwright1.64.1; Node26.13.1; Chromium156.0.8078.4, Firefox157.0 (isolated CFFIXED_USER_HOME), WebKit27.2; built public package at7d51532e4ab8785c9ccca063079a47de7272f435; Vite diagnostic consumer1000×1000.',
  invariantIds:['CM-08'],sources:[{url:'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute',note:'Ordinary hidden state is not rendered; accessed2026-11-29.'},{url:'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/card.md',note:'CardMedia native img attributes/ref contract, Container and parts.'}],
  evidence:[`${rel}images/chromium-hidden-confirmation.png`,`${rel}images/firefox-hidden-confirmation.png`,`${rel}images/webkit-hidden-confirmation.png`,`${rel}raw/chromium-followup.json`,`${rel}raw/firefox-followup.json`,`${rel}raw/webkit-followup.json`,`${rel}raw/distribution-boundary.json`],
  rootCause:'packages/react-md3e/src/components/card/card-media/card-media.styles.ts sets display:block unconditionally; the compiled class wins over the ordinary UA hidden selector.',
  suggestedSolution:'Keep the block presentation from overriding ordinary native hidden state, while preserving deliberate caller style overrides. Review the shared native-hidden mechanism across other confirmed owners before deduplicating issues.',
  acceptanceCriteria:['hidden=true produces no rendered image box or exposed image name without a caller display override.','hidden=false restores full-width media and loading/native events.','A bare native img comparison behaves equivalently in Chromium, Firefox and WebKit.','The existing intrinsic/explicit crop behavior and public ref/props remain intact.'],
  regressionRecommendations:['Add a native hidden behavior regression for CardMedia, including true→false→true with actual geometry and ARIA-role checks.','Compare an equivalent bare img to avoid attribute-only assertions.','Retain normal full-width and custom style forwarding checks.'],affectedComponents:['CardMedia'],
}];
await writeFile(path.join(base,'findings.json'),JSON.stringify(findings,null,2));
const checklist=[
  {category:'Functional correctness',status:'FAIL',evidence:['CM-01','CM-02','CM-03-v2','CM-04','CM-08','CM-F01'],limits:'Native dimensions/loading/error/source recovery/srcSet/ref/props pass scoped checks; native hidden fails3engines.'},
  {category:'Behavioral correctness',status:'FAIL',evidence:['CM-03','CM-05','CM-08','CM-F01'],limits:'Actual click/tab/source-replacement parity passed; toggling hidden back totrue leaves media visible.'},
  {category:'Visual correctness',status:'FAIL',evidence:['CM-02','CM-06','CM-08','CM-F01','A-CM-05'],limits:'Viewed intrinsic/portrait/crops/long error/native comparisons/themes/nested states. Hidden painted image fails; Firefox one native frame omission remains unexplained.'},
  {category:'Motion correctness',status:'NOT APPLICABLE',evidence:['CM-07'],limits:'CardMedia is a static native img with no own animation/transition. Caller-owned resize integration has separate paired geometry/native evidence and Firefox paint limit; no parent motion approval.'},
  {category:'Layout stability',status:'FAIL',evidence:['CM-01','CM-03-v2','CM-07','CM-08','CM-F01'],limits:'Paired resize attachment/containment/zero content gap pass all3 engines; reserved source dimensions stable. Hidden still occupies244×122px.'},
  {category:'Accessibility',status:'FAIL',evidence:['CM-05','CM-06','CM-08','CM-F01'],limits:'Axe corrected fixture has0violations3engines; informative/decorative/long alt/manual names passed. Hidden image stays exposed. Physical AT unverified.'},
  {category:'Keyboard interaction',status:'PASS',evidence:['CM-05'],limits:'Actual Tab skips passive img, enters supplied tabIndex image, then exits totext input inall3engines. Native img has no button/arrow/dismiss contract. Parent keyboard audit excluded.'},
  {category:'Touch interaction',status:'PASS',evidence:['CM-05','raw/touch.json'],limits:'Chromium emulated touch390×700 with actual390CSSpx viewport; supplied click1and action1. Physical touch/iOS unverified.'},
  {category:'Responsive behavior',status:'PASS',evidence:['CM-01','CM-02','CM-07'],limits:'1200/1000px→390px resize,160px image parents,200%RTL text, fixed crop and natural ratios tested. Caller fixes height explicitly where applicable.'},
  {category:'Integration',status:'UNVERIFIED',evidence:['CM-04','CM-06','CM-07','CM-09','A-CM-05'],limits:'Native/Card/ActionArea/Dialog/nested Popover and parent constraints pass scope. One Firefox native frame omitsmedia+content; original cause remains unresolved after bare-native repeat.'},
  {category:'Theme compatibility',status:'PASS',evidence:['CM-02','CM-06','CM-07'],limits:'Viewed light/dark/RTL/enlarged composition and production forest scope; CardMedia has no own color tokens. No claim of arbitrary caller authored image contrast.'},
  {category:'RTL',status:'PASS',evidence:['CM-06','CM-07'],limits:'Native media full width/name retained under RTL and enlarged Arabic text; no directional image mirroring/arrow model is promised.'},
  {category:'SSR and hydration',status:'PASS',evidence:['CM-09','raw/*-followup.json'],limits:'Production Next server HTML styled IMG,3variants; JS enabled/disabled all3engines; no own hydration pageerror observed. No media streaming fixture.'},
  {category:'RSC compatibility',status:'PASS',evidence:['CM-09','raw/distribution-boundary.json','raw/*-next-rsc.txt'],limits:'Real Next Flight contains IMG hostoutput and noCardMedia clientreference; emitted Media/styles modules have no own clientdirective/hooks; automaticCSS import andCSS-free Node counterpart inspected. Streamed media remains unverified.'},
  {category:'Browser compatibility',status:'FAIL',evidence:['CM-01','CM-08','CM-F01','A-CM-05'],limits:'Actual Chromium156.0.8078.4/Firefox157.0/WebKit27.2 onmacOSarm64. Hidden failsall3; WebKit cornerhit nativeparity retained; Firefox recording paintlimit.'},
];
const methodologyGaps=[
  'Existing Card browser test checks object-fit but has no direct native-hidden, load/error/source-recovery, native-dimension reservation or Media ref scenario; no CardMedia requirements are registered in ui-requirements.json.',
  'Native image width/height plus full-width CSS needs an explicit native-control oracle: proportional box reservation was an invalid v1 expectation when numeric height remains explicit. Failure retained and amended, not suppressed.',
  'Axe caught a caller-owned diagnostic scrolling div; immutablev2 corrected the fixture and all3engine scans were rerun. Attribute presence alone would miss hidden failure.',
  'Paired rAF geometry and cadence cannot certify painted-frame continuity: Firefox native0.8s frame omits Media/content while rectsamples are complete. Keep original anomaly and capture-pipeline limitation despite green spatial assertions.',
];
const unverified=[
  'A-CM-05: continuous Firefox paint during caller-owned parent resize; one original native frame omission did not recur in bounded bare-native3toggle control. Recorder/platform/paint attribution unresolved.',
  'Physical touch devices, physical keyboards, screen readers/assistive technologies, actual forced-colors UA substitution and nonmacOS engines were not executed.',
  'Media-specific streamed Suspense scenario is absent from existing production fixture; ordinary SSR and actual framework RSC were verified separately.',
  'No Figma access/parity or screenshot baseline comparison/signoff. No baseline candidates produced.',
  'Video, iframe, CSS background alias, custom component render and Next Image APIs are intentionally rejected/outside public image-only contract (NOT APPLICABLE, not unverified support).',
];
const summary={component:'CardMedia',slug:'card-media',overall:'FAIL',discoverySavedAt:dates.discoverySavedAt,firstUiCheckAt:dates.firstUiCheckAt,completedAt:new Date().toISOString(),head:'7d51532e4ab8785c9ccca063079a47de7272f435',browsers:initial.map(d=>({name:d.browser,version:d.version,os:'macOS arm64'})),checklist,findingsCount:findings.length,confirmedFindings:1,proposedFindings:0,methodologyGaps,unverified,imagesViewed,localOnlyDoNotPublish:[`${rel}source-local/`],publicSafeSourceMetadata:[`${rel}source-access-control.json`],initialInventory:`${rel}initial-inventory.md`,amendments:`${rel}raw/amendments.json`};
await writeFile(path.join(base,'summary.json'),JSON.stringify(summary,null,2));
const rows=checklist.map(c=>`| ${c.category} | ${c.status} | ${c.evidence.join(', ')}. ${c.limits} |`).join('\n');
const spatialRows=motion.map(d=>`| ${d.browser} | ${d.normal.coverage[0].samples}/${d.reduced.coverage[0].samples} | ${d.normal.maxFrameGapMs.toFixed(2)}/${d.reduced.maxFrameGapMs.toFixed(2)}ms | none / nontruncated | ${d.normalWidths.filter(w=>w>180.5&&w<259.5).length} normal intermediate widths; reduced180/260 only |`).join('\n');
const amendmentRows=amendments.map(a=>`| ${a.revision} / ${a.at} | ${a.ids.join(', ')} | ${a.timing}: ${a.trigger} | ${a.correction} Source: ${a.source} | ${a.rerun} |`).join('\n');
const report=`# UI QA report — CardMedia

Task / original requirements: independent comprehensive component audit and backlog only, original request in orchestration/original-user-request.md. No implementation/test/baseline edits, fixes, issues or approvals performed. CardMedia only; other Card composition parts are integration consumers and separately audited.

Component purpose and public contract: image-only native img wrapper for Card media; required alt, native props/ref, full width and cover. Caller owns source/content, ratio/crop overrides, failures/fallbacks and actions. Video/background/iframe/polymorphism/Next Image expressly excluded by published contract and confirmed local public-type checks.

Commit/worktree:7d51532e4ab8785c9ccca063079a47de7272f435; unrelated untracked .github/ISSUE_TEMPLATE belongs to parent. Reviewer: independent /root/qa_card_media. Actual dates are2026-11-29UTC; assigned audit folder2026-11-28 retained.

## UI Invariant Discovery — completed before testing

Initial inventory version1: [initial-inventory.md](initial-inventory.md), mechanically saved **${dates.discoverySavedAt}**. First library UI check **${dates.firstUiCheckAt}**, before built Storybook navigation. Raw stamps [raw/discovery-timestamp.json](raw/discovery-timestamp.json). Initial inventory is preserved unchanged.

Prior exposure: original request/brief, required repo docs/config, public CardMedia types/exports and shared utilities. Card design document includes general implementer verification claims incidentally read; they were not correctness oracles. No component implementation/test assertions/results/images/traces were read before discovery save. Exact official source consultation used browser but was reference reading rather than library UI observation. Parent disclosed root Card hidden after inventory; own CM-08 preceded that message. Parent later disclosed Surface/WebKit nativecorner control lead after own Media corner observation; own controls were still executed.

| Discovery basis | Accessible references / expectations / gaps |
| --- | --- |
| Official specification | Real Chromium HTTP200 exact Card specs/guidelines/accessibility. Browser-rendered anatomy/media/accessibility references support optional media and information semantics; no helper-specific fixed ratio located. Exact URLs/access metadata: [source-access-control.json](source-access-control.json). Website revision unavailable; Figma not accessed. |
| Component purpose | Display image information about one subject, retain recognizable proportions/crops and useful surrounding content. Caller owns what that image communicates. |
| Public contract | docs/components/card.md Container and parts / Server and CSS; source public types/exports. Built native img, explicit alt, nativeattributes/ref, server-compatible CSS. Image-only exclusions are intentional. |
| Spatial relationships | Parent content-width coverage, flush image/content edge, rounded visual clip owned by Card, parent-width coupling under resize. Explicit crop and deliberate caller overrides permitted. |
| Expected interactions | Passive img/default no tab stop; opt-in caller focus/click remains native. Browser load/error/srcset, caller source replacement and decorative action naming. No form participation or widget disabled model. |
| General UI quality | HTML img/hidden/rendering, WAI alt decision tree, CSS Images3cover. Actual layout/accessibility semantics and nativecontrols complement axe. Full references listed below and in inventory. |

Anatomy/state/input map, core journeys, boundary scenarios, legitimate counterexamples, per-invariant preconditions/expected ranges/exceptions/rationale/methods/checklist mapping are retained in initial-inventory.md. Seven discovery categories: geometry CM-01/02/07; layout CM-01/03/07/08; own motion NOT APPLICABLE (static img), caller geometry CM-07; visual CM-02/06/07; state CM-03/08; interaction CM-04/05/06; integration CM-06/07/09. No undisclosed universal16:9 or global no-overshoot rule.

Pre-test tolerances:0.5CSSpx rounding, maxrAFgap100ms, at least10pairedsamples, no truncation. Normal caller linear300ms width260→180 requires nonendpoint widths; reduced caller transitionnone may jump. At each recorded frame, media left/right attaches to Card, media is contained, and media bottom equals CardContent top. CardMedia owns no travel/overshoot; caller authored transition contract determines resize. Rounded pixels require actual image review, not rectangles alone.

### Inventory amendments (post-observation; original failures preserved)

| Revision/date-time | IDs | Timing/trigger | Correction/source | Preserved outcome and rerun |
| --- | --- | --- | --- | --- |
${amendmentRows}

## Execution and invariant results

Commands: asdf exec node source-probe.mjs; run-audit.mjs (three engines,20diagnostic checks each); followup-audit.mjs (v2 nativecontrols/axe/Next/touch); corner-control.mjs; motion-native-control.mjs; firefox-native-paint-control.mjs. All scripts retained here and use built public package consumers. Shared recordMotion/analyzeSpatialConstraints/expectSpatialConstraints imported for diagnostics; no global builds or test/baseline commands ran. Type check: asdf exec node node_modules/typescript/bin/tsc --noEmit --strict --jsx react-jsx --module NodeNext --moduleResolution NodeNext --target ES2022 --skipLibCheck false accepted-types.tsx passed; prior asdf exec tsc invocation exit126 is a wrapper/path failure, corrected without product changes. [raw/typecheck.txt](raw/typecheck.txt).

Environment: Node26.13.1/npm11.20.0, Playwright1.64.1/macOSarm64. Actual Chromium156.0.8078.4, Firefox157.0, WebKit27.2. Firefox used isolated CFFIXED_USER_HOME per known platform startup control. Built Storybook6106, diagnosticVite6206, productionNext3100. Desktop1200×1000/1000×1000, compact390×700; real-clock normal/reduced; light/dark, RTL,200%text; mouse/keyboard and Chromium emulatedtouch. Viewport meta and measured innerWidth/clientWidth390 verified. Console: only intentionally requested404image sources in Chromium/WebKit; no unexpected pageerrors in retained logs. Firefox may not log native failed-image404; errorcallbacks still fire.

Initial raw diagnostic failures: three engines17/20 each. All retained in raw/*-audit.json: CM-08 genuine hidden failure; CM-03 explicit-proportion invalid oracle corrected by standard/native parity; axe caller scroll-region fixture corrected in immutablev2. Followup Chromium9/9, Firefox9/9, WebKit8/9: its extra rounded corner-hit assertion is overbroad/native behavior, retained separately. Zero axe violations on corrected v2 in all3engines. Passing diagnostic controls do not erase the original hidden failures.

| Invariant/version | Status | Expected vs observed / method / artifacts / limits |
| --- | --- | --- |
| CM-01/v1 | PASS | Default loaded2:1 image320×160; portrait160×320; flush media/content and full width3engines; built Storybook3media/engine. raw/*-audit.json and viewed *-sizing.png/*-storybook.png. Natural default without caller dimensions only. |
| CM-02/v1 | PASS | Authored square160×160 and fixed160×120 cover crops; left/center object-position show distinct marked source regions while round source markers remain round. Viewed Chromium/Firefox/WebKit sizing. Consumer controls crop; no all-content visibility promise. |
| CM-03/v1→v2 | PASS amended scope | Original proportional explicit-height assertion FAIL retained: both library/nativewidth320height200. Standards/native control establish explicit numericheight behavior; height:auto gives320×160both. Delayed pending/success and fail/recover preserve box; onLoad/onError/rootref/nativeparity and rapid source cancellation match native controls3engines. raw/*-audit.json and *-followup.json. No invented fallback/lazy download timing guarantee. |
| CM-04/v1 | PASS | IMG DOM refs, caller class/data/title/decoding/loading/native dimensions/srcset/sizes/style/callbacks observed. Local type accepted/rejected API matrix passed. No custom-render contract. |
| CM-05/v1 | PASS | Actual Tab sequence after-passive,opt-in,after-opt-in3engines; realmouse click2and area1; realemulated touch click1area1. Default image has no installedbutton role/tabstop. raw/*-audit.json and touch.json. |
| CM-06/v1/v2 fixture | PASS scoped | Informative complete alt names, decorative omission, text-only primaryarea name, narrowlong failed-alt names; axe0all3after diagnostic scrollregion fix. WebKit errorbox paints broken glyph rather than alttext and bare native does same; full accessible alt retained. PhysicalAT unverified. |
| CM-07/v1/v3 limit | UNVERIFIED overall | Actual sampled geometry passes declared contracts all3normal/reduced; narrow/resize/darkRTL/hidden-scrollparents and Dialog/Popover media width/load passed. Rounded paint viewed; WebKit cornerhitmatches nativecontrol. One Firefox native0.8s paint omission unexplained after boundedrepeat; continuouspaint claim remainsUNVERIFIED despite green geometry. |
| CM-08/v1 | FAIL | hidden=true stilldisplay:block,244×122px and image accessible name; nativebarehidden is0×0 and absent. Removinggeneratedclass givesdisplay:none; authorednativeblock reproducesmechanism. raw/*-followup.json and viewed3engine hidden-confirmation.png. CM-F01. |
| CM-09/v1 | PASS scoped | ProductionNext server HTML/3styled images, all3JS/noJS; Flighttext/x-component hostIMG output and noMedia clientreference; emittedMedia/styles no ownclientdirective/hooks; staticCSSimport andCSS-freeNodecounterpart. raw/distribution-boundary.json and raw/*-next-rsc.txt / *-followup.json. Media-specific streaming remainsUNVERIFIED. |

Spatial/native evidence (clean screenshot-free control):

| Engine | Normal/reduced paired samples per rule | Max normal/reduced rAF gap | Violations/truncation | Poses |
| --- | --- | --- | --- | --- |
${spatialRows}

All pairedrect rules cover actual media/card/content bounds; no observed sampled excursion or gap>0.5px. Original broader run has normal63/116/64samples and reduced43/79/42samples. Raw clean recordings and native videos retained in raw/. Native frames at0.4–1.7s actually viewed and listed below: Chromium normal/intermediate plus reduced; Firefox normal/intermediate plus reduced (one omitted frame); WebKit normal/intermediate plus reduced. Sampling does not prove subframe continuity and nativecapture timestamps are video seeks, not claimed exact event times. Firefox continuouspaint staysUNVERIFIED. Own motion remainsN/A.

## Anomalies and investigation beyond assertions

- **A-CM-01 / CM-08 — confirmed defect.** Hidden image visibly painted, occupies244×122px and exposed asimg despite hiddenattribute. Raw DOM/rect/ARIA, actual toggles, bare native and samepresentation native controls distinguish library CSS override. Removing onlygeneratedclass restoreshidden; no callerdisplayoverride. CM-F01 mediumP2. AllaffectedclaimsFAIL; nofixesauthorized, nofixedheadreverification.
- **A-CM-02 / CM-03 — invalid proportional oracle, intended native behavior.** Original v1expectedheight160 failedlibraryandnativeheight200. HTML dimension hints andCSScover distinguishboxfromimagecontent: numericheightretained, covercropswithoutdistortion. Localheight:auto both160; sourcepending/success/error stable. Amendmentv2beforetargetedrerun; originalfailurekept. No productfinding.
- **A-CM-03 / CM-06 — diagnostic fixture defect.** Axe serious scrollable-region-focusable targets author .scroll-parent. Immutablev2namedfocusableregionverifiedinDOM andaxe rerun0all3. No rule disabled or threshold changed. No productfinding.
- **A-CM-04 / CM-07 — native compatibility / overbroad diagnostic hit oracle.** WebKit transparentroundedcorner hitsIMG anddispatchesclick; Chromium/Firefox do not. Samebareoverflow:hidden/radius12/nativeIMG givesexactparity, viewedpaintclippedcorrectly. Passiveimagehasnoownactivationornonrectangularhitguarantee. Extra failedassertionretained; notMedia defect. raw/corner-controls.json. Parentreceivedownerleadandownresults; no parentCardapproval.
- **A-CM-05 / CM-07 — unconfirmed native paint/recorder anomaly.** Viewed images/firefox-native-0.8.png shows headingbutnomedia/content while real-clock pairedrectsremainpresent/opacity1 andsamplesadequate. Competing explanations: screencast/codecpaintartifact, browserpaintdrop, fixtureCSSupdate orcomponentpaint. Screenshot-freeequivalentbare-native3togglerepeatproducednormalintermediateimagesinviewedframes anddidnotreproduceoriginalomission; nativevideoandallrawkept. Attributionunresolved, noassertionfailure needed andnoPASSinferred. ContinuousFirefoxpaintduringcallerresizeUNVERIFIED; nextcheckindependentcapturepipelinewithsynchronizednativepaint/DOMtimestamps. No standaloneproductfindingwithoutreproduction/attribution.
- **A-CM-06 / CM-06 — intended native error painting.** WebKit'sfixederrorboxdisplaysbroken-imageglyph andnotpaintedalttext; equivalentequal-attribute/nativeCSScontrolsame, fullimgaccessible nameisretained. Firefox/Chromiumshowwrappedlongalt. SourceHTMLallowsUAerrorpresentation; no automaticfallbackpromise. Viewed *-narrow-error.png. No productfinding.
- **A-CM-OUT01 — outside-owner evidence.** Viewed FirefoxStorybook image haspartial siblingheading/buttontextomissionswhilemediaSVGremainsproperlypainted. Possiblecapture/paintartifact vs siblingcomponents; parentnotified. Scope doesnotattributeTypography/Buttondefect orapprove theirvisuals. rawFirefoxstoryobservations/images/firefox-storybook.pngretained.

Console/events/focus/hitregions/geometry andviewedpixelswereexaminedoutsideassertions; anomaliesaboveareallobservedunexplaineddeviationsretained. Theexpected404networkerrorshaveactualper-rootonErrorandnativecontrols, notunrelatedserverfailures.

## Component checklist

| Category | Status | Invariants/evidence/rationale/limits |
| --- | --- | --- |
${rows}

## Findings and handoff

**CM-F01 (medium/P2, confirmed): CardMedia remains visible and exposed to accessibility when hidden is true.** Native hidden shouldremoveordinaryimagefromlayout/visual/ARIA; compiledunconditionaldisplay:blockkeepsitrenderedandannounced. Reproduceinthehiddencomparison rowofharness-v2.html; three-engineproofandclass-removal/nativecontrols areinfindings.json. Fixrecommendation: preserveordinarynativehiddenpresentationwithoutchangingdeliberatecallerCSSoverrides; addgeometry+ARIAnativecontrolregression. No implementationfix, baselineupdate, issuecreation orapprovalsperformed; independentfixreverificationpending.

Evidence for finding: [Chromium](images/chromium-hidden-confirmation.png), [Firefox](images/firefox-hidden-confirmation.png), [WebKit](images/webkit-hidden-confirmation.png), raw/*-followup.json. Allthreeimagesactuallyopenedwithvisiontooling.

Oracle/discovery gaps in existing tests: ${methodologyGaps.join(' ')}

Remaining limits: ${unverified.join(' ')}

Baseline candidates/humanreview: UNVERIFIED; no candidates generated, no signoff route invoked. Overall **FAIL** for confirmed CM-F01, with additional explicitFirefoxintegrationpaintUNVERIFIED. Nativeimage/crop/loading/props/input/SSR/RSC passing scopes are limited to executedmatrix.

## Images actually opened with vision tooling

${imagesViewed.map(p=>`- [${path.basename(p)}](images/${path.basename(p)})`).join('\n')}

## Accessible references and publication curation

- Official MD3 exactspecs/guidelines/accessibilityURLs were browser-readHTTP200; metadata in source-access-control.json, no website revisionprovided. Figma paritynotclaimed.
- [HTML img](https://html.spec.whatwg.org/multipage/embedded-content.html#the-img-element), [hidden](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute), [rendering](https://html.spec.whatwg.org/multipage/rendering.html#attributes-for-embedded-content-and-images), LivingStandardupdated2026-11-27/accessed2026-11-29.
- [CSS Images3object-fit](https://www.w3.org/TR/css-images-3/#the-object-fit),2023-12-18CRD/accessed2026-11-29; [WAI altdecisiontree](https://www.w3.org/WAI/tutorials/images/decision-tree/) accessed2026-11-29.
- Publicdesign/types/exports/workflow at auditedHEAD; relevant componentimplementation/tests readonlyafterinitialinventory. ExactAndroidXtokensarenotneededtojudgeimagehelpernativebehavior andnoinheritednumericalcardtokenclaimsare made.
- **Local-only do not publish:** source-local/ holdswholesaleofficialreferencebodydownloads. Publicsafe source-access-control.json containsaccessmetadataandshortparaphrasesonly. Ownharness/mediaassets/diagnostics/screenshotsmaybecuratedbyparent. No thirdpartypublichosting orassetuploadperformed.
`;
await writeFile(path.join(base,'report.md'),report);
console.log(JSON.stringify({findings:findings.length,imagesViewed:imagesViewed.length,checklistRows:checklist.length,overall:summary.overall,completedAt:summary.completedAt},null,2));
