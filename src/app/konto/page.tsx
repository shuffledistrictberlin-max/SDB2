import type { Metadata } from "next";
import Link from "next/link";
import AuthForms from "@/components/AuthForms";
import { logoutAction } from "@/app/actions";
import { getCurrentUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { classes, getClass, schedule } from "@/lib/catalog";
import { euro, longDate, shortDate, weekdays } from "@/lib/site";
import type { DanceClass } from "@/lib/types";

export const metadata: Metadata = {
  title: "Mein Konto",
  robots: { index: false },
};

type Search = { next?: string; modus?: string; order?: string; neu?: string; fehler?: string; error?: string };

const authErrors: Record<string, string> = {
  Configuration: "Die Anmeldung ist auf dem Server noch nicht eingerichtet.",
  AccessDenied: "Die Anmeldung wurde abgebrochen oder nicht erlaubt.",
  Verification: "Der Anmelde-Link ist abgelaufen. Bitte versuche es noch einmal.",
  OAuthCallbackError: "Der Anbieter hat die Anmeldung nicht bestätigt. Bitte versuche es noch einmal.",
  OAuthAccountNotLinked: "Diese E-Mail ist schon mit einer anderen Anmeldung verknüpft.",
  "kein-profil": "Es kam kein Name und keine E-Mail zurück. Bitte probiere es noch einmal.",
};

const paymentLabels: Record<string, string> = {
  ueberweisung: "Überweisung",
  "vor-ort": "Bar vor Ort",
  karte: "Karte im Studio",
  stripe: "Stripe (Karte)",
};

const bookingWhen = (danceClass: DanceClass) => {
  if (danceClass.weekday) {
    return `${weekdays[danceClass.weekday - 1]}, ${danceClass.startTime} Uhr${
      danceClass.durationMin ? ` · ${danceClass.durationMin} Min` : ""
    }`;
  }
  if (danceClass.sessions) {
    return `${danceClass.sessions} ${danceClass.sessions === 1 ? "Class" : "Classes"}`;
  }
  return danceClass.validity ?? "Class-Paket";
};

const bookingScope = (danceClass: DanceClass, startDate: string) => {
  if (!danceClass.weekday) return `Gültig ab ${longDate(startDate)}`;
  return danceClass.weeks && danceClass.weeks > 1
    ? `${danceClass.weeks} Termine ab ${longDate(startDate)}`
    : `Termin am ${longDate(startDate)}`;
};

const dayMonth = (iso: string) => {
  const date = new Date(`${iso}T12:00:00`);
  return {
    day: new Intl.DateTimeFormat("de-DE", { day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("de-DE", { month: "short" })
      .format(date)
      .replace(".", "")
      .toUpperCase(),
  };
};

export default async function KontoPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const sp = { ...params, fehler: params.fehler ?? params.error };
  const user = await getCurrentUser();

  if (!user) {
    return (
      <section className="section">
        <div className="wrap">
          <div className="page-head" style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Mein Konto
            </span>
            <h1>Deine Kurse, deine Termine.</h1>
            <p className="lead" style={{ margin: "0 auto 34px" }}>
              Melde dich an, um deine gebuchten Kurse und Termine zu sehen. Noch kein Konto? In
              30 Sekunden erstellt.
            </p>
          </div>
          {sp.fehler && authErrors[sp.fehler] && (
            <p className="alert alert--error" style={{ maxWidth: 520, margin: "0 auto 22px" }}>
              {authErrors[sp.fehler]}
            </p>
          )}
          <AuthForms
            next={sp.next ?? "/konto"}
            initialMode={sp.modus === "registrieren" ? "register" : "login"}
          />
        </div>
      </section>
    );
  }

  const db = await readDb();
  const bookings = db.bookings
    .filter((b) => b.userId === user.id)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const orders = db.orders
    .filter((o) => o.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const confirmed = sp.order ? orders.find((o) => o.number === sp.order) : undefined;
  const confirmedDna = confirmed
    ? confirmed.items.some(
        (item) =>
          item.kind === "class" &&
          Boolean(item.surchargeCents || getClass(item.id)?.surchargeCents),
      )
    : false;
  const firstName = user.name.split(" ")[0];

  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap">
        {confirmed && (
          <div className="alert alert--success" style={{ marginBottom: 26, fontSize: 15.5 }}>
            <strong>Buchung bestätigt – {confirmed.number}.</strong> Deine Termine stehen unten in
            deinem Profil.
            {confirmed.paymentMethod === "ueberweisung"
              ? " Die Bankdaten schicke ich dir per E-Mail."
              : " Bezahlung beim ersten Termin."}
          </div>
        )}

        {confirmedDna && (
          <div className="alert" role="status" style={{ marginBottom: 26, fontSize: 15.5 }}>
            <strong>Hey, denk daran:</strong> Bring bitte die <strong>5 €</strong> für den DNA
            (DNA Club / DNA Art House) <strong>bar</strong> mit – pro Einlass. Die zahlst du direkt
            beim DNA vor Ort, nicht an Shuffle District Berlin. Online buchst du nur den
            Ticketpreis.
          </div>
        )}

        <div className="account-head">
          <div>
            <span className="eyebrow">Mein Konto</span>
            <h1>Hey, {firstName}.</h1>
            <p className="muted" style={{ margin: "10px 0 0" }}>
              {user.email}
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/kurse" className="btn btn--sm">
              Kurs buchen
            </Link>
            <form action={logoutAction}>
              <button className="icon-btn" type="submit">
                Abmelden
              </button>
            </form>
          </div>
        </div>

        <div className="account-grid">
          <div className="panel">
            <h2>Meine Kurse in Berlin</h2>
            {bookings.length === 0 ? (
              <div className="empty" style={{ padding: 26 }}>
                <p className="muted" style={{ marginBottom: 14 }}>
                  Du hast noch kein Ticket gebucht.
                </p>
                <Link href="/kurse" className="btn btn--sm">
                  Tickets ansehen
                </Link>
              </div>
            ) : (
              bookings.map((booking) => {
                const danceClass = getClass(booking.classId);
                const slot = danceClass ? undefined : schedule.find((s) => s.title === booking.classId);
                if (!danceClass && !slot) return null;
                const { day, month } = dayMonth(booking.startDate);
                return (
                  <article className="booking" key={booking.id}>
                    <div className="booking__date">
                      <strong>{day}</strong>
                      <span>{month}</span>
                    </div>
                    <div>
                      <h3>{danceClass ? danceClass.title : slot!.title}</h3>
                      <p>{danceClass ? bookingWhen(danceClass) : `${slot!.repeat} · ${slot!.time}`}</p>
                      <p>
                        {danceClass
                          ? bookingScope(danceClass, booking.startDate)
                          : `${slot!.location} · ${slot!.address}`}
                      </p>
                      {slot?.feeCents ? (
                        <p className="muted" style={{ fontSize: 13.5 }}>
                          + {euro(slot.feeCents)} bar vor Ort beim DNA
                        </p>
                      ) : null}
                    </div>
                    <span className="pill pill--lime">
                      {danceClass ? danceClass.level : "DNA-Class"}
                    </span>
                  </article>
                );
              })
            )}
            {bookings.length > 0 && (
              <p className="hint" style={{ marginTop: 18 }}>
                Deine Termine sind auch in der Bestellbestätigung per E-Mail zusammengefasst.
              </p>
            )}
          </div>

          <div className="panel">
            <h2>Meine Bestellungen</h2>
            {orders.length === 0 ? (
              <p className="muted" style={{ margin: 0 }}>
                Noch keine Buchung. Deine Bestellungen findest du hier, sobald du gebucht hast.
              </p>
            ) : (
              orders.map((order) => (
                <div key={order.id} style={{ padding: "14px 0", borderTop: "1px solid var(--line)" }}>
                  <div className="order-line" style={{ borderTop: 0, paddingTop: 0 }}>
                    <strong>{order.number}</strong>
                    <span className="muted">{shortDate(order.createdAt.slice(0, 10))}</span>
                  </div>
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.kind}-${item.id}`}
                      style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}
                    >
                      <span className="muted">{item.title}</span>
                      <span>{euro(item.priceCents)}</span>
                    </div>
                  ))}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: 8,
                      fontSize: 13.5,
                    }}
                  >
                    <span className="muted">{paymentLabels[order.paymentMethod]}</span>
                    <strong>{euro(order.totalCents)}</strong>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="panel" style={{ background: "var(--ink)", color: "var(--cream)" }}>
            <h2>Wie war dein Training?</h2>
            <p style={{ color: "#000", fontSize: 15 }}>
              Dein Feedback entscheidet, was im nächsten Kurs besser wird – und ob ein Move noch
              eine Extra-Erklärung braucht.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
              <Link href="/feedback" className="btn btn--lime btn--sm">
                Feedback geben
              </Link>
              <Link
                href="/kontakt"
                className="btn btn--ghost btn--sm"
                style={{ color: "var(--cream)", borderColor: "#000" }}
              >
                Nachricht schreiben
              </Link>
            </div>
            <ul className="check-list" style={{ marginTop: 22 }}>
              <li>Fragen zu einzelnen Schritten</li>
              <li>Wunschtermine &amp; Workshops</li>
              <li>Video-Feedback zu deiner Combo</li>
            </ul>
          </div>
        </div>

        <p className="hint" style={{ marginTop: 26 }}>
          Du möchtest einen Kurs umbuchen? Schreib mir kurz über das{" "}
          <Link href="/kontakt" style={{ textDecoration: "underline" }}>
            Kontaktformular
          </Link>{" "}
          – bis 7 Tage vor dem ersten Termin ist das kostenlos.
        </p>
      </div>
    </section>
  );
}
