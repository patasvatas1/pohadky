const CESTY = {
  kniha: <path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14" />,
  nastaveni: <><path d="M4 7h9M18.500 7H20M4 17h2.500M11.500 17H20" /><circle cx="16" cy="7" r="2.500" /><circle cx="9" cy="17" r="2.500" /></>,
  srdce: <path d="M12 20C4 14 3 10 3 8a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 21 8c0 2-1 6-9 12Z" />,
  zpet: <path d="M15 5l-7 7 7 7" />,
  mesic: <path d="M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10Z" />,
  slunce: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5" /></>,
  lupa: <><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" /></>,
  fajfka: <path d="M5 13l4.500 4.500L19 7" />,
  nota: <><path d="M9 18V6l11-2.500v12" /><circle cx="6.500" cy="18" r="2.500" /><circle cx="17.500" cy="15.500" r="2.500" /></>,
  hrat: <path d="M8 5.500v13l10.500-6.500Z" />,
  stop: <rect x="6.500" y="6.500" width="11" height="11" rx="1" />,
  vymenit: <path d="M4 9h14l-3.500-3.500M20 15H6l3.500 3.500" />,
  hvezda: <path d="M12 3l2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800Z" />,
  mikrofon: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3" /></>,
  kos: <path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5" />,
  sdilet: <path d="M12 15V3M8 6.500L12 3l4 3.500M7 10H5v11h14V10h-2" />,
  pridat: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8v8M8 12h8" /></>,
}
export function Ikona({ jmeno, plna }: { jmeno: keyof typeof CESTY; plna?: boolean }) {
  return <svg className="ikona" viewBox="0 0 24 24" aria-hidden="true" fill={plna ? 'currentColor' : 'none'}>{CESTY[jmeno]}</svg>
}
