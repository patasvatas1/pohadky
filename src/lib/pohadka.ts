// Čtení souboru pohádky. Používá aplikace i kontrolní skript.
export const VEKY = ['2-3', '4-5', '6-8', '9+'] as const
export const TEMATA = ['zvířátka', 'les', 'kouzla', 'přátelství', 'odvaha', 'rodina', 'roční období', 'usínání'] as const
export const DELKY = ['5-7', '7-10', '10-15', '15+'] as const
export type Vek = (typeof VEKY)[number]
export type Tema = (typeof TEMATA)[number]
export type Delka = (typeof DELKY)[number]

export const VEK_POPIS: Record<Vek, string> = { '2-3': '2–3 roky', '4-5': '4–5 let', '6-8': '6–8 let', '9+': 'Od 9 let' }
export const DELKA_POPIS: Record<Delka, string> = { '5-7': '5–7 minut', '7-10': '7–10 minut', '10-15': '10–15 minut', '15+': 'Přes 15 minut' }

export interface Cast { nadpis: string; odstavce: string[] }
export interface Pohadka {
  id: string; nazev: string; anotace: string; vek: Vek; tema: Tema; ikona: string
  /** Jen u převzatých pohádek. */
  autor?: string
  casti: Cast[]; slov: number; minut: number; delka: Delka
}

const SLOV_ZA_MINUTU = 130

export function delkaPodleSlov(slov: number): Delka {
  return slov < 900 ? '5-7' : slov < 1300 ? '7-10' : slov < 1980 ? '10-15' : '15+'
}

/** Rozebere Markdown s hlavičkou. Při chybě vyhodí výjimku s popisem. */
export function nactiPohadku(id: string, zdroj: string): Pohadka {
  const m = zdroj.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error('chybí hlavička mezi řádky ---')
  const meta: Record<string, string> = {}
  for (const radek of m[1].split('\n')) {
    const i = radek.indexOf(':')
    if (i > 0) meta[radek.slice(0, i).trim()] = radek.slice(i + 1).trim()
  }
  for (const klic of ['nazev', 'anotace', 'vek', 'tema', 'ikona']) if (!meta[klic]) throw new Error(`chybí údaj „${klic}“`)
  if (!VEKY.includes(meta.vek as Vek)) throw new Error(`neznámý věk „${meta.vek}“`)
  if (!TEMATA.includes(meta.tema as Tema)) throw new Error(`neznámé téma „${meta.tema}“`)

  const casti: Cast[] = []
  for (const blok of m[2].split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)) {
    if (blok.startsWith('## ')) casti.push({ nadpis: blok.slice(3), odstavce: [] })
    else {
      // Převzaté pohádky nemají části, je to jeden celek bez nadpisu.
      if (!casti.length) casti.push({ nadpis: '', odstavce: [] })
      // Dvě mezery na konci řádku zachovají verše.
      casti[casti.length - 1].odstavce.push(blok.replace(/ {2}\n/g, '\r').replace(/\n/g, ' ').replace(/\r/g, '\n'))
    }
  }
  const slov = casti.flatMap((c) => c.odstavce).join(' ').split(/\s+/).filter((s) => /[\p{L}\p{N}]/u.test(s)).length
  return {
    id, nazev: meta.nazev, anotace: meta.anotace, vek: meta.vek as Vek, tema: meta.tema as Tema, ikona: meta.ikona, autor: meta.autor,
    casti, slov, minut: Math.max(1, Math.round(slov / SLOV_ZA_MINUTU)), delka: delkaPodleSlov(slov),
  }
}
