import { POHADKY } from './knihovna.ts'
import { nactiNahravku, ulozNahravku, type InfoNahravky, type Nastaveni, type Stav } from './uloziste.ts'
import { VEKY, type Vek } from './pohadka.ts'
import { ZVUKY } from './zvuky.ts'

const VERZE = 1
export interface Zaloha { stavy: Stav[]; nastaveni: Partial<Nastaveni>; nahravky: { id: string; typ: string; data: string }[] }

async function naBase64(b: Blob): Promise<string> {
  const url = await new Promise<string>((ok, chyba) => {
    const r = new FileReader()
    r.onload = () => ok(r.result as string)
    r.onerror = () => chyba(r.error)
    r.readAsDataURL(b)
  })
  return url.slice(url.indexOf('base64,') + 7)
}

/** Jeden soubor JSON. Skládá se po částech, aby se velké nahrávky nedržely v jednom řetězci. */
export async function vytvorZalohu(stavy: Stav[], nastaveni: Nastaveni, sNahravkami: boolean): Promise<File> {
  const { vecer: _vecer, navodSkryt: _navod, posledniZaloha: _zaloha, ...n } = nastaveni
  const s = sNahravkami ? stavy : stavy.map(({ nahravka: _n, ...x }) => x)
  const casti: BlobPart[] = [JSON.stringify({ aplikace: 'pohadky', verze: VERZE, vytvoreno: new Date().toISOString(), nastaveni: n, stavy: s }).slice(0, -1), ',"nahravky":[']
  if (sNahravkami) {
    let prvni = true
    for (const { id } of stavy.filter((x) => x.nahravka)) {
      const b = await nactiNahravku(id)
      casti.push(`${prvni ? '' : ','}{"id":${JSON.stringify(id)},"typ":${JSON.stringify(b.type)},"data":"`, new Blob([await naBase64(b)]), '"}')
      prvni = false
    }
  }
  casti.push(']}')
  const d = new Date()
  const den = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return new File(casti, `pohadky-zaloha-${den}.json`, { type: 'application/json' })
}

const cislo = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x >= 0
const objekt = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

/** Přečte a zkontroluje soubor. Z cizích nebo poškozených dat nic nepřevezme. */
export async function prectiZalohu(soubor: File): Promise<Zaloha> {
  let d: unknown
  try { d = JSON.parse(await soubor.text()) } catch { throw new Error('Soubor není čitelná záloha.') }
  if (!objekt(d) || d.aplikace !== 'pohadky' || !Array.isArray(d.stavy)) throw new Error('Tohle není záloha aplikace Pohádky.')
  if (!cislo(d.verze) || d.verze > VERZE) throw new Error('Záloha je z novější verze aplikace. Nejdřív aplikaci aktualizujte.')
  const zname = new Set(POHADKY.map((p) => p.id))
  const nahravky = (Array.isArray(d.nahravky) ? d.nahravky : [])
    .filter((x): x is Zaloha['nahravky'][number] => objekt(x) && zname.has(x.id as string) && typeof x.data === 'string' && typeof x.typ === 'string' && /^audio\//.test(x.typ))
  const sHlasem = new Set(nahravky.map((x) => x.id))
  const stavy: Stav[] = []
  for (const x of d.stavy) {
    if (!objekt(x) || !zname.has(x.id as string)) continue
    const s: Stav = { id: x.id as string }
    if (x.oblibena === true) s.oblibena = true
    if (cislo(x.prectena)) s.prectena = x.prectena
    if (cislo(x.prectenoKrat)) s.prectenoKrat = Math.floor(x.prectenoKrat)
    if (objekt(x.misto) && cislo(x.misto.odstavec) && cislo(x.misto.podil) && x.misto.podil <= 1 && cislo(x.misto.kdy)) s.misto = { odstavec: Math.floor(x.misto.odstavec), podil: x.misto.podil, kdy: x.misto.kdy }
    const n = x.nahravka
    if (sHlasem.has(s.id) && objekt(n) && cislo(n.sekund) && cislo(n.velikost) && cislo(n.kdy)) s.nahravka = { sekund: n.sekund, velikost: n.velikost, kdy: n.kdy, cela: n.cela === true } satisfies InfoNahravky
    stavy.push(s)
  }
  const z = objekt(d.nastaveni) ? d.nastaveni : {}
  const nastaveni: Partial<Nastaveni> = {}
  if (z.vek === null || VEKY.includes(z.vek as Vek)) nastaveni.vek = z.vek as Vek | null
  if (cislo(z.pismo)) nastaveni.pismo = Math.min(36, Math.max(18, z.pismo))
  if (z.radkovani === 1.4 || z.radkovani === 1.6 || z.radkovani === 1.9) nastaveni.radkovani = z.radkovani
  if (z.rezim === 'auto' || z.rezim === 'den' || z.rezim === 'noc') nastaveni.rezim = z.rezim
  if (cislo(z.minutZvuku)) nastaveni.minutZvuku = Math.min(120, Math.max(5, z.minutZvuku))
  if (cislo(z.pocetVecer)) nastaveni.pocetVecer = Math.min(6, Math.max(2, z.pocetVecer))
  if (z.zvukPoUsnuti === null || ZVUKY.some((v) => v.id === z.zvukPoUsnuti)) nastaveni.zvukPoUsnuti = z.zvukPoUsnuti as Nastaveni['zvukPoUsnuti']
  return { stavy, nastaveni, nahravky: nahravky.filter((x) => stavy.some((s) => s.id === x.id && s.nahravka)) }
}

export async function obnovNahravky(z: Zaloha) {
  for (const n of z.nahravky) {
    const bin = atob(n.data)
    const b = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i)
    await ulozNahravku(n.id, new Blob([b], { type: n.typ }))
  }
}

export const megabajty = (b: number) => (b < 1e6 ? 'méně než 1 MB' : `${Math.round(b / 1e6)} MB`)
