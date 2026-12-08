import type { Metadata } from "next";
import Link from "next/link";
import ThanksRedirect from "@/components/ThanksRedirect";

export const metadata: Metadata = {
  title: "Zahlung erfolgreich",
  robots: { index: false },
};

export default function DankePage() {
  return (
    <section className="section" style={{ paddingTop: 64, paddingBottom: 110 }}>
      <div className="wrap">
        <div className="panel" style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", padding: "44px 32px" }}>
          <span className="pill pill--lime">Zahlung erfolgreich</span>
          <h1 className="display" style={{ fontSize: "clamp(30px, 4vw, 46px)", margin: "18px 0 12px" }}>
            Danke – dein Platz ist sicher.
          </h1>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, margin: "0 auto 10px", maxWidth: 540 }}>
            Deine Bezahlung hat geklappt. Die Rechnung schickt dir Stripe direkt per E-Mail.
          </p>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, margin: "0 auto 22px", maxWidth: 540 }}>
            Ich freu mich auf dich bei der Class – sehen wir uns!
          </p>
          <p className="hint" style={{ marginBottom: 22 }}>
            Teil bei den DNA-Classes (DNA Club, DNA Art House): Denk daran, die 5 € pro Einlass bar
            mitzubringen.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/kurse" className="btn btn--lime">
              Zurück zu den Kursen
            </Link>
            <Link href="/konto" className="btn btn--ghost">
              Mein Konto
            </Link>
          </div>
          <ThanksRedirect />
        </div>
      </div>
    </section>
  );
}
