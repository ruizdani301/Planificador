import AmountDisplay  from "./AmountDisplay";
import { useBudget } from "../hooks/useBudget";
import {CircularProgressbar, buildStyles} from "react-circular-progressbar" 
 import 'react-circular-progressbar/dist/styles.css';
export default function BudgetTracker() {
    const {state, totalExpenses, remainingBudget, dispatch} = useBudget()

    const percentage = +((totalExpenses/state.budget) * 100).toFixed(2)
    return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex justify-center">
            <CircularProgressbar
            value={percentage}
            styles={buildStyles({
                pathColor:percentage === 100 ? `#DC2626` : `#3B82F6`,
                trailColor: `#F5F5F5`,
                textColor: percentage === 100 ? `#DC2626` : `#3B82F6`,


            })}
            text={`${percentage}%`}/>

        </div>
        <div className="flex flex-col justify-center items-center gap-8">
            <button
                type="button"
                className="bg-pink-600 w-full p-2 text-white font-bold uppercase rounded-md hover:bg-green-500 cursor-pointer transition-colors"
                onClick={()=> dispatch({type:"reset-app"})}
            >
                Reset app
            </button>
            <AmountDisplay
                label="Presupuesto"
                amount={state.budget}/>
            <AmountDisplay
                label="Gastado"
                amount={totalExpenses}/>
             <AmountDisplay
                label="saldo"
                amount={remainingBudget}/>


        </div>
    </div>
  );
}