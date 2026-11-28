import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const workspace = fileURLToPath(new URL('../', import.meta.url));
const packagePath = 'packages/react-md3e/package.json';
const packageName = '@flaut-travel/react-md3e';
const candidatePath = '.changeset/release.json';
const repository = 'flaut-org/react-md3e';

async function readJson(root, file) {
  return JSON.parse(await readFile(path.join(root, file), 'utf8'));
}

async function writeJson(root, file, value) {
  await writeFile(path.join(root, file), `${JSON.stringify(value, null, 2)}\n`);
}

async function readPre(root) {
  try {
    return await readJson(root, '.changeset/pre.json');
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null;
    }

    throw error;
  }
}

function run(root, args, environment = {}) {
  const options = { cwd: root, stdio: 'inherit', env: { ...process.env, ...environment } };

  if (process.env.npm_execpath) {
    execFileSync(process.execPath, [process.env.npm_execpath, ...args], options);
  } else {
    execFileSync('npm', args, options);
  }
}

export function releaseMetadata(version) {
  const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-(alpha|beta)\.([1-9]\d*))?$/.exec(version);

  assert.ok(match && version !== '0.0.0', `Unsupported release version: ${version}`);

  return {
    version,
    distTag: match[4] ?? 'latest',
    prerelease: Boolean(match[4]),
    gitTag: `${packageName}@${version}`,
  };
}

