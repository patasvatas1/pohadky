import { useEffect, useState } from 'react'

/** Drží displej rozsvícený. Vrací false, když to zařízení neumí nebo odmítlo. */
export function useNezhasinat(): boolean {
  const [drzi, setDrzi] = useState(true)
  useEffect(() => {
    let zamek: WakeLockSentinel | null = null
    let ceka = false
    let konec = false
    const zapni = async () => {
      if (konec || ceka || document.visibilityState !== 'visible' || (zamek && !zamek.released)) return
      if (!('wakeLock' in navigator)) return setDrzi(false)
      ceka = true
      try {
        const z = await navigator.wakeLock.request('screen')
        if (konec) void z.release()
        else { zamek = z; setDrzi(true) }
      } catch {
        if (!konec) setDrzi(false)
      } finally { ceka = false }
    }
    void zapni()
    // Systém zámek při odchodu z aplikace uvolní; po návratu nebo dotyku ho vezmeme znovu.
    document.addEventListener('visibilitychange', zapni)
    window.addEventListener('pageshow', zapni)
    window.addEventListener('click', zapni)
    return () => {
      konec = true
      document.removeEventListener('visibilitychange', zapni)
      window.removeEventListener('pageshow', zapni)
      window.removeEventListener('click', zapni)
      void zamek?.release()
    }
  }, [])
  return drzi
}
