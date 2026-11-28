import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const workspace = fileURLToPath(new URL('../../', import.meta.url));
const {
  releaseMetadata,
  versionPackages,
  changeChannel,
  checkRelease,
  applyDistTag,
  assertTrustedPublisher,
  requestJson,
  releaseInputHash,
  registryState,
  releaseNotes,
  candidateCommit,
  planRelease,
  assertVerifiedCommit,
  assertArtifactIntegrity,
  reconcileRelease,
  waitForPublication,
  distTagSatisfied,
  summaryText,
} = await import(pathToFileURL(path.join(workspace, 'scripts/release.mjs')).href);
const lib = 'packages/react-md3e/package.json';

async function fixture() {
  const root = await mkdtemp(path.join(os.tmpdir(), 'react-md3e-release-'));

  for (const file of ['package.json', 'package-lock.json', lib, 'apps/next-fixture/package.json']) {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await cp(path.join(workspace, file), path.join(root, file));
  }

  const pkg = JSON.parse(await readFile(path.join(root, lib), 'utf8'));

  pkg.version = '0.0.0';
  await writeFile(path.join(root, lib), JSON.stringify(pkg));
  await mkdir(path.join(root, '.changeset'));
  await cp(path.join(workspace, '.changeset/config.json'), path.join(root, '.changeset/config.json'));
  await writeFile(
    path.join(root, '.changeset/initial.md'),
    "---\n'@flaut-travel/react-md3e': major\n---\n\nInitial library release.\n",
  );
  await symlink(path.join(workspace, 'node_modules'), path.join(root, 'node_modules'), 'dir');
  execFileSync('git', ['init', '--initial-branch=main', root], { stdio: 'pipe' });
  execFileSync('git', ['add', '.changeset', 'package.json', 'package-lock.json', 'packages', 'apps'], { cwd: root });
  execFileSync(
    'git',
    ['-c', 'user.name=Release test', '-c', 'user.email=test@example.invalid', 'commit', '-m', 'Fixture'],
    {
      cwd: root,
      stdio: 'pipe',
    },
  );

  return root;
}

async function addPatch(root) {
  await writeFile(
    path.join(root, '.changeset/patch.md'),
    "---\n'@flaut-travel/react-md3e': patch\n---\n\nFix a component.\n",
  );
}

test('release channels map to explicit npm tags and monorepo Git tags', () => {
  assert.deepEqual(releaseMetadata('1.0.0-alpha.1'), {
    version: '1.0.0-alpha.1',
    distTag: 'alpha',
    prerelease: true,
    gitTag: '@flaut-travel/react-md3e@1.0.0-alpha.1',
  });
  assert.equal(releaseMetadata('1.0.0-beta.1').distTag, 'beta');
  assert.equal(releaseMetadata('1.0.0').distTag, 'latest');
  assert.equal(releaseMetadata('1.0.0').prerelease, false);

  for (const version of ['0.0.0', '1.0.0-alpha.0', '1.0.0-rc.1', '1.0.0-beta.01', '1.0.0+local', 'garbage']) {
    assert.throws(() => releaseMetadata(version));
  }
});

