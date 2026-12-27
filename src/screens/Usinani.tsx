import { useEffect, type ReactNode } from 'react'
import { Ikona } from '../components/Ikona.tsx'
import { Volby } from '../components/Panel.tsx'
import { useData } from '../lib/data.tsx'
import { cas, pokracuj, pust, usePrehravac, zastav } from '../lib/prehravac.ts'
import { ZVUKY, type ZvukId } from '../lib/zvuky.ts'

const MIN = 5, MAX = 120, KROK = 5
const cara = { fill: 'none', strokeLinecap: 'round', strokeWidth: 5 } as const
const KRESBY: Record<ZvukId, ReactNode> = {
  'bily-sum': <><rect width="170" height="112" fill="#c8cfd2" /><g {...cara} stroke="#f7f1e2"><path d="M22 34h126M36 50h98M14 66h142M44 82h82" strokeDasharray="1 11" /></g></>,
  'hluboky-sum': <><rect width="170" height="112" fill="#4a3a4c" /><g {...cara} stroke="#a98a9c"><path d="M16 36q17-16 34 0t34 0t34 0t34 0" /><path d="M16 58q17-16 34 0t34 0t34 0t34 0" opacity=".7" /><path d="M16 80q17-16 34 0t34 0t34 0t34 0" opacity=".45" /></g></>,
  potok: <><rect width="170" height="112" fill="#8fb27a" /><path d="M96 0C70 30 140 44 104 70C84 86 70 96 66 112H128C130 98 156 84 158 62C160 38 118 28 134 0Z" fill="#5d97a8" /><path d="M116 12c-8 14 22 24 14 40M104 84c-8 8-12 14-14 22" {...cara} stroke="#a9d3d8" /><circle cx="36" cy="82" r="15" fill="#a29a8b" /><circle cx="58" cy="94" r="10" fill="#bdb4a2" /><circle cx="34" cy="28" r="17" fill="#5f8a58" /></>,
  dest: <><rect width="170" height="112" fill="#5b7687" /><path d="M48 58a18 18 0 0 1 4-35a26 26 0 0 1 48-3a20 20 0 0 1 22 38Z" fill="#dfe3dc" /><path d="M52 74l-5 13M76 74l-5 13M100 74l-5 13M124 74l-5 13M64 92l-4 10M88 92l-4 10M112 92l-4 10" {...cara} stroke="#b4dbe6" /></>,
  vlny: <><rect width="170" height="112" fill="#e8b98a" /><circle cx="122" cy="44" r="18" fill="#f6d98a" /><path d="M0 58q21-16 42 0t43 0t43 0t42 0V112H0Z" fill="#5d97a8" /><path d="M0 76q21-14 42 0t43 0t43 0t42 0V112H0Z" fill="#40788b" /><path d="M0 94q21-12 42 0t43 0t43 0t42 0V112H0Z" fill="#2f5c6e" /></>,
  ukolebavka: <><rect width="170" height="112" fill="#7c5a7c" /><path d="M40 62H130V100H40Z" fill="#b5432a" /><path d="M34 50H136V64H34Z" fill="#d9692b" /><path d="M130 80h16v-12" {...cara} stroke="#f2b54a" /><circle cx="146" cy="64" r="5" fill="#f2b54a" /><path d="M74 40V18l24-6v22" {...cara} strokeWidth={4} stroke="#f6d98a" /><circle cx="69" cy="40" r="6" fill="#f6d98a" /><circle cx="93" cy="34" r="6" fill="#f6d98a" /></>,
  srdce: <><rect width="170" height="112" fill="#e3a58c" /><path d="M85 92C50 68 46 52 46 43a20 20 0 0 1 39-7a20 20 0 0 1 39 7c0 9-4 25-39 49Z" fill="#b5432a" /><path d="M56 54h16l8-14l10 26l7-12h18" {...cara} strokeLinejoin="round" stroke="#fff1d6" /></>,
}

export function Usinani() {
  const { nastaveni: n, zmenNastaveni } = useData()
  const { zvuk, hraje, zbyva, chyba } = usePrehravac()
  useEffect(() => { scrollTo(0, 0) }, [])
  const zmenDelku = (minutZvuku: number) => {
    zmenNastaveni({ minutZvuku })
    if (zvuk) pust(zvuk, minutZvuku) // nová délka se počítá od teď
  }
  return (
    <main className="stranka">
      <h1>Usínání</h1>
      <section className="karta-text">
        <h2 className="delka">Hrát <span>{n.minutZvuku} minut</span></h2>
        <Volby popis="Délka hraní" hodnota={n.minutZvuku} zmen={zmenDelku} moznosti={[10, 20, 30, 60].map((h) => ({ h, t: `${h} min` }))} />
        <div className="krokovac delka-krok">
          <button aria-label="O 5 minut méně" disabled={n.minutZvuku <= MIN} onClick={() => zmenDelku(n.minutZvuku - KROK)}>− 5</button>
          <button aria-label="O 5 minut více" disabled={n.minutZvuku >= MAX} onClick={() => zmenDelku(n.minutZvuku + KROK)}>+ 5</button>
        </div>
        <p className="pozn">Poslední minutu se zvuk pomalu ztiší a pak sám skončí. Displej můžete zhasnout.</p>
      </section>
      {chyba && <p className="pozn" role="alert">Zvuk se nepodařilo pustit. Zkuste to prosím znovu.</p>}
      <ul className="mrizka zvuky">
        {ZVUKY.map((z) => {
          const vybrany = z.id === zvuk
          return (
            <li key={z.id} className="karta">
              <button aria-pressed={vybrany} onClick={() => (!vybrany ? pust(z.id, n.minutZvuku) : hraje ? zastav() : pokracuj())}>
                <svg className="obrazek" viewBox="0 0 170 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{KRESBY[z.id]}</svg>
                <span className="znacka"><Ikona jmeno={vybrany && hraje ? 'stop' : 'hrat'} plna /></span>
                <strong>{z.nazev}</strong>
                <small>{vybrany ? `${hraje ? 'Hraje, zbývá' : 'Pozastaveno,'} ${cas(zbyva)}` : z.popis}</small>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="pozn">Hlasitost nastavte tlačítky telefonu. Pro spánek dětí stačí velmi potichu a telefon ať leží dál od postýlky, ne u hlavy.</p>
    </main>
  )
}

/** Proužek nad spodní lištou, když zvuk hraje a jste jinde. */
export function HrajeProuzek() {
  const { zvuk, hraje, zbyva } = usePrehravac()
  if (!zvuk) return null
  return (
    <div className="hraje">
      <a href="#/usinani"><strong>{ZVUKY.find((z) => z.id === zvuk)!.nazev}</strong> {cas(zbyva)}</a>
      {!hraje && <button className="kulate" aria-label="Pokračovat v hraní" onClick={pokracuj}><Ikona jmeno="hrat" plna /></button>}
      <button className="kulate" aria-label="Zastavit zvuk" onClick={zastav}><Ikona jmeno="stop" plna /></button>
    </div>
  )
}
