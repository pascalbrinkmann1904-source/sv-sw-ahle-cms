"use client";

import { useEffect, useState } from "react";
import { subscribePush, unsubscribePush } from "@/lib/actions/push";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) output[i] = raw.charCodeAt(i);
  return output;
}

type State = "loading" | "unsupported" | "ios-install" | "off" | "on" | "denied" | "working";

export default function PushButton({ vapidPublicKey }: { vapidPublicKey: string }) {
  const [state, setState] = useState<State>("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
    if (!supported) {
      // iPhone/iPad ohne installierte PWA: Push geht erst nach "Zum Home-Bildschirm"
      const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const standalone =
        window.matchMedia?.("(display-mode: standalone)")?.matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setState(isIos && !standalone ? "ios-install" : "unsupported");
      return;
    }
    if (Notification.permission === "denied") {
      setState("denied");
      return;
    }
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => reg.pushManager.getSubscription())
      .then((sub) => setState(sub ? "on" : "off"))
      .catch(() => setState("off"));
  }, []);

  async function enable() {
    if (!vapidPublicKey) {
      setError("Push ist serverseitig noch nicht konfiguriert.");
      return;
    }
    setState("working");
    setError(null);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setState("denied");
        return;
      }
      const reg = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey) as BufferSource,
      });
      const res = await subscribePush(sub.toJSON() as never);
      setState(res.ok ? "on" : "off");
      if (!res.ok) setError("Konnte das Abo nicht speichern.");
    } catch {
      setState("off");
      setError("Aktivierung fehlgeschlagen. Bitte erneut versuchen.");
    }
  }

  async function disable() {
    setState("working");
    setError(null);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        await unsubscribePush(sub.endpoint);
        await sub.unsubscribe();
      }
      setState("off");
    } catch {
      setState("on");
    }
  }

  if (state === "loading") return null;

  if (state === "unsupported") {
    return <p className="text-xs text-stone-400">Push-Benachrichtigungen werden von diesem Browser nicht unterstützt.</p>;
  }

  if (state === "ios-install") {
    return (
      <p className="rounded-lg bg-stone-100 px-3 py-2 text-xs text-stone-600">
        📱 Auf dem iPhone: Diese Seite über „Teilen → Zum Home-Bildschirm" hinzufügen, dann von dort öffnen –
        anschließend kannst Du Push-Benachrichtigungen aktivieren.
      </p>
    );
  }

  if (state === "denied") {
    return (
      <p className="text-xs text-stone-400">
        Benachrichtigungen sind im Browser blockiert. Bitte in den Website-Einstellungen wieder erlauben.
      </p>
    );
  }

  return (
    <div>
      {state === "on" ? (
        <button
          onClick={disable}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          🔕 Benachrichtigungen aus
        </button>
      ) : (
        <button
          onClick={enable}
          disabled={state === "working"}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          🔔 {state === "working" ? "Moment…" : "Benachrichtigungen aktivieren"}
        </button>
      )}
      {state === "on" && <p className="mt-1 text-xs text-stone-400">Du bekommst Push bei Anpfiff, Toren und Abpfiff.</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
