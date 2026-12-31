import { Ikona } from './Ikona.tsx'
import { Panel } from './Panel.tsx'

export function KrokyInstalace() {
  return (
    <>
      <ol className="kroky">
        <li><Ikona jmeno="kniha" /><span>Otevřete tuto stránku v <b>Safari</b>.</span></li>
        <li><Ikona jmeno="sdilet" /><span>Klepněte na <b>Sdílet</b>. V novějším iOS může být schované pod tlačítkem <b>•••</b>.</span></li>
        <li><Ikona jmeno="pridat" /><span>Zvolte <b>Přidat na plochu</b> a potvrďte <b>Přidat</b>.</span></li>
      </ol>
      <p className="pozn">Vlastní pohádky přidávejte až v aplikaci z plochy. Safari a aplikace z plochy mají oddělenou paměť, takže co uložíte tady, tam neuvidíte. Totéž platí pro oblíbené a rozečtená místa.</p>
    </>
  )
}
export function Navod({ zavri }: { zavri: () => void }) {
  return (
    <Panel nadpis="Dejte si HyňoLand na plochu" zavri={zavri}>
      <KrokyInstalace />
      <button className="hlavni" onClick={zavri}>Rozumím</button>
    </Panel>
  )
}