test('real Changesets transitions alpha.1 → alpha.2 → beta.1 → beta.2 → stable, preserving lock and notes', async () => {
  const root = await fixture();

  try {
    await changeChannel('alpha', root);
    await assert.rejects(() => checkRelease(root));
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.0.0-alpha.1');
    await addPatch(root);
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.0.0-alpha.2');
    await changeChannel('beta', root);
    await assert.rejects(() => checkRelease(root), /channel/);
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.0.0-beta.1');
    await addPatch(root);
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.0.0-beta.2');
    await assert.rejects(() => changeChannel('alpha', root));
    await changeChannel('stable', root);
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.0.0');
    await addPatch(root);
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.0.1');
    await changeChannel('alpha', root);
    await writeFile(
      path.join(root, '.changeset/next-minor.md'),
      "---\n'@flaut-travel/react-md3e': minor\n---\n\nNext feature release.\n",
    );
    await versionPackages(root);
    assert.equal((await checkRelease(root)).version, '1.1.0-alpha.1');

    const pkg = JSON.parse(await readFile(path.join(root, lib), 'utf8'));

    pkg.publishConfig.registry = 'https://npm.pkg.github.com';
    await writeFile(path.join(root, lib), JSON.stringify(pkg));
    await assert.rejects(() => checkRelease(root));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('publish plans explicitly use alpha/beta/latest and reject other packages or versions', () => {
  for (const version of ['1.0.0-alpha.1', '1.0.0-beta.1', '1.0.0']) {
    const metadata = releaseMetadata(version);
    const plan = { plan: [[{ kind: 'publish', name: '@flaut-travel/react-md3e', version, tag: 'latest' }]] };

    assert.equal(applyDistTag(plan, metadata).plan[0][0].tag, metadata.distTag);
  }

  assert.throws(() =>
    applyDistTag(
      { plan: [[{ kind: 'publish', name: 'another-package', version: '1.0.0' }]] },
      releaseMetadata('1.0.0'),
    ),
  );
  assert.throws(() =>
    applyDistTag(
      { plan: [[{ kind: 'publish', name: '@flaut-travel/react-md3e', version: '2.0.0' }]] },
      releaseMetadata('1.0.0'),
    ),
  );
});

test('Changesets packs the explicit plan and emits the Git tag output required by its Action', async () => {
  const root = await fixture();
  const cli = path.join(workspace, 'node_modules/@changesets/cli/bin.js');

  try {
    await changeChannel('alpha', root);
    await versionPackages(root);

    const pkg = JSON.parse(await readFile(path.join(root, lib), 'utf8'));
    const metadata = await checkRelease(root);
    const planPath = path.join(root, 'plan.json');
    const output = path.join(root, 'packed');
    const events = path.join(root, 'events.ndjson');

    // This fixture tests artifact transport without invoking the real UI build or a registry.
    delete pkg.scripts.prepack;
    await writeFile(path.join(root, lib), JSON.stringify(pkg));
    await mkdir(path.join(root, 'packages/react-md3e/dist'));
    await writeFile(path.join(root, 'packages/react-md3e/dist/index.js'), 'export const fixture = true;');
    await writeFile(
      planPath,
      JSON.stringify(
        applyDistTag(
          {
            version: 1,
            plan: [
              [
                {
                  kind: 'publish',
                  name: pkg.name,
                  version: pkg.version,
                  access: 'public',
                  tag: 'latest',
                },
              ],
            ],
          },
          metadata,
        ),
      ),
    );
    execFileSync(process.execPath, [cli, 'pack', '--from-publish-plan', planPath, '--out-dir', output], {
      cwd: root,
      stdio: 'pipe',
    });

    const packed = JSON.parse(await readFile(path.join(output, 'publish-plan.json'), 'utf8'));

    assert.equal(packed.plan[0][0].tag, 'alpha');
    assert.equal(packed.plan[0][0].version, '1.0.0-alpha.1');
    assert.ok(packed.plan[0][0].tarball.integrity);
    execFileSync(process.execPath, [cli, 'git-tag'], {
      cwd: root,
      stdio: 'pipe',
      env: {
        ...process.env,
        CHANGESETS_OUTPUT: events,
        GIT_COMMITTER_NAME: 'Release test',
        GIT_COMMITTER_EMAIL: 'test@example.invalid',
      },
    });

    const report = (await readFile(events, 'utf8'))
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));

    assert.equal(report.length, 1);
    assert.equal(report[0].type, 'git-tag');
    assert.equal(report[0].tag, metadata.gitTag);
    assert.equal(report[0].packageName, pkg.name);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('npm publication requires the canonical OIDC environment and rejects token fallback', () => {
  const environment = {
    GITHUB_ACTIONS: 'true',
    GITHUB_REPOSITORY: 'flaut-org/react-md3e',
    GITHUB_REF: 'refs/heads/main',
    ACTIONS_ID_TOKEN_REQUEST_URL: 'https://example.invalid/oidc',
    ACTIONS_ID_TOKEN_REQUEST_TOKEN: 'ephemeral-fixture-token',
  };

  assert.doesNotThrow(() => assertTrustedPublisher(environment));
  assert.throws(() => assertTrustedPublisher({ ...environment, NODE_AUTH_TOKEN: 'bootstrap' }), /OIDC/);
  assert.throws(() => assertTrustedPublisher({ ...environment, NPM_TOKEN: 'bootstrap' }), /OIDC/);
  assert.throws(() => assertTrustedPublisher({ ...environment, ACTIONS_ID_TOKEN_REQUEST_TOKEN: '' }), /id-token/);
  assert.throws(() => assertTrustedPublisher({ ...environment, GITHUB_REF: 'refs/heads/feature' }));
  assert.throws(() => assertTrustedPublisher({ ...environment, GITHUB_REPOSITORY: 'another/repo' }));
});

function commit(root, message) {
  execFileSync('git', ['add', '.'], { cwd: root });
  execFileSync(
    'git',
    ['-c', 'user.name=Release test', '-c', 'user.email=test@example.invalid', 'commit', '-m', message],
    { cwd: root, stdio: 'pipe' },
  );

  return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
}

const artifact = Buffer.from('the fully verified release tarball');
const integrity = `sha512-${createHash('sha512').update(artifact).digest('base64')}`;
const prepared = releaseMetadata('1.0.0-alpha.3');

function recoveryFixture() {
  const state = { published: null, tagSha: null, release: null, distTag: null };
  const calls = [];
  const operations = {
    sha: 'verified-candidate',
    bytes: artifact,
    inspect: async () => ({ ...state }),
    publish: async () => {
      calls.push('publish');
      state.published = { dist: { integrity } };
      state.distTag = '1.0.0-alpha.3';
    },
    distTag: async () => {
      calls.push('distTag');
      state.distTag = '1.0.0-alpha.3';
    },
    tag: async () => {
      calls.push('tag');
      state.tagSha = operations.sha;
    },
    githubRelease: async () => {
      calls.push('githubRelease');
      state.release = { prerelease: true, draft: false };
    },
  };

  return { state, calls, operations };
}

test('an unpublished candidate outranks new changesets and later source commits for push and dispatch', async () => {
  const root = await fixture();

  try {
    await changeChannel('alpha', root);
    await versionPackages(root);

    const metadata = await checkRelease(root);
    const sha = commit(root, 'Prepared release');

    assert.equal(candidateCommit(root, metadata.version), sha);
    assert.equal(releaseInputHash(root), releaseInputHash(root, sha));
    assert.doesNotThrow(() => assertVerifiedCommit(root, sha));
    await writeFile(path.join(root, 'packages/react-md3e/CHANGELOG.md'), 'unreviewed');
    assert.throws(() => assertVerifiedCommit(root, sha), /changed after CI/);
    execFileSync('git', ['restore', 'packages/react-md3e/CHANGELOG.md'], { cwd: root });
    await addPatch(root);
    await writeFile(path.join(root, 'packages/react-md3e/new-feature.js'), 'export const nextVersion = true;');
    commit(root, 'New source and pending changeset');

    for (const event of ['push', 'workflow_dispatch']) {
      const plan = await planRelease(root, async () => ({ published: null, release: null, tagSha: null }));

      assert.equal(plan.mode, 'release', event);
      assert.equal(plan.sha, sha, event);
      assert.equal(plan.verifySha, sha, 'New production inputs must not enter a historical release.');
      assert.equal(plan.version, metadata.version);
      assert.equal((await readFile(path.join(root, '.changeset/patch.md'), 'utf8')).includes('Fix a component.'), true);
    }

    assert.throws(() => assertVerifiedCommit(root, sha), /identical production source/);
    assert.throws(
      () =>
        assertVerifiedCommit(root, execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim()),
      /frozen release candidate/,
    );
    assert.equal(
      (
        await planRelease(root, async () => ({
          published: {},
          release: { prerelease: true },
          tagSha: sha,
          distTag: metadata.version,
        }))
      ).mode,
      'version',
    );
    await assert.rejects(
      () => planRelease(root, async () => ({ published: {}, release: null, tagSha: 'wrong-commit' })),
      /different release commit/,
    );

    const marker = JSON.parse(await readFile(path.join(root, '.changeset/release.json'), 'utf8'));

    await writeFile(path.join(root, '.changeset/release.json'), JSON.stringify({ ...marker, revision: 1 }));
    commit(root, 'Merge drift without refreshed fingerprint');
    await assert.rejects(() => planRelease(root, async () => ({ published: null })), /inputs changed/);
    await writeFile(path.join(root, '.changeset/release.json'), '{"version":"9.0.0"}');
    commit(root, 'Broken marker');
    await assert.rejects(() => planRelease(root, async () => ({ published: null })), /marker/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('registry transport, HTTP and malformed responses never mean an absent version', async () => {
  for (const status of [401, 403, 404, 429, 500, 503]) {
    await assert.rejects(
      () =>
        registryState(prepared, (url) =>
          requestJson(url, {
            request: async () => new Response('{}', { status }),
          }),
        ),
      /HTTP/,
    );
  }

  await assert.rejects(
    () =>
      requestJson('https://registry.invalid', {
        request: async () => {
          throw new Error('ECONNRESET');
        },
      }),
    /ECONNRESET/,
  );
  await assert.rejects(
    () =>
      requestJson('https://registry.invalid', {
        request: async () => {
          throw new Error('TimeoutError');
        },
      }),
    /TimeoutError/,
  );
  await assert.rejects(
    () =>
      requestJson('https://registry.invalid', {
        request: async () => new Response('invalid JSON'),
      }),
    /JSON/,
  );
  await assert.rejects(() => registryState(prepared, async () => ({})), /registry package/);
  await assert.rejects(() => registryState(prepared, async () => ({ name: '@flaut-travel/react-md3e' })), /versions/);

  const document = { 'name': '@flaut-travel/react-md3e', 'versions': {}, 'dist-tags': {} };

  assert.equal((await registryState(prepared, async () => document)).published, null);
  document.versions[prepared.version] = { name: document.name, version: prepared.version, dist: { integrity } };
  assert.ok((await registryState(prepared, async () => document)).published);
  assert.equal(
    await requestJson('https://api.github.invalid', {
      optional: true,
      request: async () => new Response('{}', { status: 404 }),
    }),
    null,
  );
});

test('publication and repeat recovery are idempotent and verify immutable registry bytes', async () => {
  const { operations, calls } = recoveryFixture();

  assert.equal((await reconcileRelease(prepared, operations)).outcome, 'published');
  assert.equal((await reconcileRelease(prepared, operations)).outcome, 'recovered');
  assert.equal(calls.filter((call) => call === 'publish').length, 1);
  assert.doesNotThrow(() => assertArtifactIntegrity(artifact, integrity));
  assert.throws(() => assertArtifactIntegrity(Buffer.from('different code'), integrity), /artifact differs/);
});

test('all partial success boundaries recover without a second npm publication', async () => {
  for (const step of ['publish', 'tag', 'githubRelease']) {
    for (const afterSuccess of [false, true]) {
      const { state, calls, operations } = recoveryFixture();
      const original = operations[step];

      operations[step] = async () => {
        if (afterSuccess) {
          await original();
        }

        throw new Error(`interrupted ${step}`);
      };

      await assert.rejects(() => reconcileRelease(prepared, operations), /interrupted/);
      operations[step] = original;
      await reconcileRelease(prepared, operations);
      assert.ok(state.published);
      assert.equal(state.tagSha, operations.sha);
      assert.ok(state.release);
      assert.equal(calls.filter((call) => call === 'publish').length, 1, `${step}, after=${afterSuccess}`);
    }
  }
});

test('integrity, conflicting tags and registry outages stop recovery before metadata mutations', async () => {
  const { operations, state, calls } = recoveryFixture();

  state.published = { dist: { integrity } };
  operations.bytes = Buffer.from('unreviewed changes from main');
  await assert.rejects(() => reconcileRelease(prepared, operations), /artifact differs/);
  assert.deepEqual(calls, []);
  operations.bytes = artifact;
  state.tagSha = 'unrelated-commit';
  await assert.rejects(() => reconcileRelease(prepared, operations), /different release commit/);
  assert.deepEqual(calls, []);

  operations.inspect = async () => {
    throw new Error('Registry unavailable');
  };

  await assert.rejects(() => reconcileRelease(prepared, operations), /Registry unavailable/);
  assert.deepEqual(calls, []);
});

test('dist-tags recover alpha/beta/latest independently and never roll a newer version back', async () => {
  for (const version of ['1.0.0-alpha.3', '1.0.0-beta.3', '1.0.3']) {
    const metadata = releaseMetadata(version);
    const { operations, state, calls } = recoveryFixture();

    state.published = { dist: { integrity } };

    operations.distTag = async () => {
      calls.push('distTag');
      state.distTag = version;
    };

    operations.githubRelease = async () => {
      state.release = { prerelease: metadata.prerelease };
    };

    await reconcileRelease(metadata, operations);
    assert.equal(calls.includes('publish'), false);
    assert.equal(calls.includes('distTag'), true);
    assert.equal(state.distTag, version);
  }

  assert.equal(distTagSatisfied(prepared, '1.0.0-alpha.4'), true);
  assert.equal(distTagSatisfied(prepared, '1.0.0-alpha.2'), false);
  assert.throws(() => distTagSatisfied(prepared, '1.0.0-beta.3'), /different channel/);
});

test('release notes are version-scoped and summaries describe actual results', () => {
  const changelog =
    '# Package\n\n## 1.0.0-alpha.4\n\nNext.\n\n## 1.0.0-alpha.3\n\nPrepared.\n\n## 1.0.0-alpha.2\n\nOld.';

  assert.equal(releaseNotes(changelog, prepared.version), 'Prepared.');
  assert.throws(() => releaseNotes(changelog, '1.0.0'), /heading/);
  assert.throws(() => releaseNotes('## 1.0.0-alpha.3\n', prepared.version), /empty/);
  assert.match(summaryText({ outcome: 'published', version: prepared.version, sha: 'abc' }), /Published.*alpha.3.*abc/);
  assert.match(summaryText({ outcome: 'recovered', version: prepared.version, sha: 'abc' }), /Recovered.*alpha.3/);
  assert.match(summaryText({ pr: '34' }), /pull\/34/);
  assert.match(summaryText({}), /No release changes/);
  assert.match(summaryText({ outcome: 'failed', pr: '34' }), /failed/);
});

test('workflow gates the selected SHA, transports the verified build and keeps versioning separate', async () => {
  const workflow = await readFile(path.join(workspace, '.github/workflows/release.yml'), 'utf8');
  const ci = await readFile(path.join(workspace, '.github/workflows/ci.yml'), 'utf8');

  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /cancel-in-progress: false/);
  assert.match(workflow, /needs: \[plan, verify\]/);
  assert.match(workflow, /ref: \$\{\{ needs.plan.outputs.sha \}\}/);
  assert.match(workflow, /RELEASE_VERIFIED_SHA: \$\{\{ needs.verify.outputs.source-sha \}\}/);
  assert.match(workflow, /id-token: write/);
  assert.match(workflow, /name: package-build/);
  assert.doesNotMatch(workflow, /publish-script:|continue-on-error:|npm publish|NPM_TOKEN|NODE_AUTH_TOKEN/);
  assert.equal(
    ci.match(/uses: actions\/checkout@v7/g).length,
    ci.match(/ref: \$\{\{ inputs.ref \|\| github.sha \}\}/g).length,
  );
  assert.match(ci, /all\(\.\[\]; \.result == "success"\)/);
});

test('publication waits for bounded registry propagation without swallowing transport failures', async () => {
  let observations = 0;
  let pauses = 0;
  const inspect = async () => {
    observations += 1;

    return { published: observations === 3 ? { dist: { integrity } } : null };
  };
  const pause = async () => {
    pauses += 1;
  };

  assert.ok((await waitForPublication(inspect, { attempts: 3, pause })).published);
  assert.equal(observations, 3);
  assert.equal(pauses, 2);
  pauses = 0;
  await assert.rejects(
    () => waitForPublication(async () => ({ published: null }), { attempts: 3, pause }),
    /not visible/,
  );
  assert.equal(pauses, 2);
  pauses = 0;
  await assert.rejects(
    () =>
      waitForPublication(
        async () => {
          throw new Error('HTTP 503');
        },
        { attempts: 3, pause },
      ),
    /HTTP 503/,
  );
  assert.equal(pauses, 0);
});

test('a successful publish followed by stale metadata is never published a second time', async () => {
  const { operations, state, calls } = recoveryFixture();
  const { inspect } = operations;
  let stale = 2;

  operations.pause = async () => {};

  operations.inspect = async () => {
    if (state.published && stale > 0) {
      stale -= 1;

      return { ...state, published: null };
    }

    return inspect();
  };

  assert.equal((await reconcileRelease(prepared, operations)).outcome, 'published');
  assert.equal(calls.filter((call) => call === 'publish').length, 1);
  assert.ok(state.release);
});

test('reviewed test-only repairs can verify an immutable candidate without publishing new production inputs', async () => {
  const root = await fixture();

  try {
    await changeChannel('alpha', root);
    await versionPackages(root);

    const metadata = await checkRelease(root);
    const candidate = commit(root, 'Prepared candidate');

    await mkdir(path.join(root, 'packages/react-md3e/tests'), { recursive: true });
    await writeFile(path.join(root, 'packages/react-md3e/tests/fixed-harness.mjs'), '// corrected measurement');

    const verified = commit(root, 'Repair test harness only');
    const plan = await planRelease(root, async () => ({ published: null, release: null, tagSha: null }));

    assert.equal(plan.sha, candidate);
    assert.equal(plan.version, metadata.version);
    assert.equal(plan.verifySha, verified);
    execFileSync('git', ['checkout', '--detach', candidate], { cwd: root, stdio: 'pipe' });
    assert.doesNotThrow(() => assertVerifiedCommit(root, verified));
    assert.throws(() => assertVerifiedCommit(root, ''), /CI source SHA/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
