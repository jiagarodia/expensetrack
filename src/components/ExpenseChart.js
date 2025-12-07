import { Bar, Pie } from "react-chartjs-2";
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale } from "chart.js";

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale);

export default function ExpenseChart({ expenses }) {
  const categories = ["Food", "Travel", "Shopping", "Bills", "Other"];

  const totals = categories.map((cat) => {
    return expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0);
  });

  const data = {
    labels: categories,
    datasets: [
      {
        label: "Amount Spent",
        data: totals,
        backgroundColor: ["#4F46E5", "#F59E0B", "#10B981", "#EF4444", "#6B7280"],
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
      <div className="bg-white p-4 shadow rounded-xl">
        <h2 className="text-xl font-bold mb-2">Category Wise Spending (Bar)</h2>
        <Bar data={data} />
      </div>

      <div className="bg-white p-4 shadow rounded-xl">
        <h2 className="text-xl font-bold mb-2">Spending Distribution (Pie)</h2>
        <Pie data={data} />
      </div>
    </div>
  );
}
