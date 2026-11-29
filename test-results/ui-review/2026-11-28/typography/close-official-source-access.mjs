import {readFile,writeFile,appendFile,readdir} from 'node:fs/promises';
const dir=new URL('./',import.meta.url);
const rel='test-results/ui-review/2026-11-28/typography/';
const read=async file=>JSON.parse(await readFile(new URL(file,dir),'utf8'));
const raw=await read('official-source-local/browser-access-raw.json');
const views=await read('official-source-local/viewport-views.json');
const preflight=await read('source-access-preflight.json');
const hypothesis=await read('language-height-hypothesis.json');
const language=await read('language-height-results.json');
const fonts=await read('language-height-platform-fonts.json');
const findings=await read('findings.json');
const summary=await read('summary.json');
const completedAt=new Date().toISOString();
const localOnlyDoNotPublish=(await readdir(new URL('official-source-local/',dir))).map(f=>rel+'official-source-local/'+f);
const factMap={
 'type-scale':[
  'The scale pairs 15 baseline styles with 15 emphasized styles over the same role and size families.',
  'Emphasized styling uses greater weight and may adjust other properties; components retain baseline styling unless the matching emphasized token is chosen.',
  'Brand and plain typefaces are customizable; both default to Roboto. Web sizes use rem with a 16px-root conversion example.',
  'Current language-height guidance distinguishes four script categories and recommends adapting context. It does not establish an automatic detection contract for this independent fixed-scale component.',
 ],
 'applying-type':[
  'Five role families each have three sizes and serve different content hierarchies; body styling is intended for sustained reading.',
  'Web typesetting uses CSS line height, padding and bounding boxes; Android baseline measurements are a separate platform method.',
  'Readability guidance gives approximate line-height ratios; these do not replace the independently pinned exact token measurements.',
  'Text contrast guidance uses 3:1 for large text and 4.5:1 for small text. It recommends surface text colors and underlined primary/tertiary hyperlinks.',
 ],
 overview:[
  'The overview describes 30 styles split equally between baseline and emphasized sets.',
  'Its visible update sections date language-script height support to August 2026 and the emphasized expressive update to May 2025.',
  'Variable fonts are an expressive option, not evidence that every text use must include a variable font. Official Web Expressive implementation availability is listed separately from the design guidance.',
 ],
};
const imagesReviewed=[
 'official-source-local/type-scale-view-1.png',
 'official-source-local/type-scale-view-3.png',
 'official-source-local/applying-type-view-2.png',
 'official-source-local/applying-type-view-3.png',
 'official-source-local/overview-view-1.png',
];
const pages=raw.pages.map(p=>({
 exactURL:p.exactURL,
 finalURL:p.finalURL,
 status:p.httpStatus,
 access:'ARTICLE_READY_CONFIRMED_IN_REAL_CHROMIUM_WITH_JAVASCRIPT',
 navigationStartedAt:p.navigationStartedAt,
 articleReadyAt:p.articleReadyAt,
 reviewedAt:completedAt,
 revision:null,
 revisionStatus:'Unknown: no article content hash or full revision identifier was exposed in the reviewed page.',
 displayedUpdateDates:p.slug==='overview'?['August 2026: language-script height support','May 2025: emphasized expressive update']:[],
 articleReadyProof:{title:p.metadata.title,visibleBodyCharacters:p.metadata.bodyLength,mainCount:p.metadata.mainCount,h1Typography:p.metadata.headings.some(h=>h.tag==='H1'&&h.text==='Typography'),relevantHeadings:p.metadata.headings.filter(h=>({
  'type-scale':['Type scale','M3 type scale','Emphasized type styles','Language height support'],
  'applying-type':['Applying type','Roles','Using padding and bounding boxes','Ensuring readability','Color & contrast'],
  overview:['Updates','Language script height support','M3 Expressive update'],
 }[p.slug]).includes(h.text)).map(h=>h.text),failedRequestCount:p.failedRequests.length,pageErrorCount:p.pageErrors.length},
 facts:factMap[p.slug],
 visualScope:'Article text and selected source viewport screenshots reviewed. Some illustration placeholders remained blurred/lazy-loaded; no diagram or Figma pixel parity inferred.',
 localOnlyDoNotPublish:p.localOnlyDoNotPublish.concat(views.filter(v=>v.exactURL===p.exactURL).map(v=>v.file)),
}));
const access={
 component:'Typography',
 scope:'Bounded official-source-access closure of the existing independent audit; original component matrix not rerun.',
 preflightSavedAt:preflight.savedAt,
 firstReferenceNavigationAt:raw.pages[0].navigationStartedAt,
 completedAt,
 browser:raw.browser,
 originalDiscoverySavedAt:summary.discoverySavedAt,
 originalFirstLibraryComponentUiAt:summary.firstUiCheckAt,
 sourceAccessCorrection:'The original web extractor returned a JavaScript shell. Exact Typography articles render successfully in the real browser; source unavailability is withdrawn. This is a reference-access correction, not a retrospective blind derivation.',
 priorExposure:preflight.priorExposure,
 sources:pages,
 reusedPinnedSources:[
  {exactURL:'https://raw.githubusercontent.com/androidx/androidx/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt',revision:'160825094a81825468a95b115bfb1b541e549856',tokenVersion:'v0_103',status:null,access:'REUSED_ORIGINAL_DIRECT_HTTPS_READ_BEFORE_INITIAL_INVENTORY',note:'Original retrieval did not persist an HTTP status field. Size/line-height/weight/emphasized-tracking expectations and original three-engine results are reused without redownload or broad UI rerun.'},
  {exactURL:'https://raw.githubusercontent.com/androidx/androidx/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypefaceTokens.kt',revision:'160825094a81825468a95b115bfb1b541e549856',tokenVersion:'v0_103',status:null,access:'REUSED_ORIGINAL_DIRECT_HTTPS_READ_BEFORE_INITIAL_INVENTORY',note:'Original font-family/weight reference retained.'},
 ],
 reconciliation:[
  {invariantIds:['TYP-02','TYP-03','TYP-06'],disposition:'Existing role/emphasis/custom-font/rem contract supported. No numeric replacement or new universal weight rule introduced.'},
  {invariantIds:['TYP-04','TYP-09'],disposition:'Web bounding-box/line-height guidance supports the original platform-specific layout method; it does not impose Android baseline offsets or animation on static text.'},
  {invariantIds:['TYP-06','TYP-08','TYP-12'],disposition:'Official default surface colors and hyperlink recommendations differ in scope from the documented color=inherit polymorphic API. Explicit named colors and native underline are supported. Documented inherited-color adaptation is not reclassified as an accidental defect.'},
  {invariantIds:['TYP-H14'],disposition:'Language-height guidance adds a source/version and legibility hypothesis. No automatic language detection or percentage enlargement promise was inferred; one bounded native-host comparison executed below.'},
 ],
 boundedAffectedControl:{
  id:'TYP-H14',hypothesisSavedAt:hypothesis.savedAt,firstNewComponentUiAt:language.firstNewComponentUiAt,completedAt:language.completedAt,harnessVersion:'typography-language-v1',browser:language.browser,
  sourceInformedScope:'Default bodyLarge 16/24 Thai and Hindi multiline text, auto-height and overflow-visible parents; equivalent bare p fixed metrics plus native normal-line-height control.',
  cases:language.cases.map(c=>({language:c.lang,domContentEqual:c.domContentEqual,explicitMetricsEqual:c.explicitMetricsEqual,paragraphHeightEqual:c.paragraphHeightEqual,withinAutoHeightParent:c.withinAutoHeightParent,typographyHeight:c.measurements[0].box.height,nativeFixedHeight:c.measurements[1].box.height,nativeNormalHeight:c.measurements[2].box.height,platformFonts:fonts.rows.find(f=>f.id===`${c.lang}-type`).fonts.map(f=>f.familyName)})),
  viewedImage:rel+'language-height-chromium.png',
  imageReviewedAt:completedAt,
  inkObservation:'No observed Typography-only clipping or overlap in the viewed strings; matching fixed-metric native hosts use the same platform fallback fonts and line boxes. Range rectangles alone are not painted-ink measurements.',
  status:'PASS_FOR_TESTED_STRINGS_AND_PLATFORM_ONLY',
  remaining:'Automatic adaptation, all script categories/fonts/platforms and latest live-token version parity remain UNVERIFIED; no forced new feature Issue.',
  nextDiscriminatingCheck:'If a concrete tall-script report arises, compare the same text and font against native fixed and normal line-height hosts, inspect ink at requested font/root scale, and establish a supported-contract violation before classification.',
  recorderArtifact:'Initial optional CDP fallback-font probe omitted CSS.enable. Original failure retained in language-height-results.json; metadata-only retry with agents enabled succeeded in language-height-platform-fonts.json.',
 },
 newComponentUiChecksOnly:['TYP-H14 bounded Thai/Hindi native-host comparison'],
 findingDelta:{before:findings.length,after:findings.length,added:[],removed:[],changed:[],explanation:'No actionable defect or proposal follows from source access or the bounded control. Existing findings.json remains unchanged.'},
 initialInventoryPreserved:true,
 noFullFigmaParityClaim:true,
 referenceImagesActuallyViewed:imagesReviewed.map(x=>rel+x),
 localOnlyDoNotPublish,
};
await writeFile(new URL('source-access-control.json',dir),JSON.stringify(access,null,2)+'\n');
await writeFile(new URL('summary.before-official-source-access.json',dir),JSON.stringify(summary,null,2)+'\n');
summary.sourceAccessClosure={completedAt,artifact:rel+'source-access-control.json',sourcesConfirmed:pages.length,findingDelta:0,initialInventoryPreserved:true,firstNewComponentUiAt:language.firstNewComponentUiAt,boundedControl:'TYP-H14 Thai/Hindi native-host legibility comparison only'};
summary.unverified=summary.unverified.map(text=>text.startsWith('Rendered official MD3 pages and Figma visual parity:')?'Figma visual parity remains unclaimed/not required; the exact official MD3 Typography articles are now confirmed accessible and read in Chromium. Original web-extractor shell limitation is closed.':text);
for(const row of summary.checklist) {
 if(row.category==='Visual correctness') row.limits='Viewed three-engine role sheets and original boundary images; pinned numeric scope reused. Exact official MD3 Typography articles now rendered/read and reconciled. WebKit forced-color appearance and unrequested Figma/latest-live-token pixel parity remain outside signoff.';
 if(['Visual correctness','Responsive behavior'].includes(row.category)) row.evidence.push(rel+'source-access-control.json',rel+'language-height-chromium.png');
}
summary.imagesViewed.push(rel+'language-height-chromium.png');
summary.referenceImagesViewedLocalOnly=imagesReviewed.map(x=>rel+x);
summary.localOnlyDoNotPublish=localOnlyDoNotPublish;
summary.methodologyGaps.push('Official MD3 JavaScript shell from text extraction is not source unavailability: exact article URLs must be attempted in the available JavaScript browser. Closure source-access-control.json confirms exact Typography pages.');
summary.completedAt=completedAt;
await writeFile(new URL('summary.json',dir),JSON.stringify(summary,null,2)+'\n');
const appended=`\n\n## Official-source-access closure — ${completedAt}\n\nThe earlier report’s claim that the rendered official MD3 articles were unavailable is superseded.\nIt described a **text-extractor limitation**, not site access. The exact articles were opened/read in\nreal Chromium ${raw.browser.version}; all returned HTTP 200 without redirect:\n\n${pages.map(p=>`- [${p.exactURL}](${p.exactURL}): article ready ${p.articleReadyAt}; ${p.articleReadyProof.visibleBodyCharacters} visible body characters, relevant article headings confirmed.`).join('\n')}\n\nPreflight source correction saved mechanically at **${preflight.savedAt}**. Original inventory save\n${summary.discoverySavedAt} and first original library UI ${summary.firstUiCheckAt} remain unchanged.\nThis correction follows the original completed UI audit and disclosed site-access control; it is not\na claim of blind source derivation. Per-page content revision is **unknown/null**. Overview visibly dates\nlanguage-height support to August 2026 and the expressive emphasis update to May 2025; these dates do\nnot identify the exact article revision. The original direct-read AndroidX v0_103 reference and all\noriginal numerical/browser evidence are reused. No broad UI matrix was rerun.\n\nSanitized metadata/fact reconciliation and finding delta: [source-access-control.json](source-access-control.json).\nThe 15+15 role/emphasis sets, customizable brand/plain fonts, rem web sizing, CSS line-box/padding method\nand contrast guidance support existing invariants. The public inherit-color default remains a documented\nweb adaptation; guidance about surface/link colors does not rewrite that polymorphic API automatically.\nApproximate readability ratios do not replace exact pinned token measurements. No new parity defect\nis inferred, and full Figma parity is not claimed.\n\n### Timed source-informed hypothesis TYP-H14\n\nThe newly read language-height guidance raised a bounded legibility question. Its criterion and\nexceptions were saved at **${hypothesis.savedAt}** in [language-height-hypothesis.json](language-height-hypothesis.json),\nbefore the first new component observation **${language.firstNewComponentUiAt}**. No automatic detection,\nmandatory medium category or numerical percentage increase became a requirement.\n\nOne Chromium-only Thai/Hindi multiline control used default bodyLarge16/24 and equivalent bare\nparagraphs at independently specified16/24, plus native normal line height. Both fixed-metric hosts\nwere72px high over three lines, had the same DOM text, computed properties, and per-line rectangles.\nNative normal line height produced66px Thai and75px Hindi, illustrating legitimate font-dependent\nvariation. Chromium reports identical fallback-font sets in each control: Thonburi for Thai, Kohinoor\nDevanagari for Hindi, with Roboto handling available glyphs. The initial optional CDP font probe lacked\nCSS.enable; that diagnostic failure is preserved and the metadata-only enabled-agent retry is retained.\n\nThe [actual image](language-height-chromium.png) was viewed: no Typography-only clipping/overlap was\nobserved in these strings. This supports **PASS only for the tested strings/default metrics/fonts/platform**.\nRange rectangles do not independently measure painted ink. All-script/platform completeness, latest\nlive-token version parity and automatic adaptation remain **UNVERIFIED**. A next check needs a concrete\ntext/font/scale repro, equivalent native controls and ink inspection; no feature Issue is forced by\nsource advice alone. Raw evidence: language-height-results.json and language-height-platform-fonts.json.\n\n### Reference artifact handling and result delta\n\nSelected local-only official views actually opened with vision tooling:\n\n${imagesReviewed.map(p=>'- `'+p+'`').join('\n')}\n\nWhole article text, full reference screenshots, viewport source images and raw article metadata live\nunder **official-source-local/** and are explicitly listed in localOnlyDoNotPublish. They must not be\npublished/uploaded as audit evidence. Some reference illustrations remained blurred/lazy placeholders;\nonly loaded text/metadata and viewed text regions establish the source-access facts.\n\n**Findings unchanged: ${findings.length}; added0, removed0.** findings.json is unchanged. Overall status\nremains UNVERIFIED for retained platform/coverage limits, particularly WebKit forced colors. The official\narticle access gap is closed. No product/tests/baselines changed and no baseline approval was issued.\n`;
await appendFile(new URL('report.md',dir),appended);
await appendFile(new URL('amendments.md',dir),`\n\n## Source-access correction ${completedAt}\n\nExact official MD3 Typography articles now confirmed HTTP200/article-ready in real Chromium. Original\nweb shell was extractor-only. See source-access-control.json and appended report section. TYP-H14\nhypothesis saved ${hypothesis.savedAt}; first bounded new component UI ${language.firstNewComponentUiAt}.\nOnly Thai/Hindi native-host legibility control added; no auto-adaptation requirement and no finding delta.\nInitial inventory unchanged; original library evidence reused; source reference copies marked local-only.\n`);
console.log(JSON.stringify({completedAt,confirmedArticles:pages.length,findingsBefore:findings.length,findingsAfter:findings.length,boundedControl:access.boundedAffectedControl.status,localOnlyFiles:localOnlyDoNotPublish.length,initialInventoryPreserved:true}));
