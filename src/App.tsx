import { useEffect, useState } from 'react'
import { Ikona } from './components/Ikona.tsx'
import { Navod } from './components/Navod.tsx'
import { POHADKY } from './lib/knihovna.ts'
import { useData } from './lib/data.tsx'
import { jeApple, zPlochy } from './lib/zarizeni.ts'
import { Cteni } from './screens/Cteni.tsx'
import { Knihovna } from './screens/Knihovna.tsx'
import { Odmeny } from './screens/Odmeny.tsx'
import { Nastaveni } from './screens/Nastaveni.tsx'
import { Spi, Vecer } from './screens/Vecer.tsx'
import { HrajeProuzek, Usinani } from './screens/Usinani.tsx'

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

  if (cesta === '#/spi') return <Spi />

  const kde = cesta === '#/nastaveni' ? 'nastaveni' : cesta === '#/usinani' ? 'usinani' : cesta === '#/odmeny' ? 'odmeny' : 'knihovna'
  const tady = (x: string) => (x === kde ? 'page' : undefined)
  return (
    <>
      {chybaUlozeni && <p className="varovani" role="alert">Telefon nedovolil ukládání. Oblíbené a rozečtená místa se po zavření ztratí.</p>}
      {kde === 'nastaveni' ? <Nastaveni /> : kde === 'usinani' ? <Usinani /> : kde === 'odmeny' ? <Odmeny /> : cesta === '#/vecer' ? <Vecer /> : <Knihovna />}
      {kde !== 'usinani' && <HrajeProuzek />}
      <nav className="lista">
        <a href="#/" aria-current={tady('knihovna')}><Ikona jmeno="kniha" />Knihovna</a>
        <a href="#/usinani" aria-current={tady('usinani')}><Ikona jmeno="nota" />Usínání</a>
        <a href="#/odmeny" aria-current={tady('odmeny')}><Ikona jmeno="hvezda" />Odměny</a>
        <a href="#/nastaveni" aria-current={tady('nastaveni')}><Ikona jmeno="nastaveni" />Nastavení</a>
      </nav>
      {jeApple && !zPlochy && !nastaveni.navodSkryt && <Navod zavri={() => zmenNastaveni({ navodSkryt: true })} />}
    </>
  )
}
