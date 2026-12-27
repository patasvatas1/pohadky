// Zvuky na usnutí. Všechny se počítají v telefonu, takže nic nestahujeme a fungují offline.
export const VZORKU = 22050

export type ZvukId = 'bily-sum' | 'hluboky-sum' | 'dest' | 'potok' | 'vlny' | 'srdce' | 'ukolebavka'
export const ZVUKY: { id: ZvukId; nazev: string; popis: string }[] = [
  { id: 'bily-sum', nazev: 'Bílý šum', popis: 'Stálé šumění' },
  { id: 'hluboky-sum', nazev: 'Hluboký šum', popis: 'Tmavší a měkčí' },
  { id: 'potok', nazev: 'Potůček', popis: 'Tekoucí voda' },
  { id: 'dest', nazev: 'Déšť', popis: 'Kapky za oknem' },
  { id: 'vlny', nazev: 'Mořské vlny', popis: 'Pomalu tam a zpátky' },
  { id: 'ukolebavka', nazev: 'Ukolébavka', popis: 'Hrací skříňka' },
  { id: 'srdce', nazev: 'Tlukot srdce', popis: 'Klidný a pravidelný' },
]

const TAU = 2 * Math.PI
function nahoda(seminko: number) {
  let a = seminko
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const dolni = (hz: number) => { const k = 1 - Math.exp((-TAU * hz) / VZORKU); let y = 0; return (x: number) => (y += k * (x - y)) }
const horni = (hz: number) => { const lp = dolni(hz); return (x: number) => x - lp(x) }

/** Šum, jehož konec plynule přechází do začátku, takže ve smyčce není slyšet šev. */
function smyckaSumu(sekund: number, seminko: number, filtr: (sum: number, i: number) => number): Float32Array {
  const delka = Math.round(sekund * VZORKU), prechod = VZORKU * 2
  const r = nahoda(seminko)
  const surovy = new Float32Array(delka + prechod)
  for (let i = -VZORKU; i < surovy.length; i++) { // první vteřina jen ustálí filtry
    const y = filtr(r() * 2 - 1, i)
    if (i >= 0) surovy[i] = y
  }
  const ven = surovy.slice(0, delka)
  for (let i = 0; i < prechod; i++) {
    const u = (i / prechod) * (Math.PI / 2)
    ven[i] = surovy[i] * Math.sin(u) + surovy[delka + i] * Math.cos(u)
  }
  return ven
}

/** Přidá tón s doznívajícím koncem. Co přesáhne konec smyčky, pokračuje od začátku. */
function ton(ven: Float32Array, start: number, hz: number, sila: number, dozvuk: number, nabeh = 0.004, stoupani = 0) {
  const od = Math.round(start * VZORKU), n = Math.min(ven.length, Math.round(dozvuk * 6 * VZORKU))
  const utlum = Math.exp(-1 / (dozvuk * VZORKU)), nabehVzorku = nabeh * VZORKU
  let obal = sila, faze = 0, j = od % ven.length
  // Bez stoupání stačí otáčet vektor, to je mnohem rychlejší než sinus pro každý vzorek.
  const w = (TAU * hz) / VZORKU, c = Math.cos(w), sn = Math.sin(w)
  let re = 1, im = 0
  for (let i = 0; i < n; i++) {
    let y: number
    if (stoupani) { faze += w * (1 + (stoupani * i) / VZORKU); y = Math.sin(faze) }
    else { y = im; im = im * c + re * sn; re = re * c - y * sn }
    ven[j] += y * obal * (i < nabehVzorku ? i / nabehVzorku : 1)
    obal *= utlum
    if (++j === ven.length) j = 0
  }
}

function dorovnej(x: Float32Array, hlasitost: number): Float32Array {
  let soucet = 0
  for (const v of x) soucet += v * v
  const k = hlasitost / Math.sqrt(soucet / x.length)
  for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * k * 1.1) / 1.1
  return x
}

