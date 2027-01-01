import { useEffect, useState } from 'react'
import { Ikona } from '../components/Ikona.tsx'
import { Obrazek } from '../components/Obrazek.tsx'
import { Volby } from '../components/Panel.tsx'
import { useData } from '../lib/data.tsx'
import { minuty, POHADKY, pocetPohadek } from '../lib/knihovna.ts'
import { VEKY, VEK_POPIS, type Vek } from '../lib/pohadka.ts'
import { cas, pustPohadky, usePrehravac, zastav } from '../lib/prehravac.ts'
import { dalsiMimo, navrhniVecer, vecerPlati, zbyvaVecer } from '../lib/vecer.ts'
import { ZVUKY, type ZvukId } from '../lib/zvuky.ts'

/** Příprava večera: aplikace navrhne několik pohádek za sebou. */
export function Vecer() {
  const { nastaveni: n, zmenNastaveni, stav } = useData()
  const vecer = n.vecer && vecerPlati(n.vecer.kdy) ? n.vecer : null
  const kandidati = (vek: Vek | null) => POHADKY.filter((p) => !vek || p.vek === vek)
  const [vyrazene, setVyrazene] = useState<string[]>([])
  const navrhni = (pocet: number, vek = n.vek) => {
    setVyrazene([])
    zmenNastaveni({ pocetVecer: pocet, vek, vecer: { ids: navrhniVecer(kandidati(vek), stav, pocet), kdy: Date.now() } })
  }
  const seznam = (vecer?.ids ?? []).map((id) => POHADKY.find((p) => p.id === id)).filter((p) => !!p)
  const zbyva = vecer ? zbyvaVecer(vecer, stav) : []
  useEffect(() => {
    scrollTo(0, 0)
    // Znovu navrhneme i po změně věku v knihovně, pokud se ještě nezačalo číst.
    const jinyVek = n.vek && zbyva.length === seznam.length && seznam.some((p) => p.vek !== n.vek)
    if (!vecer || jinyVek) navrhni(n.pocetVecer)
  }, [])
  if (!vecer) return null

  const minut = seznam.filter((p) => zbyva.includes(p.id)).reduce((s, p) => s + Math.max(1, Math.round(p.minut * (1 - (stav(p.id).misto?.podil ?? 0)))), 0)
  const zacalo = zbyva.length < seznam.length

  const vymen = (id: string) => {
    // Napřed ty, které jsme dnes ještě nevyřadili; když dojdou, klidně znovu dokola.
    const nova = dalsiMimo(kandidati(n.vek), stav, [...vecer.ids, ...vyrazene]) ?? dalsiMimo(kandidati(n.vek), stav, vecer.ids)
    if (!nova) return
    setVyrazene((v) => [...v, id])
    zmenNastaveni({ vecer: { ...vecer, ids: vecer.ids.map((x) => (x === id ? nova.id : x)) } })
  }
  const nahrane = seznam.filter((p) => zbyva.includes(p.id) && stav(p.id).nahravka?.cela)
  const pustNahrane = () => {
    pustPohadky(nahrane.map((p) => ({ id: p.id, nazev: p.nazev, sekund: stav(p.id).nahravka!.sekund })), n.zvukPoUsnuti ? { zvuk: n.zvukPoUsnuti, minut: n.minutZvuku } : undefined)
    try { sessionStorage.removeItem('spi-odkud') } catch { /* nevadí */ }
    location.hash = '#/spi'
  }
  const jeCoMenit = !!dalsiMimo(kandidati(n.vek), stav, vecer.ids)

  return (
    <main className="stranka uzka">
      <header className="hlavicka zpet-hlavicka"><a className="kulate" href="#/" aria-label="Zpět do knihovny"><Ikona jmeno="zpet" /></a><h1>Večerní čtení</h1></header>
      <p className="souhrn" aria-live="polite">{zbyva.length ? <><strong>{zacalo ? 'Ještě ' : ''}{pocetPohadek(zbyva.length)}</strong>, asi {minuty(minut)}</> : <strong>Pro dnešek dočteno</strong>}</p>
      <ol className="porad">
        {seznam.map((p) => {
          const hotova = !zbyva.includes(p.id)
          return (
            <li key={p.id} className={hotova ? 'hotova' : undefined}>
              <a href={`#/cteni/${p.id}`}>
                <Obrazek jmeno={p.ikona} />
                <span><strong>{p.nazev}</strong><small>{hotova ? 'dočteno' : stav(p.id).misto ? 'rozečtená' : minuty(p.minut)}{stav(p.id).nahravka?.cela && ', nahraná'}</small></span>
              </a>
              {hotova ? <span className="kulate"><Ikona jmeno="fajfka" /></span>
                : jeCoMenit && <button className="kulate" aria-label={`Vyměnit: ${p.nazev}`} onClick={() => vymen(p.id)}><Ikona jmeno="vymenit" /></button>}
            </li>
          )
        })}
      </ol>
      {zbyva.length ? <a className="hlavni" href={`#/cteni/${zbyva[0]}`}>{zacalo ? 'Pokračovat' : 'Začít číst'}</a>
        : <button className="hlavni" onClick={() => navrhni(n.pocetVecer)}>Navrhnout další</button>}
      {nahrane.length > 0 && <button className="vedlejsi hlasem" onClick={pustNahrane}><Ikona jmeno="mikrofon" />Pustit mým hlasem ({nahrane.length})</button>}
      <section className="karta-text">
        <h3>Pro koho</h3>
        <Volby<Vek | ''> popis="Věk" hodnota={n.vek ?? ''} zmen={(v) => navrhni(n.pocetVecer, v || null)}
          moznosti={[{ h: '', t: 'Všechny' }, ...VEKY.map((v) => ({ h: v, t: VEK_POPIS[v] }))]} />
        <h3>Kolik pohádek</h3>
        <Volby popis="Počet pohádek" hodnota={n.pocetVecer} zmen={(p) => navrhni(p)} moznosti={[2, 3, 4, 5, 6].map((h) => ({ h, t: String(h) }))} />
      </section>
      <section className="karta-text">
        <h3>Až klepnete na „Už spí“, pustit</h3>
        <Volby<ZvukId | ''> popis="Zvuk po usnutí" hodnota={n.zvukPoUsnuti ?? ''} zmen={(z) => zmenNastaveni({ zvukPoUsnuti: z || null })}
          moznosti={[{ h: '', t: 'Nic, ticho' }, ...ZVUKY.map((z) => ({ h: z.id, t: z.nazev }))]} />
        {n.zvukPoUsnuti && <p className="pozn">Bude hrát {n.minutZvuku} minut. Délku změníte v záložce Usínání.</p>}
      </section>
    </main>
  )
}

/** Tmavá obrazovka po „Už spí“. Displej tu nedržíme, telefon ho zhasne sám. */
export function Spi() {
  const { aktivni, nazev, zbyva } = usePrehravac()
  const { noc } = useData()
  const [odkud] = useState(() => sessionStorage.getItem('spi-odkud') ?? '')
  useEffect(() => {
    scrollTo(0, 0)
    const barva = document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!
    barva.content = '#0b0706'
    return () => { barva.content = noc ? '#1d1512' : '#f8e9cf' }
  }, [noc])
  return (
    <main className="spi">
      <p>Dobrou noc</p>
      <small>Telefon můžete zamknout.</small>
      {aktivni && <button onClick={zastav}>{nazev} {cas(zbyva)} · zastavit</button>}
      {odkud && <a href={`#/cteni/${odkud}`}>Ještě nespí, číst dál</a>}
      <a href="#/">Do knihovny</a>
    </main>
  )
}
