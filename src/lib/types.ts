export type ClassId = string;

export type DanceClass = {
  id: string;
  title: string;
  level: "Anfänger" | "Fortgeschritten" | "Alle Level";
  tag?: string; // kleines Label auf der Karte, z. B. "Beliebt"
  weekday?: number; // 1 = Montag … 7 = Sonntag (nur bei festen Kursen)
  startTime?: string; // "19:00"
  durationMin?: number;
  weeks?: number;
  sessions?: number; // Anzahl Classes im Ticket
  validity?: string; // z. B. "30 Tage"
  location?: string;
  address?: string;
  teacher: string;
  priceCents: number;
  capacity?: number; // fehlt = unbegrenzt (Tickets)
  blurb: string;
  includes: string[];
  /** Zuzahlung beim Unterrichtsort, z. B. 500 = 5 € (DNA-Classes). */
  surchargeCents?: number;
  surchargeNote?: string;
  /** Stripe Payment Link – Bezahlung läuft direkt bei Stripe. */
  stripeUrl?: string;
};

export type Lesson = {
  id: string;
  title: string;
  durationMin: number;
  videoId: string;
  free?: boolean;
};

export type OnlineCourse = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  level: string;
  priceCents: number;
  cover: string;
  blurb: string;
  bullets: string[];
  lessons: Lesson[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  provider?: "google" | "apple";
  providerId?: string;
  createdAt: string;
};

export type Booking = {
  id: string;
  userId: string;
  classId: string;
  startDate: string; // YYYY-MM-DD, first session
  orderId: string;
  createdAt: string;
};

export type Enrollment = {
  id: string;
  userId: string;
  courseId: string;
  orderId: string;
  completedLessons: string[];
  createdAt: string;
};

export type OrderItem = {
  kind: "class" | "course" | "bundle";
  id: string;
  title: string;
  priceCents: number;
  qty: number;
  /** Gebuchter Termin einer DNA-Class (Titel statt Ticket-Id). */
  startDate?: string;
  surchargeCents?: number;
};

export type Order = {
  id: string;
  number: string;
  userId: string;
  items: OrderItem[];
  totalCents: number;
  paymentMethod: "ueberweisung" | "vor-ort" | "karte" | "stripe";
  note: string;
  createdAt: string;
};

export type FeedbackEntry = {
  id: string;
  userId: string | null;
  name: string;
  email: string;
  classId: string;
  rating: number;
  message: string;
  createdAt: string;
  seen?: boolean;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  seen?: boolean;
};

export type Database = {
  users: User[];
  bookings: Booking[];
  enrollments: Enrollment[];
  orders: Order[];
  feedback: FeedbackEntry[];
  messages: ContactMessage[];
};
