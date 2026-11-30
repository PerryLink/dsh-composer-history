# dsh-composer-history — repository instructions

Read first: this file is the contract for any agent or human editing this repository.
Stable rules only — do not add drifting counts or dated measurements here.

## Layout

Top-level directories: coverage/, docs/, lib/, locale/, scripts/, src/, tests/
Key files: package.json, cordis.patch.yml, tsconfig.json, AGENTS.md, README.md

Source lives under src/ (or the entry declared in package.json exports); tests live under test/ or tests/.

## Commands

Run from the repository root; every command below is declared in package.json.

```
pnpm install --frozen-lockfile
pnpm run build
pnpm run lint
pnpm run typecheck
pnpm run test
pnpm run check
```

## Gate

`pnpm run check` is the single aggregate gate. CI runs the same command on push and pull requests. Do not merge or release on a red gate. If a check cannot run locally, say so explicitly and mark it not-run — a skip is never a pass.

## Invariants

- The plugin pane is the shell center column: drive layout with container queries, never viewport media queries.
- Fold, never crush: no horizontal scroll at 390 px; every field stays reachable.
- Fullscreen overlays portal to document.body; document size-containment side effects.
- Optional seams only: an absent service degrades, never throws or leaves the plugin pending.
- All UI strings come from the locale dictionary (en + zh at minimum); no hardcoded copy.
- Every registration has a disposer; caches are bounded.

## Client face

- Host and client entries stay separate; the client bundle leaves react, react-dom and UI primitives external.
- Drive layout with container queries; verify 390 px and desktop width in English and Chinese before release.
- Screenshots for release notes live under docs/assets/.

## Language and comments

- Code, identifiers, comments, logs, commit messages and PR text: English.
- Domain rule content, Chinese-language docs and README.zh files may stay in Chinese.
- No repeating comments, no commented-out code; keep only non-obvious rationale.

## Temporary files

Write temporary files only under ./.tmp (gitignored) and delete them after use.

## Release

Tag v0.8.19 and let .github/workflows/release.yml publish to npm; keep CHANGELOG.md current and set the GitHub Release notes from it.

## Editing this file

Keep this file short and stable. Add rules only when they are verified against this checkout.
Update the Commands section when package.json scripts change.
