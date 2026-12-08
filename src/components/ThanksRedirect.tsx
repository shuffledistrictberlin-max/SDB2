"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const SECONDS = 10;

/** Springt nach der Bezahlung nach ~10 Sekunden zurück zur Startseite. */
export default function ThanksRedirect() {
  const router = useRouter();
  const [left, setLeft] = useState(SECONDS);

  useEffect(() => {
    const target = Date.now() + SECONDS * 1000;
    const tick = window.setInterval(() => {
      const rest = Math.max(0, Math.round((target - Date.now()) / 1000));
      setLeft(rest);
      if (rest === 0) {
        window.clearInterval(tick);
        router.push("/?zahlung=ok");
      }
    }, 250);
    return () => window.clearInterval(tick);
  }, [router]);

  return (
    <p className="hint" style={{ marginTop: 22, marginBottom: 0 }}>
      Du wirst in {left} Sekunden zur Startseite weitergeleitet.
    </p>
  );
}
