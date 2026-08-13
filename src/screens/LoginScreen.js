import React, { useState } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { COLORS } from "../constants/colors";
import { saveUserName } from "../services/storageService";

// Login: no hay backend de autenticación. solo pide un nombre para personalizar la app
// y demuestra useState + eventos + navegación entre pantallas.
export default function LoginScreen({ navigation }) {
  const [name, setName] = useState("");

  async function handleLogin() {
    const finalName = name.trim() || "Usuario";
    await saveUserName(finalName);
    navigation.replace("Tabs");
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>FinanzApp</Text>
      <Text style={styles.subtitle}>Controla tus ingresos y gastos</Text>

      <CustomInput
        label="¿Cómo te llamas?"
        value={name}
        onChangeText={setName}
        placeholder="Tu nombre"
      />

      <CustomButton label="Entrar" onPress={handleLogin} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.navy,
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 32,
  },
});
