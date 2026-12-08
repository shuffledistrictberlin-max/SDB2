/**
 * Zentrale Inhalte & Kontaktdaten.
 * Diese Werte (Adresse, E-Mail, Social Links) vor dem Livegang anpassen.
 */
export const site = {
  name: "Shuffle District Berlin",
  claim: "Shuffle Dance lernen in Berlin – Kurse, Termine und Workshops.",
  teacher: "Lotus",
  teacherFull: "Marcel „Lotus“",
  /** Inhaber für Impressum & Datenschutz. */
  ownerName: "Marcel Büter",
  email: "shuffledistrictberlin@gmail.com",
  street: "Dudweiler Straße 20",
  postalCode: "12683",
  city: "Berlin",
  studio: "Shuffle District Studio",
  address: "Dudweiler Straße 20, 12683 Berlin",
  addressNote: "Die genaue Studio-Adresse bekommst du mit deiner Buchungsbestätigung.",
  instagram: "https://www.instagram.com/_.lotusofficial_/",
  tiktok: "https://www.tiktok.com/@lotuscanshuffle",
  youtube: "https://www.youtube.com/@lotusshuffle",
  facebook: "https://www.facebook.com/marcel.buter.79/",
  responseTime: "Antwort in der Regel innerhalb von 24 Stunden.",
  authority: {
    name: "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
    street: "Alt-Moabit 59-61 (Eingang Alt-Moabit 60)",
    phone: "030 13889-0",
    email: "mailbox@datenschutz-berlin.de",
    url: "https://www.datenschutz-berlin.de",
  },
};

export const weekdays = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
];

export const euro = (cents: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);

export const longDate = (iso: string) =>
  new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));

/** Nimmt "2026-12-08" und ISO-Zeitstempel ("2026-12-08T10:00:00Z"). */
export const shortDate = (iso: string) => {
  const date = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  if (Number.isNaN(date.getTime())) return "–";
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
};

/** Nächster Termin für einen Wochentag (1 = Montag). */
export function nextDateForWeekday(weekday: number, from = new Date()): string {
  const d = new Date(from);
  d.setHours(12, 0, 0, 0);
  const diff = (weekday - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff);
  return d.toISOString().slice(0, 10);
}
