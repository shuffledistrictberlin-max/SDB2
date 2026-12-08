import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { getCurrentUser } from "@/lib/auth";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Fragen zu Shuffle-Dance-Kursen in Berlin, Workshops oder Firmenevents? Schreib Lotus direkt.",
};

export default async function KontaktPage() {
  const user = await getCurrentUser();

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Start</Link>
            <span>/</span>
            <span>Kontakt</span>
          </div>
          <h1>Sag Hallo.</h1>
          <p className="lead">
            Kursfrage, Wunschtermin, Workshop für deine Gruppe oder einfach eine Idee? Schreib
            mir – ich lese jede Nachricht selbst.
          </p>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0, paddingBottom: 96 }}>
        <div className="wrap" style={{ display: "grid", gap: 32, gridTemplateColumns: "1fr" }}>
          <div className="cart-layout">
            <ContactForm defaultName={user?.name ?? ""} defaultEmail={user?.email ?? ""} />

            <aside style={{ display: "grid", gap: 18 }}>
              <div className="panel">
                <h2 style={{ fontSize: 22 }}>Direkt</h2>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14 }}>
                  <li>
                    <span className="hint" style={{ display: "block" }}>
                      E-Mail
                    </span>
                    <a href={`mailto:${site.email}`} className="link-arrow" style={{ fontSize: 15 }}>
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <span className="hint" style={{ display: "block" }}>
                      Adresse
                    </span>
                    <strong style={{ fontWeight: 600 }}>{site.address}</strong>
                  </li>
                  <li>
                    <span className="hint" style={{ display: "block" }}>
                      Antwortzeit
                    </span>
                    <strong style={{ fontWeight: 600 }}>{site.responseTime}</strong>
                  </li>
                </ul>
              </div>

              <div className="panel panel--dark">
                <h2 style={{ fontSize: 22 }}>Lieber social?</h2>
                <p style={{ color: "#000", fontSize: 14.5 }}>
                  Auf Instagram und TikTok siehst du neue Kurse, Ausschnitte aus dem Training und
                  Behind-the-Scenes.
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--lime btn--sm"
                  >
                    Instagram
                  </a>
                  <a
                    href={site.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost btn--sm"
                    style={{ color: "var(--cream)", borderColor: "#000" }}
                  >
                    TikTok
                  </a>
                  <a
                    href={site.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost btn--sm"
                    style={{ color: "var(--cream)", borderColor: "#000" }}
                  >
                    YouTube
                  </a>
                </div>
              </div>

              <p className="hint">
                {site.addressNote} Du findest die Adresse auch in deinem Profil unter „Meine
                Kurse“.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
