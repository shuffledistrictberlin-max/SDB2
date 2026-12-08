import type { Metadata } from "next";
import Link from "next/link";
import FeedbackForm from "@/components/FeedbackForm";
import { getCurrentUser } from "@/lib/auth";
import { classes } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Feedback geben",
  description:
    "Wie war dein Shuffle-Training? Gib Lotus direktes Feedback zu Kursen und Workshops.",
};

export default async function FeedbackPage() {
  const user = await getCurrentUser();

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Start</Link>
            <span>/</span>
            <span>Feedback</span>
          </div>
          <h1>Wie war's?</h1>
          <p className="lead">
            Ehrliches Feedback ist das Beste, was ein Kurs bekommen kann. Sag mir, was funktioniert
            hat, was gefehlt hat und was du dir beim nächsten Mal wünschst.
          </p>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0, paddingBottom: 96 }}>
        <div className="wrap">
          <div className="cart-layout">
            <FeedbackForm
              classes={classes.map((c) => ({ id: c.id, title: c.title }))}
              defaultName={user?.name ?? ""}
              defaultEmail={user?.email ?? ""}
            />

            <aside style={{ display: "grid", gap: 18 }}>
              <div className="panel panel--dark">
                <span className="eyebrow">Warum das hilft</span>
                <h2 style={{ fontSize: 24 }}>Dein Feedback landet direkt bei mir.</h2>
                <p style={{ color: "#000", fontSize: 14.5 }}>
                  Kein automatischer Fragebogen, keine Auswertung durch Dritte. Ich lese jede
                  Rückmeldung selbst und baue sie in die nächsten Stunden ein.
                </p>
                <ul className="check-list">
                  <li>Welche Moves mehr Erklärung brauchen</li>
                  <li>Ob Tempo und Aufbau passen</li>
                  <li>Wünsche für Songs, Zeiten und Orte</li>
                  <li>Ideen für Workshops</li>
                </ul>
              </div>

              <div className="panel">
                <h2 style={{ fontSize: 20 }}>Lieber persönlich?</h2>
                <p className="muted" style={{ fontSize: 14.5 }}>
                  Du kannst mir auch direkt schreiben – oder nach dem Kurs einfach kurz bleiben.
                </p>
                <Link href="/kontakt" className="btn btn--sm">
                  Zum Kontaktformular
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
