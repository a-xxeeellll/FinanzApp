// Este archivo concentra el consumo de la API REST externa (punto 7 de
// la rúbrica). Usa una API pública y gratuita de tipo de cambio para
// mostrar el saldo también en dólares dentro del Dashboard.

const EXCHANGE_API_URL = "https://open.er-api.com/v6/latest/MXN";

export async function getUsdRate() {
  try {
    const response = await fetch(EXCHANGE_API_URL);
    if (!response.ok) {
      throw new Error("Respuesta no exitosa de la API de tipo de cambio");
    }
    const data = await response.json();
    // data.rates.USD = cuántos USD equivale 1 MXN
    return data?.rates?.USD ?? null;
  } catch (error) {
    console.error("Error consultando tipo de cambio:", error);
    return null;
  }
}
