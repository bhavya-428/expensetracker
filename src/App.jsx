import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import TransactionList from './components/TransactionList';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) return JSON.parse(saved);
    return [{
      id: 1,
      text: 'Salary',
      amount: 7000,
      category: 'Income',
      note: 'Monthly salary',
      date: new Date().toISOString().split('T')[0]
    }];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const [budget] = useState(5000);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('darkMode', isDarkMode);
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [transactions, isDarkMode]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const editTransaction = (updated) => {
    setTransactions(transactions.map(t => t.id === updated.id ? updated : t));
  };

  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const budgetUsage = (totalExpenses / budget) * 100;

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'All') return true;
    const date = new Date(t.date);
    const now = new Date();
    if (filter === 'Today') return date.toDateString() === now.toDateString();
    if (filter === 'Week') {
      const weekAgo = new Date(now.setDate(now.getDate() - 7));
      return date >= weekAgo;
    }
    if (filter === 'Month') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    return true;
  });

  return (
    <div className={`container animate-fade-in ${isDarkMode ? 'dark' : ''}`}>
      <header>
        <div className="header-top">
          <h1 className="title">Expense Tracker</h1>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="theme-toggle">
            {isDarkMode ? '🌞 Light' : '🌙 Dark'}
          </button>
        </div>
        <p className="subtitle">Smart Finance Management</p>
      </header>

      {budgetUsage >= 80 && (
        <div className="alert-banner animate-fade-in">
          ⚠️ Warning: You've used {budgetUsage.toFixed(0)}% of your ₹{budget} budget!
        </div>
      )}

      <div className="main-grid">
        <div className="left-panel">
          <Dashboard transactions={transactions} budget={budget} />
          <ExpenseForm onAdd={addTransaction} />
        </div>
        <div className="right-panel">
          <div className="filter-bar glass-card">
            <button className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>All</button>
            <button className={filter === 'Today' ? 'active' : ''} onClick={() => setFilter('Today')}>Today</button>
            <button className={filter === 'Week' ? 'active' : ''} onClick={() => setFilter('Week')}>Week</button>
            <button className={filter === 'Month' ? 'active' : ''} onClick={() => setFilter('Month')}>Month</button>
          </div>
          <TransactionList 
            transactions={filteredTransactions} 
            onDelete={deleteTransaction}
            onEdit={editTransaction}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
