/**
 * Format a number to currency string
 * e.g., 1000000 -> "1.000.000 ₫" cho vi-VN
 */
export const formatCurrency = (amount: number, locale = "vi-VN", currency = "VND"): string => {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(amount);
  } catch (_error) {
    return String(amount);
  }
};
