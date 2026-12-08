import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guestWorkshops } from "@/lib/guest-workshops";

export const metadata: Metadata = {
  title: "Guest Workshops",
  description:
    "Gast-Workshops bei Shuffle District Berlin: Tänzerinnen und Tänzer von außerhalb geben ihre Workshops in Berlin. Hier siehst du, wer dabei ist.",
};

export default function GuestWorkshopsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Start</Link>
            <span>/</span>
            <span>Guest Workshops</span>
          </div>
          <h1>Guest Workshops</h1>
          <p className="lead">
            Für die Guest Workshops hole ich Tänzerinnen und Tänzer von außerhalb nach Berlin, die
            ihre Workshops bei uns geben. Hier siehst du, wer im Moment dabei ist.
          </p>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0, paddingBottom: 96 }}>
        <div className="wrap">
          {guestWorkshops.length === 0 ? (
            <div className="empty" style={{ maxWidth: 640, margin: "0 auto", padding: "48px 28px" }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                In Vorbereitung
              </span>
              <h2 className="display" style={{ fontSize: "clamp(26px, 3.6vw, 38px)", margin: "14px 0 16px" }}>
                Der nächste Gast steht noch nicht fest
              </h2>
              <p className="muted" style={{ marginBottom: 26 }}>
                Sobald ein Workshop mit einem Gast bestätigt ist, erscheint die Person hier mit
                Thema, Level und Anmeldung.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/kurse" className="btn btn--lime">
                  Kurse in Berlin
                </Link>
                <Link href="/kontakt" className="btn btn--ghost">
                  Kontakt
                </Link>
              </div>
            </div>
          ) : (
            <div className="guest-grid">
              {guestWorkshops.map((workshop) => (
                <article className="guest-card" key={workshop.slug}>
                  <span className="guest-card__label">{workshop.focus}</span>
                  <div className="guest-card__poster">
                    <Image
                      src={workshop.poster}
                      alt={`Poster: Workshops mit ${workshop.name}`}
                      width={1080}
                      height={1350}
                      sizes="(max-width: 900px) 90vw, 360px"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </div>
                  <h2>{workshop.name}</h2>
                  <p className="muted">
                    {workshop.dateLabel} · {workshop.time}
                  </p>
                  <p className="guest-card__meta">
                    {workshop.topic}
                    <br />
                    {workshop.address} · {workshop.level}
                  </p>
                  <Link href="/guest-workshops" className="link-arrow">
                    Infos &amp; Anmeldung →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
