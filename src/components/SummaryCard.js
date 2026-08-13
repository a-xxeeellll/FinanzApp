import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";
import { formatCurrency } from "../utils/formatCurrency";

// Componente reutilizable: recibe título, monto y color por props.
// Se usa 3 veces en Dashboard (ingresos, gastos, saldo) sin duplicar
// código ni estilos.
export default function SummaryCard({ title, amount, color = COLORS.textPrimary }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.amount, { color }]}>{formatCurrency(amount)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  amount: {
    fontSize: 18,
    fontWeight: "600",
  },
});
