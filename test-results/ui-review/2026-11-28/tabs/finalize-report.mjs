import{readFile,writeFile,appendFile,stat}from'node:fs/promises';
import{createHash}from'node:crypto';
import path from'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),prefix='test-results/ui-review/2026-11-28/tabs/';
const read=async file=>JSON.parse(await readFile(path.join(dir,file),'utf8'));
const at=new Date().toISOString();
const timestamps=await read('raw/timestamps.json'),audit=await read('raw/audit-results.json'),findings=await read('findings.json');
const staticImages=['chromium-storybook-primary.png','firefox-storybook-secondary.png','webkit-nested.png','chromium-live-direction.png','chromium-constrained-resize-rtl-failure.png','firefox-constrained-rtl-large.png','webkit-overlay-dark.png','chromium-live-ltr-to-rtl-settled.png','webkit-live-rtl-to-ltr-settled.png','chromium-forced-colors-control.png','webkit-forced-colors-control.png','chromium-next-no-js.png','chromium-touch.png','chromium-touch-swipe-unchanged.png','native-chromium-expressive-0.9.png'];
const contacts=(await read('raw/native-frame-index.json')).map(x=>x.contact);
const late=(await read('raw/late-frame-index.json')).map(x=>x.contact);
const imagesViewed=[...staticImages.map(n=>`images/${n}`),...contacts,...late].map(p=>prefix+p);
if(imagesViewed.length!==35){throw Error(`Unexpected viewed inventory ${imagesViewed.length}`);}
for(const image of imagesViewed){await stat(path.join(dir,image.slice(prefix.length)));}
const statuses=[
 ['Functional correctness','PASS','01–04 selection/cancellation/fallback/nested/native root; native form non-submit. Reset/polymorphic API not applicable.'],
 ['Behavioral correctness','FAIL','13 inherited direction; basic/static behavior passes.'],
 ['Visual correctness','FAIL','09 actual native secondary indicator paint escapes row; viewed35 images.'],
 ['Motion correctness','FAIL','09 secondary paint;10 Chromium expressive primary reduced cadence remains unverified.'],
 ['Layout stability','FAIL','09 overflow crosses group boundary despite stable list/tab/label rectangles;08 precision limit.'],
 ['Accessibility','FAIL','13 inherited direction keyboard mismatch; default axe0/semantic controls pass. WebKit forced colors/AT speech unverified.'],
 ['Keyboard interaction','FAIL','13; corrected fresh pointer/keyboard entry/exit pass in3engines; representative disabled/no-loop pass.'],
 ['Touch interaction','PASS','Chromium real emulated tap, verified375CSSpx. Physical devices unverified; swipe excluded by current contract.'],
 ['Responsive behavior','UNVERIFIED','Constrained/large text/resize/local scroll pass narrowly; strict0.5px whole-target reveal limited by native0.578px residual.'],
 ['Integration','FAIL','13/09; nested retention, native hidden/inert/form and Dialog/Popover/Next pass. Child custom-ID behavior delegated.'],
 ['Theme compatibility','UNVERIFIED','Representative light/dark/material/forest and schemes exercised. WebKit real forced-color adjustment unavailable.'],
 ['RTL','FAIL','13 live inherited direction; fresh static and explicit controls work.'],
 ['SSR and hydration','PASS','Three-engine production Next server markup/interaction, Chromium JS-disabled explicit selection/style/stream content.'],
 ['RSC compatibility','PASS','Scoped real server-authored Next composition, Suspense/RSC markers, preserved emitted client/CSS boundaries; no client-root purity claim.'],
 ['Browser compatibility','FAIL','Both defects reproduce in all3 actual engines; named narrow passing scopes retained.']
];
const summary={
 component:'Tabs',slug:'tabs',result:'FAIL',...timestamps,reportWrittenAt:at,worktree:'/Users/abriginets/react-md3e',commit:'7d51532e4ab8785c9ccca063079a47de7272f435',
 initialInventorySha256:createHash('sha256').update(await readFile(path.join(dir,'initial-inventory.md'))).digest('hex'),
 environment:{os:'macOS27.2.1 (26B131)',arch:'arm64',node:'26.13.1',firefoxAppData:'/private/tmp/react-md3e-qa-firefox-tabs',storybook:6106,diagnosticVite:6206,productionNext:3100},
 browsers:audit.browsers,
 checklist:statuses.map(([category,status,note])=>({category,status,evidence:[prefix+'report.md',prefix+'raw/audit-results.json',prefix+'raw/investigation-results.json'],limits:note})),
 findingsCount:findings.length,findingBreakdown:{confirmed:2,proposal:1,severity:{medium:1,low:2}},
 methodologyGaps:[
  'Existing tests do not protect live inherited direction updates or intermediate full-width secondary indicator row confinement; no matching Tabs seed registry requirement found.',
  'Input-only Tab-exit assertion was an invalid oracle for panels beginning with meaningful nonfocusable content. Original failures retained and corrected real sequences rerun.',
  'Native scroll rounding and unsupported WebKit forced-color adjustment require bare controls; media matches/attribute presence alone are insufficient.',
  'Native video start and page performance timelines differ; exact cross-timeline synchronization is not assumed. Original cadence failures retained.'
 ],
 unverified:[
  'Chromium expressive primary reduced path: maximum rAF gap50.9/51ms exceeds predeclared50ms.',
  'Original Chromium primary expressive interrupted capture max gap50.5ms; isolated ordinary normal control46.1ms does not erase that limit.',
  'Strict0.5px complete-target reveal at native scroll extreme: bare Chromium control reproduces0.578125px residual.',
  'WebKit real forced-colors adjustment: unsupported CSS; both native controls retain author colors despite media match.',
  'Physical touch, screen-reader speech, Figma node parity, canonical Linux raster baselines/CI.',
  'Production bundle tree-shaking/performance, progressive streaming chunk timing, velocity-preserving retargeting, secondary-standard intermediate matrix.',
  'Consumer custom Tab/TabPanel IDs are separate-owner investigations, outside this default-ID composition evidence.'
 ],
 imagesViewed,imagesViewedCount:imagesViewed.length,
 localOnlyDoNotPublish:[prefix+'source-local/'],publicSafeSourceMetadata:[prefix+'source-access-control.json'],
 ownBrowsersAndCommandsClosed:true,productTestsBaselinesChanged:false,issuesOrAssetsPublished:false,baselineApproval:'NOT APPLICABLE — no baseline candidates or signoff',
 handoff:'Consolidate TABS-001 with independently demonstrated shared-hook consumers and TABS-002 with dedicated TabList owner. TABS-003 is optional capability proposal, not a regression.'
};
await writeFile(path.join(dir,'summary.json'),JSON.stringify(summary,null,2)+'\n');
let report=await readFile(path.join(dir,'report.md'),'utf8');const templateStart=report.indexOf('\nTask / original requirements:\n');if(templateStart!==-1){report=report.slice(0,templateStart)+'\n';}await writeFile(path.join(dir,'report.md'),report);
await appendFile(path.join(dir,'amendments.md'),`\n## A2–A4 — post-observation record saved ${at}\n\nA2: original input-only Tab-exit diagnostic oracle invalid; APG/panel content structure supports panel stop. Invariant06 unchanged; original failures preserved and fresh full sequences rerun in raw/investigation-results.json.\n\nA3: strict0.5px full-target reveal diagnostic fails by0.578125px in Chromium. Bare native flex scrollport with identical fractional widths reproduces exactly. No tolerance changed and that precision claim remains UNVERIFIED; local reveal/hit/page-scroll outcomes are separately evidenced.\n\nA4: original Chromium expressive cadence50.5/50.9ms and separate reduced control51ms exceed predeclared50ms; retain limits. A separate normal primary46.1ms control passes its unchanged cadence. Native frames inspected. No spatial envelope or threshold was fitted to the observation.\n\nParent later disclosed a child-custom-ID association lead, after this audit had begun. No sibling reports/results were read or child defect assumed; default generated-ID evidence is scoped accordingly. The current optional panel-swipe gap was already identified as documented exclusion in the initial inventory; it is recorded only as a proposal, not a new violated invariant.\n`);
console.log(JSON.stringify({result:summary.result,findingsCount:summary.findingsCount,checklistRows:summary.checklist.length,imagesViewed:summary.imagesViewedCount,discoverySavedAt:summary.discoverySavedAt,firstUiCheckAt:summary.firstUiCheckAt,initialInventorySha256:summary.initialInventorySha256},null,2));
