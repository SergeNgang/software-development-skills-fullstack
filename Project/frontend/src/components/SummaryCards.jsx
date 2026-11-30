const SummaryCards = ({ transactions }) => {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;
  return (
    <div className="summary-grid">
      <div className="summary-card">
        <span>Total Balance</span>
        <strong>€{balance.toFixed(2)}</strong>
      </div>
      <div className="summary-card">
        <span>Salary</span>
        <strong className="text-income">+€{income.toFixed(2)}</strong>
      </div>
      <div className="summary-card">
        <span>Expenditure</span>
        <strong className="text-expense">-€{expense.toFixed(2)}</strong>
      </div>
    </div>
  );
};
export default SummaryCards;