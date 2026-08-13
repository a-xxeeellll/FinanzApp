# FinanzApp

App de finanzas personales — proyecto final de Desarrollo Multiplataforma (React + Expo).
Equipo: Karen Sthefanie Trejo Garduño y Axel.

## Cómo correrla

1. Instalar dependencias:
   ```
   npm install
   ```
2. Levantar el proyecto con Expo:
   ```
   npx expo start
   ```
3. Escanear el código QR con la app Expo Go (Android/iOS), o presionar `w` para abrirla en el navegador.

No requiere backend ni configurar nada más: los movimientos se guardan localmente en el dispositivo con AsyncStorage.

## Estructura del proyecto

```
/src
  /screens       Pantallas: Login, Dashboard, Historial, Agregar, Perfil
  /components    Componentes reutilizables (ver abajo)
  /navigation    AppNavigator (stack) y TabNavigator (tabs)
  /context       FinanceContext: estado global de los movimientos
  /hooks         useSummary, useExchangeRate (lógica reutilizable)
  /services      storageService (AsyncStorage) y api (fetch a API externa)
  /utils         formatCurrency, formatDate
  /constants     colors, categories
```

## Mapeo con los puntos que se evalúan en la presentación

**1. Definición del problema** — ver la propuesta del proyecto (primera entrega). Objetivo: dar visibilidad clara de ingresos/gastos y saldo, sin depender de notas u hojas de cálculo.

**2. Diseño de la aplicación**
- Pantallas: Login → Tabs (Dashboard, Historial, Agregar, Perfil).
- Flujo de navegación: `src/navigation/AppNavigator.js` (stack) contiene `src/navigation/TabNavigator.js` (tabs).

**3. Arquitectura del proyecto**
- Pantallas → `/src/screens`
- Componentes → `/src/components`
- Recursos → `/src/constants` (categorías, colores)
- Servicios → `/src/services` (AsyncStorage, API)
- Hooks → `/src/hooks` (useSummary, useExchangeRate)
- Utilidades → `/src/utils` (formatCurrency, formatDate)

**4. Componentes reutilizables**
- `TransactionItem`: se usa en Dashboard e Historial.
- `SummaryCard`: se usa 3 veces en Dashboard (ingresos, gastos, saldo).
- `CustomButton` / `CustomInput`: reutilizados en Login, Agregar y Perfil.
- `EmptyState`: reutilizado en Dashboard e Historial.
- Separación de responsabilidades: ningún componente llama directo a AsyncStorage o fetch; todo pasa por `/src/services`.

**5. React**
- Componentes funcionales + JSX en todas las pantallas y componentes.
- Props: por ejemplo `TransactionItem({ transaction, onDelete })`.
- useState: campos del formulario en `AgregarScreen`, filtro en `HistorialScreen`.
- Eventos: `onPress`, `onChangeText`, `onLongPress`.
- Renderizado condicional: `EmptyState` cuando no hay movimientos; loader mientras carga AsyncStorage o la API.

**6. Expo** — el proyecto corre con `npx expo start` (ver arriba).

**7. Persistencia y consumo de datos**
- Persistencia local: `src/services/storageService.js` (AsyncStorage).
- Consumo de API REST: `src/services/api.js` consulta una API pública de tipo de cambio (MXN → USD) y el resultado se muestra en el Dashboard.

## Alcance (núcleo vs. extras)

Implementado en esta versión (núcleo obligatorio): login simple, registro de ingresos/gastos, categorías, historial con filtros, dashboard con resumen y tipo de cambio, persistencia local.

Pendiente para siguientes entregas (extras): presupuestos con alertas, metas de ahorro, notificaciones, respaldo remoto de datos.
