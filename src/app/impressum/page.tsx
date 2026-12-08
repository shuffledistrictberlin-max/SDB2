import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <section className="section">
      <div className="wrap legal">
        <div className="crumbs" style={{ marginBottom: 18 }}>
          <Link href="/">Start</Link>
          <span>/</span>
          <span>Impressum</span>
        </div>
        <h1 style={{ fontSize: "clamp(2.6rem, 6vw, 4rem)", marginBottom: 24 }}>Impressum</h1>

        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          <strong>{site.name}</strong>
          <br />
          Inhaber: {site.ownerName}
          <br />
          {site.street}
          <br />
          {site.postalCode} {site.city}
          <br />
          Deutschland
        </p>

        <h2>Kontakt</h2>
        <p>
          {site.ownerName}
          <br />
          {site.street}, {site.postalCode} {site.city}
          <br />
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          {site.ownerName}
          <br />
          {site.street}, {site.postalCode} {site.city}
        </p>

        <h2>Streitschlichtung</h2>
        <p>
          Ich bin nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>

        <h2>Haftung für Inhalte</h2>
        <p>
          Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen
          Gesetzen verantwortlich. Ich bin jedoch nicht verpflichtet, übermittelte oder
          gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf
          eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
          Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
        </p>

        <h2>Haftung für Links</h2>
        <p>
          Mein Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
          Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
          oder Betreiber verantwortlich. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung
          nicht erkennbar.
        </p>

        <h2>Urheberrecht</h2>
        <p>
          Die durch mich erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
          Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung
          außerhalb der Grenzen des Urheberrechts bedürfen meiner schriftlichen Zustimmung.
        </p>

      </div>
    </section>
  );
}
