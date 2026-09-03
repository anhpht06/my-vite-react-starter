/**
 * Format a Date object or ISO string to a readable format
 * e.g., "15 thg 8, 2023" cho vi-VN
 */
export const formatDate = (date: string | Date, locale = "vi-VN"): string => {
  try {
    const d = new Date(date);
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  } catch (_error) {
    return String(date);
  }
};
