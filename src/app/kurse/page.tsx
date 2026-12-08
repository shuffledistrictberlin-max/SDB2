import type { Metadata } from "next";
import Link from "next/link";
import AddToCart from "@/components/AddToCart";
import ClassCard from "@/components/ClassCard";
import { classes, schedule } from "@/lib/catalog";
import { seatsLeft } from "@/lib/queries";
import { euro } from "@/lib/site";

export const metadata: Metadata = {
  title: "Classes & Tickets",
  description:
    "Shuffle Dance in Berlin: Single Ticket, 4er Ticket, 15er Ticket, Private Class und Bundles. Alle Preise im Überblick – direkt online buchen.",
};

export default async function KursePage() {
  const seats = await seatsLeft();

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Start</Link>
            <span>/</span>
            <span>Kurse</span>
          </div>
          <h1>Classes &amp; Tickets</h1>
          <p className="lead">
            Ein Ticket, deine Class, dein Tempo: Du entscheidest, ob du einmal reinschnupperst,
            vier Classes im Monat nimmst oder direkt ein Paket buchst. Wo die Classes stattfinden,
            steht im Plan weiter unten.
          </p>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Wo ich unterrichte</span>
              <h2 className="display">Der Plan.</h2>
            </div>
            <p className="lead" style={{ maxWidth: "38ch" }}>
              Jeden Monat kommt ein neuer Plan raus. Hier siehst du, wann ich wo unterrichte.
            </p>
          </div>

          <div className="schedule-grid">
            {schedule.map((slot) => (
              <article className="schedule-card" key={slot.title}>
                <div className="schedule-card__head">
                  <span className="schedule-card__day">{slot.repeat}</span>
                  <span className="schedule-card__time">{slot.time}</span>
                </div>
                <h3>{slot.title}</h3>
                <p className="schedule-card__place">
                  <strong>{slot.location}</strong>
                  <span>{slot.address}</span>
                </p>
                <p className="schedule-card__note">{slot.note}</p>
                {slot.feeCents ? (
                  <p className="schedule-card__surcharge">
                    {euro(1200)} Termin + {euro(slot.feeCents)} Zuzahlung vor Ort beim DNA
                  </p>
                ) : null}
                {slot.surcharge && (
                  <AddToCart
                    small
                    item={{
                      kind: "class",
                      id: slot.title,
                      title: slot.title,
                      meta: `${slot.repeat} · ${slot.location}`,
                      priceCents: 1200,
                      surchargeCents: slot.feeCents,
                      listingId: "single-ticket",
                    }}
                    label="Termin buchen"
                  />
                )}
                {slot.capacity && (
                  <p className="schedule-card__capacity">max. {slot.capacity} Plätze pro Session</p>
                )}
                {slot.dates && (
                  <div className="schedule-card__dates">
                    <span className="muted">{slot.datesLabel}</span>
                    <div>
                      {slot.dates.map((date) => (
                        <span className="date-chip" key={date}>
                          {date}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          <h2
            id="tickets"
            className="display"
            style={{ margin: "54px 0 22px", fontSize: "clamp(26px, 3vw, 38px)", scrollMarginTop: 100 }}
          >
            Tickets
          </h2>
          <div className="class-grid">
            {classes.map((danceClass) => (
              <ClassCard key={danceClass.id} danceClass={danceClass} seats={seats[danceClass.id]} />
            ))}
          </div>

          <p className="hint" style={{ marginTop: 22 }}>
            Alle Preise inkl. MwSt. Die 5 € Zuzahlung steht im Zeitplan bei den Classes im DNA
            Club und im DNA Art House. Bei ausgebuchten Kursen schreib mir gern – ich führe eine
            Warteliste.
          </p>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">So läuft es ab</span>
              <h2 className="display">Buchen, bestätigen, loslegen.</h2>
            </div>
            <p className="lead" style={{ maxWidth: "40ch" }}>
              Kein Papierkram, keine Anrufe. Deine Buchung und deine Termine liegen in einem
              Konto.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature">
              <span className="feature__num">1</span>
              <h3>Ticket auswählen</h3>
              <p>Such dir das passende Ticket und lege es in den Warenkorb.</p>
            </article>
            <article className="feature">
              <span className="feature__num">2</span>
              <h3>Konto &amp; Bezahlung</h3>
              <p>
                Du legst ein Konto an, wählst Überweisung, Barzahlung oder Karte im Studio und
                buchst verbindlich.
              </p>
            </article>
            <article className="feature">
              <span className="feature__num">3</span>
              <h3>Termine im Profil</h3>
              <p>
                Wann, wo, welcher Kurs: alles steht in deinem Profil – inklusive Adresse und
                Startdatum.
              </p>
            </article>
          </div>

          <div style={{ marginTop: 40 }}>
            <Link href="/kontakt" className="link-arrow">
              Noch Fragen? Schreib mir →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
