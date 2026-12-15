/**
 * dsh-composer-history, browser half: window-capture keyboard interception
 * that layers terminal-style draft recall over the composer. History comes
 * from the current Session's Chat target (the ui-conversation assembly's
 * compatibility projection, see ./session-nodes.ts), the input machine
 * facade provides draft/phase and the single setDraft write path, and the
 * sessions service provides list/scope; the slash-menu gate reads the
 * inputTriggers service, asserted to its exported class type — the sanctioned
 * cross-package pattern for service instances — and falls back to the
 * trigger-token heuristic when the service is absent. Keydown listens on
 * capture (the interception must beat the machine's own handlers); input
 * listens on bubble, because the
 * Lexical contenteditable DOM is written by the editor library during the
 * target phase and only carries the edit from the bubble phase on.
 *
 * Effective options resolve from three layers: the boot config (none today),
 * the host entry's live settings form through `ctx.configForms` (carrying the
 * composition base — cordis.yml — plus the profile's override layer), and the
 * schema defaults. The form arrives asynchronously; the wiring reinstalls on
 * every committed change.
 * Sent messages are appended to a bounded browser-local history store so
 * recall survives reloads and reaches across sessions. Compaction
 * checkpoints (the harness's sliding-context summaries) join recall and
 * search as prefixed entries, and a transient notice announces each
 * checkpoint that lands while the page is open.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
// Type-only: activates the ctx.conversation Context merge (IConversation face).
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
// Type-only: activates the ctx.inputTriggers merge and names the class face for the service assertion.
import type { InputTriggerService } from '@deepseek-ai/dsh-client-ui-input-trigger/client'
// Type-only: activates the ctx.configForms merge (the settings domain's client service).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import { resolveConfig, type ComposerHistoryConfig } from './config.ts'
import { createComposerHistory, type ComposerHistoryHandle, type ComposerHistoryHost } from './interceptor.ts'
import { composerCaret, composerOf, composerText, type ComposerElement } from './composer-dom.ts'
import { createMirrorMeasurer, type MirrorMeasurer } from './visual-mirror.ts'
import { hasActiveTriggerToken, effectiveKinds } from './recall.ts'
import { HistoryExtractor } from './history-extract.ts'
import { viewOfNodes, type ConversationNode } from './node-views.ts'
import { createSearchOverlay, type OverlayAction, type SearchOverlay } from './search-overlay.ts'
import type { SearchEntry } from './search.ts'
import { createCompactionNotice, type CompactionNotice } from './compaction-notice.ts'
import { compactionAfter, latestCompactionSeq } from './compaction-watch.ts'
import { chatNodes, chatSourceFor, type ChatTargetSource, type UiConversationFace } from './session-nodes.ts'
import { STORE_KEY, appendEntries, loadEntries, safeStorage, scrubSensitiveHistory } from './history-store.ts'
import { loadSnippets, noteSnippetUse, parseSnippetCommand, saveCommandText, upsertSnippet, type SnippetRecord } from './snippets.ts'
import { fillTemplate, loadTemplates } from './templates.ts'
import { hintFor, hintText, noteUsage, scrubSensitiveInsights } from './insights.ts'
import { createDraftHint, createTransientNotice } from './notice.ts'
import { clearStoredData, exportBackupJson, importBackupJson, type ImportReport } from './backup.ts'
import { isSensitiveText } from './sensitive.ts'

// No `Config` export here: the Host face owns the schema. A Client face that
// exports a Config schema keeps Cordis's own configuration and cannot receive
// the Host-synced values — the client-modules boot then fails the entry with
// "synced configuration requires the Host schema alone". `resolveConfig` and
// the plain type remain exported for the compat workflow's artifact smoke.
export { resolveConfig } from './config.ts'
export type { ComposerHistoryConfig } from './config.ts'
export type { RecallEffect, RecallOptions, RecallState } from './recall.ts'
// Composer DOM face: exported so the compat workflow's jsdom web-behavior
// smoke can assert the identity/text/caret contract against the packed bundle.
export { composerCaret, composerOf, composerText, setComposerCaret } from './composer-dom.ts'
export type { ComposerElement } from './composer-dom.ts'

/** Plugin name: matches the package name, the graph row id, and the bundle id. */
export const name = 'dsh-composer-history'

