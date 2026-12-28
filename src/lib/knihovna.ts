import { nactiPohadku, type Delka, type Pohadka, type Tema, type Vek } from './pohadka.ts'

const soubory = import.meta.glob<string>('../content/pohadky/*.md', { query: '?raw', import: 'default', eager: true })

export const POHADKY: Pohadka[] = Object.entries(soubory)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([cesta, text]) => nactiPohadku(cesta.split('/').pop()!.replace(/^\d+-|\.md$/g, ''), text))

export const bezDiakritiky = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export interface Filtr { hledat: string; vek: Vek | null; delka: Delka | null; tema: Tema | null; jenOblibene: boolean }

export function filtruj(pohadky: Pohadka[], f: Filtr, oblibene: (id: string) => boolean): Pohadka[] {
  const slova = bezDiakritiky(f.hledat).split(/\s+/).filter(Boolean)
  return pohadky.filter((p) => {
    const text = bezDiakritiky(`${p.nazev} ${p.anotace} ${p.tema} ${p.autor ?? ''}`)
    return (!f.vek || p.vek === f.vek) && (!f.delka || p.delka === f.delka) && (!f.tema || p.tema === f.tema) &&
      (!f.jenOblibene || oblibene(p.id)) && slova.every((s) => text.includes(s))
  })
}

/** Z čeho aplikace sama navrhuje. Pohádky od 9 let bývají drsné, proto jen když je ten věk vybraný. */
export const proNavrh = (vek: Vek | null) => POHADKY.filter((p) => (vek ? p.vek === vek : p.vek !== '9+'))

/** Náhodná pohádka podle věku a délky, přednostně nepřečtená a taková, která se ještě nenabízela. */
export function vyberNahodne(kandidati: Pohadka[], prectena: (id: string) => boolean, nabidnute: string[]): Pohadka | null {
  const nove = kandidati.filter((p) => !nabidnute.includes(p.id))
  const posledni = nabidnute[nabidnute.length - 1]
  const zbytek = nove.length ? nove : kandidati.filter((p) => p.id !== posledni)
  const neprectene = zbytek.filter((p) => !prectena(p.id))
  const pytel = neprectene.length ? neprectene : zbytek.length ? zbytek : kandidati
  return pytel.length ? pytel[Math.floor(Math.random() * pytel.length)] : null
}

export const pocetPohadek = (n: number) => (n === 1 ? '1 pohádka' : n < 5 ? `${n} pohádky` : `${n} pohádek`)

export function minuty(n: number): string {
  return n === 1 ? '1 minuta' : n < 5 ? `${n} minuty` : `${n} minut`
}
