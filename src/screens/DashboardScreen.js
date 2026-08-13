import React from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { useFinance } from "../context/FinanceContext";
import { useSummary } from "../hooks/useSummary";
import { useExchangeRate } from "../hooks/useExchangeRate";
import SummaryCard from "../components/SummaryCard";
import TransactionItem from "../components/TransactionItem";
import EmptyState from "../components/EmptyState";
import { COLORS } from "../constants/colors";
import { formatCurrency } from "../utils/formatCurrency";

export default function DashboardScreen() {
  const { transactions, loading } = useFinance();
  const { ingresos, gastos, saldo } = useSummary(transactions);
  const { rate, loadingRate } = useExchangeRate();

  const ultimosMovimientos = transactions.slice(0, 5);
  const saldoUsd = rate ? saldo * rate : null;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.navy} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Resumen</Text>

      <View style={styles.cardsRow}>
        <SummaryCard title="Ingresos" amount={ingresos} color={COLORS.ingreso} />
        <SummaryCard title="Gastos" amount={gastos} color={COLORS.gasto} />
      </View>

      <View style={styles.saldoCard}>
        <Text style={styles.saldoLabel}>Saldo actual</Text>
        <Text style={styles.saldoAmount}>{formatCurrency(saldo)}</Text>

        {/* Consumo de API REST externa: tipo de cambio MXN -> USD */}
        {loadingRate ? (
          <Text style={styles.saldoUsd}>Consultando tipo de cambio...</Text>
        ) : saldoUsd !== null ? (
          <Text style={styles.saldoUsd}>≈ {formatCurrency(saldoUsd, "USD")} USD</Text>
        ) : (
          <Text style={styles.saldoUsd}>No se pudo obtener el tipo de cambio</Text>
        )}
      </View>

      <Text style={styles.subheading}>Últimos movimientos</Text>
      {ultimosMovimientos.length === 0 ? (
        <EmptyState />
      ) : (
        ultimosMovimientos.map((t) => <TransactionItem key={t.id} transaction={t} />)
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.navy,
    marginBottom: 16,
  },
  cardsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  saldoCard: {
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    padding: 18,
    marginBottom: 24,
  },
  saldoLabel: {
    color: "#D9DEE8",
    fontSize: 13,
    marginBottom: 4,
  },
  saldoAmount: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "700",
  },
  saldoUsd: {
    color: "#B8C2D6",
    fontSize: 12,
    marginTop: 6,
  },
  subheading: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
});
