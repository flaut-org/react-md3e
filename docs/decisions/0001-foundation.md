# 0001: Repository foundation

Accepted 2026-11-14. [ADR 0002](0002-styling-engine.md) selects the CSS compiler.
[ADR 0003](0003-theme-and-button.md) ends the empty-package phase.
See [tooling](../tooling.md) and [releases](../releases.md) for the current workflows.

## Context

At the time of the decision, Flaut used React, Next.js, MUI, and Emotion.
The library needed to implement Material 3 Expressive independently while retaining familiar API conventions.
Styling could not require runtime CSS generation or hydration. The first consumer target was the
[complete homepage](../migration/homepage.md).

## Decisions

- Use npm workspaces with one library package and a private Next.js integration fixture.
- Use TypeScript, ESM output, exact dependencies, and a committed root lockfile.
- Pin Node.js 26 LTS in [.tool-versions](../../.tool-versions). Use asdf locally and
  `actions/setup-node` with `node-version-file: .tool-versions` in CI. This decision dates to 2026-11-15.
- Name library implementations `component-name.component.tsx`.
- Keep React and React DOM as peer dependencies. Support React 19 first.
- Use Base UI for applicable interactions. Keep Material 3 names where Material 2 differs.
- Allow migration to colocated static styles instead of requiring `sx`.
  Generate CSS at build time without a client theme context.
- Preserve module boundaries with an unbundled TypeScript build until a CSS compiler passes validation.
- Check production Next.js with Turbopack and HTTP streaming before adding controls.

The initial milestone left the package entry empty and excluded tokens, controls, and publication automation.

## Consequences

The fixture and artifact checks verified the build, not the behavior or cost of future components.
Material 3 values require explicit changes in consumers. The project can adapt MUI source with
[provenance and license notices](../design-sources.md) without importing a styled component library.

## Tooling at the time of the decision

The selected `typescript-eslint` release supported TypeScript below 6.1, so the project pinned TypeScript 6.
The initial configuration used ESLint 10 and a compatible React Hooks plugin. It omitted `jsx-a11y`
because that release did not declare ESLint 10 support. The [current configuration](../../eslint.config.mjs)
uses ESLint 9 with Airbnb Extended and accessibility checks.
