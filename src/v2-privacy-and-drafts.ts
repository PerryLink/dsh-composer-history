/**
 * v2.0 P0 privacy, scoped shortcuts, and 10-slot draft ring stack for `dsh-composer-history`:
 * - Pre-store secret sanitizer (`skip | redact`) + sanitized-summary-only search index
 *   + memory-only privacy toggle.
 * - Strict modal-scoped `Ctrl+S` scope-switch guard (never hijacks browser Save outside modal).
 * - 10-entry ring draft stack + React 19 layered input injection strategy selector
 *   (deprecates `document.execCommand` on standard inputs & IME composition).
 *
 * @module dsh-composer-history/v2-privacy-and-drafts
 */

export type SecretPolicyMode = 'skip' | 'redact'

const SECRET_PATTERNS: readonly RegExp[] = [
  /(?:sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16})/gu,
  /\b(?:api[_-]?key|secret|token|password|passwd)\s*[:=]\s*['"]?[^\s'"]{6,}['"]?/giu,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/gu,
]

export interface SanitizedHistoryEntry {
  readonly stored: boolean
  readonly text: string
  readonly indexSummary: string
  readonly hadSecrets: boolean
}

/** Sanitize prompt text before storage/indexing; search index ONLY receives sanitized truncated summary. */
export function sanitizeHistoryEntry(
  rawText: string,
  mode: SecretPolicyMode = 'redact',
  maxSummaryChars = 256,
): SanitizedHistoryEntry {
  let hadSecrets = false
  let cleaned = rawText
  for (const pattern of SECRET_PATTERNS) {
    pattern.lastIndex = 0
    if (pattern.test(cleaned)) {
      hadSecrets = true
      if (mode === 'skip') {
        return { stored: false, text: '', indexSummary: '', hadSecrets: true }
      }
      pattern.lastIndex = 0
      cleaned = cleaned.replace(pattern, '[REDACTED]')
    }
  }
  const indexSummary = cleaned.replace(/\s+/gu, ' ').trim().slice(0, maxSummaryChars)
  return { stored: true, text: cleaned, indexSummary, hadSecrets }
}

/** Enforce `Ctrl+S` scope-switch strictly inside an open `Ctrl+R` search modal. */
export function shouldHandleCtrlSScopeSwitch(state: {
  readonly ctrlKey: boolean
  readonly metaKey?: boolean
  readonly key: string
  readonly searchModalOpen: boolean
}): boolean {
  return state.searchModalOpen && (state.ctrlKey || state.metaKey === true) && state.key.toLowerCase() === 's'
}

/** Select React 19-safe text injection strategy without breaking IME `isComposing`. */
export function selectInputInjectionStrategy(target: {
  readonly isContentEditable: boolean
  readonly isComposing: boolean
}): 'defer-ime' | 'native-value-setter' | 'contenteditable-fallback' {
  if (target.isComposing) return 'defer-ime'
  return target.isContentEditable ? 'contenteditable-fallback' : 'native-value-setter'
}

/** 10-slot circular draft stack (replaces single-slot Esc draft). */
export class DraftRingStack {
  private readonly items: Array<{ readonly text: string; readonly caret: number }> = []

  constructor(private readonly maxEntries = 10) {}

  push(text: string, caret = text.length): void {
    if (text === '') return
    if (this.items.length >= this.maxEntries) this.items.shift()
    this.items.push({ text, caret })
  }

  pop(): { readonly text: string; readonly caret: number } | undefined {
    return this.items.pop()
  }

  get size(): number {
    return this.items.length
  }
}
