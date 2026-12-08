"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminLoginAction } from "@/app/admin/actions";

export default function AdminLogin({ wrong }: { wrong?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState(wrong ? "Passwort stimmt nicht." : "");
  const [pending, start] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    start(async () => {
      const target = await adminLoginAction(data);
      if (target.startsWith("/admin?")) {
        setError("Passwort stimmt nicht.");
        return;
      }
      setError("");
      router.replace(target);
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="form" style={{ maxWidth: 380, margin: "0 auto" }}>
      <div className="field">
        <label htmlFor="admin-password">Admin-Passwort</label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          className="input"
          autoComplete="current-password"
        />
      </div>
      {error && <p className="alert alert--error">{error}</p>}
      <button className="btn btn--lime btn--block" disabled={pending}>
        {pending ? "Prüfe…" : "Anmelden"}
      </button>
    </form>
  );
}
