import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import CustomButton from "../components/CustomButton";
import { COLORS } from "../constants/colors";
import { getUserName, clearAllData } from "../services/storageService";
import { useFinance } from "../context/FinanceContext";

export default function PerfilScreen({ navigation }) {
  const [name, setName] = useState("");
  const { clearTransactions } = useFinance();

  useEffect(() => {
    (async () => {
      const storedName = await getUserName();
      setName(storedName || "Usuario");
    })();
  }, []);

  function handleBorrarDatos() {
    Alert.alert(
      "Borrar todos los datos",
      "Esto eliminará todos tus movimientos guardados. ¿Continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Borrar",
          style: "destructive",
          onPress: async () => {
            await clearAllData();
            await clearTransactions();
          },
        },
      ]
    );
  }

  function handleCerrarSesion() {
    navigation.replace("Login");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Perfil</Text>
      <Text style={styles.name}>{name}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Próximamente</Text>
        <Text style={styles.sectionText}>
          Presupuestos por categoría, metas de ahorro y notificaciones — quedaron
          definidos como funcionalidades extra para siguientes entregas.
        </Text>
      </View>

      <View style={styles.actions}>
        <CustomButton label="Cerrar sesión" onPress={handleCerrarSesion} />
        <CustomButton label="Borrar todos los datos" onPress={handleBorrarDatos} variant="secondary" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.navy,
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  section: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  actions: {
    gap: 12,
    marginTop: "auto",
  },
});
