import { useEffect, useState } from 'react'
import { Ikona } from './components/Ikona.tsx'
import { Navod } from './components/Navod.tsx'
import { POHADKY } from './lib/knihovna.ts'
import { useData } from './lib/data.tsx'
import { jeApple, zPlochy } from './lib/zarizeni.ts'
import { Cteni } from './screens/Cteni.tsx'
import { Knihovna } from './screens/Knihovna.tsx'
import { Nastaveni } from './screens/Nastaveni.tsx'

export function App() {
  const [cesta, setCesta] = useState(location.hash)
  const { nastaveni, zmenNastaveni, chybaUlozeni } = useData()
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const zmena = () => setCesta(location.hash)
    addEventListener('hashchange', zmena)
    return () => removeEventListener('hashchange', zmena)
  }, [])

  const pohadka = cesta.startsWith('#/cteni/') ? POHADKY.find((p) => p.id === cesta.slice(8)) : undefined
  if (pohadka) return <Cteni key={pohadka.id} pohadka={pohadka} />

  const vNastaveni = cesta === '#/nastaveni'
  return (
    <>
      {chybaUlozeni && <p className="varovani" role="alert">Telefon nedovolil ukládání. Oblíbené a rozečtená místa se po zavření ztratí.</p>}
      {vNastaveni ? <Nastaveni /> : <Knihovna />}
      <nav className="lista">
        <a href="#/" aria-current={vNastaveni ? undefined : 'page'}><Ikona jmeno="kniha" />Knihovna</a>
        <a href="#/nastaveni" aria-current={vNastaveni ? 'page' : undefined}><Ikona jmeno="nastaveni" />Nastavení</a>
      </nav>
      {jeApple && !zPlochy && !nastaveni.navodSkryt && <Navod zavri={() => zmenNastaveni({ navodSkryt: true })} />}
    </>
  )
}
