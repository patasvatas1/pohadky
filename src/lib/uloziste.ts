import { POHADKY } from './knihovna.ts'
import { VEKY, type Vek } from './pohadka.ts'
import type { ZvukId } from './zvuky.ts'

export type Rezim = 'auto' | 'den' | 'noc'
export interface Nastaveni { vek: Vek | null; pismo: number; radkovani: number; rezim: Rezim; navodSkryt: boolean; minutZvuku: number
  /** Kolik pohádek navrhnout na večer a co pustit po „Už spí“. */
  pocetVecer: number; zvukPoUsnuti: ZvukId | null
  /** Dnešní večerní čtení v pořadí, jak půjde za sebou. */
  vecer: { ids: string[]; kdy: number } | null
  posledniZaloha: number | null
}
export interface InfoNahravky { sekund: number; velikost: number; cela: boolean; kdy: number }
/** Vše, co si pamatujeme o jedné pohádce. */
export interface Stav {
  id: string
  oblibena?: boolean
  /** Rozečteno: pořadí odstavce a podíl přečteného textu 0–1. */
  misto?: { odstavec: number; podil: number; kdy: number }
  /** Kdy byla naposledy dočtena. */
  prectena?: number
  /** Kolikrát byla dočtena. */
  prectenoKrat?: number
  /** Údaje o nahrávce hlasu. Samotný zvuk je zvlášť ve skladu „nahravky“. */
  nahravka?: InfoNahravky
}

export const VYCHOZI: Nastaveni = { vek: null, pismo: 22, radkovani: 1.6, rezim: 'auto', navodSkryt: false, minutZvuku: 10, pocetVecer: 4, zvukPoUsnuti: null, vecer: null, posledniZaloha: null }

let db: Promise<IDBDatabase> | undefined
function otevri() {
  return (db ??= new Promise((ok, chyba) => {
    const r = indexedDB.open('pohadky', 2)
    r.onupgradeneeded = (e) => {
      if (e.oldVersion < 1) {
        r.result.createObjectStore('nastaveni')
        r.result.createObjectStore('stavy', { keyPath: 'id' })
      }
      if (e.oldVersion < 2) r.result.createObjectStore('nahravky')
    }
    r.onsuccess = () => ok(r.result)
    r.onerror = () => chyba(r.error)
  }))
}

export async function proved<T>(sklad: string, rezim: IDBTransactionMode, akce: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await otevri()
  return new Promise((ok, chyba) => {
    const t = d.transaction(sklad, rezim)
    const r = akce(t.objectStore(sklad))
    t.oncomplete = () => ok(r.result)
    t.onerror = t.onabort = () => chyba(t.error)
  })
}

export async function nactiVse(): Promise<{ nastaveni: Nastaveni; stavy: Record<string, Stav> }> {
  const [n, s] = await Promise.all([
    proved<Partial<Nastaveni> | undefined>('nastaveni', 'readonly', (x) => x.get('vse')),
    proved<Stav[]>('stavy', 'readonly', (x) => x.getAll()),
  ])
  const nastaveni = { ...VYCHOZI, ...n }
  // Věk nebo pohádka, které už v aplikaci nejsou, by nechaly prázdnou knihovnu nebo večer.
  if (nastaveni.vek && !VEKY.includes(nastaveni.vek)) nastaveni.vek = null
  if (nastaveni.vecer) {
    const ids = nastaveni.vecer.ids.filter((id) => POHADKY.some((p) => p.id === id))
    nastaveni.vecer = ids.length ? { ...nastaveni.vecer, ids } : null
  }
  return { nastaveni, stavy: Object.fromEntries(s.map((x) => [x.id, x])) }
}
export const ulozNastaveni = (n: Nastaveni) => proved('nastaveni', 'readwrite', (x) => x.put(n, 'vse'))
export const ulozStav = (s: Stav) => proved('stavy', 'readwrite', (x) => x.put(s))

// Zvuk ukládáme jako ArrayBuffer, s ním je Safari spolehlivější než s Blobem.
export async function ulozNahravku(id: string, soubor: Blob) {
  const data = await soubor.arrayBuffer()
  await proved('nahravky', 'readwrite', (x) => x.put({ data, typ: soubor.type }, id))
}
export async function nactiNahravku(id: string): Promise<Blob> {
  const n = await proved<{ data: ArrayBuffer; typ: string } | undefined>('nahravky', 'readonly', (x) => x.get(id))
  if (!n) throw new Error('nahrávka chybí')
  return new Blob([n.data], { type: n.typ })
}
export const smazNahravku = (id: string) => proved('nahravky', 'readwrite', (x) => x.delete(id))
