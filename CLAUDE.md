# Pohádky: poznámky pro další práci

Česká PWA s původními pohádkami, které čte nahlas dospělý, hlavně večer na iPhonu z plochy. React + TypeScript + Vite, bez backendu, sledování a přihlášení. S uživatelem i v aplikaci česky.

Web: https://patasvatas1.github.io/pohadky/ (repozitář je veřejný, nepatří sem nic osobního)

## Co zbývá, v tomto pořadí
1. Pohádky č. 12–20 pro 2–3 roky. Ty mají přednost.
2. Vlastní pohádky: přidání, úprava, smazání s potvrzením. Zahrnout je i do zálohy, večerního čtení a odměn.
3. Pohádky pro 4–5 let a 6–8 let.
4. Závěrečná korektura všech pohádek a kontrola, zda si nejsou moc podobné.
5. README v češtině: spuštění, přidání pohádky, nasazení, instalace na iPhone.

Možná vylepšení, zatím neschválená: uspávací pohádky, které jdou číst dokola, a připnutí nejoblíbenější pohádky do každého večera.

## Psaní pohádek
- Seznam a stav: `docs/seznam-pohadek.md`. Název, téma a děj brát odtud. Psát po 5 a hotové hned označit `[x]`.
- Soubor `src/content/pohadky/NN-nazev-bez-diakritiky.md`, hlavička `nazev, anotace, vek, tema, ikona`, části začínají `## `. Vzor: `06-snecek-jde-na-jahodu.md`.
- Rozsah slov: 2–3 roky 650–900, 4–5 let 900–1300, 6–8 let 1300–1950. Držet se spíš u spodní hranice, čte se jich víc za večer. První verze vycházejí kratší, chybějící délku doplnit novou příhodou, ne vatou.
- Pro nejmenší: krátké věty, opakovaný refrén, citoslovce k zapojení dítěte, 3 části, nic děsivého, klidný konec s malou pointou.
- Neopakovat jména, úvody, závěry ani zápletky. Žádné známé postavy.
- České uvozovky „…“, jen prostý text (bez kurzívy a tučného).
- Každá pohádka má vlastní SVG v `src/components/Obrazek.tsx` (plátno 170 × 112, klíč = `ikona`, zápis `  klic: <>`). Hlavní postavu nedávat vpravo nahoru, je tam srdíčko. Výřez pro samolepku se ladí v `VYREZ`.

## Převzaté pohádky
Erbenovy pohádky z PDF v aplikaci byly a uživatel je nechal smazat, přišly mu divné. Znovu je nepřidávat, psát vlastní.

## Soukromé pohádky za heslem
- Aplikace začíná obrazovkou s heslem. Pohádky z knížky (jen text, bez ilustrací) jsou na webu jen zašifrované v `kniha.json`, klíč se odvodí z hesla v telefonu. Viz `src/lib/kniha.ts`.
- Zašifrovaný soubor je `public/kniha.json`. Uživatel jeho uložení do repozitáře výslovně schválil. Vytváří ho `scripts/zasifruj-knihu.ts` ze složky s Markdownem.
- Nikdy do repozitáře, sestavení ani do issue nedávat nezašifrovaný text knížky, její strany ani heslo. Repozitář i web jsou veřejné.
- Heslo musí být dlouhé a náhodné, šifrovaný soubor si může stáhnout kdokoli. Ostatní pohádky v repozitáři šifrované nejsou.

## Příkazy a nasazení
- `npm install`, `npm run dev`, `npm run kontrola` (slova, metadata, ilustrace), `npm run build`.
- Push do `main` spustí kontrolu, sestavení a nasazení na GitHub Pages. Pak ověřit stav běhu a živý web. V Nastavení aplikace je vidět verze (čas sestavení).
- Uživatel chce změny rovnou v `main`.

## Na co pozor
- Zvuk na iPhonu: hraje přes `<audio>` s předem připraveným WAV, protože se zamčeným telefonem nejde spoléhat na časovač a hlasitost nejde měnit. Spouštět přímo z klepnutí. Viz `zvuky.ts` a `prehravac.ts`.
- Nahrávání hlasu vyžaduje `audioSession` typu `play-and-record`, přehrávání `playback`. Nedokončená nahrávka nesmí přepsat celou.
- IndexedDB je ve verzi 2. Při změně skladů zvýšit verzi a zachovat data. Nová nastavení doplnit do `VYCHOZI` a do kontroly v `zaloha.ts`.
- `useEffect(() => scrollTo(…))` bez složených závorek v novém Chrome shodí aplikaci.
- Service worker: `skipWaiting` a `clientsClaim` musí zůstat zapnuté. Aplikace se nepřepne na novou verzi během čtení nebo hraní. U psaní vlastní pohádky bude potřeba totéž (`aktualizace.ts`).
- Vzhled kontrolovat na šířce 375 px, ve dne i v noci. Odměny a animace držet klidné.

## Testování
Testy v prohlížeči zatím v repozitáři nejsou. Po větší změně ověřit v Playwrightu: hledání a filtry, uložení místa ve čtení, večerní pořadí, odměny, zvuky, nahrávání (Chromium s umělým mikrofonem), zálohu a obnovu, offline režim.

Na skutečném iPhonu zatím nepotvrzeno: nahrávání, přehrávání se zamčeným telefonem, nezhasínání displeje.