function git(root, args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

/** Seal production source and build inputs before the version PR can merge with later code. */
export function releaseInputHash(root, ref) {
  const included = (file) =>
    !file.split('/').includes('tests') &&
    (file.startsWith('packages/react-md3e/') ||
      (file.startsWith('scripts/') && file !== 'scripts/release.mjs' && !file.startsWith('scripts/ui-quality/')) ||
      /^(?:package(?:-lock)?\.json|\.npmrc|\.tool-versions|vite\..*|tsconfig.*)$/.test(file));
  let records;

  if (ref) {
    records = git(root, ['ls-tree', '-r', ref])
      .split('\n')
      .map((line) => {
        const [entry, file] = line.split('\t');

        return { file, hash: entry.split(' ')[2] };
      })
      .filter(({ file }) => included(file));
  } else {
    const files = git(root, ['ls-files', '--cached', '--others', '--exclude-standard'])
      .split('\n')
      .filter(included)
      .sort();
    const hashes = execFileSync('git', ['hash-object', '--stdin-paths'], {
      cwd: root,
      input: `${files.join('\n')}\n`,
      encoding: 'utf8',
    })
      .trim()
      .split('\n');

    records = files.map((file, index) => ({ file, hash: hashes[index] }));
  }

  const hash = createHash('sha256');

  for (const record of records.sort((left, right) => left.file.localeCompare(right.file, 'en'))) {
    hash.update(`${record.file}\0${record.hash}\0`);
  }

  return hash.digest('hex');
}

export async function versionPackages(root = workspace) {
  const before = await readJson(root, packagePath);

  run(root, ['exec', '--', 'changeset', 'version']);

  const after = await readJson(root, packagePath);

  if (before.version !== after.version) {
    const next = /^(\d+\.\d+\.\d+)-(alpha|beta)\.(\d+)$/.exec(after.version);
    const previousChannel = /-(alpha|beta)\./.exec(before.version)?.[1];

    if (next && (next[3] === '0' || previousChannel !== next[2])) {
      const nativeVersion = after.version;
      const version = `${next[1]}-${next[2]}.1`;
      const changelogPath = path.join(root, 'packages/react-md3e/CHANGELOG.md');
      const changelog = await readFile(changelogPath, 'utf8');

      assert.ok(changelog.includes(`## ${nativeVersion}\n`), 'Missing generated changelog heading.');
      after.version = version;
      await writeJson(root, packagePath, after);
      await writeFile(changelogPath, changelog.replace(`## ${nativeVersion}\n`, `## ${version}\n`));
    }

    releaseMetadata(after.version);

    const fixture = await readJson(root, 'apps/next-fixture/package.json');

    fixture.dependencies[packageName] = after.version;
    await writeJson(root, 'apps/next-fixture/package.json', fixture);
    run(root, ['install', '--package-lock-only', '--ignore-scripts', '--no-audit', '--no-fund', '--offline']);
    await writeJson(root, candidatePath, { version: after.version, contentHash: releaseInputHash(root) });
  }
}

export async function changeChannel(channel, root = workspace) {
  assert.ok(['alpha', 'beta', 'stable'].includes(channel), 'Unknown release channel.');

  const pre = await readPre(root);

  if (channel === 'stable') {
    assert.equal(pre?.mode, 'pre', 'No active prerelease series to finish.');
    run(root, ['exec', '--', 'changeset', 'pre', 'exit']);
  } else if (!pre) {
    assert.equal(channel, 'alpha', 'Start a new prerelease series with alpha.');
    run(root, ['exec', '--', 'changeset', 'pre', 'enter', 'alpha']);
  } else if (pre.tag !== channel) {
    assert.equal(pre.mode, 'pre', 'Finish or revert the pending stable transition first.');
    assert.ok(pre.tag === 'alpha' && channel === 'beta', 'Only alpha to beta is supported within a series.');
    pre.tag = channel;
    await writeJson(root, '.changeset/pre.json', pre);
    await writeFile(
      path.join(root, '.changeset/release-beta.md'),
      `---\n'${packageName}': patch\n---\n\nPromote the upcoming release to beta for consumer testing.\n`,
    );
  }
}

export async function checkRelease(root = workspace) {
  const pkg = await readJson(root, packagePath);
  const manifest = await readJson(root, 'package.json');
  const fixture = await readJson(root, 'apps/next-fixture/package.json');
  const lock = await readJson(root, 'package-lock.json');
  const pre = await readPre(root);
  const metadata = releaseMetadata(pkg.version);
  const changelog = await readFile(path.join(root, 'packages/react-md3e/CHANGELOG.md'), 'utf8');

  assert.equal(pkg.name, packageName);
  assert.equal(manifest.private, true);
  assert.equal(fixture.private, true);
  assert.equal(fixture.dependencies[packageName], pkg.version, 'Stale fixture dependency.');
  assert.notEqual(pkg.private, true);
  assert.equal(pkg.publishConfig.registry, 'https://registry.npmjs.org');
  assert.equal(pkg.publishConfig.access, 'public');
  assert.equal(lock.packages['packages/react-md3e'].version, pkg.version, 'Stale package-lock version.');
  assert.ok(changelog.includes(`## ${pkg.version}\n`), 'Release notes must match the version.');

  if (metadata.prerelease) {
    assert.equal(pre?.mode, 'pre', 'Prerelease metadata is missing.');
    assert.equal(pre.tag, metadata.distTag, 'Prerelease channel does not match the version.');
  } else {
    assert.equal(pre, null, 'Stable releases must finish Changesets prerelease mode.');
  }

  return metadata;
}

/** Changesets' default prerelease plan can choose latest before the first stable release. */
export function applyDistTag(plan, metadata) {
  for (const entry of plan.plan.flat()) {
    assert.equal(entry.name, packageName, 'Only the UI package can be released.');
    assert.equal(entry.version, metadata.version, 'Publish plan version differs from the reviewed package.');
    assert.equal(entry.kind, 'publish');
    entry.tag = metadata.distTag;
  }

  return plan;
}

export function assertTrustedPublisher(environment) {
  assert.equal(environment.GITHUB_ACTIONS, 'true', 'Automated publishing runs only in GitHub Actions.');
  assert.equal(environment.GITHUB_REPOSITORY, 'flaut-org/react-md3e');
  assert.equal(environment.GITHUB_REF, 'refs/heads/main');
  assert.ok(
    environment.ACTIONS_ID_TOKEN_REQUEST_URL && environment.ACTIONS_ID_TOKEN_REQUEST_TOKEN,
    'The npm publish job requires id-token: write for Trusted Publishing.',
  );
  assert.ok(
    !environment.NODE_AUTH_TOKEN && !environment.NPM_TOKEN,
    'npm publication must use OIDC without a long-lived token fallback.',
  );
}

/** Only an explicit GitHub 404 is optional. Registry/package outages always fail closed. */
export async function requestJson(url, { optional = false, headers = {}, request = fetch } = {}) {
  const response = await request(url, { headers, signal: AbortSignal.timeout(20_000) });

  if (optional && response.status === 404) {
    return null;
  }

  assert.ok(response.ok, `Request failed: ${url} (HTTP ${response.status})`);

  return response.json();
}

export async function registryState(metadata, request = requestJson) {
  // CDN packuments can remain stale after a successful publish; ask for a fresh observation.
  const document = await request(
    `https://registry.npmjs.org/${encodeURIComponent(packageName)}?release-check=${Date.now()}`,
  );

  assert.equal(document.name, packageName, 'Unexpected registry package.');
  assert.ok(
    document.versions && typeof document.versions === 'object' && !Array.isArray(document.versions),
    'Invalid registry versions.',
  );
  assert.ok(
    document['dist-tags'] && typeof document['dist-tags'] === 'object' && !Array.isArray(document['dist-tags']),
    'Invalid registry dist-tags.',
  );

  const published = document.versions[metadata.version] ?? null;

  if (Object.hasOwn(document.versions, metadata.version)) {
    assert.ok(published, 'Invalid registry version entry.');
    assert.equal(published.version, metadata.version);
    assert.equal(published.name, packageName);
    assert.ok(published.dist?.integrity, 'Published version has no artifact integrity.');
  }

  return { published, distTag: document['dist-tags'][metadata.distTag] ?? null };
}

function githubRequest(endpoint, options = {}) {
  assert.ok(process.env.GH_TOKEN, 'GH_TOKEN is required for GitHub release bookkeeping.');

  return requestJson(`https://api.github.com/repos/${repository}/${endpoint}`, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: 'application/vnd.github+json' },
  });
}

