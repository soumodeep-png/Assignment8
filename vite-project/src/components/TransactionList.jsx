import { useExpense } from '../context/ExpenseContext';
import { exportToCSV } from '../utils/storage';
import './TransactionList.css';

export default function TransactionList() {
  const { state, dispatch } = useExpense();
  const { transactions, filter } = state;

  const filtered = transactions.filter((t) => {
    const d = new Date(t.date);
    const matchMonth = d.getMonth() === filter.month && d.getFullYear() === filter.year;
    const matchType = filter.type === 'All' || t.type === filter.type;
    const matchCat = filter.category === 'All' || t.category === filter.category;
    const matchSearch =
      !filter.search ||
      t.description.toLowerCase().includes(filter.search.toLowerCase()) ||
      t.category.toLowerCase().includes(filter.search.toLowerCase());
    return matchMonth && matchType && matchCat && matchSearch;
  });

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const fmt = (n) =>
    '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="list-card">
      <div className="list-header">
        <div className="list-title">
          Transactions
          <span className="list-count">{filtered.length}</span>
        </div>
        <button
          className="export-btn"
          onClick={() => exportToCSV(filtered)}
          disabled={filtered.length === 0}
        >
          ↓ Export CSV
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🗒️</span>
          <p className="empty-title">No transactions found</p>
          <p className="empty-sub">
            Try adjusting your filters or add a new transaction.
          </p>
        </div>
      ) : (
        <div className="transaction-list">
          {filtered.map((t) => (
            <div key={t.id} className={`transaction-item ${t.type}`}>
              <div className="tx-dot" />
              <div className="tx-left">
                <div className="tx-desc">{t.description}</div>
                <div className="tx-meta">
                  <span className="tx-category">{t.category}</span>
                  <span className="tx-date">{formatDate(t.date)}</span>
                </div>
              </div>
              <div className="tx-right">
                <span className={`tx-amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '−'}{fmt(t.amount)}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(t.id)}
                  title="Delete transaction"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
