import Image from "next/image";
import Link from "next/link";
import ClassCard from "@/components/ClassCard";
import VideoEmbed from "@/components/VideoEmbed";
import VideoReel from "@/components/VideoReel";
import AddToCart from "@/components/AddToCart";
import { classes, schedule, testimonials } from "@/lib/catalog";
import { seatsLeft } from "@/lib/queries";
import { euro, site } from "@/lib/site";

const battles = [
  { place: "1. Platz", event: "World Harddance Championship", detail: "Kattowitz, 2019 · Semi Pro Division" },
  { place: "3. Platz", event: "United Dance Beat", detail: "Online, 2020" },
  { place: "1. Platz", event: "World Shuffle Community Europe", detail: "Online, 2022" },
  { place: "1. Platz", event: "World Shuffle Community – World Championship", detail: "Online, 2022" },
  { place: "1. Platz", event: "United Dance Beat", detail: "Online, 2022" },
  { place: "Top 32", event: "The Showcase League", detail: "Barcelona, 2023" },
  { place: "Top 8", event: "Summer Shuffle Cup", detail: "Warschau, 2024" },
  { place: "Top 8", event: "Summer Shuffle Cup", detail: "Warschau, 2025" },
  { place: "Top 8", event: "Summer Shuffle Cup", detail: "Warschau, 2026" },
];

const marqueeWords = [
  "Shuffle Dance",
  "Berlin",
  "Tickets & Bundles",
  "Kleine Gruppen",
  "Echte Beats",
  "Dein Flow",
];

type Search = { zahlung?: string };

