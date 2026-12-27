import { KrokyInstalace } from '../components/Navod.tsx'
import { Zalohovani } from '../components/Zalohovani.tsx'
import { NastaveniTextu } from '../components/NastaveniTextu.tsx'
import { useData } from '../lib/data.tsx'
import { zPlochy } from '../lib/zarizeni.ts'
import { useEffect } from 'react'

export function Nastaveni() {
  const { nastaveni: n } = useData()
  useEffect(() => { scrollTo(0, 0) }, [])
  return (
    <main className="stranka uzka">
      <h1>Nastavení</h1>
      <section className="karta-text">
        <NastaveniTextu />
        <p className="ukazka" style={{ fontSize: n.pismo, lineHeight: n.radkovani }}>Příliš žluťoučké káčátko skočilo do louže. Čvacht!</p>
      </section>
      <Zalohovani />
      {!zPlochy && <section className="karta-text"><h2>Přidání na plochu iPhonu</h2><KrokyInstalace /></section>}
      <section className="karta-text">
        <h2>Soukromí</h2>
        <p>Vše zůstává jen v tomto zařízení. Bez přihlášení, reklam a sledování.</p>
        <p className="pozn">Verze aplikace: {__VERZE__}</p>
      </section>
    </main>
  )
}
