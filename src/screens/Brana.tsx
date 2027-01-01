import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { jeOdemceno, odemkni } from '../lib/kniha.ts'

/** První obrazovka s heslem. V jednom telefonu se ptá jen jednou. */
export function Brana({ children }: { children: ReactNode }) {
  const [stav, setStav] = useState<'nacita' | 'zamceno' | 'overuje' | 'odemceno'>('nacita')
  const [heslo, setHeslo] = useState('')
  const [chyba, setChyba] = useState('')
  useEffect(() => { void jeOdemceno().catch(() => false).then((o) => setStav(o ? 'odemceno' : 'zamceno')) }, [])

  if (stav === 'odemceno') return children
  if (stav === 'nacita') return null
  const odesli = async (e: FormEvent) => {
    e.preventDefault()
    setChyba(''); setStav('overuje')
    try {
      if (await odemkni(heslo)) return setStav('odemceno')
      setChyba('Heslo nesedí. Zkuste to znovu.')
    } catch { setChyba('Nepodařilo se spojit. Zkontrolujte internet a zkuste to znovu.') }
    setStav('zamceno')
  }
  return (
    <main className="brana">
      <img src="./apple-touch-icon.png" alt="" width="96" height="96" />
      <h1>HyňoLand</h1>
      <form onSubmit={(e) => void odesli(e)}>
        <input type="text" name="username" autoComplete="username" defaultValue="HyňoLand" hidden readOnly />
        <label htmlFor="heslo">Heslo</label>
        <input id="heslo" type="password" autoComplete="current-password" enterKeyHint="go" required value={heslo} onChange={(e) => setHeslo(e.target.value)} />
        {chyba && <p role="alert">{chyba}</p>}
        <button className="hlavni" disabled={stav === 'overuje'}>{stav === 'overuje' ? 'Otevírám…' : 'Otevřít'}</button>
      </form>
    </main>
  )
}
