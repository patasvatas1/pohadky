import { POHADKY } from './knihovna.ts'
import type { Stav } from './uloziste.ts'

/** Kolikrát je pohádka dočtená. Starší záznamy mají jen datum, to platí za jedno čtení. */
export const kolikrat = (s: Stav) => s.prectenoKrat ?? (s.prectena ? 1 : 0)
export const hvezdicek = (stav: (id: string) => Stav) => POHADKY.reduce((n, p) => n + kolikrat(stav(p.id)), 0)

export const MEDAILE = [
  { za: 3, nazev: 'Semínko' },
  { za: 10, nazev: 'Lísteček' },
  { za: 20, nazev: 'Kvítek' },
  { za: 35, nazev: 'Keřík' },
  { za: 50, nazev: 'Strom' },
  { za: 100, nazev: 'Pohádkový les' },
]
export const slovoHvezdicek = (n: number) => `${n} ${n === 1 ? 'hvězdička' : n > 1 && n < 5 ? 'hvězdičky' : 'hvězdiček'}`
