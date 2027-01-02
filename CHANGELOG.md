# Changelog

## [Unreleased]

## [0.8.37] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.8.36] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.8.35] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.8.34] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.8.33] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.8.32] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.8.31] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.8.30] - 2026-12-15

### Fixed

- Docs/assets: refreshed README flow-v5 diagram version for 0.8.30 and synced current-version lines.
- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.8.29] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.
- Docs: refresh the verified-host row in all five READMEs to `dsh-v0.3.0-rc.1` (2026-12-12). No code/API change.

## [0.8.28] - 2026-12-13

### Fixed

- **The browser half activates on DeepSeek Harness 0.3.0-rc.1 again.** The Client entry re-exported the plugin's `Config` schema from `src/client/config.ts`. client-modules refuses a Client face that carries a schema (`the Client face of dsh-composer-history exports a Config schema; synced configuration requires the Host schema alone`) because a Client schema keeps Cordis's own configuration and cannot also receive the Host-synced values; the rejected entry left Ctrl+R search, ↑ recall, and the generated settings form unmounted. The Config schema now lives only on the Host face (`src/index.ts`, unchanged) and the Client entry exports `resolveConfig` and the plain config type without the schema. Regression: `tests/client-face.spec.ts` asserts the Client entry has no `Config` property while keeping the runtime surface, and the built-bundle smoke test asserts the packed `lib/client.js` exports no `Config`.

### Changed

- **The README hero is now a real screenshot of the plugin's primary UI.** `docs/assets/dsh-composer-history-hero-real.png` is a 1440×900 capture of the Ctrl+R reverse-search overlay open over a real session composer on `dsh-v0.3.0-rc.1` (2026-12-13), listing five browser-local history entries plus the session's message; all five READMEs and `screenshots.json`/`capture.json` describe the real surface, and `capture.json#blockedSurfaces` is empty again.

## [0.8.27] - 2026-12-13

### Changed

- **The README hero is now a real DSH Web UI screenshot.** `docs/assets/dsh-composer-history-hero-real.png` is a 1440×900 framebuffer capture of the Plugins page on `dsh-v0.3.0-rc.1` (2026-12-13) with the Composer History plugin installed and enabled; all five READMEs reference it and label it as a real screenshot instead of the synthetic banner. The old synthetic hero WebPs stay in `docs/assets/` but are no longer referenced. `screenshots.json` and `capture.json` record `real: true`, the capture command, the Playwright selector, and the observed blocker: the browser half is rejected by the 0.3.0-rc.1 client-modules loader (`the Client face of dsh-composer-history exports a Config schema; synced configuration requires the Host schema alone`), so the Ctrl+R overlay and the auto settings form do not mount and the hero records the reproducible Plugins-page surface. No code/API change.

## [0.8.26] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.8.25] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.8.24] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.8.23] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.8.22] - 2026-12-11

### Fixed

