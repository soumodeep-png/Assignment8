import { useState } from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import MonthlySummary from './components/MonthlySummary';
import AddTransactionForm from './components/AddTransactionForm';
import FilterBar from './components/FilterBar';
import TransactionList from './components/TransactionList';
import PieChartComponent from './components/PieChartComponent';
import BarChartComponent from './components/BarChartComponent';
import LineChartComponent from './components/LineChartComponent';
import './App.css';

const TABS = [
  { id: 'Overview',      icon: '⌂',  label: 'Overview' },
  { id: 'Transactions',  icon: '☰',  label: 'Transactions' },
  { id: 'Charts',        icon: '◈',  label: 'Analytics' },
];

function App() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ExpenseProvider>
      <div className={`app-root ${darkMode ? 'dark' : ''}`}>

        {/* ── Header ── */}
        <header className="app-header">
          <div className="header-left">
            <span className="logo">💼</span>
            <div>
              <h1 className="app-title">
                Expense<span>Tracker</span>
              </h1>
              <p className="app-subtitle">Track · Analyse · Save</p>
            </div>
          </div>
          <div className="header-right">
            <button
              className="dark-toggle"
              onClick={() => setDarkMode((p) => !p)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀' : '☾'}
            </button>
          </div>
        </header>

        {/* ── Tab Nav ── */}
        <nav className="tab-nav" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        {/* ── Main ── */}
        <main className="app-main">

          {/* Summary always visible */}
          <MonthlySummary />

          {activeTab === 'Overview' && (
            <div className="overview-grid">
              <AddTransactionForm />
              <PieChartComponent />
            </div>
          )}

          {activeTab === 'Transactions' && (
            <div className="transactions-view">
              <FilterBar />
              <TransactionList />
            </div>
          )}

          {activeTab === 'Charts' && (
            <div className="charts-view">
              <FilterBar />
              <div className="charts-grid">
                <BarChartComponent />
                <PieChartComponent />
                <div className="chart-full">
                  <LineChartComponent />
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ── Footer ── */}
        <footer className="app-footer">
          Assignment 8 · Expense Tracker SPA · Data persisted in localStorage
        </footer>
      </div>
    </ExpenseProvider>
  );
}

export default App;
