import type { DanceClass } from "./types";

/** Kurzer Hinweis, wenn ein Kurs im DNA (DNA Club / DNA Art House) gebucht wird. */
export const DNA_REMINDER =
  "Hey, wenn du eine Class bei mir im DNA Club oder DNA Art House besuchst: Bring die 5 € Zuzahlung bar mit und zahle sie am Empfang – die Zuzahlung bekomme ich nicht.";

export const classes: DanceClass[] = [
  {
    id: "single-ticket",
    title: "Single Ticket",
    level: "Alle Level",
    tag: "Reinschnuppern",
    priceCents: 1200,
    stripeUrl: "https://buy.stripe.com/8x26oH52e0RP3iR6iRc3m00",
    sessions: 1,
    teacher: "Lotus",
    blurb: "Eine Class, ein gutes Gefühl!\nPerfekt, wenn du flexibel bleiben willst.",
    includes: [
      "1 Class deiner Wahl",
      "Alle Level willkommen",
      "Ohne Bindung",
    ],
  },
  {
    id: "monthly-ticket",
    title: "4er Ticket",
    level: "Alle Level",
    tag: "Beliebt",
    priceCents: 4000,
    stripeUrl: "https://buy.stripe.com/7sY5kD66igQN2eN8qZc3m01",
    sessions: 4,
    validity: "30 Tage",
    teacher: "Lotus",
    blurb:
      "4 Classes im Monat.\nEasy geplant, easy getanzt.\nPlus: Zugang zu Tutorials & unserer WhatsApp Gruppe!",
    includes: [
      "4 Classes im Monat",
      "Zugang zu Tutorials",
      "Zugang zur WhatsApp Gruppe",
    ],
  },
  {
    id: "ticket-15",
    title: "15er Ticket",
    level: "Alle Level",
    tag: "Bestes Preis-Leistungs-Verhältnis",
    priceCents: 14900,
    stripeUrl: "https://buy.stripe.com/00weVd66i585f1z22Bc3m0K",
    sessions: 15,
    teacher: "Lotus",
    blurb:
      "15 Classes + 1 Class gratis!\nAußerdem bekommst du Zugang zur WhatsApp Gruppe und\nTutorials für Beginner & Intermediate",
    includes: [
      "15 Classes + 1 Class gratis",
      "Flexibel einlösbar",
      "Zugang zur WhatsApp Gruppe",
      "Tutorials für Beginner & Intermediate",
    ],
  },
  {
    id: "private-class",
    title: "Private Class",
    level: "Alle Level",
    tag: "1:1 mit Lotus",
    priceCents: 7000,
    stripeUrl: "https://buy.stripe.com/8x2eVddyK1VTg5D6iRc3m0v",
    sessions: 1,
    teacher: "Lotus",
    blurb:
      "Du im Mittelpunkt!\nIndividuell auf dich abgestimmt,\nmit persönlichem Feedback.\nDauer: 2-2,5 Stunden pure Aufmerksamkeit für dich.",
    includes: ["2-2,5 Stunden 1:1", "Termin nach Absprache", "Fokus auf deine Ziele"],
  },
  {
    id: "starter-bundle",
    title: "Starter Bundle",
    level: "Alle Level",
    tag: "Zum Einstieg",
    priceCents: 15000,
    stripeUrl: "https://buy.stripe.com/fZueVddyKaspcTr22Bc3m0w",
    teacher: "Lotus",
    blurb:
      "Der perfekte Einstieg:\n- 3 Private Classes\n- 1 4er Ticket\n- Zugang zu WhatsApp Gruppe & Tutorials\n(Beginner + Intermediate)",
    includes: [
      "3 Private Classes",
      "1 4er Ticket",
      "Zugang zur WhatsApp Gruppe",
      "Tutorials für Beginner & Intermediate",
    ],
  },
  {
    id: "momentum-bundle",
    title: "Momentum Bundle",
    level: "Alle Level",
    tag: "Am meisten drin",
    priceCents: 24500,
    stripeUrl: "https://buy.stripe.com/7sYbJ1dyKbwt9Hf22Bc3m0x",
    teacher: "Lotus",
    blurb:
      "Für alle die durchstarten wollen:\n- 6 Private Classes\n- 2 4er Tickets\n- Zugang zu WhatsApp Gruppe & allen Tutorials",
    includes: [
      "6 Private Classes",
      "2 4er Tickets",
      "Zugang zur WhatsApp Gruppe",
      "Zugang zu allen Tutorials",
    ],
  },
];