- **↑/↓ no longer steal caret movement inside a soft-wrapped single line (#29).** In the default `logical` mode a draft without a hard newline was treated as an edge at every caret offset, so a long auto-wrapped line recalled history instead of moving the caret. The interceptor now detects a soft-wrapped single line from the composer's rendered height and only recalls at the absolute start/end; unwrapped one-line drafts keep the original behaviour (↑/↓ at any caret recalls history).

## [0.8.21] - 2026-12-09

### Fixed

- **The `github:` install channel produced an unloadable package.** `lib/` is gitignored and the package had no `prepare` script, so `dsh plugin add github:PerryLink/dsh-composer-history` installed a package whose entry file did not exist. `prepare` now runs the build; the README documents the pnpm 11 `allowBuilds` step.
- **Compatibility stamps** now name 0.2.3-alpha.4 and the three-arm `engines.dsh` range.


## [0.8.20] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.8.19] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.8.18] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

### Changed

- The search overlay, the compaction card and the notice now take their colours from the host theme (`--dsw-*` tokens) instead of a fixed dark palette, so they follow the light theme and accent overrides. Layout and behaviour are unchanged.

## [0.8.16] - 2026-11-05

### Changed

- Align with the DSH `0.2.2` host line: devDependencies move to `0.2.2-rc.1`; cordis `^4.1.0` / include `^1.1.0` / loader `^1.1.0`; schemastery `~3.19.0`; `engines.dsh` appends `>=0.2.2-0 <0.3.0`; `engines.node` becomes `^22.19.0 || >=24.9.0`.
- Pin the workspace overrides to the version trio vendored by that host (`cordis` 4.1.0, `cosmokit` 1.9.0, `schemastery` 3.19.0). The stale 0.1.7-line overrides kept resolving `cordis@4.0.5-alpha.1`, which the 0.2.2 loader and settings packages no longer accept (`peerDependencies: ~4.1.0`), so the Loader composition mounted the entry without claiming its settings form.

### Fixed

- Read the live plugin config from `fiber.effectiveConfig` in the Loader composition runner. Cordis 4.1.0 moved the validated config there and now keeps `fiber.config` as the raw input retained for the next activation, so the settings-claim assertion no longer found the live `maxHistory` reference.

## [0.8.15] - 2026-10-18

### Fixed

- Recognize per-field volatile references in the browser boot config on DSH `0.2.1-rc.2`, in addition to a top-level reference. This prevents `recallWithDraft` validation from failing before the live settings form is ready (issue #10); plain config overrides remain validated.
- Prefer the Chat target's raw `legacy.nodes` projection when both raw messages and keyed renderer nodes are present. The keyed store carries payloads under `data`, so treating it as raw messages caused `node.content is not iterable` and prevented recall and persistence from initializing.

## [0.8.14] - 2026-10-18

### Changed

- Add a 1280×720 hero and a 960×540, 4-second terminal GIF rendered from the test run; `screenshots.json` is an object array and `capture.json` records the command.

## [0.8.13] - 2026-10-17

### Fixed

- **Volatile boot config no longer kills the browser half (issue #10).** `apply(ctx, config)` fed the host's `{ get, set }` config object straight into the plain schema, so `recallWithDraft` failed the `save|gate` union and the whole capture wiring was skipped with only a console warning. `bootConfigOf()` now ignores a volatile config and falls back to schema defaults; the settings form still supplies live values after mount.
- Compatibility: `engines.dsh` -> `>=0.2.1-0 <0.3.0`; devDependencies to `0.2.1-rc.2`; add `@deepseek-ai/dsh-working-directory`.

All notable changes to this project are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions
follow [Semantic Versioning](https://semver.org/).

## [0.8.12] - 2026-10-10

### Fixed

- Publish with `npm publish` instead of `pnpm publish`.

  pnpm's publish omits the README and a gitHead from the packument, so the registry
  stored an empty readme and the package page showed no documentation at all.
  Both symptoms are known upstream: pnpm#12966 and pnpm#3373.


## [0.8.11] - 2026-10-10

### Changed

- The README now carries the terminal demo and an animated version of it: the same
  real run, shown assembling line by line. The static image stays as the primary
  one, because a crawler or an assistant can read a PNG and cannot read a GIF.

  Both frames are that plugin's own output — the card is generated by running its
  code over its own fixture, not drawn by hand.


## [0.8.10] - 2026-10-05

### Changed

- Correct the release date in the previous section, which was stamped with the literal string `undefined` by the release stamper. No content or behaviour change; the version is bumped only because npm will not republish an existing version.


## [0.8.9] - 2026-10-04

undefined

## [0.8.8] - 2026-10-04


### Changed

- Host pins move to `0.2.1-alpha.1`; re-verified against that host line. Every `@deepseek-ai/dsh-*` dev/test dependency now pins `0.2.1-alpha.1`, the `dshWorkshop.compatibility.dshVersions` timeline appends `0.2.1-alpha.1`, and the compatibility baseline in every README records the `dsh-v0.2.1-alpha.1` host. The declared host ranges (`engines.dsh` and the `peerDependencies` union) gain the `|| >=0.2.0-0 <0.3.0 || >=0.2.1-0 <0.3.0` clauses: the previous upper bound was `<0.2.0`, which under semver rejects every 0.2.x host, so the probe host itself was not installable. Nothing was narrowed — the `0.1.x` clauses are unchanged, in place and in order.

## [0.8.7] - 2026-09-25

### Changed

- Host pins move to `0.1.7-rc.2`; re-verified against that host line. Every `@deepseek-ai/dsh-*` dev/test dependency now pins `0.1.7-rc.2`, the `dshWorkshop.compatibility.dshVersions` timeline appends `0.1.7-rc.2`, and the compatibility baseline in every README records the `dsh-v0.1.7-rc.2` host. The declared host ranges (`engines.dsh` and the `peerDependencies` union) are deliberately **unchanged** — they already admit `0.1.7-rc.2`, and a range is what the manifest accepts, not what has been tested.

## [0.8.6] - 2026-09-24
### Changed

- Move the `@deepseek-ai/dsh-*` host pins to the published `0.1.7-rc.1` line and re-verify this plugin against that host line.
- `dshWorkshop.compatibility.dshVersions` records `0.1.7-rc.1`; the five-language README compatibility rows name `dsh-v0.1.7-rc.1`.

## [0.8.5] - 2026-09-23

### Changed

- **Re-verified against the `0.1.7-alpha.2` host; the `@deepseek-ai/dsh-*` host pins move to `0.1.7-alpha.2`.** The `alpha.2` wave removes nothing this plugin consumes: the published type surface of every host package it resolves is either byte-identical to `0.1.7-alpha.1` (`@deepseek-ai/cordis` `4.0.3`≡`4.0.4`, `@deepseek-ai/schemastery` `3.18.3`≡`3.18.4`) or strictly additive (`ToolDefinition.projectContent?`, `ClientModuleLoader.importError()`, six added `dsh-client-locale` keys). The wave's only removals are internals no plugin in this family references — `dsh-subprocess-local` privates and its non-entry `bindManagedProcess`, `dsh-client-web` `assertEntriesActive`, `dsh-app-boot`'s `unhandledRejection` event, `dsh-client-ui-plugin-manager` `apply()`, a refined `dsh-client-ui-primitives` `CodeBlock` signature, and the `diff.files.one`/`diff.files.other` locale key pair. Both rulers therefore stay green on the moved pin: `typecheck` against the checkout, `typecheck:ci` against the published `0.1.7-alpha.2` faces.
- The declared host range is deliberately **unchanged**. It already admits `0.1.7-alpha.2` (`0.1.7-alpha.2` satisfies the `>=0.1.7-0 <0.2.0` clause), and the family convention keeps peer ranges wider than the verified line rather than narrowing them to it; a range is what the manifest accepts, not what has been tested.
- Repo documentation (`AGENTS.md`), the workspace graph pin (`pnpm-workspace.yaml`) and the published-line workflow pins move with the manifest, so no file still claims the previous line.


## [0.8.4] - 2026-09-22

### Fixed

- History injection, the snippet library, template variables and the input-state reads work again on hosts where `SessionListState.current` was removed. The current session is now derived from the snapshot's retention facts (`byId[].retainedBy.mainView > 0`, the upstream `ui-session` pattern), with the legacy `current` field still winning where a host publishes it; all six read sites go through one helper, so the wiring can no longer silently degrade to "no current session" (which left the history queue empty, the snippet library unscoped and the draft restore inert).

- A throwing wiring reinstall keeps the previous listeners alive instead of leaving the composer with none: the new wiring is installed first and the old one is torn down only after it exists. The failure path warns once with the error.

- The conversation nodes prefer the newer snapshot store (`nodes.values()`) and fall back to the compatibility projection (`legacy.nodes`), warning once on that first fallback. Merging the two shapes is deliberately not done — it would duplicate every node and mix two orderings.

- The packed-bundle smoke suite no longer skips itself inside a full `pnpm test` run. Its artifact check ran at collection time while `tests/composition.spec.ts` builds the bundle from its own `beforeAll` (`pnpm run build` clears `lib/` first), so the two raced and the whole L3 suite — including the assertion pinning the browser half's `inject` list — silently vanished from the gate. The suite now waits out a concurrent build and builds once itself when nobody else is, so an unbuildable artifact fails loudly instead of skipping.

- `pnpm install` no longer fails the lockfile supply-chain check. The workspace kept per-version `minimumReleaseAgeExclude` rows next to the `@deepseek-ai/*` wildcard, and with a name carrying exact-version rows pnpm (measured on both 11.7.0 and 11.21.0) stops applying the wildcard to that name — so the exact comparison missed the peer-suffixed lockfile keys and the install aborted with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION` on `@deepseek-ai/cordis@4.0.3`, `@deepseek-ai/cosmokit@1.8.4` and `@deepseek-ai/schemastery@3.18.3`, the three floors this host line needs. The list is now the single wildcard row every sibling repo carries; the stale per-version rows (`cordis@4.0.1`, `cosmokit@1.8.2`/`1.8.3`, `schemastery@3.18.1`/`3.18.2`) are subsumed by it.

### Changed

- Adapt to DeepSeek Harness `dsh-v0.1.7-alpha.1`, whose settings seam is rewritten on both halves. The host half no longer registers a `composer-history` namespace through the removed `ctx.settings.register(ns, schema, { base })` (the `SettingsProvider` / `SettingsScope` / `SettingsRegisterOptions` family is gone): a plugin's durable settings surface is now its own live `Config`. Every tunable is declared `.volatile()`, the profile entry id (`composer-history`, the row id `cordis.patch.yml` mounts) names the form, and `apply` claims the generated-form presentation policy (`ctx.settings.configure({ auto: true }, ctx.fiber)`, held by `ctx.effect` so a reload re-registers cleanly instead of tripping the duplicate-configuration guard). The browser half reads the same entry through `ctx.configForms.get('composer-history')` instead of the removed client-side `ctx.settingsScope.bind({ namespace })`; the snapshot/subscribe shape is unchanged, so the wiring still tears down and reinstalls on every committed option change. The editable surface is preserved, not widened — every field the old namespace exposed is volatile and no new field became editable — and an existing `settings.yaml` section named `composer-history` is migrated into the profile entry of the same id by the host's own legacy import. Inside the schema, `Config` (live, Loader-facing) and `PlainConfig` (plain values) are two projections of one field definition, so the browser half resolves the plain wire section without re-wrapping it in live references. Every peer range gains a fourth `>=0.1.7-0 <0.2.0` clause — a widening, and a bug fix: a SemVer range only admits a prerelease whose `[major, minor, patch]` tuple one of its comparators names, so the three existing clauses excluded the target host itself — `engines.dsh` is declared with the same four clauses, and `dshWorkshop.compatibility.dshVersions` records `0.1.7-alpha.1`.

- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to `0.1.7-alpha.1`, `@deepseek-ai/cordis` to `^4.0.3` and `@deepseek-ai/schemastery` to `^3.18.3` — the first releases that export `Volatile` and `Schema.prototype.volatile` (they resolve `@deepseek-ai/cosmokit` 1.8.4) — with package-name `overrides` for the bare cordis/cosmokit/schemastery peer edges plus mirrored self-referential rows for each `@deepseek-ai/dsh-*` pin, so exactly one copy of the host type graph resolves instead of a second one reporting spurious `X incorrectly extends Y` errors. Deviation from the batch plan: the instructed `0.1.5-rc.3` target was measured and rejected — that `next`-line release still ships the old `SettingsProvider` contract, so code written for this host cannot typecheck against it. The Compat workflow's CLI and its scratch profile now ride `0.1.7-alpha.1` as well.

- Declare `dsh.manifestVersion: 1` and the canonical `engines.dsh` range (G-3), now carrying the `>=0.1.7-0 <0.2.0` clause alongside the three baseline clauses.

## [0.8.2] - 2026-09-12

### Changed

- Rename the four translated READMEs to `README-<lang>.md`. npm selects the package-page readme as the first markdown file matching its `{README,README.*}` glob (`@npmcli/package-json`, publish path), and that glob order puts `README.<lang>.md` ahead of `README.md` — so npm was serving the Simplified-Chinese file for this package too (measured on 15/15 sampled packages of the family). The new names sit outside the glob, so the English source is served again. No content changed apart from the language-switcher link each translation holds to its siblings, and the repo readme gate still passes. Takes effect with the next release; an already-published version cannot gain a corrected readme retroactively.
- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to the published `0.1.5-rc.2` line and record `0.1.5-rc.2` in `dshWorkshop.compatibility.dshVersions`; the monthly Compat workflow now runs against `0.1.5-rc.2`. The peer range `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` is unchanged, so no supported host line is dropped.

## [0.8.1] - 2026-09-10

### Changed

- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to the published `0.1.5-rc.1` line and record `0.1.5-rc.1` in `dshWorkshop.compatibility.dshVersions`; the monthly Compat workflow now runs against `0.1.5-rc.1`. The peer range `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` is unchanged, so no supported host line is dropped.

### Docs

- Refresh the five-language README compatibility baseline to `dsh-v0.1.5-rc.1` (verified 2026-09-10).

## [0.8.0] - 2026-09-09

### Fixed

- **Session history now comes from a live source (CP-7).** Every supported
  host line publishes a lifecycle-only per-session snapshot (queue, pending
  submissions, running/open state), so the `session.getSnapshot().nodes` read
  the plugin was originally written against returned `undefined` on every
  install, and the `?? []` fallback silently emptied ↑ recall, `Ctrl+R` search,
  cross-session persistence, and compaction notices; on a hot reload with a
  current Session the same `undefined` reached `latestCompactionSeq()` and
  failed the browser fiber with `TypeError: nodes is not iterable`. History is
  now read from the official per-Session Chat target —
  `uiConversation.binding(id).target('chat')`, whose compatibility projection
  `legacy.nodes` carries the finalized conversation union in seq order (the
  same array the host's own StatsPills reads). The wiring subscribes before
  its first read, because a target publishes only after activation and the
  first `subscribe` activates it synchronously.
- `historyScope: 'workspace'` reads the other listed Sessions' Chat targets
  instead of the removed session-snapshot field; a Session whose Chat view has
  not been activated in this page still contributes nothing.

### Changed

- `inject` gains `uiConversation` (provided by the already-declared
  `@deepseek-ai/dsh-client-ui-conversation` peer): the browser fiber now waits
  for the service instead of silently degrading to an empty history.
- The compat workflow's jsdom web-behavior smoke encodes the Chat-target face
  (activation-on-subscribe, `legacy.nodes`) instead of the removed
  session-snapshot field, so this class of drift fails the gate again.
- New `tests/session-nodes.spec.ts` (projection, inactive target, binding
  error) and `tests/wiring-recall.spec.ts` (cold install subscribe-before-read,
  late mount through the sessions list, live checkpoint notice, dispose); the
  built-bundle smoke now drives one ArrowUp recall through `lib/client.js`.

### Docs

- Rewrite the sliding-context and workspace-scope README claims in all five
  languages: history and checkpoint markers come from the Chat view's
  conversation projection, not from a session snapshot field that does not
  exist.

## [0.7.4] - 2026-09-09

### Changed

- Align the `@deepseek-ai/dsh-*` peer ranges to `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` and pin the dev/test dependencies to the published `0.1.5-alpha.1` line: adaptation to DeepSeek Harness `dsh-v0.1.5-alpha.1` (session format V3, `ctx.agent` removal, `Inbox` type-only interface); no host API breakage on any supported line.
- Record `0.1.5-alpha.1` in `dshWorkshop.compatibility.dshVersions`.

### Docs

- Refresh the five-language README compatibility baseline to `dsh-v0.1.5-alpha.1` (verified 2026-09-09).

## [0.7.3] - 2026-09-08

### Docs

- Repair GBK mojibake in the package.json description: the em dash was corrupted to the U+95B3 U+003F marker pair; the description is restored to the clean pre-corruption text; no behavior change.


## [0.7.2] - 2026-09-07

### Docs

- Fix the DSH plugin badge URL: shields.io rejects the four-segment static badge form with "404 badge not found"; the label now uses the documented double-dash form (`dsh--plugin`), rendering identically; no behavior change.


## [0.7.1] - 2026-09-07

### Fixed

- Align the `@deepseek-ai/dsh-*` peer ranges to `>=0.1.2-rc.1 <0.2.0`: the older `>=0.1.0-rc.8 <0.2.0` band resolved to only the `0.1.0-rc.8` prerelease under registry-driven resolution and broke fresh tarball installs; no behavior change.

### Docs

- Refresh the five-language README support-version wording: the verified GitHub tag `dsh-v0.1.3-alpha.1` now leads the compatibility claim, while npm `0.1.2-rc.1` stays the published dependency-pin line (peers `>=0.1.2-rc.1 <0.2.0`); no behavior change.


## [0.7.0] - 2026-09-04

### Fixed

- **Contenteditable composer adaptation.** The harness composer has been a
  Lexical contenteditable div (`div[data-composer-input]` inside
  `[data-input-scroll]`) since commit b519cb87b0 (an ancestor of the
  published 0.1.2-alpha.5 / 0.1.2-rc.1 lines); the plugin's only
  interception gate matched `HTMLTextAreaElement` inside the scrollport, so
  on those hosts arrow-up recall, Ctrl+R, /save, /load, the hint line, and
  the visual edge math all silently no-opped. The identity face now anchors
  on the contenteditable surface (textareas outside the scrollport stay
  negative cases; the legacy textarea composer inside `[data-input-scroll]`
  keeps matching), the read/write face uses the contenteditable text face
  plus the Selection/Range caret API, and the visual mirror copies the
  contenteditable surface's computed box. The interception specs now run
  against the real host DOM shape instead of textarea fakes (plus a
  dedicated composer-dom face suite), and the compat workflow gained a
  jsdom web-behavior smoke that asserts the identity/text/caret face and an
  ArrowUp recall against the packed bundle.

### Changed

- DevDependency pins and the workshop compatibility manifest move to the
  published `0.1.2-rc.1` line; the compat workflow's dsh/dsh-base/
  dsh-headless pins follow (0.1.1-rc.2 → 0.1.2-rc.1). Peer ranges stay
  `>=0.1.1-rc.2 <0.2.0`; the config schema and localStorage keys are
  unchanged.
- The input listener moved from window capture to window bubble: the
  contenteditable DOM only carries an edit after the editor library's
  target-phase listeners have written it.

### Docs

- Five-language READMEs record the 0.1.2-rc.1 baseline and the composer
  DOM-face dependency (Compatibility + Known limitations); DSH Desktop
  Market install note added.

### Internal

- Align cordis-plugin-loader ^1.0.3 / cordis-plugin-include ^1.0.7 with the
  cordis 4.0.2 peers (no behavior change).

## [0.6.5] - 2026-09-02

### Docs

- Sync the five-language READMEs to the 0.1.2-alpha.5 facts; no behavior change.

## [0.6.4] - 2026-09-02

### Changed

- Align the devDependency pins to the published dsh 0.1.2-alpha.5 line and re-verify the adaptation claims; no behavior change.

## [0.6.3] - 2026-09-01

### Changed

- Align the devDependency pins to the published dsh `0.1.2-alpha.3` line (six `@deepseek-ai/dsh-*` packages), and align `cordis`/`schemastery` to `^4.0.2`/`^3.18.2`. No behavior change; the five-language READMEs record the alpha.3 fact.

## [0.6.2] - 2026-08-30

### Changed

- **Client dependency-surface migration.** The browser half no longer
  type-imports the removed `@deepseek-ai/dsh-client-runtime` package: it
  rides the cordis `Context` plus the published client packages. The
  conversation node union is declared as a local structural contract (the
  published `0.1.1-rc.2` line keeps the union inside the removed runtime
  package), and the sessions service is read through a local structural
  face via `ctx.get`. The tsdown external list drops
  `dsh-client-web-react` / `dsh-client-schema-form` /
  `dsh-client-runtime/client` and adds `dsh-client-ui-conversation/client`;
  peers, devDeps, and the client inject manifest drop
  `dsh-client-runtime`. No runtime behavior change.

## [0.6.1] - 2026-08-27

### Fixed

- **Ctrl+R history rows overlapping when the list overflows.** Rows are CSS scroll containers (`overflow:hidden` makes their automatic `min-height` resolve to 0) and defaulted to `flex-shrink:1`, so once the list outgrew the panel's `max-height:320px`, the column-flex layout squashed every row into the one above instead of scrolling. Rows now keep `flex-shrink:0` and the `overflow-y:auto` list scrolls (issue #3). Regression coverage in `tests/search-overlay.spec.ts`.

## [0.6.0] - 2026-08-26

### Added

- **Versioned JSON export/import** — a unified browser-local backup covering history, snippets, templates, and insights as a schema-versioned JSON document (`schemaVersion` v1 + `exportedAt` + `data`). Export downloads or copies to clipboard; import merges from a file pick or pasted text with keep-newest-by-timestamp conflict resolution and skip counts, runs a stepwise migration, and rejects newer/unknown versions fail-closed.

## [0.5.3] - 2026-08-23

### Internal

- Added a wiring-lifecycle (C1) test asserting the fiber disposer removes the
  window-capture listeners and the sessions-list subscription — closing the
  dispose-coverage gap flagged in the plugin inspection plan. No behavior
  change.

## [0.5.2] - 2026-08-22

### Changed

- **DeepSeek Harness 0.1.1-rc.2 compatibility release.** The `@deepseek-ai/dsh-*` devDependencies pin the exact `0.1.1-rc.2` line, the workshop compatibility manifest and the five-language READMEs declare the rc.2 baseline, and the compat workflow pins follow. No behavior change; the full gate (typecheck, build, tests, coverage, lint, README check, pack verification) passes against rc.2, and a real rc.2 headless profile smoke run mounts the bundle.

## [0.5.1] - 2026-08-21

### Changed

- **DeepSeek Harness 0.1.0-rc.8 compatibility release.** The `@deepseek-ai/dsh-*` devDependencies pin the exact `0.1.0-rc.8` line, the workshop compatibility manifest and the five-language READMEs declare the rc.8 baseline, and the compat workflow pins follow. No behavior change; the full gate (typecheck, build, 241 tests, coverage, lint, README check, pack verification) passes against rc.8, and a real rc.8 headless profile smoke run mounts the bundle.

## [0.5.0] - 2026-08-16

### Added

- **Cross-session snippet library** (`enableSnippets` / `maxSnippets`): `/save <name> [--tag=a,b]` stores the current input as a named, tagged snippet (workspace-scoped), `/load <name>` inserts it back, and the `Ctrl+R` panel lists snippets (green badge = name) alongside history. The library persists browser-locally (`dsh.composer-history.snippets.v1`), counts uses, and caps at `maxSnippets`. Enter on a snippet command is consumed — the command never reaches the send path.
- **Prompt templates with variables** (`enableTemplates`): a browser-local template library with `{{workspace}}` / `{{session}}` / `{{draft}}` placeholders filled at insertion; unknown variables fail loudly with the missing list. The library exports/imports as a `composer-templates-v1` JSON document through the search panel's explicit Export/Import buttons — the plugin never writes files on its own.
- **Reuse insights** (`enableInsights` / `insightMinUses`): browser-local usage statistics keyed by exact prompt text; the composer shows a small "used M× in N sessions · 在 N 个会话里用过 M 次" hint once a prompt passes `insightMinUses`. Nothing is ever uploaded.
- **Compaction summary highlight** (`enableCompactionHighlight`): `[compacted] …` summaries badge amber in the search panel, visually distinct from snippets (green) and templates (purple).
- Structured search entries (`SearchEntry` with source/label) and footer actions in the reverse-search overlay; text-only matching (labels never match).

### Changed

- Five-language READMEs: smart input layer section, six new Config fields, privacy keys, and the verification checklist; test count updated to 234.
- `Config` gained six fields with schema defaults — existing cordis.yml blocks keep working unchanged.

## [0.4.0] - 2026-08-15

### Added

- **Search overlay polish**: the `Ctrl+R` panel now highlights the matched
  substring inside every listed row, keeps the selected row scrolled into
  view while navigating with ↑/↓, clamps itself into the viewport (flipping
  above the composer on downward overflow), and exposes a full combobox ARIA
  wiring (`aria-expanded`, `aria-controls`, `aria-activedescendant`, option
  ids) plus a query placeholder.
- `CHANGELOG.md` ships with the package (Keep a Changelog).

### Changed

- **`enableSearch` now defaults to `true`** — reverse search is on out of the
  box, matching the plugin's headline behavior; set `enableSearch: false` for
  the previous opt-in behavior. The `Ctrl+R` chord is still only consumed
  while the composer is focused and the input phase is `plain`.

### Internal

- Migrated the build off tsdown's deprecated `external`/`noExternal` options
  to `deps.neverBundle` (identical bundle output, no deprecation warnings).
- Coverage thresholds now gate CI: the behavior surface (`src/client`,
  excluding the smoke-tested wiring layer) must hold ≥90% statements/lines/
  functions and ≥85% branches.
- Added a tag-driven release workflow (npm publish + GitHub release).

## [0.3.0] - 2026-08-14

### Added

- Sliding-context awareness: compaction checkpoint summaries join ↑ recall
  and `Ctrl+R` search as `[compacted] …` entries (`includeCompactionSummaries`).
- Transient compaction notice with a one-click "Fill `/compact`" action
  (`showCompactionNotice`, `compactCommandText`).

## [0.2.0] - 2026-08-13

### Added

- Browser-local persisted history (`persistHistory`, `maxPersisted`) so
  recall survives reloads and reaches across sessions.
- `Ctrl+R` reverse-search overlay (`enableSearch`, `searchKeys`,
  `searchCaseSensitive`).
- Workspace-scoped recall (`historyScope`) prepends other listed sessions'
  messages before the current session's.
- Settings integration: the host half registers the `composer-history`
  namespace so cordis.yml config and user overrides reach the browser.

## [0.1.0] - 2026-08-12

### Added

- Edge-first arrow-key recall over the composer with exact draft/caret
  stashing and restore, the divergence guard, logical/visual edge modes,
  configurable keys, and the full interception gate matrix.

[0.4.0]: https://github.com/PerryLink/dsh-composer-history/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/PerryLink/dsh-composer-history/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/PerryLink/dsh-composer-history/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/PerryLink/dsh-composer-history/releases/tag/v0.1.0
