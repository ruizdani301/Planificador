//1) Primer paso crear el provider que es de donde vienen los datos
    // Como los datos llegan al reducer se importan el reducer y el estado inicial
//
// 2) se importa createContext funcion desde react para crear nuestro context
// 3) se pasa el context al return del provider
// 4) se usa children que envuelve todos los hijos de un componente
import {useReducer, createContext} from 'react';
import {budgetReducer, initialState} from '../reducers/budget-reducer'
import type {BudgetAction, BudgetState} from '../reducers/budget-reducer'
import {useMemo} from "react"
type BudgetContextProps = {
  state: BudgetState;
  dispatch: React.Dispatch<BudgetAction>;
  totalExpenses: number;
  remainingBudget: number

};

// es la definicion de tipo mas comun para children
type BudgetProviderProps = {
  children: React.ReactNode;
};

// Aqui se crea el context
export const BudgetContext = createContext<BudgetContextProps>(null!)

// Aqui se crea el provider
export const BudgetProvider = ({children}: BudgetProviderProps) => {

  const [state, dispatch] = useReducer(budgetReducer, initialState)

  const totalExpenses = useMemo(()=> state.expenses.reduce((total, expense)=> expense.amount + total,0),[state.expenses])
  const  remainingBudget = state.budget - totalExpenses
    return (
        // de esta manera relacionamos el provider con el context
        <BudgetContext.Provider
            value={{state,
            dispatch,
            totalExpenses,
            remainingBudget
          }}
        >
        {children}
        </BudgetContext.Provider>

    );
};