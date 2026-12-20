# Release react-md3e

The [Release workflow](../.github/workflows/release.yml) publishes only
[`@flaut-travel/react-md3e`](../packages/react-md3e/package.json) to npmjs.org. The GitHub owner is
`flaut-org`, not the npm organization `flaut-travel`. The root workspace and Next.js fixture are private.

Use GitHub Actions for versioning and publication. Run the local commands below from the repository root
with the [pinned Node.js version](../.tool-versions). Use [the repository wrappers](../scripts/release.mjs)
instead of raw Changesets version or publish commands. The wrappers synchronize the fixture dependency,
lockfile, release notes, and npm channel.

## Release a package change

1. On your task branch, run `npm run changeset`. Follow the [version increment rules](../.changeset/README.md).
   Commit the note with the change. For a GitHub-only edit, use **Add file** and **Create new file**
   on the PR branch. For example, create `.changeset/improve-button-focus.md`:

   ```md
   ---
   '@flaut-travel/react-md3e': patch
   ---

   Keep the keyboard focus ring visible when a button stops loading.
   ```

2. Merge the reviewed change into `main`. If the previous release is complete, **Release** runs
   [CI](../.github/workflows/ci.yml) and invokes `changesets/action@v2` with `npm run version-packages`.
   The action opens or updates a version PR from `changeset-release/main` when there are changes to release.
3. Review the generated version, changelog, fixture dependency, lockfile, and release marker.
   If the bot-created PR lacks checks, open **Actions**, select **CI**, and run the workflow on
   `changeset-release/main`. Events created with `GITHUB_TOKEN` do not always trigger PR checks.
   Check the repository's required checks before merging.
4. Merge the version PR. The next **Release** run verifies the candidate, publishes the tarball using
   npm Trusted Publishing, and creates the canonical Git tag and GitHub Release.
5. Check the Actions job summary for the version, candidate commit, and verification commit.
   If the workflow recovered a previous release instead, run **Release** again on `main` to process pending notes.

To start a run manually, open **Actions**, select **Release**, choose **Run workflow**, and select `main`.
A manual run uses the same checks as a push. Do not version a second time locally.

## Channels

The version wrapper starts each prerelease channel at `.1`. Later prereleases increment the counter.
The npm dist-tag, Git tag, and GitHub prerelease flag are separate. Examples:

| Version         | npm dist-tag | Git tag                                  | GitHub Release |
| --------------- | ------------ | ---------------------------------------- | -------------- |
| `1.0.0-alpha.1` | `alpha`      | `@flaut-travel/react-md3e@1.0.0-alpha.1` | Prerelease     |
| `1.0.0-beta.1`  | `beta`       | `@flaut-travel/react-md3e@1.0.0-beta.1`  | Prerelease     |
| `1.0.0`         | `latest`     | `@flaut-travel/react-md3e@1.0.0`         | Stable         |

Before the first stable version, use an explicit channel or version in the consuming application.
For example, run `npm install @flaut-travel/react-md3e@beta`. A first publication can also receive
`latest`, so that tag alone does not prove stability.

### Change the release channel

Check `.changeset/pre.json` on the latest `main` before you start. On a maintenance branch, run only
the command for the intended transition:

| Starting state       | Command                  | Result                                                                                                |
| -------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------- |
| No active prerelease | `npm run release:alpha`  | Starts an alpha series. Add the appropriate changeset for the new release.                            |
| Active alpha         | `npm run release:beta`   | Changes the tag to `beta` and creates a promotion note. The first beta starts at `.1`.                |
| Active prerelease    | `npm run release:stable` | Requests exit from prerelease mode. The version PR removes `pre.json` and includes accumulated notes. |

Review the changes to `.changeset/`, including the accumulated notes in `pre/`. Do not edit consumed notes.
Commit the state change and open a PR. After that PR merges, review and merge the generated version PR
as for a regular release. The current workflow targets `main`. Concurrent stable maintenance would
require a separate release strategy.

## Configure Trusted Publishing

The workflow requires an existing public npm package. It cannot create the first package because
npm configures Trusted Publishing on the package itself.

