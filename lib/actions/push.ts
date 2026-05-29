"use server";

import { saveSubscription, removeSubscription } from "@/lib/push";

export type WebPushSub = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

// Öffentlich – Besucher dürfen sich an-/abmelden (keine Anmeldung nötig).
export async function subscribePush(sub: WebPushSub): Promise<{ ok: boolean }> {
  if (!sub?.endpoint || !sub.keys?.p256dh || !sub.keys?.auth) return { ok: false };
  await saveSubscription(sub);
  return { ok: true };
}

export async function unsubscribePush(endpoint: string): Promise<{ ok: boolean }> {
  if (endpoint) await removeSubscription(endpoint);
  return { ok: true };
}