const VYROBA: Record<ZvukId, () => Float32Array> = {
  'bily-sum': () => {
    const a = dolni(6500), b = horni(60)
    return dorovnej(smyckaSumu(40, 1, (n) => b(a(n))), 0.1)
  },
  'hluboky-sum': () => {
    const a = dolni(320), b = dolni(1100), c = horni(45)
    return dorovnej(smyckaSumu(40, 2, (n) => c(b(a(n)))), 0.15)
  },
  dest: () => {
    const a = dolni(5200), b = horni(500), c = dolni(420)
    const x = dorovnej(smyckaSumu(48, 3, (n, i) => (b(a(n)) + c(n) * 0.9) * (1 + 0.14 * Math.sin((TAU * i) / (VZORKU * 12)))), 0.075)
    const r = nahoda(33)
    for (let k = 0; k < 48 * 16; k++) ton(x, r() * 48, 900 + r() * 2600, 0.012 + 0.05 * r() ** 3, 0.006 + r() * 0.012, 0.001)
    return x
  },
  potok: () => {
    const a = dolni(900), b = horni(220), c = dolni(2400), d = horni(1100)
    const x = dorovnej(smyckaSumu(48, 4, (n, i) => (b(a(n)) + d(c(n)) * 0.3) * (1 + 0.16 * Math.sin((TAU * i) / (VZORKU * 6)) * Math.sin((TAU * i) / (VZORKU * 16)))), 0.04)
    // Bublinky: krátké tóny, které maličko stoupají. Právě ty dělají z šumu vodu.
    const r = nahoda(44)
    for (let k = 0; k < 48 * 34; k++) ton(x, r() * 48, 320 + 1100 * r() ** 1.6, 0.01 + 0.075 * r() ** 3, 0.012 + r() * 0.035, 0.003, 2 + r() * 5)
    return x
  },
  vlny: () => {
    const vlny = [[0, 11], [11, 9], [20, 12], [32, 10.5], [42.5, 11.5]] // začátek a délka v sekundách
    const celkem = 54
    const a = dolni(420), b = dolni(3600), c = horni(700), d = horni(70)
    return dorovnej(smyckaSumu(celkem, 5, (n, i) => {
      const t = (((i / VZORKU) % celkem) + celkem) % celkem
      const [zacatek, delka] = vlny.find(([z, l]) => t >= z && t < z + l)!
      const u = (t - zacatek) / delka
      const obal = u < 0.36 ? Math.sin((u / 0.36) * (Math.PI / 2)) ** 2 : Math.cos(((u - 0.36) / 0.64) * (Math.PI / 2)) ** 2
      return d(a(n)) * (0.35 + obal) + c(b(n)) * 0.55 * obal ** 2.2
    }), 0.1)
  },
  srdce: () => {
    const uder = 60 / 62, uderu = 40
    const a = dolni(260), b = horni(50)
    const x = dorovnej(smyckaSumu(uder * uderu, 6, (n) => b(a(n))), 0.022)
    for (let k = 0; k < uderu; k++) {
      // Vyšší složky jsou tu proto, aby bylo srdce slyšet i z malého reproduktoru.
      for (const [posun, hz, sila] of [[0, 62, 0.42], [0.3, 78, 0.27]]) {
        ton(x, k * uder + posun, hz, sila, 0.06, 0.018)
        ton(x, k * uder + posun, hz * 2.1, sila * 0.4, 0.04, 0.014)
        ton(x, k * uder + posun, hz * 3.3, sila * 0.13, 0.028, 0.012)
      }
    }
    return x
  },
  ukolebavka: () => {
    // Vlastní melodie na tři doby. [tón MIDI, počet dob]; základní tóny doprovodu po taktech.
    const A = [[72, 2], [69, 1], [65, 3], [67, 2], [70, 1], [69, 3], [74, 2], [72, 1], [69, 3], [67, 1], [69, 1], [67, 1], [65, 3]]
    const B = [[69, 1], [70, 1], [72, 1], [77, 3], [76, 2], [72, 1], [74, 3], [74, 1], [72, 1], [70, 1], [69, 2], [72, 1], [70, 1], [69, 1], [67, 1], [67, 3]]
    const F = [53, 60, 57], Dm = [50, 57, 53], Gm = [55, 62, 58], Bb = [46, 53, 50], C = [48, 55, 52]
    const doprovodA = [F, Dm, Gm, F, Bb, F, C, F], doprovodB = [F, Dm, C, Bb, Gm, F, C, C]
    const doba = 0.8
    const x = new Float32Array(Math.round(32 * 3 * doba * VZORKU))
    const hz = (m: number) => 440 * 2 ** ((m - 69) / 12)
    const cinkni = (t: number, m: number, s: number) => {
      ton(x, t, hz(m), s, 1.1)
      ton(x, t, hz(m) * 2, s * 0.28, 0.6)
      ton(x, t, hz(m) * 4.02, s * 0.09, 0.16)
    }
    let t = 0
    for (const [noty, akordy] of [[A, doprovodA], [A, doprovodA], [B, doprovodB], [A, doprovodA]] as const) {
      akordy.forEach((ak, takt) => ak.forEach((m, d) => cinkni(t + (takt * 3 + d) * doba, m + 12, d ? 0.045 : 0.075)))
      let u = t
      for (const [m, dob] of noty) { cinkni(u, m + 12, 0.17); u += dob * doba }
      t += 24 * doba
    }
    return x
  },
}

