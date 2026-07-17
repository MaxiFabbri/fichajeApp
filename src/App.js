import React, { useState } from "react";
import { View, Text, Button, StyleSheet, ActivityIndicator } from "react-native";
import { getDeviceId } from "./services/device";
import { getLocation } from "./services/location";
import { getDateTime } from "./services/time";
import { enviarFichada } from "./services/api";

export default function App() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false); // corregí la typo

  const marcarFichada = async (tipoFichada) => {
    setLoading(true);
    try {
      const deviceId = getDeviceId();
      const { lat, lng } = await getLocation();
      const { fechaStr, horaStr } = getDateTime();

      const ok = await enviarFichada(tipoFichada, deviceId, fechaStr, horaStr, lat, lng);
      setStatus(ok ? `Fichada de ${tipoFichada} de ${fechaStr} enviada` : "Error al enviar fichada");
    } catch (error) {
      setStatus("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <>
          <Text>{status}</Text>
          <Button title="Marcar Entrada" onPress={() => marcarFichada("Entrada")} />
          <Button title="Marcar Salida" onPress={() => marcarFichada("Salida")} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
