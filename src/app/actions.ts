"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getClass, schedule } from "@/lib/catalog";
import { clearSession, getCurrentUser, hashPassword, setSession, verifyPassword } from "@/lib/auth";
import { newId, orderNumber, readDb, updateDb } from "@/lib/db";
import { nextDateForWeekday } from "@/lib/site";
import type { FormState } from "@/lib/form-state";
import type { OrderItem } from "@/lib/types";

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const clean = (value: FormDataEntryValue | null, max = 2000) =>
  String(value ?? "").trim().slice(0, max);

function safeNext(value: FormDataEntryValue | null): string {
  const next = String(value ?? "");
  return next.startsWith("/") && !next.startsWith("//") ? next : "/konto";
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = clean(formData.get("name"), 80);
  const email = clean(formData.get("email"), 160).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  if (name.length < 2) return { error: "Bitte gib deinen Namen an." };
  if (!emailOk(email)) return { error: "Bitte gib eine gültige E-Mail-Adresse an." };
  if (password.length < 8) return { error: "Das Passwort braucht mindestens 8 Zeichen." };

  const db = await readDb();
  if (db.users.some((u) => u.email === email)) {
    return { error: "Für diese E-Mail-Adresse gibt es schon ein Konto. Melde dich an." };
  }

  const user = {
    id: newId("usr"),
    name,
    email,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  await updateDb((d) => {
    d.users.push(user);
  });
  await setSession(user.id);
  redirect(next);
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = clean(formData.get("email"), 160).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  const db = await readDb();
  const user = db.users.find((u) => u.email === email);
  if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
    return { error: "E-Mail-Adresse oder Passwort stimmt nicht." };
  }
  await setSession(user.id);
  redirect(next);
}

export async function logoutAction() {
  await clearSession();
  revalidatePath("/", "layout");
  redirect("/");
}

type RawItem = { kind?: string; id?: string; qty?: number; title?: string; meta?: string; surchargeCents?: number };

/** DNA-Classes aus dem Zeitplan: hier ist `id` der Kurstitel, bezahlt wird über das Single Ticket. */
const dnaSlot = (title: string) => schedule.find((slot) => slot.title === title && slot.feeCents);

const isDnaSlot = (raw: RawItem) => raw.kind === "class" && Boolean(raw.title && dnaSlot(raw.title));

