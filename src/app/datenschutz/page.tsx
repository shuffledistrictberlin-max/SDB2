import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false },
};

export default function DatenschutzPage() {
  return (
    <section className="section">
      <div className="wrap legal">
        <div className="crumbs" style={{ marginBottom: 18 }}>
          <Link href="/">Start</Link>
          <span>/</span>
          <span>Datenschutz</span>
        </div>
        <h1 style={{ fontSize: "clamp(2.6rem, 6vw, 4rem)", marginBottom: 24 }}>Datenschutz</h1>

        <p>
          Ich freue mich, dass du auf meiner Seite bist. Der Schutz deiner persönlichen Daten ist
          mir wichtig. Nachfolgend informiere ich dich darüber, welche Daten beim Besuch dieser
          Website und bei einer Buchung verarbeitet werden.
        </p>

        <h2>1. Verantwortliche Stelle</h2>
        <p>
          {site.ownerName}, {site.name}
          <br />
          {site.street}, {site.postalCode} {site.city}
          <br />
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>

        <h2>Zuständige Aufsichtsbehörde</h2>
        <p>
          {site.authority.name}
          <br />
          {site.authority.street}
          <br />
          Telefon: {site.authority.phone}
          <br />
          E-Mail: <a href={`mailto:${site.authority.email}`}>{site.authority.email}</a>
          <br />
          <a href={site.authority.url} target="_blank" rel="noreferrer">
            {site.authority.url}
          </a>
        </p>

        <h2>2. Konto und Buchungen</h2>
        <p>
          Für eine Buchung legst du ein Konto an. Dabei speichere ich deinen Namen, deine
          E-Mail-Adresse und ein mit einem Salt gehashtes Passwort. Zusätzlich werden deine
          Buchungen (Kurs, Termin, Bestellnummer) gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. b DSGVO (Vertragserfüllung).
        </p>

        <h2>3. Kontakt- und Feedbackformular</h2>
        <p>
          Wenn du mir über das Kontaktformular schreibst oder Feedback gibst, speichere ich Name,
          E-Mail-Adresse, gewählten Kurs, Bewertung und Nachricht, um deine Anfrage zu bearbeiten
          und die Kurse zu verbessern (Art. 6 Abs. 1 lit. b und f DSGVO). Die Daten werden nicht
          veröffentlicht und nicht an Dritte weitergegeben.
        </p>

        <h2>4. Cookies</h2>
        <p>
          Diese Website setzt ein technisch notwendiges Cookie („sd_session“), damit du angemeldet
          bleibst. Es enthält eine signierte Sitzungskennung, ist HTTP-only und läuft nach 30 Tagen
          ab. Tracking-, Analyse- oder Werbe-Cookies werden nicht eingesetzt.
        </p>

        <h2>5. Warenkorb</h2>
        <p>
          Dein Warenkorb wird lokal in deinem Browser (localStorage) gespeichert, damit er beim
          nächsten Besuch noch da ist. Diese Daten verlassen dein Gerät nicht, bis du eine Buchung
          abschickst.
        </p>

        <h2>6. Videos</h2>
        <p>
          Eingebettete Videos werden über YouTube geladen und erst gestartet, wenn du auf Play
          drückst. Ab diesem Zeitpunkt gelten die Datenschutzbestimmungen von Google/YouTube.
        </p>

        <h2>7. Hosting</h2>
        <p>
          Die Website wird bei einem Dienstleister innerhalb der EU gehostet. Server-Logfiles
          (IP-Adresse, Zeitpunkt, abgerufene Datei) werden zur Sicherstellung des Betriebs und der
          Sicherheit für kurze Zeit verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).
        </p>

        <h2>8. Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch. Eine erteilte Einwilligung kannst du jederzeit
          widerrufen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren –
          zuständig ist die oben genannte Behörde.
        </p>

        <h2>9. Speicherdauer</h2>
        <p>
          Ich speichere personenbezogene Daten nur so lange, wie es für die genannten Zwecke
          erforderlich ist oder gesetzliche Aufbewahrungsfristen (z. B. für Rechnungen) bestehen.
          Du kannst die Löschung deines Kontos jederzeit per E-Mail an {site.email} verlangen.
        </p>

      </div>
    </section>
  );
}
