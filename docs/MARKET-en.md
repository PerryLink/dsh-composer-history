# dsh-composer-history

A browser-side input history layer for the DeepSeek Harness Web GUI composer—press `↑` to recall prompts like a terminal without ever losing the draft you were typing.

## Key Highlights

- **Edge-First Recall**: Default `edgeMode: 'line'` intercepts `ArrowUp` / `ArrowDown` only on the first or last line, leaving multiline cursor navigation untouched.
- **Lossless Draft Stashing & `Esc` Restore**: Automatically stashes `{ draft, caret }` before entering history browsing; return to the bottom or press `Esc` to restore your in-progress draft and caret position.
- **`Ctrl+R` Incremental Reverse Search**: Filter both live session prompts and browser `localStorage`-persisted entries across page reloads.
- **Snippets, Dynamic Templates & Versioned Backup**: Manage reusable prompts with `/save` and `/load`, expand `{{workspace}}`, `{{session}}`, and `{{draft}}` variables, inspect reuse insights, recognize `[compacted]` summaries, and export/import `schemaVersion: 1` JSON backups.

## Install & Quick Start

```sh
dsh plugin --profile web add dsh-composer-history
```

1. Reload or restart the DSH Web GUI; the plugin attaches automatically to the composer input.
2. Press `↑` on the first line to recall the previous prompt, `Esc` to return to your unsent draft, or `Ctrl+R` to open the reverse-search overlay.
3. Use `/save` to store reusable snippets and `/load` to search and expand them into the draft box.

## Permissions & Safety Boundaries

- Declares only `browser:local-storage`; no outbound network requests, no host filesystem writes, and no child processes.
- Pure UI draft updates: every recall, search selection, or template expansion calls `setDraft` only and never auto-submits messages.
- Applies to DSH Web GUI only (not `dsh tui`); export a JSON backup before clearing browser site data.

## Compatibility

- DSH `>=0.4.0-rc.1 <0.5.0-0` (aligned with `0.4.1-alpha.1` default PTC mode)
- Node.js `^24.22.3 || >=26.13.1`
- Protocol `harness-profile` · Client `web` · License `Apache-2.0`
