import React, { useState, useEffect } from 'react';
import { detectCategory, categoryIcons } from '../utils/categorizer';
import './ExpenseForm.css';

const ExpenseForm = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Other');
  const [note, setNote] = useState('');

  // Smart Detection
  useEffect(() => {
    if (text.length > 2) {
      const detected = detectCategory(text);
      if (detected !== 'Other') {
        setCategory(detected);
      }
    }
  }, [text]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: +amount,
      category: amount > 0 ? 'Income' : category,
      note,
      date: new Date().toISOString().split('T')[0]
    };

    onAdd(newTransaction);
    setText('');
    setAmount('');
    setCategory('Other');
    setNote('');
  };

  return (
    <div className="glass-card form-card">
      <h3>ADD TRANSACTION</h3>
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-control flex-2">
            <label>Description</label>
            <input 
              type="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="e.g. Pizza, Uber, Salary" 
            />
          </div>
          <div className="form-control flex-1">
            <label>Amount</label>
            <input 
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="0.00" 
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-control flex-1">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {Object.keys(categoryIcons).map(cat => (
                <option key={cat} value={cat}>{categoryIcons[cat]} {cat}</option>
              ))}
            </select>
          </div>
          <div className="form-control flex-2">
            <label>Note (Optional)</label>
            <input 
              type="text" 
              value={note} 
              onChange={(e) => setNote(e.target.value)} 
              placeholder="Add a note..." 
            />
          </div>
        </div>

        <button className="btn-add">Add Transaction</button>
      </form>
    </div>
  );
};

export default ExpenseForm;
