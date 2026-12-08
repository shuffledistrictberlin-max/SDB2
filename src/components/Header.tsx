"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

const links = [
  { href: "/kurse", label: "Kurse" },
  { href: "/guest-workshops", label: "Workshops" },
  { href: "/#ueber-mich", label: "Über mich" },
  { href: "/feedback", label: "Feedback" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="header">
      <div className="wrap header__inner">
        <Link href="/" className="logo" aria-label="Shuffle District Berlin – zur Startseite">
          <img src="/images/sdb-logo.png" alt="Shuffle District Berlin" width={1600} height={536} />
        </Link>

        <nav className="nav" aria-label="Hauptnavigation">
          <ul className="nav__links">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  data-active={pathname === link.href ? "true" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <Link href="/konto" className="icon-btn">
            <span aria-hidden="true">◍</span>
            <span>Konto</span>
          </Link>
          <Link href="/warenkorb" className="cart-btn" aria-label={`Warenkorb, ${count} Artikel`}>
            <span>Warenkorb</span>
            <span className="cart-btn__count">{count}</span>
          </Link>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menü</span>
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      <div className="mobile-nav" id="mobile-nav" data-open={open}>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/konto">Mein Konto</Link>
          </li>
          <li>
            <Link href="/warenkorb">Warenkorb ({count})</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