export default async function HomePage({ searchParams }: { searchParams: Promise<Search> }) {
  const seats = await seatsLeft();
  const { zahlung } = await searchParams;

  return (
    <>
      {zahlung === "ok" && (
        <section className="section section--tight" style={{ paddingTop: 26, paddingBottom: 0 }}>
          <div className="wrap">
            <div className="alert alert--success" role="status" style={{ fontSize: 15.5 }}>
              <strong>Zahlung erfolgreich – danke!</strong> Dein Platz ist sicher, die Rechnung kommt von
              Stripe per E-Mail. Ich freu mich auf dich bei der Class.
            </div>
          </div>
        </section>
      )}

      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <span className="badge">
              <span className="badge__dot" aria-hidden="true" />
              Classes & Tickets in Berlin
            </span>

            <h1 className="hero__title">
              Shuffle District
              <br />
              Berlin<span className="dot">.</span>
            </h1>

            <p className="lead">
              Shuffle Dance lernen, wo du wirklich weiterkommst: kleine Gruppen in Berlin und
              ehrliches Feedback. Von den ersten Schritten bis zur eigenen Combo.
            </p>

            <div className="hero__actions">
              <Link href="/kurse" className="btn btn--lime">
                Kurse ansehen
              </Link>
              <Link href="/guest-workshops" className="btn btn--ghost">
                Guest Workshops
              </Link>
            </div>

            <ul className="hero__facts">
              <li>
                <strong>13+</strong>
                <span>Jahre Erfahrung</span>
              </li>
              <li>
                <strong>30+</strong>
                <span>Projekte &amp; Shows</span>
              </li>
              <li>
                <strong>15</strong>
                <span>max. pro Gruppe</span>
              </li>
            </ul>
          </div>

          <div className="hero__media">
            <span className="hero__tag">Shuffle · Berlin</span>
            <Image
              src="/images/portrait-lotus.jpg"
              alt={`${site.teacher}, Shuffle-Dance-Trainer aus Berlin`}
              width={880}
              height={1184}
              priority
              sizes="(max-width: 1000px) 90vw, 44vw"
            />
            <span className="sticker">
              Alle Level
              <small>vom ersten Schritt bis zur Combo</small>
            </span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <span key={copy}>
              {marqueeWords.map((word) => (
                <span key={`${copy}-${word}`} style={{ display: "inline" }}>
                  {word}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Warum Shuffle District</span>
              <h2 className="display">
                Tanzen lernen,
                <br />
                das bleibt.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: "42ch" }}>
              Kein Kurs, in dem du nur mitläufst. Du verstehst jeden Schritt, bekommst Feedback
              und nimmst etwas mit, das du überall tanzen kannst.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature">
              <span className="feature__num">01</span>
              <h3>Schritt für Schritt</h3>
              <p>
                Jeder Move wird zerlegt, bis er sitzt – erst langsam, dann im Takt. Niemand bleibt
                zurück, niemand wird abgehängt.
              </p>
            </article>
            <article className="feature">
              <span className="feature__num">02</span>
              <h3>Kleine Gruppen</h3>
              <p>
                Kleine Gruppen mit festen Plätzen – so bekommst du echte Korrekturen statt nur
                zuzuschauen, und aus der Gruppe wird schnell eine Community.
              </p>
            </article>
            <article className="feature">
              <span className="feature__num">03</span>
              <h3>Mitten in Berlin</h3>
              <p>
                Im DNA Club und im DNA Art House: kurze Wege, fester Termin und eine
                Gruppe, die jede Woche zusammenwächst.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="kurse">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Kurse in Berlin</span>
              <h2 className="display">Dein Termin, jede Woche.</h2>
              <p className="lead">
                Freitags Beginner im DNA Club, jeden zweiten Mittwoch im DNA Art House, sonntags
                die begrenzte Session: Alle Termine, Studios und Uhrzeiten stehen im Plan.
              </p>
            </div>
            <Link href="/kurse" className="link-arrow">
              Alle Kurse &amp; Termine →
            </Link>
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
                <Link href="/kurse#tickets" className="link-arrow">
                  Alle Termine & Tickets →
                </Link>
              </article>
            ))}
          </div>

          <p className="hint" style={{ marginTop: 22 }}>
            Jeden Monat erscheint ein neuer Plan, wann und wo ich unterrichte – hier auf der Seite
            und über Instagram. Änderungen bleiben so immer aktuell.
          </p>

          <div className="section-head" style={{ marginTop: 56 }} id="tickets">
            <div>
              <span className="eyebrow">Tickets</span>
              <h2 className="display">Dein Ticket für jede Class.</h2>
              <p className="lead">
                Single Ticket, Monatsticket oder Paket: Du entscheidest, wie oft du kommst, buchst
                direkt online – und siehst deine Tickets danach in deinem Profil.
              </p>
            </div>
          </div>

          <div className="class-grid">
            {classes.map((danceClass) => (
              <ClassCard key={danceClass.id} danceClass={danceClass} seats={seats[danceClass.id]} />
            ))}
          </div>
        </div>
      </section>


      <section className="section section--dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Reinschauen</span>
              <h2 className="display">Erst sehen, dann tanzen.</h2>
            </div>
            <p className="lead" style={{ maxWidth: "40ch" }}>
              Ein Kurs, tausend Fragen: Wie läuft eine Stunde ab? Wie schnell lerne ich den
              Running Man? Schau dir an, was dich erwartet.
            </p>
          </div>

          <VideoReel
            clips={[
              {
                videoId: "vNnso6DyEWk",
                title: "Choreo in Tallinn",
                note: "Opening-Choreografie beim Workshop",
                poster: "/images/hero-stage.jpg",
              },
              {
                videoId: "ZqJMSg1na8M",
                title: "Let the beat control your body",
                note: "Eigene Choreo – Showcase",
                poster: "/images/class-bench.jpg",
              },
              {
                videoId: "0hK4COTiVbA",
                title: "Goodbye past & Hello new life",
                note: "Performance & Judge Demo",
                poster: "https://i.ytimg.com/vi/0hK4COTiVbA/hqdefault.jpg",
              },
            ]}
          />
          <p className="muted" style={{ marginTop: 18, fontSize: 13.5 }}>
            Alle Videos laufen über YouTube und erst, wenn du auf Play drückst. Du willst ein Video
            in der App oder auf YouTube ansehen?{" "}
            <a href={site.youtube} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
              Hier geht’s zu meinem YouTube-Kanal
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section section--paper" id="ueber-mich">
        <div className="wrap split">
          <div className="split__media">
            <Image
              src="/images/portrait-lotus.jpg"
              alt={`Portrait von ${site.teacher}`}
              width={1000}
              height={1250}
              sizes="(max-width: 1000px) 90vw, 40vw"
            />
          </div>
          <div>
            <span className="eyebrow">Über mich</span>
            <h2 className="display">
              Hi, ich bin
              <br />
              {site.teacher}.
            </h2>
            <p className="lead">
              Ich bin Marcel aka. Lotus – Tänzer, Lehrer und die Seele hinter Shuffle District
              Berlin. 2013, bei einer Veranstaltung in Hannover, sah ich Menschen, die Shuffle
              tanzen. Ich war fasziniert und so begeistert, dass ich zu ihnen ging, mir ein paar
              Moves zeigen ließ und zu Hause sofort zu üben begann. Drei Monate später besuchte ich
              mein erstes Shuffle Meetup, bei dem wirklich viele Menschen waren, die diesen Tanz
              genauso liebten wie ich.
            </p>

            <div className="about-story">
              <p>
                Seitdem ist Shuffle nicht mehr aus meinem Leben wegzudenken. Vor allem verbindet es
                mich mit Menschen. Gerade in unserer Community ist der Austausch sehr groß. Das
                Schöne am Shuffle ist, dass man seinen eigenen Style finden, seine eigenen Moves
                kreieren oder auch Moves aus anderen Tanzstilen einbauen kann.
              </p>
              <p>
                Seit über zweieinhalb Jahren unterrichte ich Shuffle mit Fokus darauf, dass jeder
                seinen eigenen Style findet – in Choreos, Freestyle Classes, regulären Classes oder
                auch Workshops, die Tanz und Emotionen verbinden. Mein Ziel ist immer dasselbe:
                Menschen dabei zu helfen, ihre Verbindung zur Musik zu spüren und ihren eigenen Flow
                zu entdecken.
              </p>
              <p>
                <strong>Was in meinem Unterricht alles vorkommt?</strong> Alles – von den Basics wie
                Running Man und T-Step über verschiedene andere Moves bis hin zu Choreos, um die
                Moves zu trainieren. Außerdem gibt es Classes, um die Technik zu verbessern:
                Freestyle Classes, Private Classes und regulären Unterricht.
              </p>
              <p>
                Ich durfte bisher in Deutschland, der Schweiz, den Niederlanden, Finnland und
                Estland unterrichten – in Klassen für alle Levels und Altersgruppen, sowohl vor Ort
                als auch online über Discord oder Google Meet. Jede dieser Erfahrungen zeigt mir:
                Shuffle ist nicht nur Bewegung, es ist ein Gefühl, das verbindet.
              </p>
            </div>

            <h3 className="about-sub">Battles &amp; Platzierungen</h3>
            <p className="about-note">
              Im Laufe der Jahre durfte ich an vielen Battles teilnehmen und sowohl offline als auch
              online einige besondere Momente erleben:
            </p>
            <ul className="battle-list">
              {battles.map((battle) => (
                <li key={`${battle.event}-${battle.detail}`}>
                  <strong>{battle.place}</strong>
                  <span>
                    {battle.event}
                    <small>{battle.detail}</small>
                  </span>
                </li>
              ))}
            </ul>
            <p className="about-note">
              Doch was mir am meisten bedeutet, sind nicht die Titel, sondern die Menschen und
              Momente, die der Tanz geschaffen hat.
            </p>

            <h3 className="about-sub">Community &amp; Events</h3>
            <ul className="check-list">
              <li>Leiter der internationalen Community Rhythm Revolution</li>
              <li>Mit meinem Team organisiere ich regelmäßig Events in Berlin und anderen Städten</li>
              <li>Ich arbeite an einem eBook über Shuffle &amp; Cutting Shapes</li>
              <li>
                Das eBook hält die Geschichte, die Musik und die Entwicklung dieser Kultur fest
              </li>
            </ul>

            <div className="about-quote">
              Mein Ziel ist immer dasselbe: Menschen dabei zu helfen, ihre Verbindung zur Musik zu
              spüren und ihren eigenen Flow zu entdecken.
            </div>

            <div className="stat-row">
              <div className="stat">
                <strong>9</strong>
                <span>Battles &amp; Platzierungen</span>
              </div>
              <div className="stat">
                <strong>15</strong>
                <span>Plätze pro Gruppe</span>
              </div>
              <div className="stat">
                <strong>15</strong>
                <span>max. sonntags im Studio</span>
              </div>
            </div>

            <div style={{ marginTop: 30 }}>
              <Link href="/kontakt" className="btn">
                Frag mich was
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Aus der Community</span>
              <h2 className="display">Was andere sagen.</h2>
            </div>
            <Link href="/feedback" className="link-arrow">
              Eigenes Feedback geben →
            </Link>
          </div>

          <div className="quote-grid">
            {testimonials.map((quote) => (
              <blockquote className="quote" key={quote.name}>
                <span className="stars" aria-label={`${quote.rating} von 5 Sternen`}>
                  {"★".repeat(quote.rating)}
                </span>
                <p>„{quote.message}“</p>
                <footer>
                  {quote.name} ·{" "}
                  {classes.find((c) => c.id === quote.classId)?.title ?? "Shuffle District"}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <h2>
              Packen wir&apos;s
              <br />
              zusammen an.
              <br />
              Deine Ziele warten!
            </h2>
            <p>
              Für die Kontaktaufnahme: Schreib mir einfach eine E-Mail – ich lese alles selbst.
            </p>
            <a href={`mailto:${site.email}`} className="cta-band__mail">
              {site.email}
            </a>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/kontakt" className="btn">
              Kontakt aufnehmen
            </Link>
            <Link href="/feedback" className="btn btn--ghost">
              Feedback geben
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
