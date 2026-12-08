"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { checkAdminPassword, clearAdminSession, isAdmin, setAdminSession } from "@/lib/admin";
import { updateDb } from "@/lib/db";

export async function adminLoginAction(formData: FormData): Promise<string> {
  try {
    const input = String(formData.get("password") ?? "");
    if (!checkAdminPassword(input)) return "/admin?fehler=1";
    await setAdminSession();
    revalidatePath("/admin");
    return "/admin";
  } catch {
    return "/admin?fehler=1";
  }
}

export async function adminLogoutAction() {
  await clearAdminSession();
  redirect("/admin");
}

export async function markSeenAction(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const kind = String(formData.get("kind") ?? "");
  const id = String(formData.get("id") ?? "");
  const seen = formData.get("seen") === "1";
  await updateDb((d) => {
    const entry =
      kind === "feedback" ? d.feedback.find((f) => f.id === id) : d.messages.find((m) => m.id === id);
    if (entry) entry.seen = seen;
  });
  redirect("/admin");
}