export function releaseNotes(changelog, version) {
  const heading = `## ${version}\n`;

  assert.equal(changelog.split(heading).length, 2, 'Expected exactly one matching release heading.');

  const notes = changelog.split(heading)[1].split('\n## ')[0].trim();

  assert.ok(notes, 'Release notes cannot be empty.');

  return notes;
}

export function candidateCommit(root, version) {
  const marker = JSON.parse(git(root, ['show', `HEAD:${candidatePath}`]));

  assert.equal(marker.version, version, 'Prepared release marker does not match the package.');

  const sha = git(root, ['log', '--first-parent', '-1', '--format=%H', '--', candidatePath]);
  const pkg = JSON.parse(git(root, ['show', `${sha}:${packagePath}`]));

  assert.equal(pkg.version, version, 'Candidate commit does not contain the prepared version.');
  assert.equal(
    releaseInputHash(root, sha),
    marker.contentHash,
    'Release inputs changed while merging the version PR; review source and changelog before resealing.',
  );

  return sha;
}

function localTag(root, metadata) {
  const refs = git(root, ['tag', '--list', metadata.gitTag]);

  return refs ? git(root, ['rev-parse', `${metadata.gitTag}^{commit}`]) : null;
}

/** A newer tag must never be rolled back by recovery of an older release. */
export function distTagSatisfied(metadata, current) {
  if (!current) {
    return false;
  }

  const other = releaseMetadata(current);

  assert.equal(other.distTag, metadata.distTag, 'Registry dist-tag points to a different channel.');

  const parts = (value) => value.match(/\d+/g).map(Number);
  const expected = parts(metadata.version);
  const actual = parts(current);

  for (let index = 0; index < expected.length; index += 1) {
    if (actual[index] !== expected[index]) {
      return actual[index] > expected[index];
    }
  }

  return true;
}

export function needsRecovery(metadata, state) {
  return (
    !state.published ||
    !state.tagSha ||
    !state.release ||
    state.release.draft ||
    state.release.prerelease !== metadata.prerelease ||
    (state.notes !== undefined && state.release.body?.trim() !== state.notes) ||
    !distTagSatisfied(metadata, state.distTag)
  );
}

export async function inspectRelease(root, metadata) {
  const registry = await registryState(metadata);
  const release = await githubRequest(`releases/tags/${encodeURIComponent(metadata.gitTag)}`, { optional: true });

  const notes = releaseNotes(
    await readFile(path.join(root, 'packages/react-md3e/CHANGELOG.md'), 'utf8'),
    metadata.version,
  );

  return { ...registry, release, notes, tagSha: localTag(root, metadata) };
}

export async function planRelease(root = workspace, inspect = inspectRelease) {
  const pkg = await readJson(root, packagePath);
  const metadata = releaseMetadata(pkg.version);
  const state = await inspect(root, metadata);

  const sha = candidateCommit(root, metadata.version);

  if (state.tagSha) {
    assert.equal(state.tagSha, sha, 'Existing Git tag points to a different release commit.');
  }

  if (!needsRecovery(metadata, state)) {
    const head = git(root, ['rev-parse', 'HEAD']);

    return { mode: 'version', sha: head, verifySha: head, version: metadata.version };
  }

  const head = git(root, ['rev-parse', 'HEAD']);
  const verifySha = releaseInputHash(root, head) === releaseInputHash(root, sha) ? head : sha;

  return { mode: 'release', sha, verifySha, version: metadata.version, previouslyPublished: Boolean(state.published) };
}

