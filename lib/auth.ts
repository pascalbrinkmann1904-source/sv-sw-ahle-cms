import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "admin_session";
const SESSION_VALUE = "admin";

function secret(): string {
  return process.env.SESSION_SECRET || "dev-insecure-secret-bitte-aendern";
}

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "admin";
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function tokenFor(value: string): string {
  return `${value}.${sign(value)}`;
}

function isValidToken(token: string | undefined): boolean {
  if (!token) return false;
  const [value, mac] = token.split(".");
  if (!value || !mac) return false;
  const expected = sign(value);
  if (mac.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(mac), Buffer.from(expected)) && value === SESSION_VALUE;
}

export function checkPassword(password: string): boolean {
  const expected = adminPassword();
  if (password.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(password), Buffer.from(expected));
}

export async function createSession(): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, tokenFor(SESSION_VALUE), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return isValidToken(store.get(COOKIE_NAME)?.value);
}

/// In Server Actions / geschützten Seiten aufrufen – leitet bei fehlender Anmeldung um.
export async function requireAuth(): Promise<void> {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }
}
