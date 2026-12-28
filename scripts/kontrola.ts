// Zkontroluje metadata, počet částí a slov všech pohádek: npm run kontrola
import { readdirSync, readFileSync } from 'node:fs'
import { nactiPohadku, VEK_POPIS, type Vek } from '../src/lib/pohadka.ts'

const ROZSAH: Record<Vek, [number, number]> = { '2-3': [650, 900], '4-5': [900, 1300], '6-8': [1300, 1950], '9+': [250, 3100] }
const slozka = new URL('../src/content/pohadky/', import.meta.url)
const ilustrace = readFileSync(new URL('../src/components/Obrazek.tsx', import.meta.url), 'utf8')
const nazvy = new Set<string>()
let chyb = 0

const soubory = readdirSync(slozka).filter((f) => f.endsWith('.md')).sort()
for (const f of soubory) {
  const chyby: string[] = []
  try {
    const p = nactiPohadku(f, readFileSync(new URL(f, slozka), 'utf8'))
    const [min, max] = ROZSAH[p.vek]
    if (p.slov < min || p.slov > max) chyby.push(`${p.slov} slov je mimo rozsah ${min}–${max}`)
    if (p.casti.length < (p.autor ? 1 : 2) || p.casti.length > 5) chyby.push(`${p.casti.length} částí, má být 2–5`)
    if (!p.autor && p.casti.some((c) => !c.nadpis)) chyby.push('text před první částí (## …)')
    if (p.casti.some((c) => !c.odstavce.length)) chyby.push('prázdná část')
    if (nazvy.has(p.nazev)) chyby.push('název už existuje')
    if (!new RegExp(`^  ${p.ikona}: <>`, 'm').test(ilustrace)) chyby.push(`chybí ilustrace „${p.ikona}“`)
    nazvy.add(p.nazev)
    console.log(`${chyby.length ? '✗' : '✓'} ${f} | ${VEK_POPIS[p.vek]} | ${p.slov} slov | ${p.minut} min | ${p.casti.length} částí`)
  } catch (e) {
    chyby.push((e as Error).message)
    console.log(`✗ ${f}`)
  }
  for (const c of chyby) console.log(`    ${c}`)
  chyb += chyby.length
}
console.log(`\nPohádek: ${soubory.length}, chyb: ${chyb}`)
process.exit(chyb ? 1 : 0)
