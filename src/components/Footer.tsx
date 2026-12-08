import Link from "next/link";
import { site } from "@/lib/site";

const socialLinks = [
  { href: site.instagram, label: "Instagram", path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17-.21-.55-.47-.94-.88-1.35-.41-.41-.8-.67-1.35-.88-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm5.19-3.2a1.16 1.16 0 1 1 0 2.33 1.16 1.16 0 0 1 0-2.33Z" },
  { href: site.tiktok, label: "TikTok", path: "M16.6 5.82a5.9 5.9 0 0 0 3.4 1.07V10a8.9 8.9 0 0 1-3.9-.94v6.93a5.72 5.72 0 1 1-5.72-5.72c.2 0 .4.01.6.03v3.1a2.63 2.63 0 1 0 1.87 2.51V2h3.03a5.9 5.9 0 0 0 .72 3.82Z" },
  { href: site.youtube, label: "YouTube", path: "M23.5 6.2a3 3 0 0 0-2.1-2.12C19.5 3.57 12 3.57 12 3.57s-7.5 0-9.4.51A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.9.51 9.4.51 9.4.51s7.5 0 9.4-.51a3 3 0 0 0 2.1-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" },
  { href: site.facebook, label: "Facebook", path: "M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94Z" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link href="/" className="logo" aria-label="Shuffle District Berlin – zur Startseite">
              <img src="/images/sdb-logo.png" alt="Shuffle District Berlin" width={1600} height={536} />
            </Link>
            <p className="footer__claim">
              Shuffle Dance mit {site.teacher} – Kurse in Berlin und Choreografien für alle, die
              ihren eigenen Flow finden wollen.
            </p>
            <div className="socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path fill="currentColor" d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Tanzen</h4>
            <ul>
              <li>
                <Link href="/kurse">Kursplan Berlin</Link>
              </li>
              <li>
                <Link href="/kurse#tickets">Tickets &amp; Preise</Link>
              </li>
              <li>
                <Link href="/guest-workshops">Guest Workshops</Link>
              </li>
              <li>
                <Link href="/warenkorb">Warenkorb</Link>
              </li>
              <li>
                <Link href="/konto">Mein Profil</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Kontakt</h4>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>{site.address}</li>
              <li>
                <Link href="/kontakt">Nachricht schreiben</Link>
              </li>
              <li>
                <Link href="/feedback">Feedback geben</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Rechtliches</h4>
            <ul>
              <li>
                <Link href="/impressum">Impressum</Link>
              </li>
              <li>
                <Link href="/datenschutz">Datenschutz</Link>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.</span>
          <span>Mit Liebe für den Shuffle gebaut.</span>
        </div>
      </div>
    </footer>
  );
}
