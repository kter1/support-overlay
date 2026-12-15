/**
 * Human-readable age of a timestamp, for staleness copy such as
 * "Last fetched 3 days ago".
 *
 * Returns null when the timestamp cannot be read, so the caller can say the
 * time is unknown instead of printing "NaN". A timestamp slightly in the future
 * (client clock behind the server's) reads as "just now", not a negative age.
 */
export function formatAge(timestamp: string, now: number = Date.now()): string | null {
  const then = new Date(timestamp).getTime();
  if (Number.isNaN(then)) return null;

  const minutes = Math.floor(Math.max(0, now - then) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return plural(minutes, "minute");

  const hours = Math.floor(minutes / 60);
  if (hours < 48) return plural(hours, "hour");

  return plural(Math.floor(hours / 24), "day");
}

function plural(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? "" : "s"} ago`;
}
