import { mkdir, writeFile, appendFile, readFile } from 'node:fs/promises';
import crypto from 'node:crypto';
import { chromium } from '@playwright/test';

const dir = 'test-results/ui-review/2026-11-28/dialog';
await mkdir(`${dir}/source-local`, { recursive: true });
const startedAt = new Date().toISOString();
await writeFile(`${dir}/source-closure-plan.json`, JSON.stringify({ startedAt, task: 'Bounded official Dialog source-access closure. Preserve initial discovery and every original result. No matrix rerun or product change.', exposure: 'Parent reports exact MD3 articles render in Chromium; DCT owner supplied optional aria-describedby omitted/undefined/string controls. These are post-initial-discovery exposures, not confirmed defects.', criteria: 'Read exact specs/guidelines/accessibility and pinned AndroidX. Compare original DLG-01..13 criteria with accessible source. Append sourced revisions before only newly affected checks. DCT ambiguity can remain UNVERIFIED; explicit description override is legitimate. Preserve WebKit focus guard as investigation absent actual AT.' }, null, 2));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const records = [];
for (const route of ['specs', 'guidelines', 'accessibility']) {
  const requestedUrl = `https://m3.material.io/components/dialogs/${route}`;
  const failedRequests = [];
  const failed = (req) => failedRequests.push({ url: req.url(), error: req.failure()?.errorText });
  page.on('requestfailed', failed);
  const response = await page.goto(requestedUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => { const m = document.querySelector('main'); return !!m && m.innerText.includes('Dialogs') && m.innerText.length > 500; }, { timeout: 30000 });
  await page.waitForTimeout(1200);
  const at = new Date().toISOString();
  const body = await page.locator('body').innerText();
  const main = await page.locator('main').innerText();
  const headings = await page.locator('main h1, main h2, main h3').allTextContents();
  await writeFile(`${dir}/source-local/md3-${route}-local.txt`, main);
  const record = { requestedUrl, finalUrl: page.url(), accessedAt: at, httpStatus: response?.status(), title: await page.title(), engine: 'Chromium '+browser.version(), visibleBodyCharacters: body.length, visibleArticleCharacters: main.length, articleReady: main.includes('Dialogs') && main.length > 500, headings, revision: 'No immutable page revision exposed; live official article accessed at recorded timestamp.', sha256: crypto.createHash('sha256').update(main).digest('hex'), fullDownloadLocalOnly: true, localConsultationPath: `${dir}/source-local/md3-${route}-local.txt`, failedRequestCount: failedRequests.length };
  records.push(record);
  page.off('requestfailed', failed);
}
await browser.close();
const revision = '89d9aa6a5b9fc6e4847002be42f3c6891b091c9e';
for (const path of ['tokens/DialogTokens.kt', 'tokens/ScrimTokens.kt', 'AlertDialog.kt']) {
  const url = `https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${path}`;
  const response = await fetch(url);
  const source = await response.text();
  const localName = path.replaceAll('/', '-');
  await writeFile(`${dir}/source-local/${localName}-local.txt`, source);
  records.push({ requestedUrl: url, finalUrl: response.url, accessedAt: new Date().toISOString(), httpStatus: response.status, revision, path, characters: source.length, sha256: crypto.createHash('sha256').update(source).digest('hex'), tokenVersion: source.match(/VERSION: ([^\n]+)/)?.[1] || source.match(/Version: ([^\n]+)/)?.[1] || null, fullDownloadLocalOnly: true, localConsultationPath: `${dir}/source-local/${localName}-local.txt` });
}
await writeFile(`${dir}/source-access-control.json`, JSON.stringify({ component: 'Dialog', owner: '/root/qa_dialog', startedAt, completedAt: new Date().toISOString(), auditHead: '7d51532e4ab8785c9ccca063079a47de7272f435', initialDiscoveryPreserved: true, previousAccessLimitCorrection: 'Initial web-tool JavaScript shell/raw cache miss were tool limits; direct actual-browser/direct-HTTPS access is now checked. Exact page availability is established by article readiness, not homepage access.', sources: records, findingsDelta: 'Pending owner source reconciliation; no new defect inferred merely from source access.', fullThirdPartyDownloadsLocalOnly: true, optionalAriaLead: { exposureAt: startedAt, status: 'UNVERIFIED policy hypothesis; omitted/undefined/string differences already demonstrated by independent DCT owner. Native caller overrides are allowed; undefined semantics not prescribed by APG.' }, limits: ['No Figma access/parity.', 'No actual VoiceOver run; WebKit guard remains upstream investigation.', 'Official source availability alone is not component conformance.'] }, null, 2));
console.log(JSON.stringify(records.map(({ requestedUrl, accessedAt, httpStatus, articleReady, visibleArticleCharacters, characters, tokenVersion }) => ({ requestedUrl, accessedAt, httpStatus, articleReady, visibleArticleCharacters, characters, tokenVersion })), null, 2));
