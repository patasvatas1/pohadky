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
  chaloupka: <>
    <rect width="170" height="112" fill="#56708a" /><g stroke="#a9cbd8" strokeWidth="3" strokeLinecap="round"><path d="M22 18l-4 10M44 34l-4 10M20 52l-4 10M112 14l-4 10M136 56l-4 10M156 74l-4 10" /></g>
    <path d="M0 92Q85 74 170 92V112H0Z" fill="#5f7f55" /><rect x="50" y="50" width="66" height="46" fill="#e8cfa2" /><path d="M40 54L83 22L126 54Z" fill="#a5452e" /><rect x="100" y="24" width="10" height="18" fill="#7d5a48" />
    <rect x="59" y="60" width="20" height="18" rx="2" fill="#f6d06a" /><path d="M69 60v18M59 69h20" stroke="#8a5b3c" strokeWidth="2" /><path d="M90 96V68a9 9 0 0 1 18 0v28Z" fill="#8a5b3c" /><circle cx="103" cy="82" r="2" fill="#f2b54a" />
  </>,
  cepice: <>
    <rect width="170" height="112" fill="#b9d3df" /><path d="M0 94Q85 84 170 94V112H0Z" fill="#f4efe4" /><g fill="#f4efe4"><circle cx="24" cy="24" r="4" /><circle cx="42" cy="58" r="3" /><circle cx="140" cy="62" r="4" /><circle cx="116" cy="18" r="3" /><circle cx="18" cy="74" r="3" /></g>
    <circle cx="60" cy="42" r="10" fill="#8a5b3c" /><circle cx="110" cy="42" r="10" fill="#8a5b3c" /><circle cx="85" cy="62" r="31" fill="#9c6a45" /><ellipse cx="85" cy="73" rx="14" ry="11" fill="#e3c39a" /><ellipse cx="85" cy="67" rx="5" ry="3.500" fill="#3b2a20" /><path d="M79 76q6 5 12 0" fill="none" stroke="#3b2a20" strokeWidth="2" strokeLinecap="round" /><circle cx="73" cy="57" r="3" fill="#3b2a20" /><circle cx="97" cy="57" r="3" fill="#3b2a20" />
    <path d="M57 48Q58 18 85 18T113 48Z" fill="#c23f2c" /><rect x="53" y="43" width="64" height="10" rx="5" fill="#f4efe4" /><circle cx="85" cy="15" r="8" fill="#f4efe4" /><path d="M58 90Q85 104 112 90L110 100Q85 112 60 100Z" fill="#40788b" />
  </>,
  vlacek: <>
    <rect width="170" height="112" fill="#33486a" /><path d="M34 12A13 13 0 1 0 46 30A11 11 0 0 1 34 12Z" fill="#f6d98a" /><g fill="#f6d98a"><circle cx="72" cy="18" r="2" /><circle cx="104" cy="28" r="2" /><circle cx="16" cy="52" r="2" /></g><rect y="92" width="170" height="20" fill="#6d5a4a" /><path d="M0 93H170" stroke="#d8b98a" strokeWidth="4" />
    <rect x="88" y="58" width="54" height="24" rx="4" fill="#c23f2c" /><rect x="116" y="42" width="26" height="26" rx="3" fill="#d9692b" /><rect x="122" y="48" width="14" height="12" rx="2" fill="#f6d98a" /><rect x="96" y="44" width="10" height="16" fill="#4f8468" /><path d="M93 44h16l-3-6H96Z" fill="#4f8468" transform="translate(0 1)" />
    <rect x="22" y="64" width="54" height="18" rx="4" fill="#f2b54a" /><path d="M76 76h12" stroke="#2b1f19" strokeWidth="4" /><circle cx="38" cy="54" r="11" fill="#a9b8c8" /><circle cx="28" cy="52" r="7" fill="#8b9cb0" /><path d="M47 54q8 0 7 10" fill="none" stroke="#a9b8c8" strokeWidth="5" strokeLinecap="round" /><circle cx="42" cy="51" r="2" fill="#2b1f19" /><circle cx="64" cy="58" r="8" fill="#e58a7a" /><g fill="#2b1f19"><circle cx="34" cy="85" r="7" /><circle cx="64" cy="85" r="7" /><circle cx="100" cy="85" r="7" /><circle cx="130" cy="85" r="7" /></g>
  </>,
  klubicko: <>
    <rect width="170" height="112" fill="#ecc79b" /><rect y="86" width="170" height="26" fill="#a9714a" /><path d="M36 92Q30 58 54 56H76Q96 58 92 92Z" fill="#7d7f86" /><circle cx="64" cy="46" r="21" fill="#8f9198" /><path d="M45 38L45 16L60 27ZM83 38L83 16L68 27Z" fill="#8f9198" /><path d="M49 32V23L56 28ZM79 32V23L72 28Z" fill="#e8a596" />
    <circle cx="57" cy="44" r="3.500" fill="#2b1f19" /><circle cx="73" cy="44" r="3.500" fill="#2b1f19" /><path d="M62 51h5l-2.500 3Z" fill="#d9692b" /><path d="M54 53l-14-2M54 56l-13 3M76 53l14-2M76 56l13 3" stroke="#f4efe4" strokeWidth="1.500" strokeLinecap="round" /><path d="M37 90Q14 88 20 64" fill="none" stroke="#7d7f86" strokeWidth="8" strokeLinecap="round" /><path d="M54 64h22M52 74h26" stroke="#63656c" strokeWidth="4" strokeLinecap="round" />
    <circle cx="130" cy="78" r="19" fill="#40788b" /><path d="M114 70q16-10 32 2M112 80q18-12 36 0M118 91q10-20 26-24M123 62q14 10 12 34" fill="none" stroke="#8fc0cc" strokeWidth="2.500" strokeLinecap="round" /><path d="M130 97Q108 108 92 96T64 101" fill="none" stroke="#40788b" strokeWidth="3" strokeLinecap="round" />
  </>,
  snecek: <>
    <rect width="170" height="112" fill="#d5dca4" /><path d="M0 90H170V112H0Z" fill="#8a5b3c" /><path d="M34 92Q24 92 26 82L30 56Q38 50 42 58L46 78H104Q122 80 128 92Z" fill="#e8b98a" /><path d="M31 58L24 42M39 57L42 41" stroke="#e8b98a" strokeWidth="4" strokeLinecap="round" /><circle cx="24" cy="41" r="4" fill="#3b2a20" /><circle cx="42" cy="40" r="4" fill="#3b2a20" />
    <circle cx="80" cy="58" r="27" fill="#8a5b3c" /><path d="M80 58q7-7 10 2q0 12-13 11q-15-3-12-18q6-15 22-11" fill="none" stroke="#e8c48a" strokeWidth="4" strokeLinecap="round" />
    <path d="M160 92Q166 58 138 52" stroke="#4f7a45" strokeWidth="4" fill="none" /><path d="M126 58Q138 50 151 58Q151 76 138 85Q126 76 126 58Z" fill="#d23c2c" /><path d="M124 58L132 52L138 49L145 52L153 58L145 60L138 65L131 60Z" fill="#4f7a45" /><g fill="#f6d98a"><circle cx="133" cy="67" r="1.500" /><circle cx="143" cy="67" r="1.500" /><circle cx="138" cy="75" r="1.500" /></g>
  </>,
  slepicka: <>
    <rect width="170" height="112" fill="#4a4a73" /><path d="M0 78Q60 66 170 82V112H0Z" fill="#41583f" /><path d="M28 12A14 14 0 1 0 42 31A12 12 0 0 1 28 12Z" fill="#f6d98a" /><g fill="#f6d98a"><circle cx="64" cy="16" r="2" /><circle cx="110" cy="20" r="2" /><circle cx="12" cy="52" r="2" /></g>
    <rect x="116" y="58" width="42" height="34" fill="#9c5a3c" /><path d="M110 60L137 42L164 60Z" fill="#6d3b2b" /><rect x="130" y="66" width="14" height="13" rx="2" fill="#f6d06a" /><path d="M36 62Q26 48 34 40Q42 50 52 54H66Q72 34 86 38Q96 42 92 60Q92 92 62 92Q38 90 36 62Z" fill="#e8d6b4" /><path d="M76 38q0-9 5-6q3-7 6-1q6-3 4 8Z" fill="#c23f2c" /><path d="M94 48l10 4l-10 4Z" fill="#f2a23a" /><path d="M92 57q5 5 0 9q-4-3 0-9Z" fill="#c23f2c" /><path d="M82 49q3 3 6 0" fill="none" stroke="#3b2a20" strokeWidth="2" strokeLinecap="round" /><path d="M50 66q10 14 24 2" fill="none" stroke="#c9ae82" strokeWidth="4" strokeLinecap="round" /><path d="M58 91v10M68 91v10" stroke="#f2a23a" strokeWidth="3" strokeLinecap="round" />
  </>,
  boticky: <>
    <rect width="170" height="112" fill="#9fc3c0" /><path d="M0 84Q85 74 170 84V112H0Z" fill="#86a86c" /><g><path d="M32 36H56V62Q80 64 80 82V90H32Z" fill="#f2b93f" /><path d="M30 88H82V96H30Z" fill="#8a5b3c" /><rect x="29" y="31" width="30" height="10" rx="5" fill="#d99a2b" /><path d="M56 56l10-5M58 64l11-6M50 48l9-4" stroke="#c23f2c" strokeWidth="3" strokeLinecap="round" /><circle cx="42" cy="60" r="2.500" fill="#3b2a20" /><path d="M36 69q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2" strokeLinecap="round" /></g>
    <g transform="translate(58 6)"><path d="M32 36H56V62Q80 64 80 82V90H32Z" fill="#f2b93f" /><path d="M30 88H82V96H30Z" fill="#8a5b3c" /><rect x="29" y="31" width="30" height="10" rx="5" fill="#d99a2b" /><path d="M56 56l10-5M58 64l11-6M50 48l9-4" stroke="#c23f2c" strokeWidth="3" strokeLinecap="round" /><circle cx="42" cy="60" r="2.500" fill="#3b2a20" /><path d="M36 69q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2" strokeLinecap="round" /></g>
  </>,
  jehnatko: <>
    <rect width="170" height="112" fill="#a9cfe0" /><path d="M0 80Q70 58 170 82V112H0Z" fill="#7fa86a" /><path d="M20 40a11 11 0 0 1 4-21a15 15 0 0 1 28-2a12 12 0 0 1 8 23Z" fill="#fbf4e4" />
    <path d="M72 84v14M84 86v12M102 86v12M113 84v14" stroke="#4c3b33" strokeWidth="5" strokeLinecap="round" /><g fill="#fbf4e4"><circle cx="78" cy="70" r="14" /><circle cx="92" cy="62" r="15" /><circle cx="107" cy="70" r="14" /><circle cx="92" cy="77" r="14" /></g><ellipse cx="64" cy="58" rx="12" ry="14" fill="#4c3b33" /><path d="M54 50q-12-1-12 7q8 4 14-1ZM73 48q10-5 13 2q-5 7-13 4Z" fill="#4c3b33" /><g fill="#fbf4e4"><circle cx="60" cy="45" r="6" /><circle cx="68" cy="44" r="6" /><circle cx="60" cy="56" r="2.500" /><circle cx="69" cy="56" r="2.500" /></g><path d="M61 65q3 3 6 0" fill="none" stroke="#fbf4e4" strokeWidth="1.500" strokeLinecap="round" />
    <path d="M146 96V74" stroke="#4f7a45" strokeWidth="3" /><circle cx="146" cy="70" r="8" fill="#f3efe2" />
  </>,
  orisek: <>
    <rect width="170" height="112" fill="#e9c98c" /><path d="M0 44Q80 60 170 100V112H0Z" fill="#7d9a58" /><path d="M14 50V22" stroke="#7d5a48" strokeWidth="6" /><circle cx="14" cy="16" r="17" fill="#5f7f45" />
    <path d="M42 62Q16 50 26 28Q36 12 48 26Q40 36 54 48Z" fill="#b5532a" /><ellipse cx="60" cy="56" rx="16" ry="13" transform="rotate(20 60 56)" fill="#c9652f" /><circle cx="78" cy="44" r="11" fill="#c9652f" /><path d="M71 36L70 24L79 33ZM80 33L87 24L87 37Z" fill="#c9652f" /><circle cx="82" cy="42" r="2.500" fill="#2b1f19" /><circle cx="89" cy="47" r="2" fill="#2b1f19" /><path d="M72 58l14 6M50 66l-6 8M66 68l6 9" stroke="#b5532a" strokeWidth="5" strokeLinecap="round" />
    <g transform="rotate(28 128 72)"><path d="M115 70Q116 90 128 92Q140 90 141 70Z" fill="#a5672f" /><path d="M112 71Q114 56 128 56T144 71Z" fill="#7a4a26" /><path d="M128 56v-6" stroke="#7a4a26" strokeWidth="4" strokeLinecap="round" /></g><path d="M100 60q6 1 10 4M98 70q5 1 8 4" fill="none" stroke="#f7eccb" strokeWidth="3" strokeLinecap="round" />
  </>,
  deka: <>
    <rect width="170" height="112" fill="#e8c0a0" /><path d="M0 86q14-10 28 0t28 0t28 0t28 0t28 0t30 0V112H0Z" fill="#b5694a" /><path d="M20 66Q84 92 150 60Q144 94 118 96H56Q28 94 20 66Z" fill="#40688f" /><path d="M118 73l16-6l-3 14l-13 3Z" fill="#f2b54a" /><path d="M120 76l11-4M120 81l9-2" stroke="#a5452e" strokeWidth="2" strokeDasharray="3 3" />
    <path d="M62 36Q58 52 56 60Q64 64 68 54H85Q88 64 97 60Q94 50 91 36Z" fill="#7a4a26" /><path d="M62 78Q60 54 76 52Q92 54 90 79Z" fill="#c23f2c" /><circle cx="76" cy="40" r="13" fill="#f3cfa8" /><path d="M62 42Q60 24 77 24Q93 25 90 42Q84 32 74 33Q66 34 62 42Z" fill="#7a4a26" /><circle cx="72" cy="41" r="2" fill="#2b1f19" /><circle cx="81" cy="41" r="2" fill="#2b1f19" /><path d="M72 46q4 4 8 0" fill="none" stroke="#2b1f19" strokeWidth="2" strokeLinecap="round" /><path d="M88 62L108 48M104 52L114 42" stroke="#8a5b3c" strokeWidth="4" strokeLinecap="round" />
    <circle cx="44" cy="62" r="10" fill="#e8d6b4" /><path d="M36 56q-8 4-4 14q5-2 6-10ZM52 56q8 4 4 14q-5-2-6-10Z" fill="#8a5b3c" /><circle cx="41" cy="61" r="1.700" fill="#2b1f19" /><circle cx="48" cy="61" r="1.700" fill="#2b1f19" /><circle cx="44.500" cy="66" r="2.200" fill="#2b1f19" /><path d="M36 74q8 6 18 6" stroke="#e8d6b4" strokeWidth="8" fill="none" />
  </>,
  zlatovlaska: <>
    <rect width="170" height="112" fill="#a9cdc6" /><path d="M0 92Q85 80 170 92V112H0Z" fill="#5d97a8" /><path d="M58 100Q46 20 85 18T112 100Z" fill="#f2b54a" /><path d="M66 100Q68 74 85 74T104 100Z" fill="#c23f2c" /><circle cx="85" cy="52" r="20" fill="#f3cfa8" /><path d="M64 52Q66 30 86 30T106 52Q96 46 90 38Q80 50 64 52Z" fill="#f2b54a" /><path d="M70 28L72 12L79 21L85 9L91 21L98 12L100 28Z" fill="#fff7e8" /><g fill="#2b1f19"><circle cx="78" cy="54" r="2.500" /><circle cx="93" cy="54" r="2.500" /></g><path d="M80 62q5 4 10 0" fill="none" stroke="#2b1f19" strokeWidth="2" strokeLinecap="round" />
  </>,
  vez: <>
    <rect width="170" height="112" fill="#8b9cb0" /><path d="M0 94Q85 82 170 94V112H0Z" fill="#5a6b5f" /><g fill="#4a5563"><rect x="66" y="34" width="38" height="66" /><path d="M60 36V22h9v7h7v-7h18v7h7v-7h9v14Z" /><rect x="38" y="62" width="28" height="38" /><rect x="104" y="62" width="28" height="38" /><path d="M34 63V54h8v5h7v-5h8v5h9v4ZM104 63v-4h9v-5h8v5h7v-5h8v9Z" /></g><path d="M78 100V84a8 8 0 0 1 16 0v16Z" fill="#2b2f38" /><rect x="78" y="44" width="14" height="18" rx="7" fill="#f6d98a" /><path d="M82 45v17M88 45v17" stroke="#2b2f38" strokeWidth="2" /><g fill="#f6d98a"><rect x="48" y="72" width="7" height="10" rx="3" /><rect x="115" y="72" width="7" height="10" rx="3" /></g>
  </>,
  slunce: <>
    <rect width="170" height="112" fill="#e9b28c" /><path d="M0 90Q42 78 85 90T170 90V112H0Z" fill="#40788b" /><g stroke="#f2b54a" strokeWidth="6" strokeLinecap="round"><path d="M85 8v8M43 22l7 7M127 22l-7 7M28 56h10M132 56h10" /></g><circle cx="85" cy="54" r="32" fill="#f2b54a" /><path d="M62 62Q64 90 85 92T108 62Q98 68 85 66T62 62Z" fill="#fff7e8" /><path d="M71 50q4-4 8 0M91 50q4-4 8 0" fill="none" stroke="#2b1f19" strokeWidth="2.500" strokeLinecap="round" /><path d="M79 73q6 4 12 0" fill="none" stroke="#2b1f19" strokeWidth="2" strokeLinecap="round" />
  </>,
  jablko: <>
    <rect width="170" height="112" fill="#cfd89b" /><path d="M0 94Q85 82 170 94V112H0Z" fill="#7fa36a" /><path d="M84 40Q64 28 54 46Q46 66 62 86Q74 98 85 90Q96 98 108 86Q124 66 116 46Q106 28 84 40Z" fill="#c23f2c" /><path d="M84 42Q82 28 90 18" fill="none" stroke="#6d4a35" strokeWidth="5" strokeLinecap="round" /><path d="M90 28Q104 12 118 24Q106 36 90 28Z" fill="#4f8468" /><path d="M64 50Q60 60 64 70" fill="none" stroke="#f3cfa8" strokeWidth="4" strokeLinecap="round" />
  </>,
  karkulka: <>
    <rect width="170" height="112" fill="#7fa36a" /><g fill="#4f8468"><path d="M4 96L22 26L40 96ZM130 96L148 40L166 96Z" /></g><path d="M0 94Q85 82 170 94V112H0Z" fill="#5f7f55" /><path d="M46 104Q52 72 85 70T124 104Z" fill="#c23f2c" /><path d="M56 62Q52 20 85 14T114 62Q104 80 85 80T56 62Z" fill="#c23f2c" /><circle cx="85" cy="52" r="20" fill="#f3cfa8" /><path d="M66 48Q70 34 85 34T104 48Q92 46 85 38Q78 46 66 48Z" fill="#8a5b3c" /><g fill="#2b1f19"><circle cx="78" cy="54" r="2.500" /><circle cx="92" cy="54" r="2.500" /></g><path d="M80 63q5 4 10 0" fill="none" stroke="#2b1f19" strokeWidth="2" strokeLinecap="round" />
  </>,
  beranek: <>
    <rect width="170" height="112" fill="#b9c7dc" /><path d="M0 90Q85 78 170 90V112H0Z" fill="#7fa36a" /><g stroke="#4c382d" strokeWidth="6" strokeLinecap="round"><path d="M72 80v16M84 82v14M102 82v14M112 80v16" /></g><g fill="#fff7e8"><circle cx="74" cy="62" r="17" /><circle cx="92" cy="52" r="18" /><circle cx="110" cy="62" r="17" /><circle cx="92" cy="70" r="18" /></g><ellipse cx="56" cy="54" rx="13" ry="16" fill="#e3c39a" /><path d="M66 44q12-4 10 8" fill="none" stroke="#a08878" strokeWidth="5" strokeLinecap="round" /><circle cx="52" cy="51" r="2.500" fill="#2b1f19" /><g fill="#f2b54a" stroke="#d6962a" strokeWidth="2"><circle cx="50" cy="99" r="6" /><circle cx="93" cy="102" r="6" /><circle cx="122" cy="100" r="6" /><circle cx="134" cy="84" r="6" /></g>
  </>,
  vlk: <>
    <rect width="170" height="112" fill="#56708a" /><path d="M0 92Q85 80 170 92V112H0Z" fill="#4f6b52" /><path d="M52 100Q50 76 85 74T118 100Z" fill="#8b9cb0" /><path d="M54 18L72 32H98L116 18L118 54Q112 72 96 76L85 90L74 76Q58 72 52 54Z" fill="#8b9cb0" /><path d="M58 26L68 34L58 44ZM112 26L102 34L112 44Z" fill="#5a6b7f" /><path d="M66 60Q78 58 85 66Q92 58 104 60Q100 74 92 78L85 88L78 78Q70 74 66 60Z" fill="#e6e4dc" /><g fill="#2b1f19"><circle cx="73" cy="50" r="3" /><circle cx="97" cy="50" r="3" /><ellipse cx="85" cy="79" rx="5" ry="4" /></g>
  </>,
  stika: <>
    <rect width="170" height="112" fill="#a9cdc6" /><path d="M0 60Q21 52 42 60T85 60T128 60T170 60V112H0Z" fill="#40788b" /><path d="M28 78Q60 56 104 66Q124 70 138 82Q122 92 100 94Q60 100 28 78Z" fill="#8fae5d" /><path d="M36 78L14 62Q20 78 14 96Z" fill="#6d8a45" /><path d="M66 66Q74 54 86 63Z" fill="#6d8a45" /><g fill="#cfd89b"><circle cx="58" cy="76" r="3" /><circle cx="72" cy="82" r="3" /><circle cx="84" cy="74" r="3" /><circle cx="94" cy="84" r="3" /></g><circle cx="114" cy="76" r="4" fill="#fff7e8" /><circle cx="115" cy="76" r="2" fill="#2b1f19" /><path d="M122 84h15" stroke="#2b1f19" strokeWidth="2" /><path d="M85 40L89 28L93 40L105 44L93 48L89 60L85 48L73 44Z" fill="#f6d98a" />
  </>,
  bochnik: <>
    <rect width="170" height="112" fill="#e8cfa2" /><rect y="86" width="170" height="26" fill="#8a5b3c" /><ellipse cx="85" cy="68" rx="50" ry="30" fill="#b8763e" /><path d="M38 62Q50 40 85 40T132 62Q110 50 85 50T38 62Z" fill="#cf9150" /><g stroke="#f3dcae" strokeWidth="5" strokeLinecap="round"><path d="M64 56l8 16M83 54l8 16M102 56l8 16" /></g><g fill="#f2b54a" stroke="#d6962a" strokeWidth="2"><circle cx="46" cy="98" r="7" /><circle cx="60" cy="102" r="7" /><circle cx="118" cy="100" r="7" /></g>
  </>,
  klas: <>
    <rect width="170" height="112" fill="#a9cbd8" /><path d="M0 84Q85 72 170 84V112H0Z" fill="#d9a94a" /><g transform="translate(52 40) scale(1)"><path d="M0 66V10" stroke="#a87a2c" strokeWidth="4" /><g fill="#f2c45c"><ellipse cy="-4" rx="5" ry="9" /><ellipse cx="-8" cy="8" rx="5" ry="9" transform="rotate(-25 -8 8)" /><ellipse cx="8" cy="8" rx="5" ry="9" transform="rotate(25 8 8)" /><ellipse cx="-8" cy="24" rx="5" ry="9" transform="rotate(-25 -8 24)" /><ellipse cx="8" cy="24" rx="5" ry="9" transform="rotate(25 8 24)" /></g></g><g transform="translate(118 44) scale(0.95)"><path d="M0 66V10" stroke="#a87a2c" strokeWidth="4" /><g fill="#f2c45c"><ellipse cy="-4" rx="5" ry="9" /><ellipse cx="-8" cy="8" rx="5" ry="9" transform="rotate(-25 -8 8)" /><ellipse cx="8" cy="8" rx="5" ry="9" transform="rotate(25 8 8)" /><ellipse cx="-8" cy="24" rx="5" ry="9" transform="rotate(-25 -8 24)" /><ellipse cx="8" cy="24" rx="5" ry="9" transform="rotate(25 8 24)" /></g></g><g transform="translate(85 26) scale(1.25)"><path d="M0 66V10" stroke="#a87a2c" strokeWidth="4" /><g fill="#f2c45c"><ellipse cy="-4" rx="5" ry="9" /><ellipse cx="-8" cy="8" rx="5" ry="9" transform="rotate(-25 -8 8)" /><ellipse cx="8" cy="8" rx="5" ry="9" transform="rotate(25 8 8)" /><ellipse cx="-8" cy="24" rx="5" ry="9" transform="rotate(-25 -8 24)" /><ellipse cx="8" cy="24" rx="5" ry="9" transform="rotate(25 8 24)" /></g></g>
  </>,
  kotel: <>
    <rect width="170" height="112" fill="#5b3b3f" /><rect y="96" width="170" height="16" fill="#3b2a2c" /><path d="M56 100Q50 84 62 76Q66 86 74 74Q80 84 86 70Q94 84 100 74Q104 86 112 78Q120 88 114 100Z" fill="#d9692b" /><path d="M68 100Q66 90 76 84Q84 92 90 82Q102 90 100 100Z" fill="#f2b54a" /><path d="M46 42H124Q126 84 85 84T46 42Z" fill="#2f3440" /><rect x="40" y="36" width="90" height="10" rx="5" fill="#4a5563" /><g fill="none" stroke="#c9b8b0" strokeWidth="4" strokeLinecap="round"><path d="M66 28q-6-6 0-12M85 26q-6-7 0-14M104 28q-6-6 0-12" /></g>
  </>,
  clunek: <>
    <rect width="170" height="112" fill="#b9d3df" /><path d="M0 72Q21 64 42 72T85 72T128 72T170 72V112H0Z" fill="#5d97a8" /><path d="M66 74Q66 52 80 52T94 74Z" fill="#c23f2c" /><circle cx="80" cy="40" r="13" fill="#f3cfa8" /><path d="M67 38Q68 25 80 25T93 38Q82 34 67 38Z" fill="#c98f3c" /><circle cx="76" cy="42" r="2" fill="#2b1f19" /><circle cx="85" cy="42" r="2" fill="#2b1f19" /><path d="M92 58L124 98" stroke="#f2b54a" strokeWidth="5" strokeLinecap="round" /><path d="M118 90L132 98L126 108Z" fill="#f2b54a" /><path d="M32 70H134Q126 94 104 94H58Q38 94 32 70Z" fill="#dfe6ec" /><path d="M36 78H130" stroke="#a9b8c8" strokeWidth="3" />
  </>,
  rybicka: <>
    <rect width="170" height="112" fill="#a9cdc6" /><path d="M0 34Q21 26 42 34T85 34T128 34T170 34V112H0Z" fill="#5d97a8" /><path d="M112 68L138 48Q132 68 138 88Z" fill="#d9692b" /><ellipse cx="82" cy="68" rx="38" ry="24" fill="#f2b54a" /><path d="M74 45Q90 30 104 50Z" fill="#d9692b" /><path d="M84 62q10 8 0 16" fill="none" stroke="#d6962a" strokeWidth="4" strokeLinecap="round" /><circle cx="62" cy="62" r="4" fill="#2b1f19" /><path d="M50 74q8 9 18 3" fill="none" stroke="#2b1f19" strokeWidth="3" strokeLinecap="round" /><g fill="#d3e6ea"><circle cx="34" cy="56" r="4" /><circle cx="28" cy="44" r="3" /></g>
  </>,
  kladivo: <>
    <rect width="170" height="112" fill="#6d5a5a" /><rect y="96" width="170" height="16" fill="#3f3333" /><path d="M42 62H128Q124 74 104 76L108 96H64L68 76Q48 74 42 62Z" fill="#3a4350" /><path d="M40 58H128V66H46Z" fill="#5a6675" /><g transform="rotate(-28 92 38)"><rect x="66" y="35" width="66" height="7" rx="3" fill="#a87a4c" /><rect x="52" y="24" width="22" height="30" rx="3" fill="#8b9cb0" /></g><g stroke="#f2b54a" strokeWidth="3" strokeLinecap="round"><path d="M48 50l-9-7M42 58l-11 0M56 44l-4-10" /></g>
  </>,
  lipka: <>
    <rect width="170" height="112" fill="#e8d9a8" /><path d="M0 94Q85 82 170 94V112H0Z" fill="#7fa36a" /><path d="M78 100Q82 78 78 60H94Q90 78 94 100Z" fill="#7d5a40" /><g fill="#6d9a55"><circle cx="85" cy="32" r="24" /><circle cx="62" cy="48" r="20" /><circle cx="108" cy="48" r="20" /><circle cx="85" cy="54" r="20" /></g><g fill="#f6e08a"><circle cx="62" cy="38" r="3" /><circle cx="78" cy="22" r="3" /><circle cx="100" cy="28" r="3" /><circle cx="114" cy="50" r="3" /><circle cx="56" cy="56" r="3" /></g><g fill="#2b1f19"><circle cx="77" cy="46" r="3" /><circle cx="93" cy="46" r="3" /></g><path d="M78 56q7 6 14 0" fill="none" stroke="#2b1f19" strokeWidth="2.500" strokeLinecap="round" />
  </>,
  kun: <>
    <rect width="170" height="112" fill="#d9a08a" /><path d="M0 94Q85 82 170 94V112H0Z" fill="#8a6a4a" /><path d="M60 104Q58 74 78 62L58 70Q46 70 46 60L70 32L76 14L84 26Q114 30 118 66Q120 88 122 104Z" fill="#8a4f33" /><path d="M84 26Q104 24 116 42Q128 58 124 84Q112 62 100 54Q90 40 84 26Z" fill="#3b2a20" /><circle cx="72" cy="42" r="3" fill="#2b1f19" /><circle cx="52" cy="60" r="2" fill="#2b1f19" /><path d="M66 38L80 64M50 54L62 70" stroke="#f2b54a" strokeWidth="4" strokeLinecap="round" /><path d="M36 52q-10-4-14 4M36 62q-9 0-12 8" fill="none" stroke="#fff7e8" strokeWidth="4" strokeLinecap="round" />
  </>,
  luk: <>
    <rect width="170" height="112" fill="#7a8f7a" /><path d="M0 92Q85 80 170 92V112H0Z" fill="#4f6b52" /><path d="M66 12Q122 56 66 100" fill="none" stroke="#8a5b3c" strokeWidth="7" strokeLinecap="round" /><path d="M66 12L50 56L66 100" fill="none" stroke="#fff7e8" strokeWidth="2" /><path d="M50 56H124" stroke="#e3c39a" strokeWidth="5" /><path d="M120 46L140 56L120 66Z" fill="#dfe6ec" /><path d="M50 56L40 48H54L62 56L54 64H40Z" fill="#c23f2c" />
  </>,
  snehurka: <>
    <rect width="170" height="112" fill="#8fb0c8" /><path d="M0 92Q85 80 170 92V112H0Z" fill="#f4efe4" /><path d="M50 102Q58 66 85 66T120 102Z" fill="#dcebf3" /><circle cx="85" cy="48" r="22" fill="#fff7f0" /><path d="M62 52Q58 22 85 22T108 52Q102 40 85 36Q68 40 62 52Z" fill="#c9824a" /><path d="M63 50Q56 70 62 84M107 50Q114 70 108 84" fill="none" stroke="#c9824a" strokeWidth="7" strokeLinecap="round" /><g fill="#40788b"><circle cx="77" cy="50" r="3" /><circle cx="93" cy="50" r="3" /></g><path d="M80 59q5 3 10 0" fill="none" stroke="#b5756a" strokeWidth="2" strokeLinecap="round" /><g fill="#fff"><circle cx="24" cy="24" r="4" /><circle cx="40" cy="60" r="3" /><circle cx="132" cy="58" r="4" /><circle cx="16" cy="72" r="3" /><circle cx="148" cy="78" r="3" /></g>
  </>,
  zabka: <>
    <rect width="170" height="112" fill="#cfd89b" /><path d="M0 84Q85 72 170 84V112H0Z" fill="#5d97a8" /><ellipse cx="85" cy="94" rx="52" ry="12" fill="#4f8468" /><ellipse cx="85" cy="74" rx="36" ry="24" fill="#7fae4e" /><circle cx="66" cy="48" r="13" fill="#7fae4e" /><circle cx="104" cy="48" r="13" fill="#7fae4e" /><g fill="#fff7e8"><circle cx="66" cy="47" r="8" /><circle cx="104" cy="47" r="8" /></g><g fill="#2b1f19"><circle cx="67" cy="48" r="4" /><circle cx="103" cy="48" r="4" /></g><path d="M64 72Q85 88 106 72" fill="none" stroke="#3f6b2e" strokeWidth="3" strokeLinecap="round" /><path d="M70 34L73 14L80 24L85 10L90 24L97 14L100 34Z" fill="#f2b54a" />
  </>,
  jablon: <>
    <rect width="170" height="112" fill="#a9cbd8" /><path d="M0 94Q85 82 170 94V112H0Z" fill="#7fa36a" /><path d="M76 102Q82 80 74 62L84 68L96 60Q90 80 96 102Z" fill="#6d4a35" /><g fill="#5f8f55"><circle cx="58" cy="50" r="21" /><circle cx="85" cy="34" r="25" /><circle cx="112" cy="50" r="21" /><circle cx="85" cy="54" r="18" /></g><g fill="#f2b54a"><circle cx="56" cy="54" r="7" /><circle cx="76" cy="34" r="7" /><circle cx="100" cy="30" r="7" /><circle cx="114" cy="54" r="7" /><circle cx="86" cy="58" r="7" /></g><g fill="#5d97a8"><ellipse cx="44" cy="102" rx="15" ry="5" /><ellipse cx="126" cy="102" rx="15" ry="5" fill="#40536b" /></g>
  </>,
  hrozen: <>
    <rect width="170" height="112" fill="#e8cfa2" /><path d="M85 34Q82 20 92 10" fill="none" stroke="#6d4a35" strokeWidth="5" strokeLinecap="round" /><path d="M84 28Q58 6 40 26Q46 32 42 42Q62 48 84 28Z" fill="#5f8f55" /><g fill="#7b3f61"><circle cx="64" cy="46" r="11" /><circle cx="85" cy="44" r="11" /><circle cx="106" cy="46" r="11" /><circle cx="74" cy="62" r="11" /><circle cx="96" cy="62" r="11" /><circle cx="85" cy="78" r="11" /><circle cx="85" cy="95" r="10" /></g><g fill="#b07a98"><circle cx="61" cy="43" r="3" /><circle cx="82" cy="41" r="3" /><circle cx="103" cy="43" r="3" /><circle cx="71" cy="59" r="3" /><circle cx="93" cy="59" r="3" /><circle cx="82" cy="75" r="3" /></g>
  </>,
  had: <>
    <rect width="170" height="112" fill="#b4c79a" /><path d="M0 92Q85 80 170 92V112H0Z" fill="#7fa36a" /><path d="M50 96H112Q128 94 122 82T92 74H72Q56 72 60 60T84 48" fill="none" stroke="#4f8468" strokeWidth="13" strokeLinecap="round" /><ellipse cx="86" cy="44" rx="17" ry="13" fill="#4f8468" /><circle cx="90" cy="41" r="3" fill="#2b1f19" /><path d="M102 48h10l5-4M112 48l5 4" fill="none" stroke="#c23f2c" strokeWidth="2.500" strokeLinecap="round" /><path d="M72 32L70 14L78 22L85 10L92 22L100 14L98 32Z" fill="#f2b54a" /><path d="M20 84H44Q43 100 32 100T20 84Z" fill="#fff7e8" />
  </>,
}
export function Obrazek({ jmeno }: { jmeno: string }) {
  return <svg className="obrazek" viewBox="0 0 170 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{OBRAZKY[jmeno]}</svg>
}

/** Odkud vodorovně vyříznout čtverec, aby byl na samolepce vidět hrdina. Bez záznamu se bere střed. */
const VYREZ: Record<string, number> = { snecek: 4, klubicko: 8, drak: 4, slepicka: 14, orisek: 12, knoflik: 48, jehnatko: 38, vlacek: 24, kacatko: 24 }
export function Samolepka({ jmeno }: { jmeno: string }) {
  return <span className="samolepka"><svg className="obrazek" viewBox={`${VYREZ[jmeno] ?? 29} 0 112 112`} aria-hidden="true">{OBRAZKY[jmeno]}</svg></span>
}
