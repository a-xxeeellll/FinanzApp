import { useState, useEffect } from "react";
import { getUsdRate } from "../services/api";

// Encapsula el consumo de la API externa junto con su estado de carga,
// para que DashboardScreen solo escriba: const { rate, loadingRate } = useExchangeRate();
export function useExchangeRate() {
  const [rate, setRate] = useState(null);
  const [loadingRate, setLoadingRate] = useState(true);

  useEffect(() => {
    (async () => {
      const usdRate = await getUsdRate();
      setRate(usdRate);
      setLoadingRate(false);
    })();
  }, []);

  return { rate, loadingRate };
}
