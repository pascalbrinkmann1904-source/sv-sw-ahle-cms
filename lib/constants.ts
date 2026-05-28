// Feste Wertelisten (SQLite hat keine Enums)

export const TEAM_CATEGORIES = [
  { value: "herren", label: "Herren" },
  { value: "damen", label: "Damen" },
  { value: "junioren", label: "Junioren" },
  { value: "senioren", label: "Senioren / Alte Herren" },
] as const;

export const PLAYER_POSITIONS = [
  { value: "tor", label: "Tor" },
  { value: "abwehr", label: "Abwehr" },
  { value: "mittelfeld", label: "Mittelfeld" },
  { value: "sturm", label: "Sturm" },
  { value: "feld", label: "Feldspieler" },
] as const;

export const MATCH_STATUS = [
  { value: "geplant", label: "Geplant" },
  { value: "live", label: "Live" },
  { value: "beendet", label: "Beendet" },
] as const;

export const ARTICLE_TYPES = [
  { value: "news", label: "News" },
  { value: "vorbericht", label: "Vorbericht" },
  { value: "spielbericht", label: "Spielbericht" },
] as const;

export const SPONSOR_TIERS = [
  { value: "hauptsponsor", label: "Hauptsponsor" },
  { value: "premium", label: "Premium-Partner" },
  { value: "partner", label: "Partner" },
] as const;

export const TICKER_TYPES = [
  { value: "anpfiff", label: "Anpfiff", icon: "▶" },
  { value: "tor", label: "Tor", icon: "⚽" },
  { value: "grosschance", label: "Großchance", icon: "🔥" },
  { value: "gelb", label: "Gelbe Karte", icon: "🟨" },
  { value: "gelbrot", label: "Gelb-Rote Karte", icon: "🟨🟥" },
  { value: "rot", label: "Rote Karte", icon: "🟥" },
  { value: "wechsel", label: "Wechsel", icon: "🔁" },
  { value: "halbzeit", label: "Halbzeit", icon: "⏸" },
  { value: "info", label: "Info", icon: "ℹ" },
  { value: "abpfiff", label: "Abpfiff", icon: "⏹" },
] as const;

// Event-Typen, die einem Spieler zugeordnet werden
export const PLAYER_EVENT_TYPES = ["tor", "grosschance", "gelb", "gelbrot", "rot", "wechsel"] as const;

export function labelFor(
  list: ReadonlyArray<{ value: string; label: string }>,
  value: string,
): string {
  return list.find((item) => item.value === value)?.label ?? value;
}