export function assertVerifiedCommit(root, verifiedSha) {
  const sha = git(root, ['rev-parse', 'HEAD']);

  assert.match(verifiedSha ?? '', /^[a-f0-9]{40}$/, 'A successful CI source SHA is required.');
  assert.equal(
    releaseInputHash(root, verifiedSha),
    releaseInputHash(root, sha),
    'Publication requires full CI success for identical production source and build inputs.',
  );
  assert.equal(
    candidateCommit(root, JSON.parse(git(root, ['show', `HEAD:${packagePath}`])).version),
    sha,
    'Publish checkout must be the frozen release candidate.',
  );
  assert.equal(
    git(root, ['status', '--porcelain', '--untracked-files=no']),
    '',
    'Tracked release files changed after CI.',
  );
}

export function assertArtifactIntegrity(bytes, integrity) {
  const digests = ['sha512', 'sha256'].map(
    (algorithm) => `${algorithm}-${createHash(algorithm).update(bytes).digest('base64')}`,
  );

  assert.ok(
    integrity.split(/\s+/).some((value) => digests.includes(value)),
    'Registry artifact differs from the verified candidate; refusing to tag or overwrite it.',
  );
}

async function packRelease(root, metadata, directory) {
  const planPath = path.join(directory, 'plan.json');
  const output = path.join(directory, 'packed');
  const plan = applyDistTag(
    {
      version: 1,
      plan: [
        [
          {
            kind: 'publish',
            name: packageName,
            version: metadata.version,
            access: 'public',
            tag: metadata.distTag,
          },
        ],
      ],
    },
    metadata,
  );

  await writeJson(directory, 'plan.json', plan);
  // Use the build that passed CI; npm prepack must not rebuild a different artifact.
  run(root, ['exec', '--', 'changeset', 'pack', '--from-publish-plan', planPath, '--out-dir', output], {
    npm_config_ignore_scripts: 'true',
  });

  const packed = await readJson(output, 'publish-plan.json');
  const entry = packed.plan.flat()[0];
  const bytes = await readFile(path.join(output, entry.tarball.path));

  assertArtifactIntegrity(bytes, entry.tarball.integrity);

  return { output, bytes };
}

/** Missing metadata after an acknowledged publish is eventual consistency, never success. */
export async function waitForPublication(inspect, { attempts = 13, pause = () => delay(30_000) } = {}) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const state = await inspect();

    if (state.published) {
      return state;
    }

    if (attempt + 1 < attempts) {
      await pause();
    }
  }

  throw new Error('npm publication is not visible; retry recovery after registry propagation.');
}

/** Each successful external step is observed again on retry, never inferred from local output. */
export async function reconcileRelease(metadata, operations) {
  let state = await operations.inspect();
  const wasPublished = Boolean(state.published);

  if (state.tagSha) {
    assert.equal(state.tagSha, operations.sha, 'Existing Git tag points to a different release commit.');
  }

  if (!state.published) {
    await operations.publish();
    state = await waitForPublication(operations.inspect, { pause: operations.pause });
  }

  assertArtifactIntegrity(operations.bytes, state.published.dist.integrity);

  if (!distTagSatisfied(metadata, state.distTag)) {
    await operations.distTag();
  }

  await operations.tag();
  await operations.githubRelease();

  const final = await operations.inspect();

  assert.equal(needsRecovery(metadata, final), false, 'Release bookkeeping is incomplete.');
  assert.equal(final.tagSha, operations.sha, 'Release tag does not match the verified SHA.');

  return { outcome: wasPublished ? 'recovered' : 'published', version: metadata.version, sha: operations.sha };
}

