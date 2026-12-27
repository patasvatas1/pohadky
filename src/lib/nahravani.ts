import { useCallback, useEffect, useRef, useState } from 'react'
import { nastavRelaci, zastav } from './prehravac.ts'
import { ulozNahravku, type InfoNahravky } from './uloziste.ts'

type Faze = 'nic' | 'ceka' | 'nahrava' | 'pauza' | 'uklada'
const TYPY = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']
const KRATKE = 1 // kratší než vteřina je omyl

export const umiNahravat = () => typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

/**
 * Nahrává čtení jedné pohádky. Uloží se samo i při odchodu ze stránky.
 * `jeCela` říká, jestli se dočetlo; nedokončená nahrávka nikdy nepřepíše hotovou.
 */
export function useNahravani(id: string, mameCelou: boolean, jeCela: () => boolean, ulozeno: (info: InfoNahravky) => void) {
  const [faze, setFaze] = useState<Faze>('nic')
  const [sekund, setSekund] = useState(0)
  const [zprava, setZprava] = useState('')
  const r = useRef<{ rec: MediaRecorder; proud: MediaStream; kusy: Blob[]; ms: number; od: number } | null>(null)
  const zije = useRef(true)
  const vstup = useRef({ mameCelou, jeCela, ulozeno })
  vstup.current = { mameCelou, jeCela, ulozeno }

  const delka = () => (r.current ? r.current.ms + (r.current.rec.state === 'recording' ? performance.now() - r.current.od : 0) : 0)

  const start = useCallback(async () => {
    setZprava('')
    setFaze('ceka')
    zastav() // hrající zvuk by byl slyšet v nahrávce
    nastavRelaci('play-and-record')
    try {
      const proud = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } })
      if (!zije.current) { proud.getTracks().forEach((t) => t.stop()); nastavRelaci('auto'); return }
      const mimeType = TYPY.find((t) => MediaRecorder.isTypeSupported(t))
      const rec = new MediaRecorder(proud, { mimeType, audioBitsPerSecond: 64000 })
      const n = (r.current = { rec, proud, kusy: [] as Blob[], ms: 0, od: performance.now() })
      rec.ondataavailable = (e) => { if (e.data.size) n.kusy.push(e.data) }
      rec.onpause = () => { n.ms += performance.now() - n.od; if (zije.current) setFaze('pauza') }
      rec.onresume = () => { n.od = performance.now(); if (zije.current) setFaze('nahrava') }
      // Hovor nebo odebraný mikrofon: co už máme, uložíme.
      proud.getAudioTracks()[0].onended = () => void stop()
      rec.start(5000)
      setSekund(0)
      setFaze('nahrava')
    } catch (e) {
      nastavRelaci('auto')
      if (!zije.current) return
      setFaze('nic')
      setZprava((e as DOMException).name === 'NotAllowedError'
        ? 'Telefon nepovolil mikrofon. Klepněte znovu a zvolte Povolit. Když se neptá, povolte mikrofon pro Safari v Nastavení iPhonu.'
        : 'Nahrávání se nepodařilo spustit.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stop = useCallback(async () => {
    const n = r.current
    if (!n) return
    const s = delka() / 1000
    r.current = null
    const cela = vstup.current.jeCela()
    if (zije.current) setFaze('uklada')
    await new Promise<void>((ok) => {
      if (n.rec.state === 'inactive') return ok()
      n.rec.onpause = null
      n.rec.onstop = () => ok()
      n.rec.stop()
    })
    n.proud.getTracks().forEach((t) => { t.onended = null; t.stop() })
    nastavRelaci('auto')
    let text = ''
    if (s >= KRATKE && n.kusy.length) {
      if (!cela && vstup.current.mameCelou) text = 'Nedočtenou nahrávku jsme zahodili, předchozí celá zůstala.'
      else {
        const typ = n.rec.mimeType || n.kusy[0].type
        const soubor = new Blob(n.kusy, { type: typ })
        try {
          await ulozNahravku(id, soubor)
          vstup.current.ulozeno({ sekund: s, velikost: soubor.size, cela, kdy: Date.now() })
          text = cela ? 'Nahrávka je uložená.' : 'Uložená je jen část pohádky.'
        } catch { text = 'Nahrávku se nepodařilo uložit. V telefonu možná není dost místa.' }
      }
    }
    if (zije.current) { setFaze('nic'); setZprava(text) }
  }, [id])

  const pauza = useCallback(() => { if (r.current?.rec.state === 'recording') r.current.rec.pause() }, [])
  const pokracuj = useCallback(() => { if (r.current?.rec.state === 'paused') r.current.rec.resume() }, [])

  useEffect(() => {
    zije.current = true
    const t = setInterval(() => { if (r.current) setSekund(Math.floor(delka() / 1000)) }, 500)
    const skryti = () => { if (document.visibilityState === 'hidden') pauza() }
    document.addEventListener('visibilitychange', skryti)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', skryti)
      zije.current = false
      void stop()
    }
  }, [pauza, stop])

  return { faze, sekund, zprava, start, stop, pauza, pokracuj }
}
