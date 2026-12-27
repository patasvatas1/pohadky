import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { kolikrat } from './odmeny.ts'
import { nastavPoDohrani } from './prehravac.ts'
import { nactiVse, ulozNastaveni, ulozStav, VYCHOZI, type Nastaveni, type Stav } from './uloziste.ts'

interface Data {
  nastaveni: Nastaveni
  zmenNastaveni: (z: Partial<Nastaveni>) => void
  stav: (id: string) => Stav
  stavy: Record<string, Stav>
  zmenStav: (id: string, z: Partial<Stav>) => void
  noc: boolean
  chybaUlozeni: boolean
}
const Kontext = createContext<Data | null>(null)
export const useData = () => useContext(Kontext)!

const tmavySystem = matchMedia('(prefers-color-scheme: dark)')

export function DataProvider({ children }: { children: ReactNode }) {
  const [nastaveni, setNastaveni] = useState<Nastaveni | null>(null)
  const [stavy, setStavy] = useState<Record<string, Stav>>({})
  const [chybaUlozeni, setChyba] = useState(false)
  const [systemNoc, setSystemNoc] = useState(tmavySystem.matches)
  // Aktuální hodnoty pro zápis, aby rychlé změny za sebou nic nepřepsaly.
  const n = useRef(VYCHOZI)
  const s = useRef<Record<string, Stav>>({})

  useEffect(() => {
    nactiVse()
      .then((d) => { n.current = d.nastaveni; s.current = d.stavy })
      .catch(() => setChyba(true))
      .finally(() => { setStavy(s.current); setNastaveni(n.current) })
    navigator.storage?.persist?.().catch(() => {})
    const zmena = () => setSystemNoc(tmavySystem.matches)
    tmavySystem.addEventListener('change', zmena)
    return () => tmavySystem.removeEventListener('change', zmena)
  }, [])

  const zmenNastaveni = useCallback((z: Partial<Nastaveni>) => {
    n.current = { ...n.current, ...z }
    setNastaveni(n.current)
    ulozNastaveni(n.current).catch(() => setChyba(true))
  }, [])
  const zmenStav = useCallback((id: string, z: Partial<Stav>) => {
    const novy = { ...s.current[id], ...z, id }
    s.current = { ...s.current, [id]: novy }
    setStavy(s.current)
    ulozStav(novy).catch(() => setChyba(true))
  }, [])

  // Pohádka doposlouchaná z nahrávky se počítá stejně jako přečtená.
  useEffect(() => nastavPoDohrani((id) => {
    zmenStav(id, { misto: undefined, prectena: Date.now(), prectenoKrat: kolikrat(s.current[id] ?? { id }) + 1 })
  }), [zmenStav])

  const rezim = nastaveni?.rezim
  const noc = rezim === 'noc' || (rezim !== 'den' && systemNoc)
  useEffect(() => {
    if (!rezim) return
    document.documentElement.dataset.rezim = noc ? 'noc' : 'den'
    document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = noc ? '#1d1512' : '#f8e9cf'
    // Kopie jen pro první vykreslení (viz index.html), hlavní uložení je IndexedDB.
    try { localStorage.setItem('rezim', rezim) } catch { /* nevadí */ }
  }, [rezim, noc])

  const hodnota = useMemo(
    () => nastaveni && { nastaveni, zmenNastaveni, stav: (id: string) => stavy[id] ?? { id }, stavy, zmenStav, noc, chybaUlozeni },
    [nastaveni, stavy, noc, chybaUlozeni, zmenNastaveni, zmenStav],
  )
  return hodnota ? <Kontext.Provider value={hodnota}>{children}</Kontext.Provider> : null
}
