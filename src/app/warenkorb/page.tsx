import type { Metadata } from "next";
import Link from "next/link";
import CartView from "@/components/CartView";
import { getCurrentUser, publicUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Warenkorb",
  robots: { index: false },
};

export default async function WarenkorbPage() {
  const user = await getCurrentUser();

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Start</Link>
            <span>/</span>
            <span>Warenkorb</span>
          </div>
          <h1>Dein Warenkorb</h1>
          <p className="lead">
            Noch ein letzter Blick, dann ist dein Platz sicher. Termine und Tickets bezahlst du
            hier in einem Schritt.
          </p>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0, paddingBottom: 96 }}>
        <div className="wrap">
          <CartView user={user ? publicUser(user) : null} />
        </div>
      </section>
    </>
  );
}
