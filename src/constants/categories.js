// Lista central de categorías. Se usa en AgregarScreen (para elegir)
// y en HistorialScreen (para filtrar), así que vive en un solo lugar.
export const CATEGORIES = {
  ingreso: [
    { id: "sueldo", label: "Sueldo" },
    { id: "extra", label: "Ingreso extra" },
    { id: "otros_ingreso", label: "Otros" },
  ],
  gasto: [
    { id: "alimentacion", label: "Alimentación" },
    { id: "transporte", label: "Transporte" },
    { id: "servicios", label: "Servicios" },
    { id: "entretenimiento", label: "Entretenimiento" },
    { id: "deudas", label: "Deudas" },
    { id: "otros_gasto", label: "Otros" },
  ],
};

export function getCategoryLabel(tipo, categoryId) {
  const lista = CATEGORIES[tipo] || [];
  const match = lista.find((c) => c.id === categoryId);
  return match ? match.label : categoryId;
}
