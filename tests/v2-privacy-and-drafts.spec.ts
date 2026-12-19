import { describe, expect, it } from 'vitest'
import {
  DraftRingStack,
  sanitizeHistoryEntry,
  selectInputInjectionStrategy,
  shouldHandleCtrlSScopeSwitch,
} from '../src/v2-privacy-and-drafts.ts'

describe('dsh-composer-history v2.0 privacy & drafts', () => {
  it('redacts or skips secrets before indexing', () => {
    const redacted = sanitizeHistoryEntry('use api_key=supersecretvalue123456')
    expect(redacted.stored).toBe(true)
    expect(redacted.hadSecrets).toBe(true)
    expect(redacted.indexSummary).not.toContain('supersecretvalue123456')

    const skipped = sanitizeHistoryEntry('token=mysecretvalue999', 'skip')
    expect(skipped.stored).toBe(false)
  })

  it('restricts Ctrl+S strictly to open Ctrl+R modal and protects IME composition', () => {
    expect(shouldHandleCtrlSScopeSwitch({ ctrlKey: true, key: 's', searchModalOpen: false })).toBe(false)
    expect(shouldHandleCtrlSScopeSwitch({ ctrlKey: true, key: 's', searchModalOpen: true })).toBe(true)
    expect(selectInputInjectionStrategy({ isContentEditable: false, isComposing: true })).toBe('defer-ime')
    expect(selectInputInjectionStrategy({ isContentEditable: false, isComposing: false })).toBe('native-value-setter')
  })

  it('caps DraftRingStack at 10 entries', () => {
    const stack = new DraftRingStack(10)
    for (let i = 1; i <= 12; i += 1) stack.push(`draft-${i}`)
    expect(stack.size).toBe(10)
    expect(stack.pop()?.text).toBe('draft-12')
  })
})
