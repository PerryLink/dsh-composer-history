/**
 * 11-language README consistency gate:
 * - All 11 README files exist on disk.
 * - Every README has the same number of `## ` sections as README.md.
 * - Every README includes the exact install command.
 * - Every README carries the same set of backtick-quoted identifier tokens
 *   in table first columns (config field names, key names).
 * - Every README links to the other 10 peer language READMEs.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const INSTALL_COMMAND = 'dsh plugin --profile web add dsh-composer-history'
const tokenPattern = /^\|\s*`([A-Za-z][A-Za-z0-9]*)`\s*\|/gm
const files = [
  'README.md',
  'README-en.md',
  'README-zh-TW.md',
  'README-ja.md',
  'README-ko.md',
  'README-hi.md',
  'README-es.md',
  'README-pt.md',
  'README-fr.md',
  'README-de.md',
  'README-ru.md',
]

const collect = (file) => {
  const fullPath = join(root, file)
  if (!existsSync(fullPath)) {
    return { file, missingFile: true, h2Count: 0, hasInstall: false, tokens: new Set(), missingPeers: [] }
  }
  const text = readFileSync(fullPath, 'utf8')
  const h2Count = (text.match(/^##\s+/gm) ?? []).length
  const hasInstall = text.includes(INSTALL_COMMAND)
  const tokens = new Set()
  for (const match of text.matchAll(tokenPattern)) tokens.add(match[1])
  const missingPeers = files.filter(peer => peer !== file && !text.includes(`(${peer})`))
  return { file, missingFile: false, h2Count, hasInstall, tokens, missingPeers }
}

const reference = collect('README.md')
let failed = false

if (reference.missingFile) {
  console.error('check-readmes: README.md is missing')
  process.exit(1)
}

for (const file of files) {
  const info = file === 'README.md' ? reference : collect(file)
  if (info.missingFile) {
    failed = true
    console.error(`check-readmes: ${file} is missing`)
    continue
  }
  if (info.h2Count !== reference.h2Count) {
    failed = true
    console.error(`check-readmes: ${file} has ${info.h2Count} H2 headings (expected ${reference.h2Count})`)
  }
  if (!info.hasInstall) {
    failed = true
    console.error(`check-readmes: ${file} missing install command: ${INSTALL_COMMAND}`)
  }
  if (info.missingPeers.length > 0) {
    failed = true
    console.error(`check-readmes: ${file} missing peer links: ${info.missingPeers.join(', ')}`)
  }
  if (file !== 'README.md') {
    const missing = [...reference.tokens].filter(token => !info.tokens.has(token))
    const extra = [...info.tokens].filter(token => !reference.tokens.has(token))
    if (missing.length > 0 || extra.length > 0) {
      failed = true
      console.error(`check-readmes: ${file} drifted from README.md`)
      if (missing.length > 0) console.error(`  missing: ${missing.join(', ')}`)
      if (extra.length > 0) console.error(`  extra:   ${extra.join(', ')}`)
    }
  }
}

if (failed) process.exit(1)
console.log(`check-readmes: ok (${files.length} files, H2=${reference.h2Count}, ${reference.tokens.size} shared tokens)`)
