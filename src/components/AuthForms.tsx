"use client";

import { useActionState, useState } from "react";
import { loginAction, registerAction } from "@/app/actions";

export default function AuthForms({
  next = "/konto",
  initialMode = "login",
}: {
  next?: string;
  initialMode?: "login" | "register";
}) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [loginState, loginSubmit, loginPending] = useActionState(loginAction, null);
  const [registerState, registerSubmit, registerPending] = useActionState(registerAction, null);
  const state = mode === "login" ? loginState : registerState;

  return (
    <div className="panel" style={{ maxWidth: 520, margin: "0 auto" }}>
      <>
          <div className="tabs">
            <button
              type="button"
              className="tab"
              data-active={mode === "login"}
              onClick={() => setMode("login")}
            >
              Anmelden
            </button>
            <button
              type="button"
              className="tab"
              data-active={mode === "register"}
              onClick={() => setMode("register")}
            >
              Konto erstellen
            </button>
          </div>

          {state?.error && (
            <p className="alert alert--error" style={{ marginBottom: 18 }}>
              {state.error}
            </p>
          )}

          {mode === "login" ? (
            <form action={loginSubmit} className="form">
              <input type="hidden" name="next" value={next} />
              <div className="field">
                <label htmlFor="login-email">E-Mail</label>
                <input id="login-email" name="email" type="email" required className="input" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="login-password">Passwort</label>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  className="input"
                  autoComplete="current-password"
                />
              </div>
              <button className="btn btn--lime btn--block" disabled={loginPending}>
                {loginPending ? "Einen Moment…" : "Anmelden"}
              </button>
              <p className="hint">
                Noch kein Konto? Ein Konto brauchst du nur, um Kurse zu buchen und deine Termine zu
                sehen.
              </p>
            </form>
          ) : (
            <form action={registerSubmit} className="form">
              <input type="hidden" name="next" value={next} />
              <div className="field">
                <label htmlFor="register-name">Name</label>
                <input id="register-name" name="name" required className="input" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="register-email">E-Mail</label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  required
                  className="input"
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label htmlFor="register-password">Passwort</label>
                <input
                  id="register-password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  className="input"
                  autoComplete="new-password"
                />
                <span className="hint">Mindestens 8 Zeichen.</span>
              </div>
              <button className="btn btn--lime btn--block" disabled={registerPending}>
                {registerPending ? "Konto wird erstellt…" : "Konto erstellen"}
              </button>
              <p className="hint">
                Mit dem Konto kannst du Kurse buchen und deine Termine jederzeit sehen.
              </p>
            </form>
          )}
      </>
    </div>
  );
}
