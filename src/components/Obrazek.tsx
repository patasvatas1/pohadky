import type { ReactNode } from 'react'

/** Ilustrace pohádek, klíčem je „ikona“ z hlavičky Markdownu. Plátno 170 × 112. */
export const OBRAZKY: Record<string, ReactNode> = {
  kacatko: <>
    <rect width="170" height="112" fill="#a9cdc6" /><path d="M0 78Q85 62 170 78V112H0Z" fill="#7fa36a" />
    <ellipse cx="88" cy="94" rx="62" ry="12" fill="#5d97a8" /><ellipse cx="88" cy="93" rx="40" ry="6" fill="#84b7c2" />
    <path d="M50 66Q54 92 84 92Q116 92 118 60Q106 70 92 62Q70 54 50 66Z" fill="#f3b93f" /><circle cx="66" cy="48" r="19" fill="#f3b93f" />
    <path d="M50 46Q34 46 33 53Q44 59 52 54Z" fill="#d9692b" /><circle cx="62" cy="44" r="3" fill="#3b2a20" />
    <path d="M78 70Q92 84 108 70" fill="none" stroke="#d6962a" strokeWidth="4" strokeLinecap="round" />
    <g fill="#5d97a8"><circle cx="24" cy="76" r="4" /><circle cx="137" cy="70" r="5" /><circle cx="148" cy="82" r="3" /></g>
  </>,
  drak: <>
    <rect width="170" height="112" fill="#e9b28c" /><path d="M0 92Q85 80 170 92V112H0Z" fill="#b4684a" />
    <path d="M34 64Q8 42 8 72Q22 68 28 80Z" fill="#33604b" />
    <path d="M24 98Q18 58 50 54L58 40Q62 22 84 24Q106 26 104 42Q102 54 82 54Q90 74 82 98Z" fill="#4f8468" />
    <path d="M44 98Q44 72 66 68Q76 82 72 98Z" fill="#cfd89b" /><path d="M62 28L58 14L71 23ZM54 46L43 38L57 36Z" fill="#33604b" />
    <circle cx="82" cy="36" r="3" fill="#2b1f19" /><path d="M86 47Q94 48 100 44" stroke="#2b1f19" strokeWidth="2" fill="none" />
    <g fill="#fff7e8" fillOpacity=".45" stroke="#fff7e8" strokeWidth="2"><circle cx="115" cy="50" r="5" /><circle cx="131" cy="60" r="8" /><circle cx="150" cy="78" r="11" /><circle cx="116" cy="26" r="6" /></g>
  </>,
  knoflik: <>
    <rect width="170" height="112" fill="#b9c7dc" /><path d="M0 96Q85 86 170 96V112H0Z" fill="#6f8f5f" />
    <path d="M10 96V52h9v7h7v-7h9v7h7v-7h9v44Z" fill="#a08878" /><path d="M24 52V34h12v18Z" fill="#8a7263" /><path d="M21 35L30 20L39 35Z" fill="#b5432a" />
    <path d="M25 96V82a6 6 0 0 1 12 0v14Z" fill="#4c382d" /><rect x="28" y="40" width="4" height="7" rx="2" fill="#f6d98a" />
    <circle cx="104" cy="62" r="37" fill="#7a4526" /><circle cx="104" cy="62" r="29" fill="#93562f" />
    <g fill="#3b2a20"><circle cx="96" cy="54" r="5" /><circle cx="112" cy="54" r="5" /><circle cx="96" cy="70" r="5" /><circle cx="112" cy="70" r="5" /></g>
    <path d="M96 54L112 70M112 54L96 70" stroke="#e6cfa8" strokeWidth="3" strokeLinecap="round" />
    <path d="M150 104L155 84H161L166 104Z" fill="#b5432a" /><circle cx="158" cy="79" r="6" fill="#f3cfa8" /><path d="M152 75L153 68L156 72L158 67L160 72L163 68L164 75Z" fill="#f2b54a" />
  </>,
}
export function Obrazek({ jmeno }: { jmeno: string }) {
  return <svg className="obrazek" viewBox="0 0 170 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{OBRAZKY[jmeno]}</svg>
}
