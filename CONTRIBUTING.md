# Contributing to react-md3e

## Set up the workspace

Run commands from the repository root. If asdf lacks the Node.js plugin, add it first:

```sh
asdf plugin add nodejs https://github.com/asdf-vm/asdf-nodejs.git
```

Install the version in [.tool-versions](.tool-versions), the locked dependencies, and Chromium:

```sh
asdf install
asdf exec npm ci
asdf exec npm exec -- playwright install chromium
```

Use `asdf exec npm` instead of `npm` below if your shell selects a different Node.js version.
Pin exact dependency versions and commit [package-lock.json](package-lock.json) with dependency changes.
When you update Node.js, align the version file, npm metadata, engine constraints, and Node.js types.

## Name branches, commits, and pull requests

Use `feat/<short-kebab-case-description>` for new functionality and `fix/<short-kebab-case-description>`
for corrections, including CI and tooling fixes. Do not use `agents/`, `codex/`, `feature/`, `bugfix/`,
or untyped task branches. This rule does not rename `main` or automation branches such as `changeset-release/main`.

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commit subjects and PR titles:
`<type>[optional scope][!]: <summary>`. A squash merge can use the PR title as its commit subject.

- Match the branch, primary commit, and PR title for features and fixes. For example, use
  `fix/playwright-ci-runtime` with `fix(ci): reuse the preinstalled Playwright runtime`.
- Use `docs`, `test`, `ci`, `build`, `refactor`, `perf`, or `chore` for the corresponding maintenance work.
  Do not substitute these types for `feat` or `fix`.
- For a breaking change, add `!` before the colon and a `BREAKING CHANGE:` footer.
  Explain the incompatibility and how to migrate. Do not use a `breaking` type or branch prefix.

## Work on the package

Read the [architecture](docs/architecture.md) and the relevant [component guide](docs/components/).
Use English for public documentation and source identifiers.

- For interactive components, follow the [component API policy](docs/component-api.md).
  Record [design sources](docs/design-sources.md), web adaptations, and any required license notices.
- Keep implementations and tests with their [owner](docs/component-structure.md).
  Use [extensionless code imports](docs/module-resolution.md). Keep extensions on CSS and JSON.
- For style changes, follow the [customization workflow](docs/customization-implementation.md).
  Update the slot guide, then run `npm run docs:customization` to refresh generated references.
- Before testing UI changes, complete [UI Invariant Discovery](docs/testing/ui-quality.md).
  Use the component checklist and record what you inspected. Changes to CSS extraction also need
  evidence from production builds, emitted styles, React Server Component boundaries, and client bundles.

Start the Next.js fixture with `npm run dev` or Storybook with `npm run storybook`. Both commands build the package first.
For UI edits, run `npm run dev:library` in another terminal. Run `npm run build` again after changing theme generation
or public types.

## Check and submit your change

1. For standalone lint, type, or unit checks, run `npm run build` first. Consumers resolve the built package.
2. To apply [lint and formatting fixes](docs/tooling.md), run `npm run lint:fix`, then `npm run format`.
3. For a user-facing package change, add a [changeset](.changeset/README.md) in the same PR.
   Documentation, tests, and internal tooling alone need no changeset.
4. Run `npm run check`. It builds the package and runs the workspace checks.
   Run the separate [UI checks](docs/testing/ui-quality.md) for user-facing UI changes.
5. Describe the change, compatibility impact, and verification in the PR. Flag any checks you could not run.

To inspect the package locally, run `npm run pack`. The [release workflow](docs/releases.md) handles versioning and publication.
