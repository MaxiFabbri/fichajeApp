// src/App.js
import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import * as Device from "expo-device";
import * as Location from "expo-location";

export default function App() {
  const [status, setStatus] = useState("");

  const marcarFichaje = async () => {
    try {
      // 1. Obtener ID del dispositivo
      const deviceId = Device.osBuildId || Device.modelName;

      // 2. Pedir permisos de ubicación
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setStatus("Permiso de ubicación denegado");
        return;
      }

      // 3. Obtener ubicación actual
      let location = await Location.getCurrentPositionAsync({});
      const lat = location.coords.latitude;
      const lng = location.coords.longitude;

      // 4. Obtener fecha y hora
      const fecha = new Date();
      const fechaStr = fecha.toLocaleDateString();
      const horaStr = fecha.toLocaleTimeString();

      // 5. Enviar datos a Google Sheets (endpoint de Apps Script)
      await fetch("TU_URL_WEBAPP", {
        method: "POST",
        body: JSON.stringify({
          deviceId,
          fecha: fechaStr,
          hora: horaStr,
          lat,
          lng,
        }),
      });

      setStatus("Fichaje enviado correctamente");
    } catch (error) {
      setStatus("Error: " + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text>{status}</Text>
      <Button title="Marcar Fichaje" onPress={marcarFichaje} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