/** Services the interception reads; activation waits on them. */
export const inject = ['conversation', 'sessions', 'inputTriggers', 'configForms', 'uiConversation']

/**
 * Profile entry id of the host half's settings form. On the `0.1.7` settings
 * contract a form namespace is the local id of its profile entry, and
 * `cordis.patch.yml` mounts this plugin as `composer-history`. Kept as a
 * literal here because the client bundle must not value-import the host half.
 */
const SETTINGS_ENTRY_ID = 'composer-history'

/** Structural face of the command popup shell (ctx.commandUi, read defensively without a dependency edge). */
interface PopupSelectFace {
  popupFor(actx: ClientContext): { readonly state: { getSnapshot(): { readonly open: boolean } } }
}

/** Origin of the Chat projection currently being published by the host. */
interface SessionEventWindowFace {
  readonly revision: number
  readonly change:
    | { readonly kind: 'replace' | 'prepend' | 'settle-assistant' }
    | { readonly kind: 'append'; readonly entries: readonly { event: { type: string; seq: number } }[] }
}

/**
 * Structural face of the client sessions service this plugin reads (list
 * snapshots and agent scoping). Declared locally because the owning
 * service's type lives in packages that publish differently across host
 * lines (the removed `dsh-client-runtime` on 0.1.1-rc.2, the
 * session-controller domain on 0.1.2-alpha.1); the runtime contract is
 * structural and read through `ctx.get` without a dependency edge. Session
 * history no longer comes from here (see ./session-nodes.ts).
 */
interface SessionsFace {
  readonly list: {
    getSnapshot(): SessionsListSnapshot
    subscribe(listener: () => void): () => void
  }
  binding?(id: string): { readonly eventSource: { getSnapshot(): SessionEventWindowFace } } | undefined
  scope(id: string): ClientContext | undefined
}

/**
 * One sessions-list snapshot (fields the wiring reads). `current` was removed
 * on the 0.1.6 line (B5) and is kept optional for older hosts; the main-view
 * session is derived from the retention facts instead.
 */
interface SessionsListSnapshot {
  /** @deprecated Removed on the 0.1.6 line; older hosts still publish it. */
  readonly current?: string
  readonly ids: readonly string[]
  readonly byId?: Record<string, {
    cwd?: string
    title?: string
    blank?: boolean
    /** Retention facts: the main view holds the session while `mainView > 0`. */
    retainedBy?: { mainView?: number }
  }>
}

/**
 * The current session id. On the 0.1.6 line `SessionListState.current` is gone,
 * so the session retained by the main view is derived from the snapshot's
 * retention facts (upstream `ui-session` pattern); older hosts keep publishing
 * `current`, which wins when present so both lines agree.
 * @param list - the sessions list face.
 * @returns the current session id, or undefined when no session is retained.
 */
function currentSessionIdOf(list: SessionsFace['list']): string | undefined {
  const snapshot = list.getSnapshot()
  if (snapshot.current !== undefined) return String(snapshot.current)
  const entries = snapshot.byId
  if (entries === undefined) return undefined
  for (const [id, entry] of Object.entries(entries)) {
    if ((entry?.retainedBy?.mainView ?? 0) > 0) return id
  }
  return undefined
}

/** Collapse a backup import report into one short success line. */
function summarizeImport(report: ImportReport): string {
  const written = report.history.added
    + report.snippets.added + report.snippets.updated
    + report.templates.added + report.templates.updated
    + report.insights.added + report.insights.updated
  const skipped = report.history.skipped + report.snippets.skipped + report.templates.skipped + report.insights.skipped
  if (written === 0 && skipped === 0) return 'backup imported: nothing to add'
  const parts: string[] = []
  if (written > 0) parts.push(`${written} written`)
  if (skipped > 0) parts.push(`${skipped} skipped (older or duplicate)`)
  return `backup imported: ${parts.join(', ')}`
}

