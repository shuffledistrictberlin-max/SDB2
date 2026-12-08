import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "sd_admin";
const MAX_AGE = 60 * 60 * 8;

export const adminConfigured = Boolean(process.env.ADMIN_PASSWORD);

const password = () => process.env.ADMIN_PASSWORD ?? "";

function token() {
  return createHash("sha256").update(`admin:${password()}`).digest("hex");
}

export function checkAdminPassword(input: string) {
  const expected = Buffer.from(password());
  const given = Buffer.from(input);
  return Boolean(password()) && expected.length === given.length && timingSafeEqual(expected, given);
}

export async function setAdminSession() {
  const jar = await cookies();
  jar.set(COOKIE, token(), {
    httpOnly: true,
    sameSite: "strict",
    path: "/admin",
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function isAdmin() {
  if (!password()) return false;
  const jar = await cookies();
  return jar.get(COOKIE)?.value === token();
}
