/**
 * Conservative secret-shape detection for the composer-history automatic
 * stores. It errs toward skipping persistence of a candidate entry rather
 * than writing a credential to plaintext localStorage. Users who need to
 * persist such text can opt in with Config.persistSensitive.
 * @module dsh-composer-history/client/sensitive
 */

/** High-confidence credential shapes; intentionally structured, not generic long strings. */
const SENSITIVE_PATTERNS: readonly RegExp[] = [
  /\b(?:sk|rk)-[A-Za-z0-9_-]{16,}\b/u,
  /\bsk-ant-[A-Za-z0-9_-]{16,}\b/u,
  /\bgh[pousr]_[A-Za-z0-9]{16,}\b/u,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/u,
  /\bAKIA[0-9A-Z]{16}\b/u,
  /\b(?:xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{20,})\b/u,
  /\bBearer\s+[A-Za-z0-9._~+/=-]{16,}/iu,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/u,
  /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/u,
  /(?:api[_-]?key|secret|token|password|passwd|authorization)\s*[:=]\s*['"]?[A-Za-z0-9._~+/=-]{8,}/iu,
  /[?&](?:access_token|api_key|apikey|token|secret|password)=[^&\s]{8,}/iu,
]

/**
 * Whether a text looks like it contains a credential that should not be
 * written to automatic plaintext storage by default.
 * @param text - candidate prompt/history text.
 * @returns true when any high-confidence credential shape matches.
 */
export function isSensitiveText(text: string): boolean {
  if (typeof text !== 'string' || text === '') return false
  return SENSITIVE_PATTERNS.some(pattern => pattern.test(text))
}