1. On npmjs.org, open the package's **Settings**, then **Trusted publishing**. Configure GitHub Actions:

   | Field                | Value                                                         |
   | -------------------- | ------------------------------------------------------------- |
   | Organization or user | `flaut-org`                                                   |
   | Repository           | `react-md3e`                                                  |
   | Workflow filename    | `release.yml` without a directory prefix                      |
   | Environment          | Leave blank. The workflow has no named environment.           |
   | Allowed actions      | Allow **npm publish**. Staging alone cannot publish directly. |

2. In the GitHub repository, open **Settings**, **Actions**, **General**.
   Enable **Allow GitHub Actions to create and approve pull requests**.
   The release action creates PRs but does not approve or merge them.
3. Under **Settings**, **Secrets and variables**, **Actions**, **Variables**, set `RELEASE_ENABLED` to `true`.
   The workflow runs only on `main` in the public `flaut-org/react-md3e` repository.
   Unset the variable to disable releases without disabling read-only CI.

The release job uses `id-token: write`. The publisher requires GitHub's OIDC environment and rejects
`NODE_AUTH_TOKEN` and `NPM_TOKEN`. Do not add a named GitHub environment without changing the matching npm setting.
After a successful token-free release, remove any obsolete bootstrap secret in GitHub and revoke the
corresponding token separately under npm **Access Tokens**.

## Diagnostics and recovery

Inspect the failed job and the npm version, dist-tag, Git tag, and GitHub Release before retrying.
A new run reconciles an incomplete publication before preparing another version PR.
Never bump the version to repair release metadata.

### Failing checks block releases

The workflow runs `plan`, then `verify` with the reusable CI workflow. The `release` job requires both.
If verification fails, inspect the aggregate **check** job and the failed prerequisite.
Browser diagnostics include traces under `test-results/` and any `playwright-report/` in
`playwright-<bundler>-shard-<index>-<attempt>`. See [CI jobs](tooling.md#ci-job-graph) for retention.

Fix the cause and run **Release** on the corrected `main`. Rerunning an old commit does not include a later fix.
Do not bypass a failed check. If production inputs have changed, recovery verifies the original candidate,
not the changed implementation.

### Candidate and verification commits

The version wrapper records the version and a hash of production sources and build inputs in
[`.changeset/release.json`](../.changeset/release.json). The most recent first-parent commit that
changed this marker identifies the candidate. If its inputs differ from the recorded hash, planning stops.
Review the source and changelog before resealing. Never move an already published candidate.

When `main` has identical inputs, CI can verify that newer commit with its test or tooling fixes.
Otherwise CI checks the original candidate. Publication requires the same input hash, a clean tracked
checkout at the candidate commit, and the package artifact from that successful CI run.
The publisher packs it without rerunning `prepack`. The Git tag and npm provenance identify the original
candidate. Pending changes stay on `main` for the next release.

### Registry, tags, and release notes

- A package-level 404, a network error, or invalid registry data stops the release.
  Only a missing version in a valid package document means the version is unpublished.
- After npm accepts a publication, the publisher checks visibility up to 13 times with 30 seconds
  between attempts. It does not republish while waiting. If the version remains invisible, wait for
  registry propagation and retry the same workflow.
- For an existing version, the verified tarball must match the registry integrity value.
  An integrity mismatch or a Git tag pointing at another commit stops recovery.
- Recovery preserves a newer version's channel tag. Repairing an older or missing tag requires
  **Allow npm dist-tag** in the npm Trusted Publisher settings. Only that operation uses `npm@11.21.0`
  through `npm exec` for OIDC support. Normal publication does not require that permission.
- The publisher creates a missing canonical tag through the GitHub API and preserves a matching tag.
  It creates or updates the GitHub Release with the version's changelog section and prerelease flag.

### Local diagnostics

`npm run release:check` checks the package version, workspace visibility, registry settings, lockfile,
fixture dependency, changelog heading, and prerelease state. It does not query npm or publish.
`npm run test:release` exercises version transitions, offline packing, candidate checks, and recovery
in temporary repositories. The publisher is for CI only.

See [Changesets prereleases](https://changesets.dev/guide/prereleases),
[Changesets automation](https://changesets.dev/guide/automating), and
[npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/).
