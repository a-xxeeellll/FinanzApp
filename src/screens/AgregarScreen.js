import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { COLORS } from "../constants/colors";
import { CATEGORIES } from "../constants/categories";
import { useFinance } from "../context/FinanceContext";
import { todayISO } from "../utils/formatDate";

export default function AgregarScreen({ navigation }) {
  const { addTransaction } = useFinance();

  // useState para cada campo del formulario
  const [tipo, setTipo] = useState("gasto");
  const [monto, setMonto] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIES.gasto[0].id);

  function handleTipoChange(nuevoTipo) {
    setTipo(nuevoTipo);
    // al cambiar de tipo, reinicia la categoría a la primera de esa lista
    setCategoria(CATEGORIES[nuevoTipo][0].id);
  }

  function handleGuardar() {
    const montoNumerico = parseFloat(monto);
    if (!montoNumerico || montoNumerico <= 0) {
      Alert.alert("Monto inválido", "Ingresa un monto mayor a cero.");
      return;
    }

    addTransaction({
      id: Date.now().toString(),
      tipo,
      categoria,
      monto: montoNumerico,
      fecha: todayISO(),
    });

    setMonto("");
    navigation.navigate("Dashboard");
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Nuevo movimiento</Text>

      <View style={styles.tipoRow}>
        <TouchableOpacity
          style={[styles.tipoButton, tipo === "gasto" && styles.tipoButtonActiveGasto]}
          onPress={() => handleTipoChange("gasto")}
        >
          <Text style={[styles.tipoLabel, tipo === "gasto" && styles.tipoLabelActive]}>
            Gasto
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tipoButton, tipo === "ingreso" && styles.tipoButtonActiveIngreso]}
          onPress={() => handleTipoChange("ingreso")}
        >
          <Text style={[styles.tipoLabel, tipo === "ingreso" && styles.tipoLabelActive]}>
            Ingreso
          </Text>
        </TouchableOpacity>
      </View>

      <CustomInput
        label="Monto"
        value={monto}
        onChangeText={setMonto}
        placeholder="0.00"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categoriaRow}>
        {CATEGORIES[tipo].map((c) => {
          const active = categoria === c.id;
          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.categoriaChip, active && styles.categoriaChipActive]}
              onPress={() => setCategoria(c.id)}
            >
              <Text style={[styles.categoriaLabel, active && styles.categoriaLabelActive]}>
                {c.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <CustomButton label="Guardar movimiento" onPress={handleGuardar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 40 },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.navy,
    marginBottom: 20,
  },
  tipoRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  tipoButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  tipoButtonActiveGasto: {
    backgroundColor: COLORS.gasto,
    borderColor: COLORS.gasto,
  },
  tipoButtonActiveIngreso: {
    backgroundColor: COLORS.ingreso,
    borderColor: COLORS.ingreso,
  },
  tipoLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  tipoLabelActive: {
    color: "#FFFFFF",
  },
  label: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  categoriaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },
  categoriaChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoriaChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  categoriaLabel: {
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  categoriaLabelActive: {
    color: "#FFFFFF",
  },
});
