import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/colors";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/formatDate";
import { getCategoryLabel } from "../constants/categories";

// Componente reutilizable: se usa en HistorialScreen y
// en DashboardScreen. Recibe el movimiento y una
// función opcional onDelete por props.
export default function TransactionItem({ transaction, onDelete }) {
  const isIngreso = transaction.tipo === "ingreso";
  const color = isIngreso ? COLORS.ingreso : COLORS.gasto;
  const sign = isIngreso ? "+" : "-";

  return (
    <TouchableOpacity
      style={styles.row}
      onLongPress={() => onDelete && onDelete(transaction.id)}
    >
      <View style={styles.left}>
        <Text style={styles.category}>{getCategoryLabel(transaction.tipo, transaction.categoria)}</Text>
        <Text style={styles.date}>{formatDate(transaction.fecha)}</Text>
      </View>
      <Text style={[styles.amount, { color }]}>
        {sign} {formatCurrency(transaction.monto)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  left: {
    flexShrink: 1,
  },
  category: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },
  date: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  amount: {
    fontSize: 15,
    fontWeight: "600",
  },
});