async function publish(root, metadata) {
  assertVerifiedCommit(root, process.env.RELEASE_VERIFIED_SHA);

  const sha = git(root, ['rev-parse', 'HEAD']);
  const directory = await mkdtemp(path.join(os.tmpdir(), 'react-md3e-publish-'));
  const notes = releaseNotes(
    await readFile(path.join(root, 'packages/react-md3e/CHANGELOG.md'), 'utf8'),
    metadata.version,
  );

  try {
    const { output, bytes } = await packRelease(root, metadata, directory);
    const notesPath = path.join(directory, 'notes.md');

    await writeFile(notesPath, `${notes}\n`);

    return await reconcileRelease(metadata, {
      sha,
      bytes,
      inspect: () => inspectRelease(root, metadata),
      // npm provenance must identify the checked-out candidate, even when main has advanced.
      publish: () =>
        run(root, ['exec', '--', 'changeset', 'publish', '--from-pack-dir', output, '--no-git-tag'], {
          GITHUB_SHA: sha,
        }),
      // npm 11.20 cannot authenticate dist-tag repairs with OIDC. Use an exact, OIDC-capable CLI only here.
      distTag: () =>
        run(root, [
          'exec',
          '--yes',
          '--package=npm@11.21.0',
          '--',
          'npm',
          'dist-tag',
          'add',
          `${packageName}@${metadata.version}`,
          metadata.distTag,
          '--registry=https://registry.npmjs.org',
        ]),
      tag: async () => {
        const remote = await githubRequest(`git/ref/tags/${encodeURIComponent(metadata.gitTag)}`, { optional: true });

        if (remote) {
          const target =
            remote.object.type === 'tag'
              ? (await githubRequest(`git/tags/${remote.object.sha}`)).object.sha
              : remote.object.sha;

          assert.equal(target, sha, 'Remote Git tag points to a different release commit.');
          execFileSync('git', ['fetch', 'origin', `refs/tags/${metadata.gitTag}:refs/tags/${metadata.gitTag}`], {
            cwd: root,
            stdio: 'inherit',
          });

          return;
        }

        // Publish only this canonical tag. The referenced commit is already on GitHub.
        const created = JSON.parse(
          execFileSync(
            'gh',
            [
              'api',
              '--method',
              'POST',
              `repos/${repository}/git/tags`,
              '-f',
              `tag=${metadata.gitTag}`,
              '-f',
              `message=${metadata.gitTag}`,
              '-f',
              `object=${sha}`,
              '-f',
              'type=commit',
            ],
            { cwd: root, encoding: 'utf8' },
          ),
        );

        execFileSync(
          'gh',
          [
            'api',
            '--method',
            'POST',
            `repos/${repository}/git/refs`,
            '-f',
            `ref=refs/tags/${metadata.gitTag}`,
            '-f',
            `sha=${created.sha}`,
          ],
          { cwd: root, stdio: 'inherit' },
        );
        execFileSync('git', ['fetch', 'origin', `refs/tags/${metadata.gitTag}:refs/tags/${metadata.gitTag}`], {
          cwd: root,
          stdio: 'inherit',
        });
      },
      githubRelease: async () => {
        const existing = await githubRequest(`releases/tags/${encodeURIComponent(metadata.gitTag)}`, {
          optional: true,
        });
        const args = existing ? ['release', 'edit'] : ['release', 'create'];

        execFileSync(
          'gh',
          [
            ...args,
            metadata.gitTag,
            '--repo',
            repository,
            '--title',
            metadata.gitTag,
            '--notes-file',
            notesPath,
            `--prerelease=${metadata.prerelease}`,
            '--draft=false',
            ...(existing ? [] : ['--verify-tag']),
          ],
          { cwd: root, stdio: 'inherit' },
        );
      },
    });
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

export function summaryText({ outcome, version, sha, verifiedSha, pr }) {
  if (outcome === 'failed') {
    return 'Release failed; no completion claimed. Inspect the failed job before retrying.\n';
  }

  if (pr) {
    return `Release PR created or updated: https://github.com/${repository}/pull/${pr}\n`;
  }

  if (outcome === 'published' || outcome === 'recovered') {
    return `${outcome === 'published' ? 'Published' : 'Recovered'} **${packageName}@${version}** from \`${sha}\`.\n${
      verifiedSha ? `Production inputs verified by CI at \`${verifiedSha}\`.\n` : ''
    }`;
  }

  return 'No release changes.\n';
}

async function report(value) {
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(
      process.env.GITHUB_OUTPUT,
      Object.entries(value)
        .map(([key, item]) => `${key}=${item}\n`)
        .join(''),
    );
  }

  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, summaryText(value));
  }

  process.stdout.write(`${JSON.stringify(value)}\n`);
}

async function main() {
  const command = process.argv[2];
  const root = process.argv[3] ? path.resolve(process.argv[3]) : workspace;

  if (command === 'version') {
    await versionPackages();
  } else if (['alpha', 'beta', 'stable'].includes(command)) {
    await changeChannel(command);
  } else if (command === 'plan') {
    const plan = await planRelease(root);

    if (process.env.GITHUB_OUTPUT) {
      await appendFile(
        process.env.GITHUB_OUTPUT,
        Object.entries(plan)
          .map(([key, value]) => `${key}=${value}\n`)
          .join(''),
      );
    }

    process.stdout.write(`${JSON.stringify(plan)}\n`);
  } else if (command === 'summary') {
    await report({ outcome: process.env.RELEASE_OUTCOME, pr: process.env.RELEASE_PR });
  } else if (command === 'check' || command === 'publish') {
    const metadata = await checkRelease(root);

    process.stdout.write(`${JSON.stringify(metadata)}\n`);

    if (command === 'publish') {
      assertTrustedPublisher(process.env);
      await report({ ...(await publish(root, metadata)), verifiedSha: process.env.RELEASE_VERIFIED_SHA });
    }
  } else {
    throw new Error('Use version, alpha, beta, stable, check, plan, summary, or publish.');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
