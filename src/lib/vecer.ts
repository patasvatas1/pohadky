import type { Pohadka } from './pohadka.ts'
import type { Stav } from './uloziste.ts'

type StavPodle = (id: string) => Stav
const PLATI = 12 * 3600 * 1000

export const vecerPlati = (kdy: number) => Date.now() - kdy < PLATI

/** Nepřečtené napřed (náhodně), pak ty, které jste nečetli nejdéle. */
function podleCteni(pohadky: Pohadka[], stav: StavPodle): Pohadka[] {
  return pohadky.map((p) => ({ p, kdy: stav(p.id).prectena ?? 0, los: Math.random() }))
    .sort((a, b) => a.kdy - b.kdy || a.los - b.los).map((x) => x.p)
}

/** Navrhne pohádky na večer: rozečtená první, veselejší uprostřed, na usínání nakonec. */
export function navrhniVecer(kandidati: Pohadka[], stav: StavPodle, pocet: number): string[] {
  const rada = podleCteni(kandidati, stav)
  const rozectena = rada.filter((p) => stav(p.id).misto).sort((a, b) => stav(b.id).misto!.kdy - stav(a.id).misto!.kdy)[0]
  const uspavaci = rada.filter((p) => p.tema === 'usínání' && p !== rozectena)
  const ostatni = rada.filter((p) => p.tema !== 'usínání' && p !== rozectena)
  const volno = Math.min(pocet, kandidati.length) - (rozectena ? 1 : 0)
  // Stačí jedna na usínání, ať zbudou i na další večery. Víc jen když jiné nejsou.
  const konec = volno > 0 ? uspavaci.slice(0, Math.max(1, volno - ostatni.length)) : []
  const stred = ostatni.slice(0, Math.max(0, volno - konec.length))
  return [...(rozectena ? [rozectena] : []), ...stred, ...konec].map((p) => p.id)
}

/** Náhrada za pohádku nebo přídavek navíc. */
export function dalsiMimo(kandidati: Pohadka[], stav: StavPodle, mimo: string[]): Pohadka | undefined {
  return podleCteni(kandidati.filter((p) => !mimo.includes(p.id)), stav)[0]
}

/** Co z večera ještě nebylo dnes dočteno. */
export const zbyvaVecer = (vecer: { ids: string[]; kdy: number }, stav: StavPodle) =>
  vecer.ids.filter((id) => (stav(id).prectena ?? 0) < vecer.kdy)