/**
 * Browser plugin body: resolve the effective options, wire the interception
 * host over the session/input/trigger services, keep the persisted history
 * store in sync with the current session's commits, and register the
 * window-capture listeners as one effect. The host entry's settings form is
 * observed; every committed option change tears the wiring down and reinstalls
 * it.
 * @param ctx - client root context.
 * @param config - plain partial config or host volatile references; live values
 *   arrive through configForms, while references use schema defaults at boot.
 */
export function bootConfigOf(input: unknown): Partial<ComposerHistoryConfig> {
  if (input !== null && typeof input === 'object') {
    const isReference = (value: unknown): boolean => value !== null
      && typeof value === 'object'
      && typeof (value as { get?: unknown }).get === 'function'
    // DSH 0.2.1-rc.2 passes an object of field references, not just a single
    // top-level reference. Neither shape can be parsed by the plain schema.
    // The settings form still supplies the live plain values after mount.
    if (isReference(input) || Object.values(input).some(isReference)) return {}
  }
  return (input ?? {}) as Partial<ComposerHistoryConfig>
}

export function apply(ctx: ClientContext, config: Partial<ComposerHistoryConfig> = {}): void {
  const fallback = resolveConfig(bootConfigOf(config))
  const storage = safeStorage(typeof localStorage === 'undefined' ? undefined : localStorage)

  ctx.effect(() => {
    // `configForms` is the settings domain's client service (the removed
    // `ctx.settingsScope` binder's documented successor): `get(entryId)`
    // returns the host entry's live form, whose snapshot/subscribe shape is
    // the same one the scope seam exposed.
    const form = ctx.configForms.get<ComposerHistoryConfig>(SETTINGS_ENTRY_ID)
    let disposeWiring: (() => void) | undefined

    const install = (): void => {
      const snapshot = form.getSnapshot()
      // The host entry resolves its composition base (cordis.yml) plus the
      // profile override layer; before the first acceptance the boot config is
      // the effective value.
      const options = snapshot.status === 'ready' && snapshot.value !== undefined
        ? resolveConfig(snapshot.value)
        : fallback
      if (storage !== undefined) {
        // Remove any credential-looking entries persisted by older builds
        // (unless the operator explicitly opted in to sensitive persistence).
        scrubSensitiveHistory(storage, STORE_KEY, options.persistSensitive)
        scrubSensitiveInsights(storage, options.persistSensitive)
      }
      // Install first, tear the previous wiring down only after the new one
      // exists: a throwing install keeps the previous listeners alive instead
      // of leaving the composer with none (and never partially registers).
      let next: (() => void) | undefined
      try {
        next = installWiring(ctx, options, storage)
      } catch (error) {
        console.warn('dsh-composer-history: capture wiring install failed; keeping the previous wiring', error)
        return
      }
      const previous = disposeWiring
      disposeWiring = next
      previous?.()
    }

    install()
    const disposeForm = form.subscribe(install)
    return () => {
      disposeForm()
      disposeWiring?.()
      disposeWiring = undefined
    }
  }, 'dsh-composer-history: capture keyboard wiring')
}

/**
 * Build the full interception wiring for one effective option set. Returns
 * the disposer for every registration it made (listeners, subscriptions,
 * mirror node, overlay).
 * @param ctx - client root context.
 * @param options - resolved tunables.
 * @param storage - safe browser-local storage, or undefined outside a browser.
 */
