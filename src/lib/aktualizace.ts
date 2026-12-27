import { hrajeZvuk } from './prehravac.ts'

/**
 * Aplikace z plochy se na iPhonu často jen probudí a stránku znovu nenačte. Proto novou verzi
 * hledáme při každém návratu a přepneme na ni sami, ale nikdy uprostřed čtení nebo hraní zvuku.
 */
export function hlidejAktualizace() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  const sw = navigator.serviceWorker
  let ceka = false
  const melaVerzi = !!sw.controller
  const prepni = () => {
    if (ceka && !location.hash.startsWith('#/cteni/') && !hrajeZvuk() && !document.querySelector('dialog[open]')) location.reload()
  }
  sw.addEventListener('controllerchange', () => { ceka = melaVerzi; prepni() })
  addEventListener('hashchange', prepni)
  sw.register('./sw.js', { scope: './', updateViaCache: 'none' }).then((r) => {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return
      prepni()
      r.update().catch(() => {}) // bez internetu nevadí
    })
  }).catch(() => {})
}
