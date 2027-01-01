// Zašifruje soukromé pohádky: node --experimental-strip-types scripts/zasifruj-knihu.ts <složka s .md> <soubor s heslem> <výstup kniha.json>
// Složka ani heslo nepatří do gitu, výstup je public/kniha.json.
import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { nactiPohadku } from '../src/lib/pohadka.ts'

const [slozka, souborHesla, vystup] = process.argv.slice(2)
const heslo = readFileSync(souborHesla, 'utf8').toLowerCase().replace(/[^a-z0-9]/g, '')
// Zašifrovaný soubor si může kdokoli stáhnout a hádat heslo bez omezení, proto musí být dlouhé a náhodné.
if (heslo.length < 16) throw new Error('Heslo musí mít aspoň 16 náhodných znaků.')
const ilustrace = readFileSync(new URL('../src/components/Obrazek.tsx', import.meta.url), 'utf8')
const texty: Record<string, string> = {}
for (const f of readdirSync(slozka).filter((x) => x.endsWith('.md')).sort()) {
  const text = readFileSync(join(slozka, f), 'utf8')
  const p = nactiPohadku(f, text)
  if (!ilustrace.includes(`\n  ${p.ikona}: <>`)) throw new Error(`${f}: chybí ilustrace „${p.ikona}“`)
  texty[f.slice(0, -3)] = text
}
const sul = randomBytes(16), iv = randomBytes(12), kol = 600000
const c = createCipheriv('aes-256-gcm', pbkdf2Sync(heslo, sul, kol, 32, 'sha256'), iv)
const data = Buffer.concat([c.update(JSON.stringify(texty)), c.final(), c.getAuthTag()])
writeFileSync(vystup, JSON.stringify({ verze: randomBytes(8).toString('hex'), sul: sul.toString('base64'), kol, iv: iv.toString('base64'), data: data.toString('base64') }))
console.log(`Zašifrováno pohádek: ${Object.keys(texty).length}`)
