import { useState } from 'react';
const TransactionForm = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const onSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;
    onCreate({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
    });
      setTitle('');
      setAmount('');
  };

  return (
    <form className="tx-form" onSubmit={onSubmit}>
      <div className="tx-form-grid">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Groceries, Salary"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="amount">Amount (€)</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="type">Type</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Food">Food</option>
            <option value="Housing">Housing</option>
            <option value="Transport">Transport</option>
            <option value="Salary">Salary</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <button type="submit" className="btn btn-block">
        Add Transaction
      </button>
    </form>
  );
};
export default TransactionForm;