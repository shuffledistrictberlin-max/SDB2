import { euro, weekdays } from "@/lib/site";
import type { DanceClass } from "@/lib/types";
import AddToCart from "./AddToCart";

const scopeOf = (danceClass: DanceClass) =>
  danceClass.sessions
    ? `${danceClass.sessions} ${danceClass.sessions === 1 ? "Class" : "Classes"}`
    : danceClass.validity
      ? danceClass.validity
      : danceClass.weeks && danceClass.weeks > 1
        ? `${danceClass.weeks} Wochen`
        : danceClass.durationMin
          ? `${danceClass.durationMin} Min`
          : "Class-Paket";

export default function ClassCard({ danceClass, seats }: { danceClass: DanceClass; seats?: number }) {
  const limited = typeof seats === "number" && typeof danceClass.capacity === "number";
  const soldOut = limited && seats <= 0;
  const priceNote = danceClass.validity
    ? "pro Monat"
    : danceClass.sessions === 1
      ? "pro Class"
      : "einmalig";
  const when = danceClass.weekday
    ? `${weekdays[danceClass.weekday - 1]} · ${danceClass.startTime}`
    : danceClass.tag ?? "Flexibel";

  return (
    <article className="class-card">
      <div className="class-card__top">
        <span className="pill pill--lime">{danceClass.level}</span>
        <span className="class-card__when">{when}</span>
      </div>

      <h3>{danceClass.title}</h3>
      <p className="class-card__blurb">{danceClass.blurb}</p>

      <ul className="class-card__meta">
        <li>
          <span>Umfang</span>
          <strong>{scopeOf(danceClass)}</strong>
        </li>
        <li>
          <span>Trainer</span>
          <strong>{danceClass.teacher}</strong>
        </li>
        {limited && (
          <li>
            <span>Plätze</span>
            <strong>{soldOut ? "Ausgebucht" : `Noch ${seats} frei`}</strong>
          </li>
        )}
      </ul>

      <div className="class-card__foot">
        <div className="price">
          {euro(danceClass.priceCents)}
          <small>{priceNote}</small>
        </div>
        {soldOut ? (
          <span className="seats" data-full="true">
            <i /> Ausgebucht
          </span>
        ) : (
          <AddToCart
            small
            item={{
              kind: "class",
              id: danceClass.id,
              title: danceClass.title,
              meta: scopeOf(danceClass),
              priceCents: danceClass.priceCents,
            }}
            label="Buchen"
          />
        )}
      </div>
    </article>
  );
}
