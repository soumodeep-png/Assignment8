import { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/constants';
import './AddTransactionForm.css';

export default function AddTransactionForm() {
  const { dispatch } = useExpense();
  const [form, setForm] = useState({
    type: 'expense',
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().slice(0, 10),
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid positive amount';
    if (!form.category) errs.category = 'Please select a category';
    if (!form.date) errs.date = 'Date is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      // Reset category when type changes
      if (name === 'type') updated.category = '';
      return updated;
    });
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const transaction = {
      id: Date.now().toString(),
      type: form.type,
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
      date: form.date,
    };

    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    setForm({
      type: 'expense',
      description: '',
      amount: '',
      category: '',
      date: new Date().toISOString().slice(0, 10),
    });
    setErrors({});
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  const categories = CATEGORIES[form.type];

  return (
    <div className="form-card">
      <h2 className="form-title">Add Transaction</h2>

      {success && (
      <div className="success-banner">
        <span>✓</span> Transaction added successfully!
      </div>
    )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Type Toggle */}
        <div className="type-toggle">
          <button
            type="button"
            className={`toggle-btn income ${form.type === 'income' ? 'active' : ''}`}
            onClick={() => handleChange({ target: { name: 'type', value: 'income' } })}
          >
            💰 Income
          </button>
          <button
            type="button"
            className={`toggle-btn expense ${form.type === 'expense' ? 'active' : ''}`}
            onClick={() => handleChange({ target: { name: 'type', value: 'expense' } })}
          >
            💸 Expense
          </button>
        </div>

        {/* Description */}
        <div className="field-group">
          <label>Description</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Monthly salary, Groceries..."
            className={errors.description ? 'error' : ''}
          />
          {errors.description && <span className="err-msg">{errors.description}</span>}
        </div>

        {/* Amount */}
        <div className="field-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
            className={errors.amount ? 'error' : ''}
          />
          {errors.amount && <span className="err-msg">{errors.amount}</span>}
        </div>

        {/* Category */}
        <div className="field-group">
          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={errors.category ? 'error' : ''}
          >
            <option value="">— Select Category —</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <span className="err-msg">{errors.category}</span>}
        </div>

        {/* Date */}
        <div className="field-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={errors.date ? 'error' : ''}
          />
          {errors.date && <span className="err-msg">{errors.date}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

