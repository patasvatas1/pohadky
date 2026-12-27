import { useSyncExternalStore } from 'react'
import { nactiNahravku } from './uloziste.ts'
import { pripravNahravky, ticho, ZVUKY, type ZvukId } from './zvuky.ts'

/** Přehrávač zvuků na usnutí a nahraných pohádek. Žije mimo obrazovky, aby hrál i jinde a při zamčení. */
interface Stav { aktivni: boolean; nazev: string; zvuk: ZvukId | null; pohadka: string | null; hraje: boolean; zbyva: number; chyba: boolean }
interface Dil { nazev: string; sekund: number; soubor: () => Blob | Promise<Blob>; zvuk?: ZvukId; pohadka?: string }
const NIC: Stav = { aktivni: false, nazev: '', zvuk: null, pohadka: null, hraje: false, zbyva: 0, chyba: false }

let stav = NIC
let fronta: Dil[] = []
let beh = 0 // číslo spuštění, aby opožděné načtení nepustilo něco, co už mezitím nechceme
let adresa = ''
let audio: HTMLAudioElement | undefined
let poDohrani: (id: string) => void = () => {}
const posluchaci = new Set<() => void>()
function zmen(z: Partial<Stav>) { stav = { ...stav, ...z }; posluchaci.forEach((f) => f()) }

/** Co udělat, když nahraná pohádka dohraje až do konce. */
export const nastavPoDohrani = (f: (id: string) => void) => { poDohrani = f }

const relaceZvuku = () => (navigator as { audioSession?: { type: string } }).audioSession
/** Na iPhonu: přehrávat i s vypnutým zvoněním, ale při nahrávání povolit mikrofon. */
export function nastavRelaci(typ: 'playback' | 'play-and-record' | 'auto') {
  const r = relaceZvuku()
  if (r) r.type = typ
}

function pripravAudio(): HTMLAudioElement {
  if (audio) return audio
  const a = (audio = new Audio())
  a.addEventListener('play', () => { if (stav.aktivni) zmen({ hraje: true }) })
  a.addEventListener('pause', () => { if (!a.ended && stav.aktivni) zmen({ hraje: false }) })
  a.addEventListener('timeupdate', () => {
    if (!stav.aktivni) return
    const zbyva = Math.max(0, Math.ceil(fronta.reduce((s, n) => s + n.sekund, 0) - a.currentTime))
    if (zbyva !== stav.zbyva) zmen({ zbyva })
  })
  a.addEventListener('ended', () => {
    const id = fronta[0]?.pohadka
    dalsiDil()
    if (id) poDohrani(id)
  })
  a.addEventListener('error', () => { if (stav.aktivni && a.getAttribute('src')) selhalo() })
  // Ovládání na zamčené obrazovce.
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', pokracuj)
    navigator.mediaSession.setActionHandler('pause', () => a.pause())
  }
  return a
}

function dalsiDil() {
  fronta.shift()
  if (fronta.length) pustDil()
  else zastav()
}
function selhalo() {
  if (fronta.length > 1) return dalsiDil() // jedna vadná nahrávka nezkazí zbytek
  zastav()
  zmen({ chyba: true })
}

function pustDil() {
  const a = pripravAudio()
  const dil = fronta[0], muj = beh
  zmen({ aktivni: true, hraje: true, nazev: dil.nazev, zvuk: dil.zvuk ?? null, pohadka: dil.pohadka ?? null })
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: dil.nazev, artist: 'Pohádky',
      artwork: [{ src: new URL('ikona-512.png', document.baseURI).href, sizes: '512x512', type: 'image/png' }],
    })
  }
  const nasad = (b: Blob) => {
    if (muj !== beh || fronta[0] !== dil) return
    const stara = adresa
    adresa = URL.createObjectURL(b)
    a.src = adresa
    if (stara) URL.revokeObjectURL(stara)
    pokracuj()
    // Další díl načíst předem, ať na zamčeném telefonu nevznikne pauza.
    const pristi = fronta[1]?.soubor()
    if (pristi instanceof Promise) pristi.catch(() => {})
  }
  const s = dil.soubor()
  if (s instanceof Blob) nasad(s)
  else s.then(nasad).catch(() => { if (muj === beh) selhalo() })
}

export function pokracuj() {
  audio?.play().catch((e: DOMException) => {
    if (e.name !== 'AbortError' && stav.aktivni) selhalo() // AbortError: mezitím vybrali něco jiného
  })
}

function spust(dily: Dil[]) {
  beh++
  nastavRelaci('playback')
  fronta = dily
  zmen({ ...NIC, zbyva: Math.round(dily.reduce((s, d) => s + d.sekund, 0)) })
  pustDil()
}

const dilyZvuku = (id: ZvukId, minut: number): Dil[] => pripravNahravky(id, minut)
  .map((n) => ({ nazev: ZVUKY.find((z) => z.id === id)!.nazev, zvuk: id, sekund: n.sekund, soubor: () => n.soubor }))

/** Musí se volat přímo z klepnutí, jinak iPhone zvuk nepovolí. */
export const pust = (id: ZvukId, minut: number) => spust(dilyZvuku(id, minut))

/** Pustí nahrané pohádky za sebou a po nich případně zvuk na usnutí. */
export function pustPohadky(pohadky: { id: string; nazev: string; sekund: number }[], potom?: { zvuk: ZvukId; minut: number }) {
  if (!pohadky.length) return
  const dily: Dil[] = pohadky.map((p) => {
    let nacteno: Promise<Blob> | undefined
    return { nazev: p.nazev, pohadka: p.id, sekund: p.sekund, soubor: () => (nacteno ??= nactiNahravku(p.id)) }
  })
  // Nahrávka se čte z paměti až po chvilce, ale iPhone chce zvuk hned při klepnutí. Začne se tedy zlomkem ticha.
  const uvod: Dil = { nazev: pohadky[0].nazev, sekund: 0.3, soubor: () => ticho(0.3) }
  spust([uvod, ...dily, ...(potom ? dilyZvuku(potom.zvuk, potom.minut) : [])])
}

export function zastav() {
  beh++
  fronta = []
  zmen(NIC)
  if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load() }
  if (adresa) { URL.revokeObjectURL(adresa); adresa = '' }
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = null
}

export const usePrehravac = () =>
  useSyncExternalStore((f) => { posluchaci.add(f); return () => posluchaci.delete(f) }, () => stav)

export const hrajeZvuk = () => stav.aktivni

export const cas = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
