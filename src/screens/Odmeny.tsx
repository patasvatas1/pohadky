import { useEffect, type ReactNode } from 'react'
import { Ikona } from '../components/Ikona.tsx'
import { Samolepka } from '../components/Obrazek.tsx'
import { useData } from '../lib/data.tsx'
import { POHADKY } from '../lib/knihovna.ts'
import { hvezdicek, kolikrat, MEDAILE, slovoHvezdicek } from '../lib/odmeny.ts'

const zeme = <path d="M10 50h40" stroke="#8a5b3c" strokeWidth="5" strokeLinecap="round" />
const kmen = (x: number, y: number) => <path d={`M${x} 48V${y}`} stroke="#8a5b3c" strokeWidth="4" strokeLinecap="round" />
const KRESBY: ReactNode[] = [
  <>{zeme}<ellipse cx="30" cy="42" rx="7" ry="9" fill="#a5672f" /><path d="M27 38q1-4 4-5" stroke="#e8c48a" strokeWidth="2" fill="none" strokeLinecap="round" /></>,
  <>{zeme}<path d="M30 48V28" stroke="#5f7f45" strokeWidth="4" strokeLinecap="round" /><path d="M30 32Q14 32 14 18Q30 18 30 32ZM30 28Q30 14 45 14Q46 28 30 28Z" fill="#7fa86a" /></>,
  <>{zeme}<path d="M30 48V24M30 42q-10 0-11-8q10 0 11 8Z" stroke="#5f7f45" strokeWidth="3" fill="#7fa86a" /><g fill="#d2563c"><circle cx="30" cy="11" r="6" /><circle cx="39" cy="18" r="6" /><circle cx="36" cy="28" r="6" /><circle cx="24" cy="28" r="6" /><circle cx="21" cy="18" r="6" /></g><circle cx="30" cy="20" r="6" fill="#f2b54a" /></>,
  <>{zeme}{kmen(30, 38)}<g fill="#5f8a58"><circle cx="20" cy="34" r="11" /><circle cx="40" cy="34" r="11" /><circle cx="30" cy="24" r="12" /></g><g fill="#d2563c"><circle cx="21" cy="33" r="2.5" /><circle cx="31" cy="23" r="2.5" /><circle cx="40" cy="35" r="2.5" /></g></>,
  <>{zeme}{kmen(30, 30)}<g fill="#5f8a58"><circle cx="30" cy="16" r="13" /><circle cx="18" cy="25" r="10" /><circle cx="42" cy="25" r="10" /></g></>,
  <>{zeme}{kmen(16, 34)}{kmen(44, 34)}{kmen(30, 28)}<path d="M16 14L26 40H6ZM44 14L54 40H34Z" fill="#4f8468" /><path d="M30 5L43 38H17Z" fill="#7fa86a" /><path d="M30 1l1.500 3.500 3.500.500-2.500 2.500.500 3.500-3-1.500-3 1.500.500-3.500L25 5l3.500-.500Z" fill="#f2b54a" /></>,
]
export function Medaile({ i, ziskana = true }: { i: number; ziskana?: boolean }) {
  return <svg className={`medaile${ziskana ? '' : ' chybi'}`} viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="#f6e3b4" stroke="#e0a33c" strokeWidth="2" /><g transform="translate(7.500 6) scale(.75)">{KRESBY[i]}</g></svg>
}

/** Hvězdy se rozsvěcují vždy na stejných místech a rovnoměrně po celém nebi. */
function Nebe({ pocet }: { pocet: number }) {
  const hvezdy = Array.from({ length: Math.min(pocet, 150) }, (_, i) => {
    const x = 12 + ((0.5 + (i + 1) * 0.7548776662) % 1) * 316, y = 12 + ((0.5 + (i + 1) * 0.569840291) % 1) * 92
    const r = 5.5 + (i % 3)
    const body = Array.from({ length: 10 }, (_, k) => {
      const d = k % 2 ? r * 0.48 : r, u = (Math.PI * k) / 5 - Math.PI / 2
      return `${(x + d * Math.cos(u)).toFixed(1)},${(y + d * Math.sin(u)).toFixed(1)}`
    })
    return <polygon key={i} points={body.join(' ')} fill={i % 4 === 3 ? '#fbecd0' : '#f2c35e'} strokeLinejoin="round" />
  })
  return (
    <svg className="nebe" viewBox="0 0 340 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="340" height="150" fill="#26354f" />{hvezdy}
      <path d="M0 132Q80 108 170 128T340 118V150H0Z" fill="#33503f" />
      <path d="M250 124V106h26v18Z" fill="#a5452e" /><path d="M245 108L263 93L281 108Z" fill="#7d3524" /><rect x="258" y="111" width="9" height="9" fill="#f6d06a" />
    </svg>
  )
}

export function Odmeny() {
  const { nastaveni, stav } = useData()
  useEffect(() => { scrollTo(0, 0) }, [])
  const pocet = hvezdicek(stav)
  const dalsi = MEDAILE.find((m) => m.za > pocet)
  const ma = (id: string) => kolikrat(stav(id)) > 0
  // Pohádky pro jiný věk ukážeme, jen když už jsou přečtené.
  const album = POHADKY.filter((p) => !nastaveni.vek || p.vek === nastaveni.vek || ma(p.id))
  const samolepek = album.filter((p) => ma(p.id)).length
  return (
    <main className="stranka">
      <h1>Odměny</h1>
      <section className="karta-text odmeny-nebe">
        <Nebe pocet={pocet} />
        <h2>{pocet ? slovoHvezdicek(pocet) : 'Nebe čeká na první hvězdičku'}</h2>
        <p>{pocet ? 'Za každou dočtenou pohádku se rozsvítí jedna.' : 'Rozsvítí se, až společně dočtete pohádku.'}{dalsi && pocet > 0 && ` Do medaile ${dalsi.nazev} chybí ${dalsi.za - pocet}.`}</p>
      </section>
      <h2 className="nadpis-sekce">Medaile</h2>
      <ul className="medaile-rada">
        {MEDAILE.map((m, i) => <li key={m.za}><Medaile i={i} ziskana={pocet >= m.za} /><strong>{m.nazev}</strong><small>{pocet >= m.za ? 'získaná' : `za ${m.za}`}</small></li>)}
      </ul>
      <h2 className="nadpis-sekce">Samolepky <span>{samolepek} z {album.length}</span></h2>
      <ul className="album">
        {album.map((p) => (
          <li key={p.id}>
            <a href={`#/cteni/${p.id}`} className={ma(p.id) ? undefined : 'chybi'}>
              {ma(p.id) ? <Samolepka jmeno={p.ikona} /> : <span className="samolepka"><Ikona jmeno="hvezda" /></span>}
              <strong>{p.nazev}</strong>
              <small>{ma(p.id) ? `čteno ${kolikrat(stav(p.id))}×` : 'čeká na přečtení'}</small>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