function installWiring(ctx: ClientContext, options: ComposerHistoryConfig, storage: ReturnType<typeof safeStorage>): () => void {
  // The sessions service arrives through the structural face: its owning
  // package publishes differently across host lines, so the merge is read
  // via ctx.get instead of a type edge.
  const sessions = ctx.get('sessions') as SessionsFace
  // History comes from ui-conversation's per-Session Chat target (declared in
  // inject, so cordis guarantees the service is present here); it is read
  // structurally so no ui-chat type edge is needed for the `chat` key.
  const uiConversation = ctx.get('uiConversation') as unknown as UiConversationFace | undefined
  const mirror: MirrorMeasurer | undefined = options.edgeMode === 'visual' ? createMirrorMeasurer() : undefined

  const currentActx = (): ClientContext | undefined => {
    const id = currentSessionIdOf(sessions.list)
    return id === undefined ? undefined : sessions.scope(id)
  }

  const currentSessionId = (): string | undefined => currentSessionIdOf(sessions.list)

  // Extraction memo over the immutable snapshot arrays (B3): the persistence
  // path extracts the configured kinds only (model-written summaries never
  // pollute the sent-message store), the recall paths also admit compaction
  // checkpoint summaries when enabled — both shapes are cached per nodes
  // reference inside each extractor.
  const toViews = viewOfNodes
  const recallExtractor = new HistoryExtractor(
    effectiveKinds(options.includeKinds, options.includeCompactionSummaries),
    options.maxHistory,
    toViews,
  )
  const persistExtractor = new HistoryExtractor(options.includeKinds, 0, toViews)
  const extract = (nodes: readonly ConversationNode[], max: number): string[] => recallExtractor.extract(nodes, max)
  const extractPersist = (nodes: readonly ConversationNode[]): string[] => persistExtractor.extract(nodes, 0)

  let handle: ComposerHistoryHandle | undefined
  let searchAnchor: ComposerElement | undefined
  let lastComposer: ComposerElement | undefined

  // The workspace key snippet scoping and template variables resolve against:
  // the current session's cwd, falling back to its title (both browser-local).
  const currentWorkspaceKey = (): string => {
    const id = currentSessionIdOf(sessions.list)
    if (id === undefined) return ''
    const summary = sessions.list.getSnapshot().byId?.[id]
    return summary?.cwd ?? summary?.title ?? ''
  }

  // Snippet library scoped to this workspace: global snippets plus the ones
  // saved under the current workspace key.
  const visibleSnippets = (): SnippetRecord[] => {
    if (!options.enableSnippets || storage === undefined) return []
    const key = currentWorkspaceKey()
    return loadSnippets(storage).filter(snippet => snippet.scope === 'global' || snippet.scope === key)
  }

  const transient = createTransientNotice()
  const hint = createDraftHint()

  /** Update the reuse-insight hint under the composer ('' hides it). */
  const updateDraftHint = (composer: ComposerElement): void => {
    if (hint === undefined) return
    if (!options.enableInsights || storage === undefined) {
      hint.set('', composer)
      return
    }
    const record = hintFor(storage, composerText(composer))
    if (record === undefined || record.uses < options.insightMinUses) {
      hint.set('', composer)
      return
    }
    hint.set(hintText(record), composer)
  }

  /**
   * `/save <name>` and `/load <name>` command handling on Enter: the draft's
   * first line is parsed as a snippet command; a match consumes the Enter so
   * the command never reaches the send path. The plugin never sends.
   * @returns true when the Enter was consumed.
   */
  const runSnippetCommand = (composer: ComposerElement): boolean => {
    if (!options.enableSnippets || storage === undefined) return false
    const input = host.inputState(composer)
    if (input === undefined || input.phase !== 'plain') return false
    if (host.menuOpen(composer)) return false
    const command = parseSnippetCommand(input.draft)
    if (command === undefined) return false
    if (command.verb === 'save') {
      const text = saveCommandText(input.draft)
      if (text === '') {
        transient?.show(`snippet ${command.name}: nothing to save (draft after the command is empty)`, 'error')
        return true
      }
      if (!options.persistSensitive && isSensitiveText(text)) {
        transient?.show('snippet looks like it contains a credential; not saved (set persistSensitive: true to override)', 'error')
        return true
      }
      try {
        upsertSnippet(
          storage,
          { name: command.name, text, tags: command.tags, scope: currentWorkspaceKey() === '' ? 'global' : currentWorkspaceKey() },
          options.maxSnippets,
        )
        transient?.show(`snippet saved: ${command.name}`)
      } catch (error) {
        transient?.show(`snippet ${command.name}: ${error instanceof Error ? error.message : String(error)}`, 'error')
      }
      handle?.fill(composer, '')
      updateDraftHint(composer)
      return true
    }
    const snippet = loadSnippets(storage).find(item => item.name === command.name)
    if (snippet === undefined) {
      transient?.show(`no snippet named ${command.name} (open Ctrl+R search to browse snippets)`, 'error')
      return true
    }
    noteSnippetUse(storage, command.name)
    transient?.show(`snippet loaded: ${command.name}`)
    handle?.fill(composer, snippet.text)
    updateDraftHint(composer)
    return true
  }

  const overlay: SearchOverlay | undefined = createSearchOverlay({
    onPick: (text, source, label) => {
      const composer = searchAnchor
      // Return keyboard focus to the composer so typing continues naturally.
      composer?.focus()
      if (handle !== undefined && composer !== undefined) {
        if (source === 'template') {
          try {
            const values = {
              workspace: currentWorkspaceKey() || 'workspace',
              session: currentSessionId() ?? '',
              draft: composerText(composer),
            }
            handle.fill(composer, fillTemplate(text, values))
          } catch (error) {
            transient?.show(`template ${label ?? ''}: ${error instanceof Error ? error.message : String(error)}`, 'error')
          }
        } else {
          if (source === 'snippet' && label !== undefined && storage !== undefined) {
            noteSnippetUse(storage, label)
            transient?.show(`snippet loaded: ${label}`)
          }
          handle.fill(composer, text)
        }
        updateDraftHint(composer)
      }
    },
    onCancel: () => {
      searchAnchor?.focus()
    },
  })
  const notice: CompactionNotice | undefined = createCompactionNotice({
    compactCommandText: options.compactCommandText,
    onCompactNow: () => {
      // Fill the compact command into the composer the user last used; the
      // plugin never sends — Enter stays the user's.
      const composer = lastComposer
      if (composer === undefined || handle === undefined) return
      composer.focus()
      handle.fill(composer, options.compactCommandText)
    },
  })

  /** Unified backup export: one explicit click downloads the versioned JSON document. */
  const exportBackup = (): void => {
    if (storage === undefined || typeof document === 'undefined') return
    const json = exportBackupJson(storage)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `dsh-composer-history-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  /** Copy the backup JSON to the clipboard (an explicit user action, no network). */
  const copyBackup = (): void => {
    if (storage === undefined || typeof navigator === 'undefined') return
    const clipboard: Clipboard | undefined = navigator.clipboard
    if (clipboard === undefined) {
      transient?.show('clipboard unavailable: use "Export JSON" to download the file instead', 'error')
      return
    }
    void clipboard.writeText(exportBackupJson(storage)).then(
      () => transient?.show('backup JSON copied to clipboard'),
      (error: unknown) => transient?.show(`clipboard write failed: ${error instanceof Error ? error.message : String(error)}`, 'error'),
    )
  }

  /** Run one import document through parse → migrate → merge, then report the result. */
  const runImport = (raw: string): void => {
    if (storage === undefined) return
    try {
      const report = importBackupJson(storage, raw, { history: options.maxPersisted, snippets: options.maxSnippets })
      transient?.show(summarizeImport(report))
    } catch (error) {
      transient?.show(`import failed: ${error instanceof Error ? error.message : String(error)}`, 'error')
    }
  }

  /** Backup import from a chosen JSON file (browser-local; nothing is uploaded). */
  const importBackupFile = (): void => {
    if (storage === undefined || typeof document === 'undefined') return
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json,.json'
    input.addEventListener('change', () => {
      const file = input.files?.[0]
      if (file === undefined) return
      void file.text().then(runImport)
    })
    input.click()
  }

  /** Backup import from pasted JSON text (browser-local prompt; cancel is a no-op). */
  const importBackupPaste = (): void => {
    if (storage === undefined || typeof window === 'undefined') return
    const raw = window.prompt('Paste the dsh-composer-history backup JSON:')
    if (raw === null) return
    runImport(raw)
  }

  const host: ComposerHistoryHost = {
    composerOf,

    sessionKey: () => currentSessionId(),

    inputState: () => {
      const actx = currentActx()
      if (actx === undefined) return undefined
      const snapshot = ctx.conversation.input.for(actx).state.getSnapshot()
      return { draft: snapshot.draft, phase: snapshot.phase }
    },

    history: () => {
      const id = currentSessionIdOf(sessions.list)
      if (id === undefined) return []
      const source = chatSourceFor(uiConversation, String(id))
      return source === undefined ? [] : toViews(chatNodes(source))
    },

    supplementalHistory: () => {
      const list = sessions.list.getSnapshot()
      const current = currentSessionIdOf(sessions.list)
      const parts: string[] = []
      if (options.persistHistory && storage !== undefined) {
        parts.push(...loadEntries(storage, STORE_KEY))
      }
      if (options.historyScope === 'workspace') {
        for (const id of list.ids) {
          if (current !== undefined && id === current) continue
          const summary = list.byId?.[id]
          if (summary === undefined || summary.blank) continue
          // Other Sessions publish their Chat target only after the shell (or
          // this plugin's current-Session wiring) activated it; until then the
          // source reads undefined and contributes nothing, exactly as before.
          const source = chatSourceFor(uiConversation, String(id))
          if (source === undefined) continue
          parts.push(...extract(chatNodes(source), options.maxHistory))
        }
      }
      return parts
    },

    menuOpen: (composer) => {
      const actx = currentActx()
      const triggers = ctx.get('inputTriggers') as InputTriggerService | undefined
      if (actx !== undefined) {
        if (triggers !== undefined && triggers.sessionOf(actx).menu.getSnapshot().open) return true
        const commands = ctx.get('commandUi') as PopupSelectFace | undefined
        if (commands !== undefined && commands.popupFor(actx).state.getSnapshot().open) return true
      }
      // Service missing (or popup controller unresolvable): approximate the
      // open menu with the live trigger token under the caret.
      return triggers === undefined && hasActiveTriggerToken(composerText(composer), composerCaret(composer) ?? 0)
    },

    setDraft: (_composer, text) => {
      const actx = currentActx()
      if (actx === undefined) return
      ctx.conversation.input.for(actx).setDraft(text)
    },

    openSearch: (composer, history) => {
      if (overlay === undefined) return
      searchAnchor = composer
      // Structured entries: compaction summaries badge amber (highlight),
      // snippets and templates show their name and fill on pick.
      const entries: Array<string | SearchEntry> = []
      for (const text of history) {
        if (options.enableCompactionHighlight && text.startsWith('[compacted]')) {
          entries.push({ text, source: 'compacted' })
        } else {
          entries.push(text)
        }
      }
      if (storage !== undefined) {
        if (options.enableSnippets) {
          for (const snippet of visibleSnippets()) {
            entries.push({ text: snippet.text, source: 'snippet', label: snippet.name })
          }
        }
        if (options.enableTemplates) {
          for (const template of loadTemplates(storage)) {
            entries.push({ text: template.text, source: 'template', label: template.name })
          }
        }
      }
      const actions: OverlayAction[] | undefined = storage === undefined
        ? undefined
        : [
            { label: 'Export JSON', onClick: exportBackup },
            { label: 'Copy JSON', onClick: copyBackup },
            { label: 'Import file', onClick: importBackupFile },
            { label: 'Paste JSON', onClick: importBackupPaste },
            {
              label: 'Clear stored data',
              onClick: () => {
                if (storage === undefined) return
                clearStoredData(storage)
                transient?.show('stored composer data cleared')
              },
            },
          ]
      overlay.open(composer, entries, options.searchCaseSensitive, actions)
    },
  }

  const visualSpans = mirror === undefined
    ? undefined
    : (composer: ComposerElement, draft: string) => mirror.spans(composer, draft)
  const hostWithSpans: ComposerHistoryHost = visualSpans === undefined ? host : { ...host, visualSpans }

  handle = createComposerHistory(hostWithSpans, options)

  const windowKeydown = (event: KeyboardEvent): void => {
    const composer = host.composerOf(event.target)
    if (composer !== undefined) lastComposer = composer
    // Snippet commands consume Enter before the interceptor ever sees it:
    // the draft's first line is a /save or /load command, so the send path
    // is never reached with the command line.
    if (composer !== undefined && event.key === 'Enter' && !event.isComposing && runSnippetCommand(composer)) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    handle?.keydown(event)
  }
  const windowInput = (event: Event): void => {
    const composer = host.composerOf(event.target)
    if (composer !== undefined) {
      lastComposer = composer
      updateDraftHint(composer)
    }
    handle?.input(event)
  }
  window.addEventListener('keydown', windowKeydown, true)
  // Bubble phase: the contenteditable DOM only carries the edit after the
  // editor library's target-phase listeners have written it.
  window.addEventListener('input', windowInput, false)

  // Persistence: append newly committed user messages of the current session
  // to the bounded local store. The subscription re-targets on session
  // switches; both subscriptions are disposer-returning registrations. The
  // length/last-seq guard skips extraction while only assistant deltas are
  // streaming (snapshot updates arrive per delta; user-message growth is the
  // only change that can add persisted entries).
  let lastSync = { length: -1, seq: -1 }
  const syncPersisted = (nodes: readonly ConversationNode[]): void => {
    if (!options.persistHistory || storage === undefined) return
    const last = nodes[nodes.length - 1]
    const seq = typeof last?.seq === 'number' ? last.seq : -1
    if (nodes.length === lastSync.length && seq === lastSync.seq) return
    lastSync = { length: nodes.length, seq }
    const added = appendEntries(storage, STORE_KEY, extractPersist(nodes), options.maxPersisted, options.persistSensitive)
    // Reuse insights: every newly committed user message lands one usage
    // record so the hint can report "used M times across N sessions".
    if (options.enableInsights) {
      for (const text of added) noteUsage(storage, text, currentSessionId() ?? '', options.persistSensitive)
    }
  }

  let disposeSessionSub: (() => void) | undefined
  let activeSource: ChatTargetSource | undefined
  const reconcileSession = (): void => {
    const id = currentSessionIdOf(sessions.list)
    const source = id === undefined ? undefined : chatSourceFor(uiConversation, id)
    if (source === activeSource) return
    disposeSessionSub?.()
    disposeSessionSub = undefined
    activeSource = source
    notice?.dispose()
    if (source === undefined || id === undefined) return

    lastSync = { length: -1, seq: -1 }
    const feed = sessions.binding?.(id)?.eventSource
    // Activation can synchronously publish a cached Chat view, or publish an
    // empty view before history arrives. Neither is a new checkpoint. Only
    // announce a marker whose own event was appended during this subscription.
    const initialRevision = feed?.getSnapshot().revision
    let lastCompactionSeq: number | undefined
    disposeSessionSub = source.subscribe(() => {
      const nodes = chatNodes(source)
      syncPersisted(nodes)
      if (!options.showCompactionNotice || notice === undefined || initialRevision === undefined) return
      const window = feed?.getSnapshot()
      if (!window || window.revision <= initialRevision || window.change.kind !== 'append') return
      const appended = window.change.entries
      if (!appended.some(entry => entry.event.type === 'user/message')) return
      const info = compactionAfter(nodes, lastCompactionSeq)
      if (!info || !appended.some(entry => entry.event.seq === info.seq)) return
      lastCompactionSeq = info.seq
      notice.show(info)
    })
    const nodes = chatNodes(source)
    lastCompactionSeq = latestCompactionSeq(nodes)
    syncPersisted(nodes)
  }
  const disposeListSub = sessions.list.subscribe(reconcileSession)
  reconcileSession()

  return () => {
    disposeListSub()
    disposeSessionSub?.()
    window.removeEventListener('keydown', windowKeydown, true)
    window.removeEventListener('input', windowInput, false)
    handle?.dispose()
    handle = undefined
    overlay?.dispose()
    notice?.dispose()
    mirror?.dispose()
    transient?.dispose()
    hint?.dispose()
  }
}
