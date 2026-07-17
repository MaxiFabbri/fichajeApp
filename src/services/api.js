import { API_URL, API_TOKEN } from "@env";

export async function enviarFichada(tipoFichada, deviceId, fechaStr, horaStr, lat, lng) {
  try {
    // const response = await fetch("https://script.google.com/macros/s/AKfycbyFYk18GjncNEtbGcj2p23T4Aekwo2RAzBhtqwJSwE28HZVUWRbv-P0Kr8J7_R6TLQ/exec", {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: API_TOKEN,
        deviceId,
        fecha: fechaStr,
        hora: horaStr,
        lat,
        lng,
        tipoFichada,
      }),
    });

    const data = await response.json();
    return data.result === "success";
  } catch (error) {
    console.error("Error al enviar fichada:", error);
    return false;
  }
}
