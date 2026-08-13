// Utilidad pura, reutilizada por SummaryCard, TransactionItem y las pantallas.
// Mantener el formato de moneda en un solo lugar evita que cada pantalla
// escriba su propia lógica de Intl.NumberFormat (código duplicado).
export function formatCurrency(amount, currency = "MXN") {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}
