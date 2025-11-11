
import {categories} from '../data/categories';
import DatePicker from "react-datepicker";
import type { DraftExpense } from "../types/index";
import { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import ErrorMessage from './ErrorMessage';
import { useBudget } from '../hooks/useBudget';

export default function ExpenseForm() {
    const [expense, setExpense] = useState<DraftExpense>({

        amount: 0,
        expenseName: '',
        category: '',
        date: new Date(),
    });
    const [error, setError] = useState<string>('');
    const [previousAmount, setPreviousAmount] = useState(0)
    const {dispatch, state, remainingBudget } = useBudget();
    useEffect(() => {
        if(state.editingId) {
            const editingExpense = state.expenses.filter(current => current.id === state.editingId)[0]
            setExpense(editingExpense);
            setPreviousAmount(editingExpense.amount)
        }
    }, [state.editingId])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
 
        const { name, value } = e.target;
        setExpense({ ...expense, [name]: name === 'amount' ? Number(value) : value });
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Validamos si los campos estan llenos mirando en el sate expense
        // toma un objeto y devuelve un array con sus valores
        if(Object.values(expense).includes("")){
            setError("Todos los campos son obligatorios");
            return;
        }
         if((expense.amount-previousAmount) > remainingBudget){
            setError("El gasto se sale del presupuesto");
            return;
        }
        
        if (state.editingId) {
            console.log("update")
            dispatch({type:"update-expense", payload:{expense: {id: state.editingId,...expense}}});
          
        }else{
            console.log("add")
            dispatch({type:"add-expense", payload:{expense}});
        }
         setExpense({
            amount:0,
            expenseName:"",
            category:"",
            date: new Date()
        
    })
    setPreviousAmount(0)
   
    }
   
  return (
   <form className="space-y-5" onSubmit={handleSubmit}>
    <legend className="uppercase font-black text-2xl text-center border-b-4 border-blue-500">{state.editingId? "Guardar Cambio" : "Nuevo Gasto" }</legend>
    {error && <ErrorMessage>{error}</ErrorMessage> }
    <div className="flex flex-col gap-2">
        <label htmlFor="expenseName"
               className="block text-lg font-medium text-gray-700">
                Nombre del Gasto
               </label>
        <input type="text"
               id="expenseName"
               placeholder="añade el nombre del gasto"
               className="mt-1 block w-full border border-gray-300 bg-blue-50 rounded-md shadow-sm p-2"
               name="expenseName"
               value={expense.expenseName}
               onChange={handleChange}/>
    </div>
    <div>
        <label htmlFor="expense-amount"
               className="block text-lg font-medium text-gray-700">
                Cantidad
                </label>
        <input type="number"
               id="expense-amount"
               placeholder="añade la cantidad"
               className="mt-1 block w-full border border-gray-300  bg-blue-50 rounded-md shadow-sm p-2"
               name="amount"
               value={expense.amount}
               onChange={handleChange}/>
    </div>
    <div>
        <label htmlFor="category"
                className="block text-lg font-medium text-gray-700">
                    Categoria
        </label>
    <select 
    name="category"
    id="category"
    className="mt-1 block w-full border border-gray-300 bg-blue-50 rounded-md shadow-sm p-2"
    value={expense.category}
    onChange={handleChange}
>
        <option value="">-- Seleccione --</option>
        {categories.map(category => (
            <option 
                key={category.id}
                value={category.id}
            >
                {category.name}
            </option>
            ))}
    </select>  
        

    </div>
    <div>
        <label htmlFor="expense-amount"
                className="block text-lg font-medium text-gray-700">
                    Fecha Gasto
        </label>
        <DatePicker
            className="mt-1 block w-full border border-gray-300 bg-blue-50 rounded-md shadow-sm p-2"
            selected={expense.date} // ← muestra la fecha guardada en el estado
            onChange={(date:Date | null) => setExpense({ ...expense, date })} // ← actualiza el campo 'date'
            dateFormat="dd/MM/yyyy"
            placeholderText="Selecciona una fecha"
            />
            
    </div>
    

    <input 
        type="submit" 
        value={state.editingId? "Guardar Cambios": "Registrar Gasto"}
        className="bg-blue-600 w-full p-3 text-white uppercase font-bold hover:bg-blue-700 cursor-pointer transition-colors rounded-md"
    />
  
    </form>
  )
}