import React, { createContext, useContext, useState, useEffect } from "react";
import { getTransactions, saveTransactions } from "../services/storageService";

// Context API: guarda la lista de movimientos en un solo lugar para que
// cualquier pantalla pueda leerla o
// modificarla sin pasar props manualmente de pantalla en pantalla.
const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Al montar la app, carga los movimientos guardados en AsyncStorage.
  useEffect(() => {
    (async () => {
      const stored = await getTransactions();
      setTransactions(stored);
      setLoading(false);
    })();
  }, []);

  async function addTransaction(transaction) {
    const updated = [transaction, ...transactions];
    setTransactions(updated);
    await saveTransactions(updated);
  }

  async function removeTransaction(id) {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    await saveTransactions(updated);
  }

  async function clearTransactions() {
    setTransactions([]);
    await saveTransactions([]);
  }

  return (
    <FinanceContext.Provider
      value={{ transactions, loading, addTransaction, removeTransaction, clearTransactions }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

// Hook de acceso al context. Las pantallas hacen: const { transactions } = useFinance();
export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance debe usarse dentro de un FinanceProvider");
  }
  return context;
}
