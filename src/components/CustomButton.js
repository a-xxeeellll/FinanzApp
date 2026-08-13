import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

// Botón reutilizable usado en Login, Agregar y Perfil, para no repetir
// estilos de botón en cada pantalla.
export default function CustomButton({ label, onPress, variant = "primary" }) {
  const isPrimary = variant === "primary";
  return (
    <TouchableOpacity
      style={[styles.button, isPrimary ? styles.primary : styles.secondary]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.label, isPrimary ? styles.labelPrimary : styles.labelSecondary]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  primary: {
    backgroundColor: COLORS.navy,
  },
  secondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: COLORS.gasto,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
  },
  labelPrimary: {
    color: "#FFFFFF",
  },
  labelSecondary: {
    color: COLORS.gasto,
  },
});
