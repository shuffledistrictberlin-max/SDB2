"use client";

import { useActionState, useState } from "react";
import { feedbackAction } from "@/app/actions";

const labels = ["", "Geht so", "Okay", "Gut", "Sehr gut", "Richtig stark"];

export default function FeedbackForm({
  classes,
  defaultName = "",
  defaultEmail = "",
  defaultClass = "allgemein",
}: {
  classes: { id: string; title: string }[];
  defaultName?: string;
  defaultEmail?: string;
  defaultClass?: string;
}) {
  const [rating, setRating] = useState(5);
  const [state, formAction, pending] = useActionState(feedbackAction, null);

  if (state?.success) {
    return (
      <div className="panel">
        <div className="alert alert--success" style={{ marginBottom: 16 }}>
          {state.success}
        </div>
        <p className="muted" style={{ margin: 0 }}>
          Ich lese jede Rückmeldung selbst – danke, dass du dir die Zeit genommen hast.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="form panel">
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Wie war dein Training?
        </legend>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-pressed={rating === star}
              aria-label={`${star} von 5 Sternen`}
              style={{
                background: "transparent",
                border: 0,
                fontSize: 34,
                lineHeight: 1,
                cursor: "pointer",
                color: star <= rating ? "var(--coral)" : "#000",
                padding: "2px 4px",
              }}
            >
              ★
            </button>
          ))}
          <span className="muted" style={{ fontSize: 13.5, marginLeft: 6 }}>
            {labels[rating]}
          </span>
        </div>
        <input type="hidden" name="rating" value={rating} />
      </fieldset>

      <div className="form-row">
        <div className="field">
          <label htmlFor="fb-name">Name</label>
          <input id="fb-name" name="name" className="input" defaultValue={defaultName} />
        </div>
        <div className="field">
          <label htmlFor="fb-email">E-Mail (optional)</label>
          <input
            id="fb-email"
            name="email"
            type="email"
            className="input"
            defaultValue={defaultEmail}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="fb-class">Welcher Kurs?</label>
        <select id="fb-class" name="classId" className="select" defaultValue={defaultClass}>
          <option value="allgemein">Allgemein / mehrere Kurse</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="fb-message">Dein Feedback</label>
        <textarea
          id="fb-message"
          name="message"
          required
          minLength={5}
          className="textarea"
          placeholder="Was hat dir geholfen? Was würdest du dir wünschen?"
        />
      </div>

      {state?.error && <p className="alert alert--error">{state.error}</p>}

      <button className="btn btn--lime" disabled={pending}>
        {pending ? "Wird gesendet…" : "Feedback senden"}
      </button>
      <p className="hint">
        Dein Feedback ist nicht öffentlich. Ich nutze es nur, um die Kurse zu verbessern – und
        melde mich, wenn du eine Frage hinterlässt.
      </p>
    </form>
  );
}
