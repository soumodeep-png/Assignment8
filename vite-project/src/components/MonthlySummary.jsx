import { useExpense } from '../context/ExpenseContext';
import './MonthlySummary.css';

export default function MonthlySummary() {
  const { state } = useExpense();
  const { transactions, filter } = state;

  const filtered = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === filter.month && d.getFullYear() === filter.year;
  });

  const totalIncome = filtered
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = filtered
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0.0';

  const fmt = (n) =>
    '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const cards = [
    {
      cls: 'income-card',
      label: 'Income',
      icon: '💰',
      amountCls: 'income',
      amount: fmt(totalIncome),
      trend: `${filtered.filter((t) => t.type === 'income').length} transactions`,
    },
    {
      cls: 'expense-card',
      label: 'Expenses',
      icon: '💸',
      amountCls: 'expense',
      amount: fmt(totalExpense),
      trend: `${filtered.filter((t) => t.type === 'expense').length} transactions`,
    },
    {
      cls: `balance-card ${balance >= 0 ? 'positive' : 'negative'}`,
      label: 'Net Balance',
      icon: balance >= 0 ? '📈' : '📉',
      amountCls: balance >= 0 ? 'income' : 'expense',
      amount: fmt(Math.abs(balance)),
      trend: balance >= 0 ? 'You\'re in the green!' : 'Expenses exceed income',
    },
    {
      cls: 'savings-card',
      label: 'Savings Rate',
      icon: '🎯',
      amountCls: 'neutral',
      amount: `${savingsRate}%`,
      trend: savingsRate > 0 ? 'of income saved' : 'Nothing saved yet',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className={`summary-card ${card.cls}`}>
          <div className="summary-top">
            <span className="summary-label">{card.label}</span>
            <div className="summary-icon-wrap">{card.icon}</div>
          </div>
          <span className={`summary-amount ${card.amountCls}`}>{card.amount}</span>
          <div className="summary-trend">{card.trend}</div>
        </div>
      ))}
    </div>
  );
}
