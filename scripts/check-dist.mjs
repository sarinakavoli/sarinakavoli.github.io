import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const required = [
  'index.html',
  'projects/index.html',
  'experience/index.html',
  'skills/index.html',
  'project/index.html',
  'personal/index.html',
  'personal/guestbook.js',
  'personal/files/Sarina_Kavoli_Resume.pdf',
  'me.jpg',
  'logos/york.svg',
]
const forbidden = ['.superpowers', 'images/originals']

const problems = []

for (const file of required) {
  if (!existsSync(join(dist, file))) problems.push(`missing: ${dist}/${file}`)
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    const normalized = full.split('\\').join('/')
    for (const bad of forbidden) {
      if (normalized.includes(bad)) problems.push(`forbidden path: ${normalized}`)
    }
    if (entry.isDirectory()) walk(full)
  }
}
if (existsSync(dist)) walk(dist)

if (problems.length > 0) {
  for (const p of problems) console.error(p)
  process.exit(1)
}
console.log(`OK: ${required.length} required files present, no forbidden paths in ${dist}/`)
