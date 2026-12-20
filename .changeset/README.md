# Add a release note

For each user-facing package change, run `npm run changeset` from the repository root.
Select only `@flaut-travel/react-md3e`. Documentation, tests, and internal tooling alone need no changeset.

| Change                                     | Version increment |
| ------------------------------------------ | ----------------- |
| Compatible fix                             | `patch`           |
| New component or other compatible addition | `minor`           |
| Breaking change                            | `major`           |

Describe the effect on consumers and any required migration. Commit the generated
`.changeset/<unique-name>.md` with the change. Keep pending notes here, not in `pre/`.
Do not edit consumed notes or update package versions and changelogs by hand.

The [release workflow](../docs/releases.md) runs `npm run version-packages` to keep the prerelease
number, fixture dependency, and lockfile in sync. Use the channel wrappers in that guide for promotions.
