"use client";

import Link from "next/link";
import { useActionState } from "react";
import { checkoutAction } from "@/app/actions";
import { euro } from "@/lib/site";
import { DNA_REMINDER, stripeLinkFor } from "@/lib/catalog";
import { useCart } from "./CartProvider";

export default function CartView({ user }: { user: { name: string; email: string } | null }) {
  const { items, remove, ready } = useCart();
  const [state, formAction, pending] = useActionState(checkoutAction, null);
  /** Nur Kurse, die im DNA stattfinden, haben die 5 € Zuzahlung. */
  const surchargeCents = items.reduce(
    (sum, item) => sum + (item.kind === "class" ? (item.surchargeCents ?? 0) : 0),
    0,
  );
  const payNowCents = items.reduce((sum, i) => sum + i.priceCents, 0);
  /** Nur Tickets mit Stripe-Link können online bezahlt werden. */
  const stripeLinks = items
    .filter((i) => i.kind === "class")
    .flatMap((i) => [stripeLinkFor(i.listingId ?? i.id)])
    .filter(Boolean);
  const onlinePayable = stripeLinks.length > 0 && items.every((i) => i.kind === "class");
  const payToStripe = () => {
    window.localStorage.removeItem("sd_cart_v1");
    window.location.href = stripeLinks[0];
  };

  if (!ready) {
    return <p className="muted">Warenkorb wird geladen…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="empty">
        <h3>Noch nichts im Warenkorb</h3>
        <p className="muted">
          Such dir einen Termin oder ein Ticket aus. Du kannst jederzeit zurückkommen.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/kurse" className="btn">
            Kurse in Berlin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="cart-list">
        {items.map((item) => (
          <article className="cart-item" key={`${item.kind}-${item.id}`}>
            <div>
              <span className="cart-item__kind">Kurs in Berlin</span>
              <h3>{item.title}</h3>
              <p>{item.meta}</p>
            </div>
            <span className="cart-item__price">
              {euro(item.priceCents)}
              {item.surchargeCents ? (
                <small className="cart-item__surcharge">+ {euro(item.surchargeCents)} im DNA</small>
              ) : null}
            </span>
            <button
              type="button"
              className="cart-item__remove"
              onClick={() => remove(item.kind, item.id)}
            >
              Entfernen
            </button>
          </article>
        ))}

        <p className="hint">
          {surchargeCents > 0 && (
            <>
              Bei den DNA-Classes unten kommen <strong>5 € pro Einlass</strong> dazu.{" "}
            </>
          )}
          {DNA_REMINDER}
          {surchargeCents === 0 && (
            <>
              {" "}
              Nach der Buchung findest du alle Termine in deinem Profil.
            </>
          )}
        </p>
      </div>

      <aside className="summary">
        <h2>Deine Buchung</h2>
        {items.map((item) => (
          <div className="row" key={`sum-${item.kind}-${item.id}`}>
            <span>{item.title}</span>
            <span>{euro(item.priceCents)}</span>
          </div>
        ))}
        <div className="row row--total">
          <span>Jetzt online</span>
          <span>{euro(payNowCents)}</span>
        </div>
        {surchargeCents > 0 && (
          <div className="row row--surcharge">
            <span>5 € im DNA (bar vor Ort, direkt an den DNA)</span>
            <span>{euro(surchargeCents)}</span>
          </div>
        )}
        {surchargeCents > 0 && (
          <div className="row row--total">
            <span>Gesamt</span>
            <span>{euro(payNowCents + surchargeCents)}</span>
          </div>
        )}

        {user ? (
          <form action={formAction} className="form">
            <input
              type="hidden"
              name="items"
              value={JSON.stringify(items.map(({ kind, id }) => ({ kind, id })))}
            />
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                Bezahlung
              </legend>
              <div className="radio-group">
                {onlinePayable ? (
                  <label className="radio">
                    <input type="radio" name="payment" value="stripe" defaultChecked />
                    <span>
                      <b>Online bezahlen</b>
                      <small>Karte oder Sofortüberweisung bei Stripe – du wirst weitergeleitet.</small>
                    </span>
                  </label>
                ) : (
                  <>
                    <label className="radio">
                      <input type="radio" name="payment" value="ueberweisung" defaultChecked />
                      <span>
                        <b>Überweisung</b>
                        <small>Du bekommst die Bankdaten per E-Mail.</small>
                      </span>
                    </label>
                    <label className="radio">
                      <input type="radio" name="payment" value="vor-ort" />
                      <span>
                        <b>Bar vor Ort</b>
                        <small>Bezahlen beim ersten Termin.</small>
                      </span>
                    </label>
                    <label className="radio">
                      <input type="radio" name="payment" value="karte" />
                      <span>
                        <b>Karte im Studio</b>
                        <small>EC- oder Kreditkarte beim ersten Termin.</small>
                      </span>
                    </label>
                  </>
                )}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="note">Nachricht (optional)</label>
              <textarea
                id="note"
                name="note"
                className="textarea"
                placeholder="z. B. Vorkenntnisse, Verletzungen oder Fragen"
              />
            </div>

            {state?.error && <p className="alert alert--error">{state.error}</p>}

            {onlinePayable ? (
              <button type="button" onClick={payToStripe} className="btn btn--lime btn--block">
                Weiter zu Stripe
              </button>
            ) : (
              <button className="btn btn--lime btn--block" disabled={pending}>
                {pending ? "Wird gebucht…" : "Verbindlich buchen"}
              </button>
            )}
            <p className="hint">
              Angemeldet als {user.name} ({user.email}).{" "}
              {onlinePayable
                ? "Klick auf „Weiter zu Stripe“ und bezahl die Buchung sicher dort."
                : "Mit dem Klick buchst du verbindlich."}
            </p>
          </form>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            <p className="hint" style={{ margin: 0 }}>
              Für die Buchung brauchst du ein Konto – so liegen deine Termine und Tickets später
              an einem Ort.
            </p>
            <Link href="/konto?next=/warenkorb" className="btn btn--lime btn--block">
              Anmelden &amp; bestellen
            </Link>
            <Link
              href="/konto?next=/warenkorb&modus=registrieren"
              className="btn btn--ghost btn--block"
              style={{ color: "var(--cream)", borderColor: "#000" }}
            >
              Neu hier? Konto erstellen
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
