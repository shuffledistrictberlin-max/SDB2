"use client";

import { useActionState } from "react";
import { contactAction } from "@/app/actions";

export default function ContactForm({ defaultName = "", defaultEmail = "" }: { defaultName?: string; defaultEmail?: string }) {
  const [state, formAction, pending] = useActionState(contactAction, null);

  if (state?.success) {
    return (
      <div className="panel">
        <div className="alert alert--success" style={{ marginBottom: 16 }}>
          {state.success}
        </div>
        <p className="muted" style={{ margin: 0 }}>
          Wenn es dringend ist, erreichst du mich auch per Instagram – ich schaue täglich rein.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="form panel">
      <div className="form-row">
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            required
            className="input"
            defaultValue={defaultName}
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label htmlFor="contact-email">E-Mail</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="input"
            defaultValue={defaultEmail}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="contact-subject">Worum geht es?</label>
        <select id="contact-subject" name="subject" className="select" defaultValue="Kurs & Buchung">
          <option>Kurs &amp; Buchung</option>
          <option>Workshop oder Event</option>
          <option>Firmen- &amp; Gruppenangebot</option>
          <option>Presse &amp; Kooperation</option>
          <option>Sonstiges</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="contact-message">Nachricht</label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          className="textarea"
          placeholder="Erzähl mir kurz, was du suchst …"
        />
      </div>

      {state?.error && <p className="alert alert--error">{state.error}</p>}

      <button className="btn btn--lime" disabled={pending}>
        {pending ? "Wird gesendet…" : "Nachricht senden"}
      </button>
      <p className="hint">
        Deine Daten werden nur zur Beantwortung deiner Anfrage verwendet. Kein Newsletter, keine
        Weitergabe.
      </p>
    </form>
  );
}
