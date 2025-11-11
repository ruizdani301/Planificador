import {useMemo, useState} from 'react';
import { useBudget } from '../hooks/useBudget';

export default function BudgetForm() {

  const [budget, setBudget] = useState(0);
  const {dispatch} = useBudget();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBudget(+e.target.value)

  };

  const isValid = useMemo(() => {
    return isNaN(budget) || budget <= 0;
  }, [budget]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({type: 'add-budget', payload: {budget}});
    //(setBudget(+e.target.value)

  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex flex-col space-y-5">
          <label htmlFor="budget" className="font-bold text-center text-4xl text-gray-600 uppercase">
            Definir presupuesto
          </label>
          <input
            type="number"
            id="budget"
            className="border-1 focus:outline-none focus:border-blue-600  w-full p-2 bg-white placeholder-gray-400 border-gray-200"
            placeholder="Coloca tu presupuesto total"
            name='budget'
            value={budget}
            onChange={handleChange}
          />
          <input
            type="submit"
            value="Definir Presupuesto"
            className="bg-blue-900 w-full p-2 text-white font-bold uppercase rounded-md hover:bg-blue-700 cursor-pointer transition-colors disabled:opacity-50"
            disabled={isValid}
          />
        </div>
    </form>
  );
}