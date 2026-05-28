"use client";

import { useEffect, useId, useRef, useState } from "react";

type FussballdeApiInstance = {
  setzeWettbewerb: (nr: string) => void;
  zeigeTabelle: (elementId: string) => void;
  zeigeBegegnungen: (elementId: string) => void;
};

declare global {
  interface Window {
    fussballdeAPI?: new () => FussballdeApiInstance;
  }
}

/**
 * Bindet das offizielle fussball.de-Widget ein.
 * Voraussetzung: Der domaingebundene Schlüssel ist als Script im <head> geladen
 * (siehe FussballDeScript). Das Widget schreibt seinen Inhalt in das Ziel-<div>.
 */
export default function FussballDeWidget({
  wettbewerb,
  type,
}: {
  wettbewerb: string;
  type: "tabelle" | "begegnungen";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const domId = "fde" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    const el = ref.current;
    if (el) el.id = domId;

    const run = () => {
      if (cancelled) return;
      const API = window.fussballdeAPI;
      if (!API) {
        if (tries++ < 100) {
          setTimeout(run, 100);
        } else {
          setFailed(true);
        }
        return;
      }
      try {
        const widget = new API();
        widget.setzeWettbewerb(wettbewerb);
        if (type === "tabelle") widget.zeigeTabelle(domId);
        else widget.zeigeBegegnungen(domId);
      } catch {
        setFailed(true);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [wettbewerb, type, domId]);

  return (
    <div className="fussballde-widget">
      <div ref={ref} suppressHydrationWarning />
      {failed && (
        <p className="text-sm text-stone-400">
          Die fussball.de-Daten konnten nicht geladen werden. Bitte prüfe den Schlüssel in den Einstellungen.
        </p>
      )}
    </div>
  );
}
