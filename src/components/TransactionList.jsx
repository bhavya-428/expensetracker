import React, { useState } from 'react';
import { categoryIcons } from '../utils/categorizer';
import './TransactionList.css';

const TransactionList = ({ transactions, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState({});

  const startEdit = (t) => {
    setEditingId(t.id);
    setEditValue(t);
  };

  const saveEdit = () => {
    onEdit(editValue);
    setEditingId(null);
  };

  return (
    <div className="glass-card list-card">
      <h3>HISTORY</h3>
      <div className="table-wrapper">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-msg">No transactions found.</td>
              </tr>
            ) : (
              transactions.map(t => (
                <tr key={t.id} className={t.amount < 0 ? 'row-expense' : 'row-income'}>
                  <td>{t.date}</td>
                  <td className="cat-cell">
                    {editingId === t.id ? (
                      <select 
                        value={editValue.category} 
                        onChange={(e) => setEditValue({...editValue, category: e.target.value})}
                      >
                        {Object.keys(categoryIcons).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                    ) : (
                      <span className="cat-tag">
                        {categoryIcons[t.category] || categoryIcons.Other} {t.category}
                      </span>
                    )}
                  </td>
                  <td>
                    {editingId === t.id ? (
                      <input 
                        type="text" 
                        value={editValue.text} 
                        onChange={(e) => setEditValue({...editValue, text: e.target.value})}
                      />
                    ) : t.text}
                  </td>
                  <td className={`amount-cell ${t.amount < 0 ? 'minus' : 'plus'}`}>
                    {editingId === t.id ? (
                      <input 
                        type="number" 
                        value={editValue.amount} 
                        onChange={(e) => setEditValue({...editValue, amount: +e.target.value})}
                      />
                    ) : (
                      `${t.amount < 0 ? '-' : '+'}₹${Math.abs(t.amount)}`
                    )}
                  </td>
                  <td className="actions-cell">
                    {editingId === t.id ? (
                      <div className="edit-actions">
                        <button onClick={saveEdit} className="save-btn">Check</button>
                        <button onClick={() => setEditingId(null)} className="cancel-btn">X</button>
                      </div>
                    ) : (
                      <div className="row-actions">
                        <button onClick={() => startEdit(t)} className="edit-btn">Edit</button>
                        <button onClick={() => onDelete(t.id)} className="delete-btn">Delete</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
