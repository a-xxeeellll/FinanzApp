import { useMemo } from "react";

// este recibe la lista de movimientos y calcula los
// totales. Se separa de la pantalla para que el cálculo se pueda
// reutilizar (por ejemplo, en Dashboard) y para
// no mezclar lógica de negocio con JSX.
export function useSummary(transactions) {
  return useMemo(() => {
    const ingresos = transactions
      .filter((t) => t.tipo === "ingreso")
      .reduce((sum, t) => sum + Number(t.monto), 0);

    const gastos = transactions
      .filter((t) => t.tipo === "gasto")
      .reduce((sum, t) => sum + Number(t.monto), 0);

    return {
      ingresos,
      gastos,
      saldo: ingresos - gastos,
    };
  }, [transactions]);
}
