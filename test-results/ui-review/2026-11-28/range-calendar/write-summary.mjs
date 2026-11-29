import { readFile, writeFile, stat, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const dir=new URL('.',import.meta.url).pathname;
const rel='test-results/ui-review/2026-11-28/range-calendar/';
const images=[
'storybook-playground.png','storybook-right-to-left.png','storybook-three-months.png',
'rtl-arabic.png','fractional-preview.png','narrow320.png','dark.png','forced-colors.png',
'motion-next-0.png','motion-next-1.png','motion-prev-0.png','motion-rtl-next-0.png','motion-reduced-media-0.png',
'storybook-rtl-control.png','firefox-core.png','webkit-core.png',
'nested-dark.png','touch.png','forced-preview.png','viewport320.png','reduced-toggle-70ms.png','storybook-rtl-timing-0.png',
'reduced-first-control1-65ms.png','normal-first-control-65ms.png','reduced-first-control2-65ms.png',
'text200-corrected.png','nested-scroll-last.png','uk-weeks.png','week-year.png','large-text-long-controls.png',
'prop-toggle-65ms.png','dark-prev-both-panels-60ms.png','dark-rtl-prev-both-panels-60ms.png','dark-narrow-reduced-60ms.png',
'endpoint-color-intermediate.png','endpoint-color-settled.png','dark-narrow-reduced-no-capture-after.png',
'complete-light.png','wrap720.png','wrap360.png','scroll-transform.png','production-range.png',
'color-native-contact.png','color-native-16.png','color-native-17.png','color-native-18.png',
].map(p=>rel+p);
const audit=JSON.parse(await readFile(`${dir}audit-results.json`,'utf8'));
const story=JSON.parse(await readFile(`${dir}storybook-probe.json`,'utf8'));
const findings=JSON.parse(await readFile(`${dir}findings.json`,'utf8'));
const inventory=await readFile(`${dir}initial-inventory.md`);
const evidence=(...names)=>names.map(n=>rel+n);
const checklist=[
{category:'Functional correctness',status:'PASS',evidence:evidence('audit-results.json','advanced-results.json','final-checks.json'),limits:'Finite date/value/validation/API cases; exhaustive Temporal inputs not run.'},
{category:'Behavioral correctness',status:'FAIL',evidence:evidence('targeted-results.json','prop-toggle-results.json'),limits:'RC-F01 replays completed navigation on preference/prop reenable. Other tested event/controlled/drag paths pass.'},
{category:'Visual correctness',status:'FAIL',evidence:evidence('color-native-16.png','color-native-17.png','color-native-18.png','endpoint-color-video-results.json'),limits:'RC-F02 endpoint confirmation flash; native review establishes occurrence, not exact duration. No Figma parity.'},
{category:'Motion correctness',status:'FAIL',evidence:evidence('motion-next.json','motion-prev.json','motion-rtl-next.json','motion-extra-results.json','targeted-results.json','prop-toggle-results.json'),limits:'RC-F01 confirmed; ordinary page envelopes/intermediate poses adequate. Color recorder gaps remain; native frames reviewed.'},
{category:'Layout stability',status:'FAIL',evidence:evidence('targeted-results.json','motion-extra-control-results.json'),limits:'RC-F01 displaces already-settled grid336px. Ordinary paging and wrapping stable. Original screenshot1x1 event retained as capture artifact.'},
{category:'Accessibility',status:'FAIL',evidence:evidence('axe.json','audit-results.json','color-native-16.png','color-native-17.png'),limits:'Static axe0violations and manual semantics/focus pass; selected endpoint legibilityRC-F02 remains. Actual AT unverified; no formal whole-library WCAG verdict.'},
{category:'Keyboard interaction',status:'PASS',evidence:evidence('audit-results.json','investigation-results.json'),limits:'Actual Tab/arrows/Home/End/Page/Shift+Page/Enter/Space, skip, RTL and cross-panel focus. Exhaustive clamps delegated to Calendar owner.'},
{category:'Touch interaction',status:'PASS',evidence:evidence('advanced-results.json','investigation-results.json','touch.png'),limits:'Emulated taps390x844, actual innerWidth/clientWidth390 and viewport meta verified. Physical touch/pen/OS cancellation unverified.'},
{category:'Responsive behavior',status:'PASS',evidence:evidence('audit-results.json','targeted-results.json','investigation-results.json','final-checks.json'),limits:'Actual320px viewport,360/720/347.5 parents,3-to2-to1 wrapping, resize,32px computed text; finite layouts. Capture-free narrow motion control adequate.'},
{category:'Integration',status:'PASS',evidence:evidence('investigation-results.json','targeted-results.json','advanced-results.json','final-checks.json','nested-scroll-last.png'),limits:'Public package with Surface/scroll/transform/nested Dialog+Popover/production Next/ref. Parent overlay full exit lifecycle outside independent owner scope.'},
{category:'Theme compatibility',status:'FAIL',evidence:evidence('dark.png','forced-colors.png','forced-preview.png','endpoint-color-video-results.json'),limits:'Static light/dark/forced-color states inspected; RC-F02 direct light-theme transition defect. No all-theme conformance claim.'},
{category:'RTL',status:'PASS',evidence:evidence('rtl-arabic.png','audit-results.json','motion-rtl-next.json','dark-rtl-prev-both-panels.json'),limits:'Inherited Arabic RTL controls/keyboard/forward+reverse motion; finite locales/dates.'},
{category:'SSR and hydration',status:'PASS',evidence:evidence('production-server.html','advanced-results.json','production-range.png'),limits:'Production /calendars server range/date headings and interactive selection; no observed mismatch with fixed ISO today/value.'},
{category:'RSC compatibility',status:'PASS',evidence:evidence('production-server.html','advanced-results.json','environment.json'),limits:'Existing server route imports built public RangeCalendar client boundary; inspected preserved directive/root barrel. Global package checks not rerun.'},
{category:'Browser compatibility',status:'UNVERIFIED',evidence:evidence('audit-results.json','firefox-core.png','webkit-core.png'),limits:'Core completion and cross-panel keyboard/styles pass Chromium156.0.8078.4/Firefox157/WebKit27.2. Advanced matrix primarily Chromium; no blanket3-engine motion/AT signoff.'},
];
const summary={component:'RangeCalendar',slug:'range-calendar',result:'FAIL',discoverySavedAt:(await stat(`${dir}initial-inventory.md`)).mtime.toISOString(),firstUiCheckAt:story.firstUiCheckAt,initialInventorySha256:createHash('sha256').update(inventory).digest('hex'),completedAt:new Date().toISOString(),worktree:'7d51532e4ab8785c9ccca063079a47de7272f435',browsers:audit.browsers,environment:JSON.parse(await readFile(`${dir}environment.json`,'utf8')),checklist,findingsCount:findings.length,findings:findings.map(f=>({id:f.id,title:f.title,severity:f.severity,confidence:f.confidence})),methodologyGaps:[
'Static axe/end-state screenshots do not cover foreground/fill synchronization or dynamic reduced-motion reenable.',
'Full-page screenshot can transiently produce a1x1 viewport in the shared recorder. Preserve those failures; rerun without concurrent capture and treat viewport continuity as an adequacy signal.',
'Assert actual mobile innerWidth/clientWidth and computed enlarged font; parent font-size200% alone does not change rem-based component typography.',
'Closed overlay does not mount the calendar, and date bounds/edit position can change the initial visible window. Fixture readiness must follow the intended scenario.',
'Existing RangeCalendar browser tests have no seed requirement IDs for these newly discovered contracts; local IDs retained for later registry/regression additions.',
],unverified:[
'Exact56px navigation-button prescription: public phrase ambiguous; pinned AndroidX numeric file inaccessible. Actual header56/buttons48/day48 measured.',
'Figma parity, Material JS-only specs measurements, physical touch/pen/OS keyboard/AT and canonical Linux screenshot comparisons.',
'Full advanced Firefox/WebKit motion/layout/a11y matrix, exhaustive locales/predicates/Temporal input types and invalid runtime prop combinations.',
'Exact duration and continuous interpolation of endpoint color mismatch:55–60ms rAF gaps retained; native frames reviewed establish occurrence only.',
'Global packaging/tree-shaking/performance suites and every overlay exit/focus-return lifecycle; diagnostic Vite is not a production performance oracle.',
'Post-fix independent re-verification and human baseline approval: no fixes/baseline candidates or approvals were made in this audit-only task.',
],imagesViewed:images,references:[
{url:'https://m3.material.io/components/date-pickers/specs',access:'JavaScript-only; no measurements claimed'},
{url:'https://developer.android.com/develop/ui/compose/components/datepickers',access:'readable official Android range purpose/state; web inline adaptation documented locally'},
{url:'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/',access:'readable; grid keyboard/announcements only, no inline modal trap'},
{url:'https://www.w3.org/WAI/ARIA/apg/patterns/grid/',access:'readable; composite roving focus'},
{url:'https://mui.com/x/api/date-pickers/date-range-calendar/',access:'readable v9.18 API behavior reference; local differences preserved'},
{url:'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',access:'readable;2D-layout exception retained'},
{url:'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',access:'readable; documented library48px target stronger in ordinary layout'},
{url:'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',access:'readable during A9; supports readability rationale/calculation without universal transient oracle'},
],baselineApproval:'UNVERIFIED; none generated/submitted',issueCreation:'Parent only; this agent created no Issues.'};
for(const f of findings){for(const path of f.evidence)await access(new URL(`../../../../${path}`,import.meta.url));}
for(const path of images)await access(new URL(`../../../../${path}`,import.meta.url));
if(checklist.length!==15||!summary.discoverySavedAt||summary.firstUiCheckAt<=summary.discoverySavedAt)throw new Error('Invalid discovery/checklist contract');
await writeFile(`${dir}summary.json`,JSON.stringify(summary,null,2));
console.log(JSON.stringify({result:summary.result,findings:findings.length,imagesViewed:images.length,discoverySavedAt:summary.discoverySavedAt,firstUiCheckAt:summary.firstUiCheckAt,checklistRows:checklist.length}));
