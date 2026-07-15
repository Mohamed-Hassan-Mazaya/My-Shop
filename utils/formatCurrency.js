export function formatCurrency(value) {
  if (isNaN(value)) return "0.00";

  const { locale } = useI18n(); // Nuxt i18n locale (works in SSR + client)

  //format the number
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);

  // cureency symbol
  const symbol = locale.value === "ar" ? "ر.س" : "SAR";

  return `${formatted} ${symbol}`;
}
