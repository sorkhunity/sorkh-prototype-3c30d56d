export function normalizeSearch(query: string): string {
  if (!query) return "";
  return query
    .toLowerCase()
    .trim()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/ۀ/g, "ه")
    .replace(/[\u064B-\u065F]/g, ""); // remove diacritics
}

export function formatToman(amount: number): string {
  if (isNaN(amount)) return "۰ تومان";
  return new Intl.NumberFormat("fa-IR").format(amount) + " تومان";
}

export function formatDateFa(dateStr?: string): string {
  if (!dateStr) return "امروز";
  try {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat("fa-IR", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(d);
  } catch {
    return dateStr;
  }
}
