import { useState } from 'react'
import { useData } from '../lib/data.tsx'
import { pocetPohadek } from '../lib/knihovna.ts'
import { hvezdicek, slovoHvezdicek } from '../lib/odmeny.ts'
import { megabajty, obnovNahravky, prectiZalohu, vytvorZalohu, type Zaloha } from '../lib/zaloha.ts'
import { Panel, Volby } from './Panel.tsx'

const slovoNahravek = (n: number) => `${n} ${n === 1 ? 'nahrávka' : n > 1 && n < 5 ? 'nahrávky' : 'nahrávek'}`

export function Zalohovani() {
  const { nastaveni, zmenNastaveni, stavy, zmenStav } = useData()
  const nahrane = Object.values(stavy).filter((s) => s.nahravka)
  const velikost = nahrane.reduce((n, s) => n + s.nahravka!.velikost, 0) * 4 / 3
  const [sHlasem, setSHlasem] = useState<'ano' | 'ne'>('ano')
  const [pracuje, setPracuje] = useState(false)
  const [soubor, setSoubor] = useState<File | null>(null)
  const [obnova, setObnova] = useState<Zaloha | null>(null)
  const [zprava, setZprava] = useState('')

  const priprav = async () => {
    setPracuje(true); setZprava('')
    try { setSoubor(await vytvorZalohu(Object.values(stavy), nastaveni, sHlasem === 'ano')) }
    catch { setZprava('Zálohu se nepodařilo připravit. Zkuste ji bez nahrávek.') }
    setPracuje(false)
  }
  const uloz = async () => {
    if (!soubor) return
    // iPhone: nabídka Sdílet, kde se zvolí „Uložit do Souborů“. Jinde obyčejné stažení.
    if (navigator.maxTouchPoints > 0 && navigator.canShare?.({ files: [soubor] })) {
      try { await navigator.share({ files: [soubor] }) } catch (e) {
        if ((e as DOMException).name !== 'AbortError') setZprava('Sdílení se nepodařilo, zkuste to prosím znovu.')
        return
      }
    } else {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(soubor)
      a.download = soubor.name
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 60000)
    }
    zmenNastaveni({ posledniZaloha: Date.now() })
    setSoubor(null)
    setZprava('Hotovo. Soubor si nechte třeba v iCloudu.')
  }
  const vyber = async (f: File | undefined) => {
    if (!f) return
    setPracuje(true); setZprava('')
    try { setObnova(await prectiZalohu(f)) } catch (e) { setZprava((e as Error).message) }
    setPracuje(false)
  }
  const obnov = async () => {
    const z = obnova!
    setPracuje(true)
    try {
      await obnovNahravky(z)
      // Nahrávku, která v záloze není, nemažeme.
      for (const { id, ...s } of z.stavy) zmenStav(id, { oblibena: undefined, misto: undefined, prectena: undefined, prectenoKrat: undefined, ...s })
      zmenNastaveni(z.nastaveni)
      setZprava('Záloha je obnovená.')
    } catch { setZprava('Obnova se nedokončila. V telefonu možná není dost místa.') }
    setObnova(null); setPracuje(false)
  }

  return (
    <section className="karta-text zaloha">
      <h2>Záloha</h2>
      <p>Do jednoho souboru uloží oblíbené, odměny, rozečtená místa, nastavení a nahrávky.</p>
      {nahrane.length > 0 && !soubor && <Volby popis="Obsah zálohy" hodnota={sHlasem} zmen={setSHlasem}
        moznosti={[{ h: 'ano', t: `S nahrávkami, ${megabajty(velikost)}` }, { h: 'ne', t: 'Bez nahrávek' }]} />}
      {soubor ? <button className="hlavni" onClick={() => void uloz()}>Uložit soubor, {megabajty(soubor.size)}</button>
        : <button className="hlavni" disabled={pracuje} onClick={() => void priprav()}>{pracuje ? 'Chvilku strpení…' : 'Připravit zálohu'}</button>}
      <label className="vedlejsi">Obnovit ze souboru
        <input type="file" accept=".json,application/json" disabled={pracuje} onChange={(e) => { void vyber(e.target.files?.[0]); e.target.value = '' }} /></label>
      {zprava && <p role="status"><b>{zprava}</b></p>}
      <p className="pozn">{nastaveni.posledniZaloha ? `Poslední záloha: ${new Date(nastaveni.posledniZaloha).toLocaleDateString('cs-CZ')}` : 'Zatím bez zálohy. Smazáním aplikace z plochy byste o všechno přišli.'}</p>
      {obnova && (
        <Panel nadpis="Obnovit zálohu?" zavri={() => setObnova(null)}>
          <p>V záloze jsou: {pocetPohadek(obnova.stavy.length)}, {slovoHvezdicek(hvezdicek((id) => obnova.stavy.find((s) => s.id === id) ?? { id }))} a {slovoNahravek(obnova.nahravky.length)}.</p>
          <p className="pozn">U těchto pohádek se nahradí to, co je teď v telefonu, včetně nahrávek. Ostatní zůstane.</p>
          <button className="hlavni" disabled={pracuje} onClick={() => void obnov()}>Obnovit</button>
          <button className="vedlejsi" onClick={() => setObnova(null)}>Zrušit</button>
        </Panel>
      )}
    </section>
  )
}
