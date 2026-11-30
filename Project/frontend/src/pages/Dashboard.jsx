import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Spinner from '../components/Spinner';
import {
  getTransactions,
  createTransaction,
  deleteTransaction,
} from '../services/api';
const Dashboard = ({ user }) => {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchAll = async () => {
      try {
        const data = await getTransactions(user.token);
        setTransactions(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load transactions');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, [user, navigate]);

  const handleCreate = async (txData) => {
    try {
      const created = await createTransaction(txData, user.token);
      setTransactions((prev) => [created, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Sorry, Could not add transaction');
    }
  };
  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id, user.token);
      setTransactions((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Sorry, Could not delete transaction');
    }
  };
  if (!user) return null;
  if (isLoading) return <Spinner />;

  const visibleTransactions =
    filter === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filter);

  return (
    <>
      <section className="heading">
        <h1>Welcome, {user.name}</h1>
        <p>Track your personal income, expenses, and current balance</p>
      </section>

      {error && <div className="error-msg">{error}</div>}

      <SummaryCards transactions={transactions} />
      <TransactionForm onCreate={handleCreate} />

      <div className="filter-bar">
        <h3>Recent Transactions</h3>
        <div className="filter-buttons">
          {['all', 'income', 'expense'].map((item) => (
            <button
              key={item}
              className={`filter-btn ${filter === item ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <TransactionList
        transactions={visibleTransactions}
        onDelete={handleDelete}
      />
    </>
  );
};

export default Dashboard;