import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (exp) => {
    setExpenses([exp, ...expenses]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">ExpenseTrack Dashboard</h1>

      <ExpenseForm addExpense={addExpense} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <ExpenseList expenses={expenses} />
        <ExpenseChart expenses={expenses} />
      </div>
    </div>
  );
}