/** Krátké ticho, viz přehrávač. */
export const ticho = (sekund: number) => {
  const n = Math.round(sekund * VZORKU)
  return new Blob([hlavicka(n), new Int16Array(n)], { type: 'audio/wav' })
}

const hotove = new Map<ZvukId, Float32Array>()
export function smycka(id: ZvukId): Float32Array {
  let x = hotove.get(id)
  if (!x) { hotove.clear(); hotove.set(id, (x = VYROBA[id]())) } // v paměti stačí jen jeden zvuk
  return x
}

const NABEH = 2, DOZNENI = 60, NEJVIC_SMYCEK_SEKUND = 600

/** Hlavička WAV, mono 16 bitů. */
function hlavicka(vzorku: number): ArrayBuffer {
  const v = new DataView(new ArrayBuffer(44))
  const text = (o: number, s: string) => [...s].forEach((z, i) => v.setUint8(o + i, z.charCodeAt(0)))
  text(0, 'RIFF'); v.setUint32(4, 36 + vzorku * 2, true); text(8, 'WAVEfmt '); v.setUint32(16, 16, true)
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, VZORKU, true); v.setUint32(28, VZORKU * 2, true)
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); text(36, 'data'); v.setUint32(40, vzorku * 2, true)
  return v.buffer
}

/**
 * Připraví nahrávky na celou zvolenou dobu, každou nejvýš asi 10 minut dlouhou.
 * Opakování i závěrečné ztišení jsou přímo ve zvuku: na zamčeném iPhonu se totiž nedá
 * spolehnout na časovač a hlasitost tam stránka měnit nesmí.
 */
export function pripravNahravky(id: ZvukId, minut: number): { soubor: Blob; sekund: number }[] {
  const x = smycka(id), L = x.length
  const pcm = (delka: number, zisk: (i: number) => number) => {
    const p = new Int16Array(delka)
    for (let i = 0; i < delka; i++) p[i] = Math.max(-1, Math.min(1, x[i % L] * zisk(i))) * 32767
    return new Blob([p])
  }
  const cela = pcm(L, () => 1)
  const zacatek = pcm(L, (i) => Math.min(1, i / (NABEH * VZORKU)))
  const dozneni = DOZNENI * VZORKU
  const smycekVDilu = Math.floor((NEJVIC_SMYCEK_SEKUND * VZORKU) / L)
  const nahravky: { soubor: Blob; sekund: number }[] = []
  let zbyva = Math.round(minut * 60 * VZORKU)
  while (zbyva > 0) {
    const prvni = nahravky.length === 0
    const posledni = zbyva <= smycekVDilu * L + dozneni + L
    const smycek = posledni ? Math.floor((zbyva - dozneni) / L) : smycekVDilu
    const casti: Blob[] = Array.from({ length: smycek }, (_, i) => (prvni && i === 0 ? zacatek : cela))
    let vzorku = smycek * L
    if (posledni) {
      const konec = zbyva - vzorku
      casti.push(pcm(konec, (i) => { const u = Math.min(1, (konec - i) / dozneni); return u * u }))
      vzorku += konec
    }
    nahravky.push({ soubor: new Blob([hlavicka(vzorku), ...casti], { type: 'audio/wav' }), sekund: vzorku / VZORKU })
    zbyva -= vzorku
  }
  return nahravky
}