export async function checkoutAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Bitte melde dich an, damit wir deine Kurse in deinem Profil hinterlegen können." };

  let raw: RawItem[] = [];
  try {
    raw = JSON.parse(String(formData.get("items") ?? "[]"));
  } catch {
    return { error: "Da ist etwas schiefgelaufen. Bitte lade die Seite neu." };
  }

  const items: OrderItem[] = [];
  for (const item of raw) {
    const slot = item.title ? dnaSlot(item.title) : undefined;
    if (slot && item.kind === "class") {
      items.push({
        kind: "class",
        id: slot.title,
        title: `${slot.title} · ${slot.repeat}${item.meta ? ` (${item.meta.split(" · ")[1] ?? ""})` : ""}`.trim(),
        priceCents: getClass("single-ticket")?.priceCents ?? 1200,
        qty: 1,
        startDate: new Date().toISOString().slice(0, 10),
        surchargeCents: slot.feeCents,
      });
      continue;
    }
    if (item.kind === "class") {
      const danceClass = getClass(String(item.id));
      if (!danceClass) continue;
      const scope = danceClass.sessions
        ? `${danceClass.sessions} ${danceClass.sessions === 1 ? "Class" : "Classes"}`
        : danceClass.validity
          ? danceClass.validity
          : "Ticket";
      items.push({
        kind: "class",
        id: danceClass.id,
        title: `${danceClass.title} · ${scope}`,
        priceCents: danceClass.priceCents,
        qty: 1,
      });
    }
  }

  if (items.length === 0) return { error: "Dein Warenkorb ist leer." };

  const db = await readDb();

  for (const item of items) {
    if (isDnaSlot(item as RawItem)) {
      const already = db.bookings.some(
        (b) => b.userId === user.id && b.classId === item.id && b.startDate === item.startDate,
      );
      if (already) return { error: `Du hast „${item.id}“ schon gebucht.` };
    } else if (item.kind === "class") {
      const danceClass = getClass(item.id)!;
      if (typeof danceClass.capacity === "number") {
        const already = db.bookings.some((b) => b.userId === user.id && b.classId === item.id);
        if (already) return { error: `Du bist bereits für „${danceClass.title}“ angemeldet.` };
        const taken = db.bookings.filter((b) => b.classId === item.id).length;
        if (taken >= danceClass.capacity) {
          return { error: `„${danceClass.title}“ ist leider ausgebucht. Schreib mir für die Warteliste.` };
        }
      }
    }
  }

  const paymentMethod = String(formData.get("payment") ?? "ueberweisung");
  const method =
    paymentMethod === "vor-ort" || paymentMethod === "karte" ? paymentMethod : "ueberweisung";
  const note = clean(formData.get("note"), 500);
  const totalCents = items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
  const orderId = newId("ord");
  const number = await orderNumber();

  await updateDb((d) => {
    d.orders.push({
      id: orderId,
      number,
      userId: user.id,
      items,
      totalCents,
      paymentMethod: method,
      note,
      createdAt: new Date().toISOString(),
    });
    for (const item of items) {
      if (item.startDate && item.surchargeCents) {
        d.bookings.push({
          id: newId("bok"),
          userId: user.id,
          classId: item.id,
          startDate: item.startDate,
          orderId,
          createdAt: new Date().toISOString(),
        });
      } else if (item.kind === "class") {
        const danceClass = getClass(item.id)!;
        d.bookings.push({
          id: newId("bok"),
          userId: user.id,
          classId: item.id,
          startDate: danceClass.weekday
            ? nextDateForWeekday(danceClass.weekday)
            : new Date().toISOString().slice(0, 10),
          orderId,
          createdAt: new Date().toISOString(),
        });
      }
    }
  });

  revalidatePath("/konto");
  redirect(`/konto?order=${encodeURIComponent(number)}&neu=1`);
}

export async function contactAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = clean(formData.get("name"), 80);
  const email = clean(formData.get("email"), 160).toLowerCase();
  const subject = clean(formData.get("subject"), 120) || "Allgemeine Anfrage";
  const message = clean(formData.get("message"), 4000);

  if (name.length < 2) return { error: "Bitte gib deinen Namen an." };
  if (!emailOk(email)) return { error: "Bitte gib eine gültige E-Mail-Adresse an." };
  if (message.length < 10) return { error: "Schreib mir bitte ein paar Worte mehr." };

  await updateDb((d) => {
    d.messages.push({
      id: newId("msg"),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });
  });

  return { success: `Danke ${name}! Deine Nachricht ist angekommen – ich antworte in der Regel innerhalb von 24 Stunden.` };
}

export async function feedbackAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  const rating = Number(formData.get("rating") ?? 0);
  const message = clean(formData.get("message"), 2000);
  const name = clean(formData.get("name"), 80) || user?.name || "";
  const email = clean(formData.get("email"), 160) || user?.email || "";
  const classId = clean(formData.get("classId"), 60) || "allgemein";

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Bitte vergib 1 bis 5 Sterne." };
  }
  if (message.length < 5) return { error: "Magst du noch ein paar Worte dazu schreiben?" };

  await updateDb((d) => {
    d.feedback.push({
      id: newId("fbk"),
      userId: user?.id ?? null,
      name: name || "Anonym",
      email,
      classId,
      rating,
      message,
      createdAt: new Date().toISOString(),
    });
  });

  return { success: "Danke für dein Feedback! Es hilft mir, die Kurse noch besser zu machen." };
}




