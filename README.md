# 💰 Planificador de Gastos
 

Esta aplicación permite llevar un control de presupuesto y gastos personales, mostrando un resumen de ingresos, gastos, y balance restante. Está desarrollada en **React + TypeScript** y organizada en componentes reutilizables.

---

## 🚀 Estructura del proyecto
```
src/
├── componentes/ # Componentes principales de la interfaz
│ ├── AmountDisplay.tsx → Muestra el total disponible, gastado y restante.
│ ├── BudgetForm.tsx → Formulario para definir el presupuesto inicial.
│ ├── BudgetTracker.tsx → Contenedor principal del presupuesto.
│ ├── ErrorMessage.tsx → Muestra mensajes de error o validación.
│ ├── ExpenseDetail.tsx → Detalle individual de un gasto.
│ ├── ExpenseForm.tsx → Formulario para agregar nuevos gastos.
│ ├── ExpenseList.tsx → Lista de todos los gastos registrados.
│ ├── ExpenseModal.tsx → Modal para editar o agregar gastos.
│ ├── FilterByCategory.tsx → Filtro de gastos por categoría.
│
├── context/
│ ├── BudgetContext.tsx → Contexto global que maneja el estado del presupuesto.
│
├── data/
│ ├── categories.ts → Lista de categorías disponibles para gastos.
│
├── hooks/
│ ├── useBudget.ts → Hook personalizado para acceder al contexto del presupuesto.
│
├── reducers/
│ ├── budget-reducer.ts → Reducer que define las acciones sobre el estado global.
│
├── types/
│ ├── index.ts → Tipos y definiciones de TypeScript usados en toda la app.
│
├── utils/
│ ├── index.ts → Funciones utilitarias (formateo de fechas, cálculos, etc.).
│
├── App.tsx → Punto principal de la aplicación.
├── index.css → Estilos globales.
├── main.tsx → Renderizado del componente raíz.
```
---

## 🧠 Lógica general

1. **Context + Reducer:**  
   Manejan el estado global del presupuesto (monto total, gastos, balance, etc.).

2. **Hooks personalizados:**  
   `useBudget` permite acceder fácilmente al contexto desde cualquier componente.

3. **Componentes:**  
   Cada parte visual (formulario, lista, resumen) está separada en un componente funcional con TypeScript.

4. **Cálculos realizados:**  
   - **Presupuesto restante:**  
     ```ts
     const remaining = budget - totalExpenses;
     ```
   - **Porcentaje gastado:**  
     ```ts
     const percentage = (totalExpenses / budget) * 100;
     ```
   - **Validación de campos vacíos:**  
     ```ts
     if (Object.values(expense).includes("")) {
       setError("Todos los campos son obligatorios");
     }
     ```

---

## ⚙️ Tecnologías usadas

- **React** (con TypeScript)
- **Context API + useReducer**
- **Vite** (para desarrollo rápido)
- **CSS / Tailwind (opcional)** para estilos
- **Local Storage** (para persistencia de datos)

---

## 🏃 Cómo ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Ejecutar el entorno de desarrollo
npm run dev
