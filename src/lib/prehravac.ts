import { useSyncExternalStore } from 'react'
import { pripravNahravky, ZVUKY, type ZvukId } from './zvuky.ts'

/** Přehrávač zvuků na usnutí. Žije mimo obrazovky, aby hrál i při čtení. */
interface Stav { zvuk: ZvukId | null; hraje: boolean; zbyva: number; chyba: boolean }
const TICHO: Stav = { zvuk: null, hraje: false, zbyva: 0, chyba: false }

let stav = TICHO
let fronta: { soubor: Blob; sekund: number }[] = []
let adresa = ''
let audio: HTMLAudioElement | undefined
const posluchaci = new Set<() => void>()
function zmen(z: Partial<Stav>) { stav = { ...stav, ...z }; posluchaci.forEach((f) => f()) }

function pripravAudio(): HTMLAudioElement {
  if (audio) return audio
  const a = (audio = new Audio())
  a.addEventListener('play', () => zmen({ hraje: true }))
  a.addEventListener('pause', () => { if (!a.ended && stav.zvuk) zmen({ hraje: false }) })
  a.addEventListener('timeupdate', () => {
    if (!stav.zvuk) return
    const zbyva = Math.ceil(fronta.reduce((s, n) => s + n.sekund, 0) - a.currentTime)
    if (zbyva !== stav.zbyva) zmen({ zbyva })
  })
  a.addEventListener('ended', () => {
    fronta.shift()
    if (fronta.length) pustDil()
    else zastav()
  })
  a.addEventListener('error', () => { if (stav.zvuk) { zastav(); zmen({ chyba: true }) } })
  // Ovládání na zamčené obrazovce.
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', pokracuj)
    navigator.mediaSession.setActionHandler('pause', () => a.pause())
  }
  return a
}

function pustDil() {
  const a = pripravAudio()
  const stara = adresa
  adresa = URL.createObjectURL(fronta[0].soubor)
  a.src = adresa
  if (stara) URL.revokeObjectURL(stara)
  pokracuj()
}

export function pokracuj() {
  audio?.play().catch((e: DOMException) => {
    if (e.name === 'AbortError') return // mezitím vybrali jiný zvuk
    zastav()
    zmen({ chyba: true })
  })
}

/** Musí se volat přímo z klepnutí, jinak iPhone zvuk nepovolí. */
export function pust(id: ZvukId, minut: number) {
  // Na iPhonu: hrát i s vypínačem zvonění v poloze ticho.
  const relace = (navigator as { audioSession?: { type: string } }).audioSession
  if (relace) relace.type = 'playback'
  fronta = pripravNahravky(id, minut)
  zmen({ zvuk: id, hraje: true, zbyva: minut * 60, chyba: false })
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: ZVUKY.find((z) => z.id === id)!.nazev, artist: 'Pohádky',
      artwork: [{ src: new URL('ikona-512.png', document.baseURI).href, sizes: '512x512', type: 'image/png' }],
    })
  }
  pustDil()
}

export function zastav() {
  fronta = []
  zmen(TICHO)
  if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load() }
  if (adresa) { URL.revokeObjectURL(adresa); adresa = '' }
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = null
}

export const usePrehravac = () =>
  useSyncExternalStore((f) => { posluchaci.add(f); return () => posluchaci.delete(f) }, () => stav)

export const hrajeZvuk = () => stav.zvuk !== null

export const cas = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
