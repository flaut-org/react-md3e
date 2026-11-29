import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const dir='test-results/ui-review/2026-11-28/dialog-content';
const rel=(path)=>`${dir}/${path}`;
const chronology=JSON.parse(await readFile(`${dir}/raw/chronology.json`,'utf8'));
const audit=JSON.parse(await readFile(`${dir}/raw/audit.json`,'utf8'));
const findings=[{
 id:'DC-F01',component:'DialogContent',title:'Default overflowing DialogContent cannot be scrolled with the keyboard',category:'accessibility',severity:'high',priority:'P1',confidence:'confirmed',
 description:'Pure-text DialogContent provides a working mouse scrollport but no reachable keyboard scroll target in the default modal composition. Fresh keyboard entry cycles between action buttons; PageDown, ArrowDown, End and Control+End leave scrollTop at zero and the final text out of view. This reproduces in the built long-content Storybook story and an isolated built-public-package consumer in Chromium, Firefox and WebKit. Explicit supported tabIndex={0} makes the same body reachable and scrollable and clears the serious axe scrollable-region-focusable violation. Keyboard and switch users can miss decision information.',
 steps:[
  'Open the built Storybook components-dialog--long-content story (http://127.0.0.1:6106/iframe.html?id=components-dialog--long-content&viewMode=story), or render a controlled Dialog with DialogTitle, default DialogContent containing enough ordinary paragraphs to overflow, and Cancel/Save DialogActions.',
  'Using only the keyboard, focus the opener and press Enter. Initial focus lands on Cancel.',
  'Cycle Tab and Shift+Tab through the modal and attempt PageDown, ArrowDown, End and Control+End. Observe that the body is never a focus target and does not scroll.',
  'Compare mouse-wheel scrolling over the body: all remaining text becomes visible.',
  'As a diagnostic control only, pass tabIndex={0} to the same public DialogContent. Keyboard focus reaches the body, native scroll keys expose the end, and axe no longer reports scrollable-region-focusable.'
 ],
 expected:'Default overflowing ordinary dialog text has a discoverable keyboard-only route to all of its content while action buttons remain reachable and title/actions retain the selected scrolling model. The contract does not require every nonoverflowing static body to be an additional tab stop or mandate a particular implementation.',
 actual:'Built story body remains at scrollTop=0 through five Tab/PageDown rounds in all three engines despite maxScroll=520. Isolated 32-paragraph body remains at 0 through six Tab/native-scroll-key rounds, with maxScroll=1309px Chromium, 1310px Firefox, 1306px WebKit; last text remains offscreen. Mouse and explicit tabIndex=0 controls reach the respective maximum and expose last text. Axe reports serious scrollable-region-focusable on the default body.',
 environment:{worktree:'/Users/abriginets/react-md3e',head:'7d51532e4ab8785c9ccca063079a47de7272f435',os:'macOS arm64',node:'26.13.1',npm:'11.20.0',browsers:audit.browsers,viewport:'1000x720 CSS px',motion:'normal',theme:'default light',fixtures:'Built Storybook and immutable harness importing built public package; Firefox isolated CFFIXED_USER_HOME. WebKit native action controls use explicit tabindex=0 in v2 to match built library Button keyboard path.'},
 invariantIds:['DC-04','DC-13'],
 sources:[
  {url:'https://m3.material.io/components/dialogs/accessibility',note:'Rendered exact page in real Chromium HTTP200 at 2026-11-28T22:46:10.021Z. Accessible dialog use includes reaching all extended content; keyboard navigation must remain usable.'},
  {url:'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',note:'SC2.1.1 keyboard equivalence; related sequential-focus scroll-region test rule. Accessed 2026-11-28, page revision Updated04October2026.'},
  {url:'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/dialog.md',note:'Public DialogContent scrollable body/native-prop contract and paper scrolling adaptation; doc accessed locally at the audited HEAD.'}
 ],
 evidence:[rel('images/chromium-component-keyboard.png'),rel('images/chromium-component-wheel.png'),rel('images/chromium-focusable-keyboard.png'),rel('images/firefox-component-keyboard.png'),rel('images/webkit-component-keyboard-v2.png'),rel('images/webkit-focusable-keyboard-v2.png'),rel('raw/keyboard-audit.json'),rel('raw/keyboard-audit-v2.json'),rel('raw/supplement.json'),rel('raw/amendment-dc13.json'),rel('keyboard-harness-v1.tsx'),rel('keyboard-harness-v2.tsx'),rel('report.md')],
 rootCause:'The static body supplies overflowY:auto but no default tabindex/focusable descendant in the pure-text case. Inside the modal focus cycle it is not a keyboard scroll target. Equivalent native div under the same modal reproduces; explicit tabindex0 on either control resolves the route. This does not establish a Base UI implementation defect.',
 suggestedSolution:'Provide a sensible default keyboard focus/scroll route for overflowing DialogContent, with supported consumer overrides, while retaining its native semantics, static CSS and server-compatible boundary. A default tabindex strategy is one possible solution; preserve documented initial focus/action order and avoid treating a consumer workaround as the product fix.',
 acceptanceCriteria:[
  'Fresh keyboard-only opening of default pure-text overflowing DialogContent can expose its final paragraph in Chromium, Firefox and WebKit without pointer input or DOM-driven scrolling.',
  'Tab/Shift+Tab still reach both action buttons and remain within the active dialog; native scroll input works through the chosen body-focus route.',
  'Axe does not report scrollable-region-focusable on the default overflowing body.',
  'Paper/fullScreen title/actions remain available during body scrolling; existing body-scroll behavior remains correct.',
  'Explicit native tabindex/ARIA/ref overrides remain supported, short/nonoverflowing body behavior is intentional, and DialogContent stays server-compatible.'
 ],
 regressionRecommendations:[
  'Add a source-linked default pure-text keyboard-scroll requirement to docs/testing/ui-requirements.json and an owner-colocated test after implementation is authorized.',
  'Use fresh actual keyboard open and sequential focus/native scroll keys; assert last-text visibility and actual scroll offset. Do not pre-add tabindex in the baseline fixture or substitute evaluate(scrollTo).',
  'Compare short/long, normal/reduced, compact/enlarged text and paper/fullScreen modes, while retaining paired title/body/actions geometry checks.',
  'Independently rerun DC-04/DC-08/DC-13 and affected accessibility/browser rows against the preserved original inventory and DC-13 amendment after the product fix.'
 ],
 affectedComponents:['DialogContent','Dialog']
}];
await writeFile(`${dir}/findings.json`,JSON.stringify(findings,null,2));
const viewed=['basic-short-top.png','paper-dark-rtl-large-top.png','paper-dark-rtl-large-bottom.png','fullscreen-body-large-bottom.png','storybook-long-top.png','storybook-long-bottom.png','firefox-rtl-fullscreen-bottom.png','webkit-paper-bottom.png','forced-colors-top.png','touch-bottom.png','native-video-no-preference-sheet.png','native-video-reduce-sheet.png','chromium-component-keyboard.png','chromium-component-wheel.png','chromium-focusable-keyboard.png','firefox-component-keyboard.png','webkit-component-keyboard-v2.png','webkit-focusable-keyboard-v2.png','no-title-v2.png','empty-v2.png','native-hidden-control.png','production-next-server-content.png','body-scroll-top.png','body-scroll-bottom.png','resize-narrow.png','constrained-parent-top.png'].map(f=>rel(`images/${f}`));
const checklist=[
 ['Functional correctness','PASS','DC-01/02/07/09 native props/ref/hidden/divider/form outcomes.','Finite native-div contract; no polymorphic API.'],
 ['Behavioral correctness','FAIL','DC-F01 default reading journey blocked; nested/task value scopes pass.','Root full dismissal audit is independently owned.'],
 ['Visual correctness','PASS','DC-03/06/07/11;26 state/native-frame images actually viewed.','No Figma or baseline approval.'],
 ['Motion correctness','PASS','DC-10 Chromium normal88/reduced52 paired samples, no violations; native decoded frames viewed.','Intrinsic motion N/A static body; Firefox/WebKit intermediate motion unverified.'],
 ['Layout stability','PASS','DC-04/06/10 scroll sibling stability, paired containment/order, reflow/resize.','Sampled frames, no continuous/sub-frame claim.'],
 ['Accessibility','FAIL','DC-13 serious axe scrollable-region-focusable and actual keyboard failure.','No complete assistive-technology certification.'],
 ['Keyboard interaction','FAIL','Default body inaccessible in all3; explicit tabindex0/child controls work.','Any legitimate alternative route acceptable; no universal extra-tabstop rule.'],
 ['Touch interaction','PASS','Emulated Chromium native gestures0→2611 scroll and one last-item tap event; actual390px viewport.','Physical device unverified.'],
 ['Responsive behavior','PASS','320x568 body200% typography,390x700,800x600,1000x720 and open resize.','True browser zoom of all chrome/arbitrary consumer content unverified.'],
 ['Integration','FAIL','Dialog plus default pure-text body keyboard failure; native form/nested/fullScreen/body-scroll/constraint scopes pass.','Other composition parts independently owned.'],
 ['Theme compatibility','PASS','Light/dark/forced-colors border/readability and token/font inheritance.','Arbitrary custom themes unverified.'],
 ['RTL','PASS','Arabic dark/enlarged320px and Firefox/WebKit compact fullScreen samples.','All locales/scripts not claimed.'],
 ['SSR and hydration','PASS','Built public Node static render and production Next actual server-authored content/no hydration console errors.','No server-visible portal claim.'],
 ['RSC compatibility','UNVERIFIED','Built content leaf directive-free with JSX-runtime/static-style imports; production composition sampled.','Dedicated Flight/streaming/full server graph command not executed by this reviewer.'],
 ['Browser compatibility','FAIL','Chromium156.0.8078.4 / Firefox157.0 / WebKit27.2 default keyboard defect.','Finite macOS arm64 browser scope; other OS/platforms unverified.']
].map(([category,status,evidence,limits])=>({category,status,evidence,limits}));
const summary={component:'DialogContent',slug:'dialog-content',overall:'FAIL',...chronology,reportSavedAt:new Date().toISOString(),head:'7d51532e4ab8785c9ccca063079a47de7272f435',browsers:audit.browsers,checklist,findingsCount:findings.length,confirmedFindings:1,proposals:0,methodologyGaps:[
 'Direct scrollTo tests bypass real keyboard operability; pure-text default scroll access must be tested independently of geometry.',
 'Initial rich-content fixtures explicitly opted into tabindex, nearly hiding default behavior; preserved post-observation DC13 amendment expands contract without changing original limits.',
 'Axe requires explicit browser context; implicit newPage attempt was invalid and retained, corrected rerun separate.',
 'Large Firefox wheel input had not reached endpoint at first sampling; repeated actual wheel control established reachability. Do not count Playwright auto-scroll clicks as scroll-endpoint proof.'
],unverified:['Dedicated Flight/RSC streaming/full server dependency-graph checks','Firefox/WebKit intermediate parent motion','Physical touch and assistive technologies','True browser200% zoom of all chrome (body200% typography and320px reflow tested)','Other OS/browser versions and arbitrary custom themes','Full Figma/baseline parity or human approval','All user-authored two-dimensional content and custom clipped portal containers'],imagesViewed:viewed,inventorySha256:createHash('sha256').update(await readFile(`${dir}/initial-inventory.md`)).digest('hex'),artifacts:{inventory:rel('initial-inventory.md'),report:rel('report.md'),findings:rel('findings.json'),main:rel('raw/audit.json'),keyboard:rel('raw/keyboard-audit.json'),webkitControlled:rel('raw/keyboard-audit-v2.json'),amendment:rel('raw/amendment-dc13.json')}};
await writeFile(`${dir}/summary.json`,JSON.stringify(summary,null,2));
console.log(JSON.stringify({findings:findings.length,checklist:checklist.length,imagesViewed:viewed.length,overall:summary.overall,inventorySha256:summary.inventorySha256,reportSavedAt:summary.reportSavedAt},null,2));
