import { POHADKY } from './knihovna.ts'
import { nactiPohadku } from './pohadka.ts'
import { proved } from './uloziste.ts'

/**
 * Soukromé pohádky za heslem. Na webu leží jen zašifrované (AES-GCM), klíč vzniká z hesla až v telefonu.
 * Soubor kniha.json vytváří scripts/zasifruj-knihu.ts a v repozitáři není.
 */
export interface Balicek { verze: string; sul: string; kol: number; iv: string; data: string }
interface Ulozeno { verze: string; texty: Record<string, string> }

const SKLAD = 'kniha'
const zBase64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
export const uklidHeslo = (h: string) => h.toLowerCase().replace(/[^a-z0-9]/g, '')

async function stahni(): Promise<Balicek> {
  const r = await fetch(new URL('kniha.json', document.baseURI), { cache: 'no-store' })
  if (!r.ok) throw new Error('nedostupné')
  return r.json()
}

function zarad(u: Ulozeno) {
  const nove = Object.entries(u.texty).map(([id, text]) => nactiPohadku(`kniha-${id}`, text))
  const stare = POHADKY.filter((p) => !p.id.startsWith('kniha-'))
  POHADKY.splice(0, POHADKY.length, ...nove, ...stare)
}

/** Při startu: true, když už se v tomto telefonu heslo zadalo. Pohádky pak jdou číst i bez internetu. */
export async function jeOdemceno(): Promise<boolean> {
  const u = await proved<Ulozeno | undefined>('nastaveni', 'readonly', (x) => x.get(SKLAD))
  if (!u) return false
  zarad(u)
  // Po změně pohádek nebo hesla se příště zeptá znovu. Bez internetu se nic neděje.
  if (navigator.onLine) stahni().then((b) => { if (b.verze !== u.verze) return proved('nastaveni', 'readwrite', (x) => x.delete(SKLAD)) }).catch(() => {})
  return true
}

/** Vrátí false, když heslo nesedí. Bez internetu vyhodí výjimku. */
export async function odemkni(heslo: string): Promise<boolean> {
  const b = await stahni()
  const zaklad = await crypto.subtle.importKey('raw', new TextEncoder().encode(uklidHeslo(heslo)), 'PBKDF2', false, ['deriveKey'])
  const klic = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: zBase64(b.sul), iterations: b.kol }, zaklad, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])
  let data: ArrayBuffer
  try { data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: zBase64(b.iv) }, klic, zBase64(b.data)) } catch { return false }
  const u: Ulozeno = { verze: b.verze, texty: JSON.parse(new TextDecoder().decode(data)) }
  await proved('nastaveni', 'readwrite', (x) => x.put(u, SKLAD)).catch(() => {}) // jen se příště zeptá znovu
  zarad(u)
  return true
}
