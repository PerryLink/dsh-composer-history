# dsh-composer-history

> Press ↑ to recall prompts like a terminal—without ever losing the draft you were typing.

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![npm](https://img.shields.io/npm/v/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-composer-history/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-composer-history/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm downloads](https://img.shields.io/npm/dm/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-composer-history?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-composer-history?ref=badge)

```sh
dsh plugin --profile web add dsh-composer-history
```

> Community plugin, unaffiliated with DeepSeek. Canonical repository: [PerryLink/dsh-composer-history](https://github.com/PerryLink/dsh-composer-history) ([Gitee mirror](https://gitee.com/perrylink/dsh-composer-history)).

![DSH Web UI real screenshot: Ctrl+R reverse-search overlay opened in a live session listing 6 history entries](docs/assets/dsh-composer-history-hero-real.png)

*Real DSH Web UI capture: `Ctrl+R` reverse-search overlay opened in a live session (1440×900, DSH `dsh-v0.3.0-rc.1`, 2026-12-13).*

<!-- automd:npm-downloads -->
> npm total downloads: **19,901** (2026-08-14 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-08-14:2026-12-21/dsh-composer-history); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Introduction

`dsh-composer-history` is a browser-side input history layer for the DeepSeek Harness Web GUI composer. Without altering message dispatch, it adds edge-first `ArrowUp` / `ArrowDown` recall, lossless `{ draft, caret }` stashing and `Esc` restore, browser `localStorage` persistence, `Ctrl+R` reverse search, snippet and template libraries, reuse insights, compaction-aware summaries, and versioned JSON backup.

## Quick Start

1. Install the plugin into your Web profile:

```sh
dsh plugin --profile web add dsh-composer-history
```

2. Reload or restart the DSH Web GUI; the plugin attaches automatically to the composer input.
3. Press `↑` on the first line to recall prior prompts, press `↓` or `Esc` to return to your stashed draft, or press `Ctrl+R` to open the reverse-search overlay.

> **Scope note**: Works in **DSH Web GUI only** (not `dsh tui`). History and snippets are stored in browser `localStorage` per origin — export a JSON backup before clearing browser site data.

## Core Capabilities

- **Edge-First Recall & Lossless Draft Stashing**: Intercepts arrow keys only at top/bottom edges, stashes `{ draft, caret }` before browsing history, and restores it cleanly at the bottom or on `Esc`.
- **`Ctrl+R` Reverse Search & Local Persistence**: Incrementally filters live session prompts and browser `localStorage` entries (`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`) across reloads.
- **Snippets & Dynamic Templates**: Save and expand reusable prompts via `/save` and `/load`, supporting `{{workspace}}`, `{{session}}`, and `{{draft}}` variables alongside reuse insights.
- **Compaction Awareness & Versioned Backup**: Recognizes `[compacted] …` summaries with `/compact` notices and exports/imports `schemaVersion: 1` JSON backups.

## How It Works

![dsh-composer-history workflow: key interception, draft stashing, localStorage history/snippet/template stores, and UI-only setDraft writes](docs/assets/dsh-composer-history-flow-v5-light.svg)

The plugin runs exclusively in the Web client: it observes composer keystrokes and slash prefixes, queries in-memory session turns plus partitioned `localStorage` stores, and writes selections back only via `setDraft`—never auto-sending messages on the user's behalf.

## Commands, Tools & UI

| Entry | Trigger | Purpose |
|---|---|---|
| `ArrowUp` / `ArrowDown` | Composer edge keys | Edge-first history navigation with automatic draft stash and restore |
| `Esc` | While browsing history | Exit history navigation and restore the stashed draft and caret |
| `Ctrl+R` | Composer shortcut | Open the incremental reverse-search overlay across history and snippets |
| `/save` | Composer slash command | Save the current draft or given text as a reusable snippet |
| `/load` | Composer slash command | Search and expand saved snippets or dynamic templates into the draft |

## Configuration

The 7 most common configuration keys are listed below. For all 25 keys, types, and defaults, see [docs/configuration.md](docs/configuration.md).

| Key | Type | Default | Description |
|---|---|---|---|
| `recallWithDraft` | `boolean` | `true` | Allow edge-key history recall even when an unsent draft is present |
| `restoreOnEscape` | `boolean` | `true` | Restore the stashed draft when pressing `Esc` during history browsing |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | Boundary detection rule for triggering arrow-key recall |
| `maxHistory` | `number` | `200` | Maximum number of history entries retained in browser storage |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | Scope used to partition persisted history and recall |
| `enableSearch` | `boolean` | `true` | Enable the `Ctrl+R` reverse-search overlay |
| `maxSnippets` | `number` | `100` | Maximum number of snippets retained in local storage |

## Security Boundaries, Permissions & Known Limitations

- **Declared Permissions**: `browser:local-storage` only; zero outbound network calls, zero host filesystem writes, zero subprocess spawning.
- **UI-Only Draft Writes**: Every recall, search pick, and template expansion writes solely via `setDraft` and never submits messages automatically.
- **Browser Storage Scope**: Clearing browser site data or running in private/incognito sessions discards `localStorage`; use the built-in JSON backup export for portable copies.

## Compatibility

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Client `web` · Protocol `harness-profile` · License `Apache-2.0`
<!-- automd:compat -->

## Extensions & Advanced Usage

- **Template Wrapping**: Use `{{workspace}}`, `{{session}}`, and `{{draft}}` inside saved snippets to wrap an in-progress draft into a structured review or debugging prompt.
- **Cross-Browser Portability**: Export a `schemaVersion: 1` JSON backup to transfer history, snippets, and templates between machines or browser profiles.

## FAQ

**Q: Will pressing `↑` inside a multi-line prompt accidentally jump into history?**
No. With the default `edgeMode: 'line'`, recall only triggers when the caret is on the first (or last) line, leaving normal multi-line cursor movement untouched.

**Q: Does browsing history overwrite my half-written message?**
No. Your draft and caret offset are stashed on the first `↑` press and restored verbatim when you step back down or press `Esc`.

## Ecosystem & Interoperability

`dsh-composer-history` is part of the PerryLink DSH plugin family and pairs naturally with Web UX plugins such as `dsh-output-styles` and `dsh-translate`. See the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm install
pnpm run check
```

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
