import { useExpense } from '../context/ExpenseContext';
import { CATEGORIES, MONTHS } from '../utils/constants';
import './FilterBar.css';

export default function FilterBar() {
  const { state, dispatch } = useExpense();
  const { filter } = state;

  const setFilter = (key, value) => {
    dispatch({ type: 'SET_FILTER', payload: { [key]: value } });
  };

  const allCategories = ['All', ...CATEGORIES.income, ...CATEGORIES.expense];
  const years = [];
  const curYear = new Date().getFullYear();
  for (let y = curYear - 3; y <= curYear + 1; y++) years.push(y);

  return (
    <div className="filter-bar">
      {/* Search */}
      <div className="filter-item search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search transactions..."
          value={filter.search}
          onChange={(e) => setFilter('search', e.target.value)}
          className="search-input"
        />
        {filter.search && (
          <button className="clear-btn" onClick={() => setFilter('search', '')}>✕</button>
        )}
      </div>

      {/* Month */}
      <select
        className="filter-select"
        value={filter.month}
        onChange={(e) => setFilter('month', parseInt(e.target.value))}
      >
        {MONTHS.map((m, i) => (
          <option key={m} value={i}>{m}</option>
        ))}
      </select>

      {/* Year */}
      <select
        className="filter-select"
        value={filter.year}
        onChange={(e) => setFilter('year', parseInt(e.target.value))}
      >
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      {/* Type */}
      <select
        className="filter-select"
        value={filter.type}
        onChange={(e) => setFilter('type', e.target.value)}
      >
        <option value="All">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category */}
      <select
        className="filter-select"
        value={filter.category}
        onChange={(e) => setFilter('category', e.target.value)}
      >
        {allCategories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}

