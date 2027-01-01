import { useEffect, useMemo, useState } from 'react'
import { Ikona } from '../components/Ikona.tsx'
import { PrepinacNoci } from '../components/NastaveniTextu.tsx'
import { Obrazek } from '../components/Obrazek.tsx'
import { Panel, Volby } from '../components/Panel.tsx'
import { useData } from '../lib/data.tsx'
import { filtruj, minuty, POHADKY, vyberNahodne, type Filtr } from '../lib/knihovna.ts'
import { vecerPlati, zbyvaVecer } from '../lib/vecer.ts'
import { DELKA_POPIS, DELKY, TEMATA, VEKY, VEK_POPIS, type Delka, type Pohadka, type Tema, type Vek } from '../lib/pohadka.ts'

// Přežije návrat ze čtení, ne zavření aplikace. (Věk se ukládá trvale.)
let pamet = { hledat: '', delka: null as Delka | null, tema: null as Tema | null, jenOblibene: false, posun: 0 }

const datum = (t: number) => new Date(t).toLocaleDateString('cs-CZ')

export function Knihovna() {
  const { nastaveni, zmenNastaveni, stav, zmenStav } = useData()
  const [vyber, setVyber] = useState(pamet)
  const [filtryOtevrene, setFiltry] = useState(false)
  const [nabidnute, setNabidnute] = useState<string[]>([])
  const f: Filtr = { ...vyber, vek: nastaveni.vek }

  useEffect(() => { pamet = { ...vyber, posun: pamet.posun } }, [vyber])
  useEffect(() => {
    scrollTo(0, pamet.posun)
    const uloz = () => { pamet.posun = scrollY }
    addEventListener('scroll', uloz, { passive: true })
    return () => removeEventListener('scroll', uloz)
  }, [])

  const zbyvaDnes = nastaveni.vecer && vecerPlati(nastaveni.vecer.kdy) ? zbyvaVecer(nastaveni.vecer, stav).length : 0
  const vecerZacal = zbyvaDnes > 0 && zbyvaDnes < nastaveni.vecer!.ids.length

  const oblibena = (id: string) => !!stav(id).oblibena
  const prectena = (id: string) => !!stav(id).prectena
  const seznam = filtruj(POHADKY, f, oblibena)
  const kLosovani = POHADKY.filter((p) => (!f.vek || p.vek === f.vek) && (!f.delka || p.delka === f.delka))
  const vylosovana = POHADKY.find((p) => p.id === nabidnute[nabidnute.length - 1])

  const rozectena = useMemo(() => POHADKY.filter((p) => stav(p.id).misto)
    .sort((a, b) => stav(b.id).misto!.kdy - stav(a.id).misto!.kdy)[0], [stav])

  const existuje = (vek: Vek | null, z: { delka?: Delka; tema?: Tema }) =>
    POHADKY.some((p) => (!vek || p.vek === vek) && (!z.delka || p.delka === z.delka) && (!z.tema || p.tema === z.tema))
  const zmenVek = (vek: Vek | null) => {
    zmenNastaveni({ vek })
    // Délka nebo téma, které pro nový věk nemá žádnou pohádku, by jen ukázalo prázdný seznam.
    setVyber((v) => ({ ...v, delka: v.delka && existuje(vek, { delka: v.delka }) ? v.delka : null, tema: v.tema && existuje(vek, { tema: v.tema }) ? v.tema : null }))
  }
  const losuj = () => {
    const p = vyberNahodne(kLosovani, prectena, nabidnute)
    if (p) setNabidnute((n) => [...n, p.id])
  }
  const zrus = () => { zmenNastaveni({ vek: null }); setVyber((v) => ({ ...v, hledat: '', delka: null, tema: null, jenOblibene: false })) }
  const pocetFiltru = [vyber.delka, vyber.tema].filter(Boolean).length

  return (
    <main className="stranka">
      <header className="hlavicka"><h1>HyňoLand</h1><PrepinacNoci /></header>
      <div className="uvod">
        {rozectena && <Pokracovat p={rozectena} podil={stav(rozectena.id).misto!.podil} />}
        <a className="hlavni" href="#/vecer"><Ikona jmeno="mesic" />{vecerZacal ? `Večerní čtení, zbývá ${zbyvaDnes}` : 'Večerní čtení'}</a>
        <button className="vedlejsi" onClick={losuj} disabled={!kLosovani.length}>Vyber pohádku za nás</button>
      </div>
      <Volby<Vek | ''> popis="Věk" hodnota={nastaveni.vek ?? ''} zmen={(v) => zmenVek(v || null)}
        moznosti={[{ h: '', t: 'Všechny' }, ...VEKY.map((v) => ({ h: v, t: VEK_POPIS[v] }))]} />
      <div className="hledani">
        <label><Ikona jmeno="lupa" /><input type="search" enterKeyHint="search" autoComplete="off" placeholder="Hledat pohádku" aria-label="Hledat pohádku"
          value={vyber.hledat} onChange={(e) => setVyber({ ...vyber, hledat: e.target.value })} /></label>
        <button className="kulate" aria-label="Jen oblíbené" aria-pressed={vyber.jenOblibene}
          onClick={() => setVyber({ ...vyber, jenOblibene: !vyber.jenOblibene })}><Ikona jmeno="srdce" plna={vyber.jenOblibene} /></button>
        <button className="kulate" aria-label={`Filtry${pocetFiltru ? `, zapnuté: ${pocetFiltru}` : ''}`} aria-pressed={pocetFiltru > 0}
          onClick={() => setFiltry(true)}><Ikona jmeno="nastaveni" /></button>
      </div>

      {seznam.length ? (
        <ul className="mrizka">
          {seznam.map((p) => (
            <li key={p.id} className="karta">
              <a href={`#/cteni/${p.id}`}>
                <Obrazek jmeno={p.ikona} />
                <h2>{p.nazev}</h2>
                <p>{p.minut} min · {VEK_POPIS[p.vek]}</p>
                {stav(p.id).prectena && <p className="prectena"><Ikona jmeno="fajfka" />Čteno {datum(stav(p.id).prectena!)}</p>}
              </a>
              <button className="srdce" aria-label={`Oblíbená: ${p.nazev}`} aria-pressed={oblibena(p.id)}
                onClick={() => zmenStav(p.id, { oblibena: !oblibena(p.id) })}><span><Ikona jmeno="srdce" plna={oblibena(p.id)} /></span></button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="prazdno">
          <p>{vyber.jenOblibene && !POHADKY.some((p) => oblibena(p.id)) ? 'Zatím nemáte žádnou oblíbenou. Přidáte ji srdíčkem na kartě.' : 'Takovou pohádku tu nemáme.'}</p>
          <button className="vedlejsi" onClick={zrus}>Ukázat všechny pohádky</button>
        </div>
      )}

      {filtryOtevrene && (
        <Panel nadpis="Filtry" zavri={() => setFiltry(false)}>
          <h3>Délka</h3>
          <Volby<Delka | ''> popis="Délka" hodnota={vyber.delka ?? ''} zmen={(d) => setVyber({ ...vyber, delka: d || null })}
            moznosti={[{ h: '', t: 'Libovolná' }, ...DELKY.map((d) => ({ h: d, t: DELKA_POPIS[d], vypnuto: !existuje(nastaveni.vek, { delka: d }) }))]} />
          <h3>Téma</h3>
          <Volby<Tema | ''> popis="Téma" hodnota={vyber.tema ?? ''} zmen={(t) => setVyber({ ...vyber, tema: t || null })}
            moznosti={[{ h: '', t: 'Všechna' }, ...TEMATA.map((t) => ({ h: t, t, vypnuto: !existuje(nastaveni.vek, { tema: t }) }))]} />
          <button className="hlavni" onClick={() => setFiltry(false)}>Hotovo</button>
        </Panel>
      )}
      {vylosovana && (
        <Panel nadpis="Dnes bude…" zavri={() => setNabidnute([])}>
          <div className="los">
            <Obrazek jmeno={vylosovana.ikona} />
            <h3>{vylosovana.nazev}</h3>
            <p>{vylosovana.anotace}</p>
            <p className="tlumene">{minuty(vylosovana.minut)} · {VEK_POPIS[vylosovana.vek]}</p>
          </div>
          <a className="hlavni" href={`#/cteni/${vylosovana.id}`}>Číst</a>
          {kLosovani.length > 1 && <button className="vedlejsi" onClick={losuj}>Vybrat jinou</button>}
        </Panel>
      )}
    </main>
  )
}

function Pokracovat({ p, podil }: { p: Pohadka; podil: number }) {
  const zbyva = Math.max(1, Math.round((1 - podil) * p.minut))
  return (
    <a className="pokracovat" href={`#/cteni/${p.id}`}>
      <Obrazek jmeno={p.ikona} />
      <div><small>Pokračovat ve čtení</small><strong>{p.nazev}</strong><Prubeh podil={podil} /><small>ještě asi {minuty(zbyva)}</small></div>
    </a>
  )
}
export function Prubeh({ podil }: { podil: number }) {
  const pct = Math.round(podil * 100)
  return <div className="prubeh" role="progressbar" aria-label="Přečteno" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><i style={{ width: `${pct}%` }} /></div>
}
