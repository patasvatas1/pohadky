import { useEffect, useRef, type ReactNode } from 'react'

/** Vysouvací panel u spodního okraje, dosažitelný palcem. */
export function Panel({ nadpis, zavri, children }: { nadpis: string; zavri: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog ref={ref} className="panel" aria-label={nadpis} onCancel={(e) => { e.preventDefault(); zavri() }}
      onClick={(e) => { if (e.target === e.currentTarget) zavri() }}>
      <div className="panel-obsah"><h2>{nadpis}</h2>{children}</div>
    </dialog>
  )
}

export function Volby<T extends string | number>({ popis, moznosti, hodnota, zmen }: {
  popis: string; moznosti: { h: T; t: string; vypnuto?: boolean }[]; hodnota: T; zmen: (h: T) => void
}) {
  return (
    <div className="volby" role="group" aria-label={popis}>
      {moznosti.map((m) => (
        <button key={m.h} className="cip" aria-pressed={m.h === hodnota} disabled={m.vypnuto} onClick={() => zmen(m.h)}>{m.t}</button>
      ))}
    </div>
  )
}
