/**
 * Guest Workshops: Leute, die bei Shuffle District Berlin Workshops geben.
 * Neue Person = neuer Eintrag hier (slug bleibt gleich, damit Links stabil bleiben).
 */
export type GuestWorkshopSession = {
  title: string;
  level: string;
  time: string;
  note: string;
};

export type GuestWorkshop = {
  slug: string;
  name: string;
  /** Hauptthema für die Karte, z. B. "Choreo · Cutting Shapes · Freestyle". */
  topic: string;
  focus: string;
  /** Herkunft der Person. */
  location: string;
  level: string;
  about: string;
  date: string;
  dateLabel: string;
  time: string;
  /** Ort – nur die Adresse, der Studio-Name wird nicht genannt. */
  address: string;
  sessions: GuestWorkshopSession[];
  battleResults: string[];
  taughtIn: string[];
  poster: string;
  instagram?: string;
  instagramHandle?: string;
  /** Optional: Quell-Post (Instagram). */
  sourceUrl?: string;
};

export const guestWorkshops: GuestWorkshop[] = [
  {
    slug: "anderson-jovani",
    name: "Anderson Jovani",
    topic: "Choreo · Cutting Shapes · Freestyle & Musicality",
    focus: "Cutting Shapes & Freestyle",
    location: "Spanien",
    level: "Intermediate & Open Level",
    about:
      "Anderson ist im Battle-Geschehen kein Unbekannter – bei Wettkämpfen findest du ihn oft unter den besten Tänzern. Gleichzeitig ist er ein gefragter Teacher, der sein Wissen rund um die Welt weitergegeben hat: aus seiner Heimat Spanien bis nach Finnland, Estland, Kolumbien, Peru, Schweden, Dänemark, Chile, den Niederlanden, Deutschland, Frankreich und das Vereinigte Königreich. Zwei Workshops mit unterschiedlichen Schwerpunkten, die dich in deiner Entwicklung inspirieren und dir neue Möglichkeiten in dir selbst zeigen sollen.",
    date: "2026-12-12",
    dateLabel: "Samstag, 12. Dezember 2026",
    time: "16:00 – 19:15",
    address: "Karl-Marx-Straße 275–277, 12057 Berlin",
    sessions: [
      {
        title: "Choreo · Cutting Shapes",
        level: "Intermediate",
        time: "16:00 – 17:30",
        note: "Eine Choreografie im Cutting-Shapes-Stil – Technik, Präzision und Schärfe in den Moves.",
      },
      {
        title: "Freestyle & Musicality",
        level: "Open Level",
        time: "17:45 – 19:15",
        note: "Dein eigener Flow: Freestyle-Ansätze und Musicality, offen für alle Levels.",
      },
    ],
    battleResults: ["2. Platz – TSL 2025", "2. Platz – Battle of Europe 2026"],
    taughtIn: [
      "Spanien",
      "Finnland",
      "Estland",
      "Kolumbien",
      "Peru",
      "Schweden",
      "Dänemark",
      "Chile",
      "Niederlande",
      "Deutschland",
      "Frankreich",
      "Vereinigtes Königreich",
    ],
    poster: "/images/anderson-jovani-poster.jpg",
    instagram: "https://www.instagram.com/salseojovan/",
    instagramHandle: "@salseojovan",
    sourceUrl: "https://www.instagram.com/p/DgM-YwsiETG/",
  },
];
