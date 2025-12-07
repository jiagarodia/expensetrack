export default function ExpenseList({ expenses }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">Your Expenses</h2>
      <ul className="space-y-3">
        {expenses.map((e) => (
          <li
            key={e.id}
            className="flex justify-between p-2 border-b border-gray-200"
          >
            <span>{e.title} ({e.category})</span>
            <span className="font-semibold">₹{e.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
