/**
 * Regression: the Client face must not export the Host Config schema.
 *
 * client-modules refuses an entry whose Client face publishes a `Config`:
 * synced configuration requires the Host schema alone, and the refusal leaves
 * the browser half inactive — no Ctrl+R overlay, no ↑ recall, no auto settings
 * form. The Host entry (`src/index.ts`) keeps the schema; the Client entry
 * must only expose the runtime surface.
 */
import { describe, expect, it } from 'vitest'
import * as clientFace from '../src/client/index.ts'

describe('client entry exports', () => {
  it('does not export the Host-owned Config schema', () => {
    expect(Object.prototype.hasOwnProperty.call(clientFace, 'Config')).toBe(false)
  })

  it('still exports the runtime surface the shell activates', () => {
    expect(clientFace.name).toBe('dsh-composer-history')
    expect(typeof clientFace.apply).toBe('function')
    expect(clientFace.inject).toContain('configForms')
  })

  it('keeps the boot-config reader and the plain resolver', () => {
    expect(typeof clientFace.bootConfigOf).toBe('function')
    expect(typeof clientFace.resolveConfig).toBe('function')
  })
})
