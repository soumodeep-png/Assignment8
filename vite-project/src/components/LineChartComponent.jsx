import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { useExpense } from '../context/ExpenseContext';
import { MONTHS } from '../utils/constants';
import './Charts.css';

export default function LineChartComponent() {
  const { state } = useExpense();
  const { transactions, filter } = state;

  const filtered = transactions.filter((t) => {
    const d = new Date(t.date);
    return (
      t.type === 'expense' &&
      d.getMonth() === filter.month &&
      d.getFullYear() === filter.year
    );
  });

  const dayMap = filtered.reduce((acc, t) => {
    const day = parseInt(t.date.split('-')[2]);
    acc[day] = (acc[day] || 0) + t.amount;
    return acc;
  }, {});

  const daysInMonth = new Date(filter.year, filter.month + 1, 0).getDate();
  const data = Array.from({ length: daysInMonth }, (_, i) => ({
    day: i + 1,
    Expenses: parseFloat((dayMap[i + 1] || 0).toFixed(2)),
  }));

  const activeDays = data.filter((d) => d.Expenses > 0);
  const avg = activeDays.length > 0
    ? activeDays.reduce((s, d) => s + d.Expenses, 0) / activeDays.length
    : 0;

  const monthName = MONTHS[filter.month];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length && payload[0].value > 0) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{monthName} {label}</p>
          <p className="tooltip-value">₹{payload[0].value.toLocaleString('en-IN')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card">
      <h3 className="chart-title">
        📉 Daily Spending — {monthName} {filter.year}
        {avg > 0 && (
          <span style={{ marginLeft: 'auto', fontSize: '0.75rem', fontWeight: 600, color: 'var(--txt-3)' }}>
            avg ₹{avg.toLocaleString('en-IN', { maximumFractionDigits: 0 })}/day
          </span>
        )}
      </h3>
      {filtered.length === 0 ? (
        <div className="chart-empty">
          <span className="chart-empty-icon">📉</span>
          No expenses recorded this month
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 0" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 10, fill: 'var(--txt-3)' }}
              axisLine={false}
              tickLine={false}
              interval={4}
            />
            <YAxis
              tickFormatter={(v) => `₹${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`}
              tick={{ fontSize: 10, fill: 'var(--txt-3)' }}
              axisLine={false}
              tickLine={false}
              width={44}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--accent)', strokeWidth: 1.5, strokeDasharray: '4 2' }} />
            {avg > 0 && (
              <ReferenceLine
                y={avg}
                stroke="#f97316"
                strokeWidth={1.5}
                strokeDasharray="6 3"
                label={{
                  value: `Avg`,
                  fill: '#f97316',
                  fontSize: 10,
                  fontWeight: 700,
                  position: 'right',
                }}
              />
            )}
            <Area
              type="monotone"
              dataKey="Expenses"
              stroke="var(--accent)"
              strokeWidth={2}
              fill="url(#expGrad)"
              dot={false}
              activeDot={{ r: 4, fill: 'var(--accent)', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
