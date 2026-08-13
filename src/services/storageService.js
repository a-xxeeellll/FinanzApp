import AsyncStorage from "@react-native-async-storage/async-storage";

// Este archivo es el ÚNICO lugar del proyecto que llama a AsyncStorage
// directamente. Ningún componente ni pantalla lo toca de forma directa:
// todos pasan por estas funciones. Esto es "separación de responsabilidades"
// (punto 4 de la rúbrica) y facilita explicar/cambiar la persistencia
// (por ejemplo, migrar a una base de datos) sin tocar el resto de la app.

const TRANSACTIONS_KEY = "@finanzapp/transactions";
const USER_KEY = "@finanzapp/user";

export async function getTransactions() {
  try {
    const raw = await AsyncStorage.getItem(TRANSACTIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Error leyendo movimientos:", error);
    return [];
  }
}

export async function saveTransactions(transactions) {
  try {
    await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
    return true;
  } catch (error) {
    console.error("Error guardando movimientos:", error);
    return false;
  }
}

export async function saveUserName(name) {
  try {
    await AsyncStorage.setItem(USER_KEY, name);
    return true;
  } catch (error) {
    console.error("Error guardando usuario:", error);
    return false;
  }
}

export async function getUserName() {
  try {
    return await AsyncStorage.getItem(USER_KEY);
  } catch (error) {
    console.error("Error leyendo usuario:", error);
    return null;
  }
}

export async function clearAllData() {
  try {
    await AsyncStorage.multiRemove([TRANSACTIONS_KEY, USER_KEY]);
    return true;
  } catch (error) {
    console.error("Error borrando datos:", error);
    return false;
  }
}