/**
 * Stripe-Links je Ticket. Beim Bezahlen im Warenkorb wird pro Ticket eine
 * Checkout-Session mit diesen Preisen aufgerufen (Redirect, keine API).
 */
export const stripePaymentLinks: Record<string, string> = {
  "single-ticket": "https://buy.stripe.com/8x26oH52e0RP3iR6iRc3m00",
  "monthly-ticket": "https://buy.stripe.com/7sY5kD66igQN2eN8qZc3m01",
  "ticket-15": "https://buy.stripe.com/00weVd66i585f1z22Bc3m0K",
  "private-class": "https://buy.stripe.com/8x2eVddyK1VTg5D6iRc3m0v",
  "starter-bundle": "https://buy.stripe.com/fZueVddyKaspcTr22Bc3m0w",
  "momentum-bundle": "https://buy.stripe.com/7sYbJ1dyKbwt9Hf22Bc3m0x",
};

export const stripeLinkFor = (id: string) => stripePaymentLinks[id] ?? "";

export type ScheduleSlot = {
  title: string;
  repeat: string;
  time: string;
  location: string;
  address: string;
  note: string;
  /** Zuzahlung vor Ort, z. B. "5 € Zuzahlung vor Ort" bei den DNA-Classes. */
  surcharge?: string;
  /** Zuzahlung in Cent, steht an der Karte und wandert in den Warenkorb. */
  feeCents?: number;
  /** Maximal freie Plätze, z. B. 15 in den Studios. */
  capacity?: number;
  datesLabel?: string;
  dates?: string[];
};

/** Wöchentlicher / zweiwöchentlicher Plan. Für jeden Monat neu pflegen. */
export const schedule: ScheduleSlot[] = [
  {
    title: "Beginner Class",
    repeat: "Jeden Freitag",
    time: "16:30 – 17:30",
    location: "DNA Club",
    address: "Adalbertstr. 99, Berlin",
    note: "Von null an: Running Man, T-Step und der Takt. Keine Vorkenntnisse nötig.",
    surcharge: "5 € Zuzahlung vor Ort",
    /** Feste Daten -> Zuzahlung steht immer an der Karte. */
    feeCents: 500,
    datesLabel: "Dezember im DNA Club",
    dates: ["Fr 4.12.", "Fr 11.12.", "Fr 18.12."],
  },
  {
    title: "Class im DNA Art House",
    repeat: "Alle 14 Tage",
    time: "18:00 – 19:00",
    location: "DNA Art House",
    address: "Wrangelstr. 25, Berlin",
    note: "Technik und Choreo im Zwei-Wochen-Rhythmus – für Beginner mit etwas Erfahrung.",
    surcharge: "5 € Zuzahlung vor Ort",
    feeCents: 500,
    datesLabel: "Dezember im DNA Art House",
    dates: ["Mi 9.12.", "Mi 23.12.", "Mi 30.12."],
  },
  {
    title: "Sonntags-Session",
    repeat: "Jeden Sonntag",
    time: "Uhrzeit folgt",
    location: "Wechselnde Studios",
    address: "Berlin",
    note: "Begrenzte Plätze: maximal 15 Teilnehmer. Anmeldung vorab, keine Abendkasse.",
    capacity: 15,
  },
];

export const testimonials = [
  {
    name: "Sina",
    classId: "monthly-ticket",
    rating: 5,
    message:
      "Ich hatte vorher null Tanzerfahrung und nach ein paar Monaten stand meine erste komplette Combo. Lotus erklärt wirklich jeden Schritt.",
  },
  {
    name: "Dario",
    classId: "ticket-15",
    rating: 5,
    message:
      "Endlich ein Kurs, der Tempo macht, ohne dass die Technik verloren geht. Die Video-Feedbacks waren Gold wert.",
  },
  {
    name: "Mira",
    classId: "single-ticket",
    rating: 5,
    message:
      "Der Freitagabend ist mein Wochenhighlight. Kleine Gruppe, gute Musik, niemand wird schief angeguckt.",
  },
];

export const getClass = (id: string) => classes.find((c) => c.id === id);
