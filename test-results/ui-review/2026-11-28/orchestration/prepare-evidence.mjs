import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28';
const stageRecord = `${root}/catalog/evidence-stage.json`;
const stage = fs.existsSync(stageRecord)
  ? JSON.parse(fs.readFileSync(stageRecord, 'utf8')).directory
  : fs.mkdtempSync('/private/tmp/react-md3e-qa-evidence-');

if (!stage.startsWith('/private/tmp/react-md3e-qa-evidence-')) {
  throw new Error('Evidence staging must stay inside its dedicated temporary repository.');
}

const copied = [];
const excluded = [];
const sanitizations = [];
const localOnlyFile = `${root}/catalog/publication-local-only.json`;
const localOnly = new Map((fs.existsSync(localOnlyFile) ? JSON.parse(fs.readFileSync(localOnlyFile, 'utf8')) : []).map((entry) => [entry.path.replace(/\/+$/, ''), entry.reason]));
const isLocalOnly = (file) => [...localOnly.keys()].some((excluded) => file === excluded || file.startsWith(`${excluded}/`));
const safeMetadataFile = `${root}/catalog/publication-safe-metadata.json`;
const safeMetadata = new Set((fs.existsSync(safeMetadataFile) ? JSON.parse(fs.readFileSync(safeMetadataFile, 'utf8')) : []).map((entry) => entry.path));
const referenced = new Set(JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`, 'utf8')).flatMap((finding) => finding.evidence ?? []));
const state = JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`, 'utf8'));
const inspectedImages = new Set();

for (const component of state.components) {
  const summaryFile = `${root}/${component.slug}/summary.json`;

  if (fs.existsSync(summaryFile)) {
    const summary = JSON.parse(fs.readFileSync(summaryFile, 'utf8'));

    for (const file of summary.imagesViewed ?? []) {
      inspectedImages.add(file);
    }
  }
}

const reportReferences = new Set();

