import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

// Se muestra con renderizado condicional cuando transactions.length === 0.
// Reutilizado en Dashboard y en Historial.
export default function EmptyState({ message = "Aún no hay movimientos registrados." }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 32,
    alignItems: "center",
  },
  text: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});
