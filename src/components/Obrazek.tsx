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
  hrnecek: <>
    <rect width="170" height="112" fill="#e9c98c" /><path d="M0 88H170V112H0Z" fill="#a5672f" /><path d="M44 92q-16-1-12-12q8-8 18-4L54 50q-4-16 12-18q6-14 20-10q14-6 20 8q16 2 10 20l4 26q14-4 20 6q2 12-14 10Z" fill="#fbf0d2" /><path d="M56 50H114Q120 90 104 96H66Q50 90 56 50Z" fill="#40688f" /><path d="M114 58q20-2 16 14q-4 12-18 10" fill="none" stroke="#40688f" strokeWidth="6" /><path d="M54 50q8 14 14 2q6 20 14 2q8 12 14 0q8 12 20-2Z" fill="#fbf0d2" /><circle cx="76" cy="72" r="2.5" fill="#2b1f19" /><circle cx="94" cy="72" r="2.5" fill="#2b1f19" /><path d="M78 80q7 7 14 0" fill="none" stroke="#2b1f19" strokeWidth="2.500" strokeLinecap="round" />
  </>,
  liska: <>
    <rect width="170" height="112" fill="#f0d9a8" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#7d9a58" /><path d="M26 30l-15 34h30Z" fill="#4f7a45" /><path d="M26 48l-19 36h38Z" fill="#5f8a4f" /><path d="M150 26l-15 34h30Z" fill="#4f7a45" /><path d="M150 44l-19 36h38Z" fill="#5f8a4f" /><path d="M110 92q34 2 30-28q-16 0-24 14Z" fill="#c9652f" /><path d="M140 64q4 10-4 18q-4-6-6-12Z" fill="#fbf4e4" /><path d="M62 96q0-34 24-34t28 34Z" fill="#c9652f" /><path d="M54 22l14 14h34l14-14q6 24-6 36q-10 14-25 20q-15-6-25-20q-12-12-6-36Z" fill="#c9652f" /><path d="M58 50q14 4 27 22q13-18 27-22q-6 20-27 28q-21-8-27-28Z" fill="#fbf4e4" /><circle cx="74" cy="48" r="3" fill="#2b1f19" /><circle cx="96" cy="48" r="3" fill="#2b1f19" /><circle cx="85" cy="74" r="4" fill="#2b1f19" />
  </>,
  karkulka: <>
    <rect width="170" height="112" fill="#cfe0c0" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#86a86c" /><path d="M24 24l-15 34h30Z" fill="#4f7a45" /><path d="M24 42l-19 36h38Z" fill="#5f8a4f" /><path d="M148 28l-15 34h30Z" fill="#4f7a45" /><path d="M148 46l-19 36h38Z" fill="#5f8a4f" /><path d="M60 100q2-38 25-38t25 38Z" fill="#c23f2c" /><path d="M85 12Q112 18 110 48Q108 68 85 68T60 48Q58 18 85 12Z" fill="#c23f2c" /><circle cx="85" cy="46" r="18" fill="#f3cfa8" /><path d="M68 42q6-16 17-14q12-2 17 14q-10-2-17-9q-7 7-17 9Z" fill="#e0a33c" /><circle cx="78" cy="48" r="2.5" fill="#2b1f19" /><circle cx="92" cy="48" r="2.5" fill="#2b1f19" /><path d="M80 55q5 5 10 0" fill="none" stroke="#2b1f19" strokeWidth="2" strokeLinecap="round" /><path d="M108 88h26l-4 16h-18Z" fill="#a5672f" /><path d="M111 88q10-20 20 0" fill="none" stroke="#7a4a26" strokeWidth="3" />
  </>,
  kohoutek: <>
    <rect width="170" height="112" fill="#a9cfe0" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#a9b65c" /><path d="M58 74Q30 78 30 48Q44 52 50 60Q40 40 52 32Q64 46 70 62Z" fill="#40688f" /><path d="M54 66Q72 64 82 36H104Q108 92 78 94Q56 94 54 66Z" fill="#b5532a" /><path d="M76 52Q74 24 94 24T110 46Q106 62 92 62T76 52Z" fill="#f2b54a" /><path d="M80 26q0-12 8-8q4-10 10-2q8-4 8 8q-12-4-26 2Z" fill="#c23f2c" /><path d="M110 38l14 5l-14 6Z" fill="#d99a2b" /><path d="M106 50q8 8 0 14q-8-6 0-14Z" fill="#c23f2c" /><circle cx="100" cy="38" r="2.5" fill="#2b1f19" /><path d="M74 93v10M86 93v10" stroke="#d99a2b" strokeWidth="4" strokeLinecap="round" /><path d="M62 72q12 12 24 0" fill="none" stroke="#7a3a1e" strokeWidth="4" strokeLinecap="round" /><ellipse cx="128" cy="98" rx="5" ry="4" fill="#f2b54a" />
  </>,
  pernik: <>
    <rect width="170" height="112" fill="#9fb8c9" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#7d9a58" /><path d="M18 34l-15 34h30Z" fill="#4f7a45" /><path d="M18 52l-19 36h38Z" fill="#5f8a4f" /><path d="M154 30l-15 34h30Z" fill="#4f7a45" /><path d="M154 48l-19 36h38Z" fill="#5f8a4f" /><path d="M52 54H118V98H52Z" fill="#a5672f" /><path d="M85 14L130 58H40Z" fill="#7a4a26" /><path d="M85 14L130 58H40Z" fill="none" stroke="#fbf4e4" strokeWidth="4" strokeLinejoin="round" strokeDasharray="1 8" strokeLinecap="round" /><path d="M76 98V76q9-12 18 0V98Z" fill="#5d3820" stroke="#fbf4e4" strokeWidth="2.500" /><g fill="#c23f2c" stroke="#fbf4e4" strokeWidth="2"><path d="M85 52q-12-8-7-14q4-4 7 1q3-5 7-1q5 6-7 14Z" /><circle cx="63" cy="72" r="6" /><circle cx="107" cy="72" r="6" /></g><circle cx="90" cy="88" r="1.700" fill="#f2b54a" />
  </>,
  repa: <>
    <rect width="170" height="112" fill="#a9cfe0" /><path d="M85 44Q52 40 42 10Q70 8 84 38Q78 14 88 4Q100 16 92 38Q104 10 130 14Q120 40 90 46Z" fill="#5f8a4f" /><path d="M85 42Q126 42 122 72Q116 96 88 108Q84 112 80 106Q52 96 48 70Q46 42 85 42Z" fill="#f2d27a" /><path d="M60 56q10-6 20-4M98 62q10 0 16 6M58 74q8 4 16 2" fill="none" stroke="#c99a3f" strokeWidth="2.500" strokeLinecap="round" /><path d="M0 84Q28 76 54 86Q86 96 116 86Q146 76 170 86V112H0Z" fill="#8a5b3c" /><circle cx="76" cy="64" r="2.5" fill="#2b1f19" /><circle cx="95" cy="64" r="2.5" fill="#2b1f19" /><path d="M78 72q7 7 14 0" fill="none" stroke="#2b1f19" strokeWidth="2.500" strokeLinecap="round" />
  </>,
  jelen: <>
    <rect width="170" height="112" fill="#e6cfa6" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#86a86c" /><path d="M20 30l-15 34h30Z" fill="#4f7a45" /><path d="M20 48l-19 36h38Z" fill="#5f8a4f" /><path d="M152 28l-15 34h30Z" fill="#4f7a45" /><path d="M152 46l-19 36h38Z" fill="#5f8a4f" /><path d="M70 36Q48 30 50 6M56 24Q44 22 40 12M100 36Q122 30 120 6M114 24Q126 22 130 12" fill="none" stroke="#e0a52c" strokeWidth="5" strokeLinecap="round" /><path d="M62 112Q62 78 85 78T108 112Z" fill="#8a5b3c" /><path d="M66 40L46 36Q48 50 64 50ZM104 40L124 36Q122 50 106 50Z" fill="#8a5b3c" /><path d="M64 44Q66 30 85 30T106 44Q106 62 98 78Q92 90 85 90T72 78Q64 62 64 44Z" fill="#a5714a" /><ellipse cx="85" cy="80" rx="10" ry="8" fill="#e8d6b4" /><ellipse cx="85" cy="76" rx="5" ry="3.500" fill="#2b1f19" /><circle cx="75" cy="54" r="3" fill="#2b1f19" /><circle cx="95" cy="54" r="3" fill="#2b1f19" />
  </>,
  koblizek: <>
    <rect width="170" height="112" fill="#a9cfe0" /><path d="M0 74Q60 50 170 88V112H0Z" fill="#86a86c" /><path d="M0 100Q70 74 170 104V112H0Z" fill="#e6cfa6" /><circle cx="85" cy="58" r="32" fill="#d08a3e" /><path d="M54 52Q85 68 116 52Q117 64 114 70Q85 84 56 70Q53 62 54 52Z" fill="#f2d9a0" /><path d="M66 34q8-6 16-6" fill="none" stroke="#f0bb72" strokeWidth="4" strokeLinecap="round" /><circle cx="75" cy="50" r="3" fill="#2b1f19" /><circle cx="96" cy="50" r="3" fill="#2b1f19" /><path d="M76 62q10 9 20 0" fill="none" stroke="#2b1f19" strokeWidth="2.500" strokeLinecap="round" /><path d="M34 46h12M28 58h16M34 70h12" stroke="#fbf4e4" strokeWidth="3" strokeLinecap="round" />
  </>,
  svetylko: <>
    <rect width="170" height="112" fill="#2f4058" /><circle cx="136" cy="22" r="10" fill="#f7eccb" /><path d="M0 86Q85 74 170 88V112H0Z" fill="#31503f" /><g opacity=".75"><path d="M28 24l-15 34h30Z" fill="#4f7a45" /><path d="M28 42l-19 36h38Z" fill="#5f8a4f" /><path d="M148 38l-15 34h30Z" fill="#4f7a45" /><path d="M148 56l-19 36h38Z" fill="#5f8a4f" /></g><path d="M58 56H114V94H58Z" fill="#7a4a26" /><path d="M86 26L124 60H48Z" fill="#a5452e" /><path d="M76 64H98V82H76Z" fill="#f7d26a" /><path d="M87 64V82M76 73H98" stroke="#7a4a26" strokeWidth="2.500" /><path d="M76 84L54 112H122L98 84Z" fill="#f7d26a" opacity=".3" /><path d="M100 30V20h8v17Z" fill="#8a5b3c" /><g fill="#f7eccb"><circle cx="56" cy="14" r="1.700" /><circle cx="98" cy="10" r="1.700" /><circle cx="74" cy="20" r="1.400" /></g>
  </>,
  kuzlatko: <>
    <rect width="170" height="112" fill="#f0d9a8" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#86a86c" /><path d="M62 112Q62 76 85 76T108 112Z" fill="#fbf4e4" /><path d="M72 30Q66 14 56 12Q58 26 66 36ZM98 30Q104 14 114 12Q112 26 104 36Z" fill="#a98b63" /><path d="M64 42Q44 38 38 52Q54 60 66 50ZM106 42Q126 38 132 52Q116 60 104 50Z" fill="#efe0c8" /><path d="M62 44Q64 26 85 26T108 44Q108 62 99 76Q92 84 85 84T71 76Q62 62 62 44Z" fill="#fbf4e4" /><path d="M79 70h12l-6 6Z" fill="#d98a80" /><path d="M85 76v4" stroke="#2b1f19" strokeWidth="2" /><circle cx="75" cy="52" r="3" fill="#2b1f19" /><circle cx="95" cy="52" r="3" fill="#2b1f19" /><path d="M74 92h22" stroke="#c23f2c" strokeWidth="6" strokeLinecap="round" /><circle cx="85" cy="98" r="6" fill="#e0a52c" />
  </>,
  palecek: <>
    <rect width="170" height="112" fill="#a9cfe0" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#a9b65c" /><path d="M50 60H120L112 98H58Z" fill="#c08a4a" /><path d="M54 70H117M56 81H115" stroke="#8a5b3c" strokeWidth="3" /><path d="M54 60Q85 14 116 60" fill="none" stroke="#8a5b3c" strokeWidth="5" /><path d="M72 62q0-16 13-16t13 16Z" fill="#40688f" /><circle cx="85" cy="40" r="11" fill="#f3cfa8" /><path d="M72 37Q74 20 90 22Q98 26 98 37Z" fill="#5f8a4f" /><path d="M94 26q8-10 12-8q0 8-9 14Z" fill="#c23f2c" /><circle cx="81" cy="42" r="1.8" fill="#2b1f19" /><circle cx="90" cy="42" r="1.8" fill="#2b1f19" /><path d="M82 46q3 3 6 0" fill="none" stroke="#2b1f19" strokeWidth="1.700" strokeLinecap="round" /><path d="M48 60H122" stroke="#8a5b3c" strokeWidth="6" strokeLinecap="round" />
  </>,
  medved: <>
    <rect width="170" height="112" fill="#e9c98c" /><path d="M0 84Q85 72 170 86V112H0Z" fill="#7d9a58" /><path d="M52 112Q52 78 85 78T118 112Z" fill="#8a5b3c" /><circle cx="60" cy="28" r="12" fill="#8a5b3c" /><circle cx="110" cy="28" r="12" fill="#8a5b3c" /><circle cx="60" cy="28" r="6" fill="#d9a878" /><circle cx="110" cy="28" r="6" fill="#d9a878" /><circle cx="85" cy="50" r="33" fill="#8a5b3c" /><ellipse cx="85" cy="62" rx="15" ry="12" fill="#e8d6b4" /><ellipse cx="85" cy="56" rx="6" ry="4" fill="#2b1f19" /><circle cx="72" cy="44" r="3" fill="#2b1f19" /><circle cx="98" cy="44" r="3" fill="#2b1f19" /><path d="M79 65q6 5 12 0" fill="none" stroke="#2b1f19" strokeWidth="2" strokeLinecap="round" /><path d="M62 92H108Q106 110 85 110T62 92Z" fill="#40688f" /><path d="M62 92q23-10 46 0Z" fill="#fbf0d2" />
  </>,
  ovecky: <>
    <rect width="170" height="112" fill="#e8b98a" /><circle cx="130" cy="26" r="14" fill="#f7d26a" /><path d="M0 62Q50 40 100 58T170 54V112H0Z" fill="#7d9a58" /><path d="M0 92Q85 80 170 94V112H0Z" fill="#5f93ab" /><path d="M8 84Q85 62 162 84" fill="none" stroke="#8a5b3c" strokeWidth="7" strokeLinecap="round" /><g transform="translate(84 54)"><path d="M-7 8v11M7 8v11" stroke="#4c3b33" strokeWidth="4" strokeLinecap="round" /><g fill="#fbf4e4"><circle cx="-9" cy="0" r="10" /><circle cx="2" cy="-5" r="11" /><circle cx="11" cy="2" r="10" /><circle cx="0" cy="5" r="10" /></g><ellipse cx="-18" cy="-4" rx="7" ry="9" fill="#4c3b33" /><circle cx="-20" cy="-6" r="1.700" fill="#fbf4e4" /></g><g transform="translate(128 60)"><path d="M-7 8v11M7 8v11" stroke="#4c3b33" strokeWidth="4" strokeLinecap="round" /><g fill="#fbf4e4"><circle cx="-9" cy="0" r="10" /><circle cx="2" cy="-5" r="11" /><circle cx="11" cy="2" r="10" /><circle cx="0" cy="5" r="10" /></g><ellipse cx="-18" cy="-4" rx="7" ry="9" fill="#4c3b33" /><circle cx="-20" cy="-6" r="1.700" fill="#fbf4e4" /></g><g transform="translate(44 60)"><path d="M-7 8v11M7 8v11" stroke="#4c3b33" strokeWidth="4" strokeLinecap="round" /><g fill="#fbf4e4"><circle cx="-9" cy="0" r="10" /><circle cx="2" cy="-5" r="11" /><circle cx="11" cy="2" r="10" /><circle cx="0" cy="5" r="10" /></g><ellipse cx="-18" cy="-4" rx="7" ry="9" fill="#4c3b33" /><circle cx="-20" cy="-6" r="1.700" fill="#fbf4e4" /></g>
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