function collectReportReferences(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);

    if (isLocalOnly(file)) {
      continue;
    }

    if (entry.isDirectory() && !['node_modules', '.git', 'profiles'].includes(entry.name)) {
      collectReportReferences(file);
    } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'original-user-request.md') {
      const markdown = fs.readFileSync(file, 'utf8');

      for (const match of markdown.matchAll(/(?:\]\(|`)([^\s`<>\)]+\.(?:png|jpe?g|webp|gif))(?:\)|`)/gi)) {
        const target = match[1].split('#')[0];

        if (!target.includes('://')) {
          reportReferences.add(target.startsWith(`${root}/`) ? target : path.normalize(path.join(path.dirname(file), target)));
        }
      }
    }
  }
}

collectReportReferences(root);

function discardStaged(file) {
  const destination = path.join(stage, file);

  if (!destination.startsWith(`${stage}/${root}/`)) {
    throw new Error(`Refuse to curate outside the dedicated evidence tree: ${file}`);
  }

  fs.rmSync(destination, { recursive: true, force: true });
}

function copyTree(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);

    if (localOnly.has(file)) {
      if (referenced.has(file)) {
        throw new Error(`A direct finding attachment is marked local-only; choose a publishable relevant excerpt before publication: ${file}`);
      }

      excluded.push({ path: file, reason: localOnly.get(file) });
      discardStaged(file);
      continue;
    }

    const sourceDownload = !safeMetadata.has(file) && !file.startsWith(`${root}/catalog/`) &&
      (/\.kt$/i.test(entry.name) ||
        (/^(official[-.]|androidx[-.]|policy-read\.txt$|sources\.json$|source-access\.json$)/i.test(entry.name) && /\.(txt|html|json|xml)$/i.test(entry.name)) ||
        (/(private.*(?:source|official)|(?:source|official).*private)/i.test(entry.name) && /\.(txt|html|json|xml)$/i.test(entry.name)));

    if (sourceDownload) {
      if (referenced.has(file)) {
        throw new Error(`Curate the external source download before publication; cite the exact official URL instead: ${file}`);
      }

      excluded.push({ path: file, reason: 'External source download retained locally; exact official URLs/revisions remain in the independent reports.' });
      discardStaged(file);
      continue;
    }

    if (entry.name === '.DS_Store' || entry.name === 'original-user-request.md' || entry.name.startsWith('.env') || entry.isSymbolicLink()) {
      continue;
    }

    if (entry.isDirectory()) {
      if (!['node_modules', '.git', 'profiles'].includes(entry.name)) {
        copyTree(file);
      }
    } else if (entry.isFile()) {
      if (/\.(png|jpe?g|webp|gif)$/i.test(entry.name) && !inspectedImages.has(file) && !referenced.has(file) && !reportReferences.has(file)) {
        excluded.push({ path: file, reason: 'Redundant uninspected individual capture/frame; viewed contact sheets, referenced images, native recordings and raw observations are published.' });
        discardStaged(file);
        continue;
      }

      const size = fs.statSync(file).size;

      if (size > 95 * 1024 * 1024) {
        throw new Error(`Artifact exceeds durable GitHub blob limit: ${file}`);
      }

      const destination = path.join(stage, file);

      fs.mkdirSync(path.dirname(destination), { recursive: true });
      // Discovery inventories are deliberately read-only. Replace only their staged copies.
      fs.rmSync(destination, { force: true });
      fs.copyFileSync(file, destination);

      if (['catalog/audit-state.json', 'catalog/pause-checkpoint.json'].some((suffix) => file === `${root}/${suffix}`)) {
        const publicMetadata = JSON.parse(fs.readFileSync(destination, 'utf8'));
        const omittedFields = [];

        if (Object.hasOwn(publicMetadata, 'userInstruction')) {
          delete publicMetadata.userInstruction;
          omittedFields.push('userInstruction');
        }

        if (publicMetadata.pause?.userInstruction) {
          delete publicMetadata.pause.userInstruction;
          omittedFields.push('pause.userInstruction');
        }

        for (const [index, resumption] of (publicMetadata.resumptions ?? []).entries()) {
          if (Object.hasOwn(resumption, 'instruction')) {
            delete resumption.instruction;
            omittedFields.push(`resumptions[${index}].instruction`);
          }
        }

        fs.writeFileSync(destination, `${JSON.stringify(publicMetadata, null, 2)}\n`);
        sanitizations.push({ path: file, omittedFields, rationale: 'Public copy omits verbatim private conversation; factual pause/resume dates, scope and report hashes remain. Local originals are unchanged.' });
      }

      copied.push({ path: file, bytes: fs.statSync(destination).size });
    }
  }
}

copyTree(root);

for (const file of new Set([...referenced, ...safeMetadata, ...[...inspectedImages].filter((entry) => !isLocalOnly(entry))])) {
  if (!fs.existsSync(path.join(stage, file))) {
    throw new Error(`Referenced or independently viewed evidence was not staged: ${file}`);
  }
}

for (const file of ['.github/ISSUE_TEMPLATE/ui-qa-audit.md']) {
  const destination = path.join(stage, file);

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(file, destination);
}

const readme = `# Independent react-md3e UI QA evidence\n\nAudit started 2026-11-28 against [7d51532e4ab8](https://github.com/flaut-org/react-md3e/commit/7d51532e4ab8785c9ccca063079a47de7272f435). This dedicated evidence branch contains diagnostic consumer fixtures, pre-test inventories, independent reports, screenshots, native-frame/video evidence and raw observations. It is separate from the product branch and contains no product fixes or approved visual baselines.\n\n[Component catalog](${root}/catalog/catalog.md) · [Audit progress](${root}/catalog/audit-state.json) · [Audit execution contract](${root}/orchestration/agent-brief.md)\n\nAll PASS claims are scoped to actually executed checks. UNVERIFIED scenarios, source-access limitations, emulated devices and unresolved anomalies remain explicit in individual reports. Images used in Issues are pinned to their immutable evidence commit.\n\nPublication preserves independently viewed component captures, directly referenced finding images, selected readable official-source excerpts, native recordings and raw observations. Explicit local-only whole-reference images are retained locally with their exact official URLs and source facts recorded. Redundant uninspected individual capture frames are retained locally; viewed contact sheets and source recordings provide the durable visual evidence. Full external-source downloads are also retained locally; exact official URLs and revisions remain in reports. The exclusion manifest records these publication choices.\n\nFor reproduction, use a checkout of the audited source, install its pinned toolchain/dependencies, build the public package, and retrieve the relevant diagnostic directory from this branch at the same relative path. The diagnostic Vite config in orchestration serves the repository root. Read each independent report for its exact commands and environment; this evidence-only branch is not a buildable product checkout.\n`;

fs.writeFileSync(path.join(stage, 'README.md'), readme);

const journalFile = `${root}/catalog/created-issues.json`;
const journal = fs.existsSync(journalFile) ? JSON.parse(fs.readFileSync(journalFile, 'utf8')) : [];
const findingCount = JSON.parse(fs.readFileSync(`${root}/catalog/consolidated-findings.json`, 'utf8')).length;

if (state.components.every((component) => component.status === 'reported') && journal.length === findingCount && journal.every((issue) => issue.verified)) {
  const finalLinks = `\n## Complete audit and verified backlog\n\nAll 77 public React components were independently audited. The 228 reviewed source findings were consolidated into ${journal.length} individually verified GitHub Issues.\n\n[Full Russian report: component results, every Issue, categories, severity, methodology and limitations](${root}/consolidated-report.ru.md) · [Creation and verification journal](${root}/catalog/created-issues.json) · [Final backlog verification](${root}/catalog/final-backlog-verification.json)\n`;

  fs.appendFileSync(path.join(stage, 'README.md'), finalLinks);
}

if (!fs.existsSync(path.join(stage, '.git'))) {
  execFileSync('git', ['init', '--initial-branch=qa-audit-evidence/2026-11-28', stage], { stdio: 'pipe' });
}

const result = { directory: stage, branch: 'qa-audit-evidence/2026-11-28', files: copied.length, bytes: copied.reduce((total, file) => total + file.bytes, 0) };

fs.writeFileSync(stageRecord, `${JSON.stringify(result, null, 2)}\n`);
fs.writeFileSync(`${root}/catalog/evidence-files.json`, `${JSON.stringify(copied, null, 2)}\n`);
fs.writeFileSync(`${root}/catalog/publication-exclusions.json`, `${JSON.stringify(excluded, null, 2)}\n`);
fs.writeFileSync(`${root}/catalog/local-source-downloads.json`, `${JSON.stringify(excluded.filter((entry) => entry.reason.startsWith('External source')), null, 2)}\n`);
fs.writeFileSync(`${root}/catalog/publication-sanitizations.json`, `${JSON.stringify(sanitizations, null, 2)}\n`);
console.log(JSON.stringify(result));
