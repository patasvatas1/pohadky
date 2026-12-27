import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Ikona } from '../components/Ikona.tsx'
import { NastaveniTextu, PrepinacNoci } from '../components/NastaveniTextu.tsx'
import { Panel } from '../components/Panel.tsx'
import { useData } from '../lib/data.tsx'
import { useNezhasinat } from '../lib/displej.ts'
import { minuty, POHADKY } from '../lib/knihovna.ts'
import { hrajeZvuk, pust } from '../lib/prehravac.ts'
import { dalsiMimo, vecerPlati, zbyvaVecer } from '../lib/vecer.ts'
import type { Pohadka } from '../lib/pohadka.ts'
import { Prubeh } from './Knihovna.tsx'

export function Cteni({ pohadka: p }: { pohadka: Pohadka }) {
  const { nastaveni: n, zmenNastaveni, stav, zmenStav } = useData()
  const s = stav(p.id)
  const [zacatek] = useState(() => s.misto)
  const [puvodniPrecteni] = useState(() => s.prectena)
  const [podil, setPodil] = useState(zacatek?.podil ?? 0)
  const [cast, setCast] = useState(0)
  const [textOtevreny, setText] = useState(false)
  const [docteno, setDocteno] = useState(false)
  const drziDisplej = useNezhasinat()

  const clanek = useRef<HTMLElement>(null)
  const konec = useRef<HTMLDivElement>(null)
  const odstavec = useRef(zacatek?.odstavec ?? 0)
  // Poslední známý podíl: při odchodu už je na stránce knihovna a měřit by se nedalo.
  const podilRef = useRef(podil)
  const pripraveno = useRef(false)
  const dokonceno = useRef(false)
  const casovac = useRef(0)

  const vyska = () => document.querySelector('.cteni-hlavicka')!.getBoundingClientRect().bottom
  const odstavce = () => [...clanek.current!.querySelectorAll<HTMLElement>('p[data-i]')]
  const naOdstavec = useCallback(() => {
    const i = odstavec.current
    scrollTo(0, i === 0 ? 0 : odstavce()[i].getBoundingClientRect().top + scrollY - vyska() - 12)
  }, [])

  const ulozMisto = useCallback(() => {
    clearTimeout(casovac.current)
    if (!pripraveno.current || dokonceno.current || odstavec.current === 0) return
    zmenStav(p.id, { misto: { odstavec: odstavec.current, podil: podilRef.current, kdy: Date.now() } })
  }, [p.id, zmenStav])

  useEffect(() => {
    let zije = true
    const posun = () => {
      if (!pripraveno.current) return
      const horni = vyska()
      const vse = odstavce()
      const prvni = vse.findIndex((e) => e.getBoundingClientRect().bottom > horni + 14)
      odstavec.current = prvni < 0 ? vse.length - 1 : prvni
      setCast(Number(vse[odstavec.current].dataset.cast))
      podilRef.current = spoctiPodil()
      setPodil(podilRef.current)
      // Dočteno, když je vidět závěrečná karta i konec stránky.
      if (!dokonceno.current && konec.current!.getBoundingClientRect().bottom <= innerHeight + 4) {
        dokonceno.current = true
        clearTimeout(casovac.current)
        setDocteno(true)
        zmenStav(p.id, { misto: undefined, prectena: Date.now() })
        return
      }
      clearTimeout(casovac.current)
      casovac.current = window.setTimeout(ulozMisto, 400)
    }
    const skryti = () => { if (document.visibilityState === 'hidden') ulozMisto() }
    // Na rozečtené místo skočíme, až je načtené písmo, jinak by se text posunul.
    document.fonts.ready.then(() => {
      if (!zije) return
      naOdstavec()
      requestAnimationFrame(() => { if (zije) { pripraveno.current = true; posun() } })
    })
    addEventListener('scroll', posun, { passive: true })
    document.addEventListener('visibilitychange', skryti)
    return () => {
      zije = false
      removeEventListener('scroll', posun)
      document.removeEventListener('visibilitychange', skryti)
      ulozMisto()
      pripraveno.current = false
    }
  }, [naOdstavec, p.id, ulozMisto, zmenStav])

  // Změna písma nesmí ztratit místo v textu.
  useLayoutEffect(() => { if (pripraveno.current) naOdstavec() }, [n.pismo, n.radkovani, naOdstavec])

  const jesteNe = () => {
    dokonceno.current = false
    setDocteno(false)
    zmenStav(p.id, { prectena: puvodniPrecteni, misto: zacatek })
    odstavec.current = zacatek?.odstavec ?? 0
    naOdstavec()
  }

  // Večerní čtení: pohádka je součástí dnešního pořadí.
  const vecer = n.vecer && vecerPlati(n.vecer.kdy) && n.vecer.ids.includes(p.id) ? n.vecer : null
  const poradi = vecer ? vecer.ids.indexOf(p.id) : 0
  const zbyvajici = vecer ? zbyvaVecer(vecer, stav).filter((id) => id !== p.id) : []
  // Další v pořadí, a když už za touto nic není, tak přeskočené před ní.
  const dalsi = POHADKY.find((x) => x.id === (zbyvajici.find((id) => vecer!.ids.indexOf(id) > poradi) ?? zbyvajici[0]))
  const navic = vecer && !dalsi ? dalsiMimo(POHADKY.filter((x) => !n.vek || x.vek === n.vek), stav, vecer.ids) : undefined
  const pridej = () => {
    zmenNastaveni({ vecer: { ...vecer!, ids: [...vecer!.ids, navic!.id] } })
    location.hash = `#/cteni/${navic!.id}`
  }
  const uzSpi = () => {
    ulozMisto()
    try { sessionStorage.setItem('spi-odkud', p.id) } catch { /* nevadí */ }
    if (n.zvukPoUsnuti && !hrajeZvuk()) pust(n.zvukPoUsnuti, n.minutZvuku)
    location.hash = '#/spi'
  }

  let i = 0
  const zbyva = Math.round((1 - podil) * p.minut)
  return (
    <div className="cteni">
      <header className="cteni-hlavicka">
        <a className="kulate" href={vecer ? '#/vecer' : '#/'} aria-label={vecer ? 'Zpět na večerní čtení' : 'Zpět do knihovny'}><Ikona jmeno="zpet" /></a>
        <span>{vecer && <b>Pohádka {poradi + 1} {vecer.ids.length < 5 ? 'ze' : 'z'} {vecer.ids.length}</b>}Část {cast + 1} {p.casti.length < 5 ? 'ze' : 'z'} {p.casti.length}</span>
        <button className="kulate pismena" aria-label="Písmo a barvy" onClick={() => setText(true)}>Aa</button>
        <PrepinacNoci />
      </header>
      <article ref={clanek} style={{ fontSize: n.pismo, lineHeight: n.radkovani }}>
        <h1>{p.nazev}</h1>
        {!drziDisplej && <p className="pozn">Displej může během čtení zhasnout. Pomůže novější iOS, nebo v telefonu Nastavení → Displej a jas → Uzamčení displeje.</p>}
        {p.casti.map((c, ci) => (
          <section key={ci}>
            <h2>{c.nadpis}</h2>
            {c.odstavce.map((o) => { const k = i++; return <p key={k} data-i={k} data-cast={ci}>{o}</p> })}
          </section>
        ))}
        <div ref={konec} className="konec">
          <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 6A18 18 0 1 0 42 32A15 15 0 0 1 30 6Z" /></svg>
          <h2>{dalsi ? 'Konec pohádky' : 'Dobrou noc'}</h2>
          {dalsi && <a className="hlavni dalsi" href={`#/cteni/${dalsi.id}`}><span>Další pohádka<small>{dalsi.nazev}, {minuty(dalsi.minut)}</small></span></a>}
          {navic && <button className="hlavni dalsi" onClick={pridej}><span>Přidat ještě jednu<small>{navic.nazev}, {minuty(navic.minut)}</small></span></button>}
          <button className="vedlejsi" aria-pressed={!!s.oblibena} onClick={() => zmenStav(p.id, { oblibena: !s.oblibena })}>
            <Ikona jmeno="srdce" plna={s.oblibena} />{s.oblibena ? 'Je v oblíbených' : 'Přidat do oblíbených'}
          </button>
          {!vecer && <a className="vedlejsi" href="#/usinani"><Ikona jmeno="nota" />Pustit zvuk na usnutí</a>}
          {!vecer && <a className="hlavni" href="#/">Zpět do knihovny</a>}
          {docteno && <button className="odkaz" onClick={jesteNe}>Ještě jsme nedočetli</button>}
        </div>
      </article>
      <footer className="cteni-pata">
        <Prubeh podil={podil} />
        <div><span>{Math.round(podil * 100)} % · {docteno ? 'dočteno' : zbyva < 1 ? 'už jen chvilka' : `ještě asi ${minuty(zbyva)}`}</span><button onClick={uzSpi}><Ikona jmeno="mesic" />Už spí</button></div>
      </footer>
      {textOtevreny && (
        <Panel nadpis="Písmo a barvy" zavri={() => setText(false)}>
          <NastaveniTextu />
          <button className="hlavni" onClick={() => setText(false)}>Hotovo</button>
        </Panel>
      )}
    </div>
  )
}

function spoctiPodil() {
  const max = document.documentElement.scrollHeight - innerHeight
  return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1
}
