import type { Metadata } from "next";
import Link from "next/link";
import AdminLogin from "@/components/AdminLogin";
import { adminLogoutAction, markSeenAction } from "./actions";
import { adminConfigured, isAdmin } from "@/lib/admin";
import { readDb } from "@/lib/db";
import { classes } from "@/lib/catalog";
import { euro, shortDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

type Search = { fehler?: string };

const paymentLabels: Record<string, string> = {
  ueberweisung: "Überweisung",
  "vor-ort": "Bar vor Ort",
  karte: "Karte im Studio",
  stripe: "Stripe (Karte)",
};

const time = (iso: string) =>
  new Intl.DateTimeFormat("de-DE", { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

export default async function AdminPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  if (!adminConfigured) {
    return (
      <section className="section">
        <div className="wrap">
          <div className="notice" style={{ maxWidth: 620, margin: "0 auto" }}>
            <strong>Admin-Bereich noch gesperrt.</strong> Bitte lege beim Hoster die Umgebungsvariable{" "}
            <code>ADMIN_PASSWORD</code> an (ein langes Passwort, das nur du kennst) und starte die
            Seite neu. Danach kannst du dich hier anmelden.
          </div>
        </div>
      </section>
    );
  }

  if (!(await isAdmin())) {
    return (
      <section className="section">
        <div className="wrap">
          <div className="page-head" style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Admin
            </span>
            <h1>Nur für dich.</h1>
            <p className="lead" style={{ margin: "0 auto 26px" }}>
              Bestellungen, Feedback und Nachrichten – geschützt mit deinem Admin-Passwort.
            </p>
          </div>
          <AdminLogin wrong={Boolean(sp.fehler)} />
        </div>
      </section>
    );
  }

  const db = await readDb();
  const orders = [...db.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const feedback = [...db.feedback].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const messages = [...db.messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const newFeedback = feedback.filter((f) => !f.seen).length;
  const newMessages = messages.filter((m) => !m.seen).length;
  const revenue = orders.reduce((sum, o) => sum + o.totalCents, 0);
  const userById = new Map(db.users.map((u) => [u.id, u]));
  const monthsAgo = (n: number) => {
    const d = new Date();
    d.setMonth(d.getMonth() - n);
    return d.toISOString().slice(0, 7);
  };

  return (
    <section className="section" style={{ paddingTop: 34, paddingBottom: 90 }}>
      <div className="wrap">
        <div className="account-head">
          <div>
            <span className="eyebrow">Admin</span>
            <h1>Übersicht.</h1>
          </div>
          <form action={adminLogoutAction}>
            <button className="icon-btn" type="submit">
              Abmelden
            </button>
          </form>
        </div>

        <div className="stat-row" style={{ marginBottom: 34 }}>
          <div className="stat">
            <strong>{orders.length}</strong>
            <span>Bestellungen</span>
          </div>
          <div className="stat">
            <strong>{euro(revenue)}</strong>
            <span>Umsatz online</span>
          </div>
          <div className="stat">
            <strong>{db.users.length}</strong>
            <span>Konten</span>
          </div>
          <div className="stat">
            <strong>{newMessages}</strong>
            <span>neue Nachrichten</span>
          </div>
          <div className="stat">
            <strong>{newFeedback}</strong>
            <span>neues Feedback</span>
          </div>
        </div>

        <div className="panel" style={{ marginBottom: 26 }}>
          <h2>Bestellungen</h2>
          {orders.length === 0 ? (
            <p className="muted">Noch keine Bestellung.</p>
          ) : (
            <div className="admin-list">
              {orders.map((order) => {
                const user = userById.get(order.userId);
                return (
                  <article className="admin-item" key={order.id}>
                    <div className="admin-item__head">
                      <strong>{order.number}</strong>
                      <span className="muted">{time(order.createdAt)}</span>
                      <span className="pill pill--lime">{euro(order.totalCents)}</span>
                    </div>
                    <p className="admin-item__who">
                      {user?.name ?? "Unbekannt"} ·{" "}
                      <a href={`mailto:${user?.email ?? ""}`}>{user?.email ?? "–"}</a> ·{" "}
                      {paymentLabels[order.paymentMethod] ?? order.paymentMethod}
                    </p>
                    <ul className="admin-item__items">
                      {order.items.map((item) => (
                        <li key={`${order.id}-${item.kind}-${item.id}`}>
                          {item.qty}× {item.title} – {euro(item.priceCents * item.qty)}
                        </li>
                      ))}
                    </ul>
                    {order.note && <p className="admin-item__note">Notiz: {order.note}</p>}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <div className="account-grid">
          <div className="panel">
            <h2>Feedback</h2>
            {feedback.length === 0 ? (
              <p className="muted">Noch kein Feedback.</p>
            ) : (
              <div className="admin-list">
                {feedback.map((entry) => {
                  const classTitle =
                    classes.find((c) => c.id === entry.classId)?.title ??
                    (entry.classId === "allgemein" ? "Allgemein" : entry.classId);
                  return (
                    <article className="admin-item" key={entry.id} data-new={!entry.seen}>
                      <div className="admin-item__head">
                        <strong>
                          {"★".repeat(entry.rating)}
                          {"☆".repeat(5 - entry.rating)}
                        </strong>
                        <span className="muted">{time(entry.createdAt)}</span>
                      </div>
                      <p className="admin-item__who">
                        {entry.name} · <a href={`mailto:${entry.email}`}>{entry.email || "–"}</a> ·{" "}
                        {classTitle}
                      </p>
                      <p>{entry.message}</p>
                      <form action={markSeenAction}>
                        <input type="hidden" name="kind" value="feedback" />
                        <input type="hidden" name="id" value={entry.id} />
                        <input type="hidden" name="seen" value={entry.seen ? "0" : "1"} />
                        <button className="link-arrow" type="submit">
                          {entry.seen ? "Als neu markieren" : "Als gelesen markieren"}
                        </button>
                      </form>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <div className="panel">
            <h2>Nachrichten</h2>
            {messages.length === 0 ? (
              <p className="muted">Noch keine Nachricht.</p>
            ) : (
              <div className="admin-list">
                {messages.map((entry) => (
                  <article className="admin-item" key={entry.id} data-new={!entry.seen}>
                    <div className="admin-item__head">
                      <strong>{entry.subject}</strong>
                      <span className="muted">{time(entry.createdAt)}</span>
                    </div>
                    <p className="admin-item__who">
                      {entry.name} · <a href={`mailto:${entry.email}`}>{entry.email}</a>
                    </p>
                    <p>{entry.message}</p>
                    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                      <a
                        className="link-arrow"
                        href={`mailto:${entry.email}?subject=${encodeURIComponent(`Re: ${entry.subject}`)}`}
                      >
                        Antworten
                      </a>
                      <form action={markSeenAction}>
                        <input type="hidden" name="kind" value="message" />
                        <input type="hidden" name="id" value={entry.id} />
                        <input type="hidden" name="seen" value={entry.seen ? "0" : "1"} />
                        <button className="link-arrow" type="submit">
                          {entry.seen ? "Als neu markieren" : "Als gelesen markieren"}
                        </button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="panel" style={{ marginTop: 26 }}>
          <h2>Neue Konten</h2>
          {db.users.length === 0 ? (
            <p className="muted">Noch kein Konto.</p>
          ) : (
            <ul className="admin-item__items">
              {[...db.users]
                .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
                .map((u) => {
                  const month = u.createdAt.slice(0, 7);
                  const purchase = orders.some((o) => o.userId === u.id);
                  return (
                    <li key={u.id}>
                      <strong>{u.name}</strong> · {u.email} · seit {shortDate(u.createdAt.slice(0, 10))}
                      {u.provider ? ` · ${u.provider === "apple" ? "Apple" : "Google"}` : ""}
                      {purchase ? " · hat gekauft" : month === monthsAgo(0) ? " · neu" : ""}
                    </li>
                  );
                })}
            </ul>
          )}
        </div>

        <p className="hint" style={{ marginTop: 22 }}>
          Diese Ansicht ist nur mit deinem Admin-Passwort erreichbar und taucht nicht in der
          Navigation auf.{" "}
          <Link href="/" style={{ textDecoration: "underline" }}>
            Zur Startseite
          </Link>
        </p>
      </div>
    </section>
  );
}
