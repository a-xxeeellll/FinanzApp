import React, { useState, useMemo } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useFinance } from "../context/FinanceContext";
import TransactionItem from "../components/TransactionItem";
import EmptyState from "../components/EmptyState";
import { COLORS } from "../constants/colors";

const FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "ingreso", label: "Ingresos" },
  { id: "gasto", label: "Gastos" },
];

export default function HistorialScreen() {
  const { transactions, removeTransaction } = useFinance();
  const [filtro, setFiltro] = useState("todos"); // useState controla el filtro activo

  // Renderizado condicional + filtrado derivado del estado
  const filtrados = useMemo(() => {
    if (filtro === "todos") return transactions;
    return transactions.filter((t) => t.tipo === filtro);
  }, [transactions, filtro]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Historial</Text>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => {
          const active = filtro === f.id;
          return (
            <TouchableOpacity
              key={f.id}
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setFiltro(f.id)}
            >
              <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TransactionItem transaction={item} onDelete={removeTransaction} />
        )}
        ListEmptyComponent={<EmptyState message="No hay movimientos con este filtro." />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.navy,
    marginBottom: 16,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterLabel: {
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  filterLabelActive: {
    color: "#FFFFFF",
  },
  list: {
    paddingBottom: 40,
  },
});
