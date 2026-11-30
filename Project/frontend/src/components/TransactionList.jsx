import { FaTrash } from 'react-icons/fa';

const TransactionList = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return <p style={{ textAlign: 'center', color: '#64748b' }}>No transactions recorded yet.</p>;
  }
  return (
    <div className="tx-list">
      {transactions.map((tx) => (
        <div key={tx._id} className={`tx-item ${tx.type}`}>
          <div>
            <strong>{tx.title}</strong>
            <div className="tx-meta">
              {tx.category} • {new Date(tx.createdAt).toLocaleDateString()}
            </div>
          </div>
          <div className="tx-right">
            <span
              className={`tx-amount ${
                tx.type === 'income' ? 'text-income' : 'text-expense'
              }`}
            >
              {tx.type === 'income' ? '+' : '-'}€{tx.amount.toFixed(2)}
            </span>
            <button
              className="delete-btn"
              title="Delete"
              onClick={() => onDelete(tx._id)}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
export default TransactionList;