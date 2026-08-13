import React from "react";
import { StatusBar } from "expo-status-bar";
import { FinanceProvider } from "./src/context/FinanceContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <FinanceProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </FinanceProvider>
  );
}
