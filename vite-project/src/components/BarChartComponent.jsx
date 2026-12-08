import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts';
import { useExpense } from '../context/ExpenseContext';
import { MONTHS } from '../utils/constants';
import './Charts.css';

export default function BarChartComponent() {
  const { state } = useExpense();
  const { transactions, filter } = state;

  const data = MONTHS.map((month, idx) => {
    const monthTx = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === idx && d.getFullYear() === filter.year;
    });
    const income = monthTx
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const expense = monthTx
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
    return {
      month: month.slice(0, 3),
      Income: parseFloat(income.toFixed(2)),
      Expense: parseFloat(expense.toFixed(2)),
      isActive: idx === filter.month,
    };
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label} {filter.year}</p>
          {payload.map((p) => (
            <p key={p.name} style={{ color: p.color || (p.name === 'Income' ? '#4ade80' : '#f87171') }}>
              {p.name}: ₹{p.value.toLocaleString('en-IN')}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const fmtY = (v) =>
    v >= 100000
      ? `₹${(v / 100000).toFixed(1)}L`
      : v >= 1000
      ? `₹${(v / 1000).toFixed(0)}k`
      : `₹${v}`;

  return (
    <div className="chart-card">
      <h3 className="chart-title">📊 Income vs Expenses — {filter.year}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barGap={3}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'var(--txt-3)', fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmtY}
            tick={{ fontSize: 11, fill: 'var(--txt-3)' }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--border-soft)', radius: 6 }} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(v) => (
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--txt-2)' }}>{v}</span>
            )}
          />
          <Bar dataKey="Income" fill="#22c55e" radius={[5, 5, 0, 0]} maxBarSize={28}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.isActive ? '#16a34a' : '#86efac'} />
            ))}
          </Bar>
          <Bar dataKey="Expense" fill="#ef4444" radius={[5, 5, 0, 0]} maxBarSize={28}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.isActive ? '#dc2626' : '#fca5a5'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
