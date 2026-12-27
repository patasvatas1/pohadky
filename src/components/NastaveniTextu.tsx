import { useData } from '../lib/data.tsx'
import type { Rezim } from '../lib/uloziste.ts'
import { Ikona } from './Ikona.tsx'
import { Volby } from './Panel.tsx'

const MIN = 18, MAX = 36
export function NastaveniTextu() {
  const { nastaveni: n, zmenNastaveni } = useData()
  return (
    <>
      <h3>Velikost písma</h3>
      <div className="krokovac">
        <button aria-label="Menší písmo" disabled={n.pismo <= MIN} onClick={() => zmenNastaveni({ pismo: n.pismo - 2 })}>A−</button>
        <output>{n.pismo}</output>
        <button aria-label="Větší písmo" disabled={n.pismo >= MAX} onClick={() => zmenNastaveni({ pismo: n.pismo + 2 })}>A+</button>
      </div>
      <h3>Řádkování</h3>
      <Volby popis="Řádkování" hodnota={n.radkovani} zmen={(radkovani) => zmenNastaveni({ radkovani })}
        moznosti={[{ h: 1.4, t: 'Těsné' }, { h: 1.6, t: 'Střední' }, { h: 1.9, t: 'Volné' }]} />
      <h3>Barvy</h3>
      <Volby<Rezim> popis="Barvy" hodnota={n.rezim} zmen={(rezim) => zmenNastaveni({ rezim })}
        moznosti={[{ h: 'auto', t: 'Podle telefonu' }, { h: 'den', t: 'Den' }, { h: 'noc', t: 'Noc' }]} />
    </>
  )
}
export function PrepinacNoci() {
  const { noc, zmenNastaveni } = useData()
  return (
    <button className="kulate" aria-label={noc ? 'Zapnout denní barvy' : 'Zapnout noční režim'} onClick={() => zmenNastaveni({ rezim: noc ? 'den' : 'noc' })}>
      <Ikona jmeno={noc ? 'slunce' : 'mesic'} />
    </button>
  )
}
