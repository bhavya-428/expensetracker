import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { categoryIcons } from '../utils/categorizer';
import './Dashboard.css';

const Dashboard = ({ transactions, budget }) => {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  const totalExpense = amounts
    .filter(item => item < 0)
    .reduce((acc, item) => (acc += item), 0);

  const expense = (totalExpense * -1).toFixed(2);

  // Group by category for Pie Chart
  const categoryData = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += Math.abs(t.amount);
      } else {
        acc.push({ name: t.category, value: Math.abs(t.amount) });
      }
      return acc;
    }, []);

  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="glass-card dashboard-card">
      <div className="balance-section">
        <h3>YOUR BALANCE</h3>
        <h1 className="balance-amount">₹{total}</h1>
      </div>
      
      <div className="inc-exp-container">
        <div className="stat-item income">
          <h4>INCOME</h4>
          <p className="money plus">+₹{income}</p>
        </div>
        <div className="stat-separator"></div>
        <div className="stat-item expense">
          <h4>EXPENSE</h4>
          <p className="money minus">-₹{expense}</p>
        </div>
      </div>

      <div className="analytics-section">
        <h3>SPENDING BY CATEGORY</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: 'rgba(30, 41, 59, 0.9)', border: 'none', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
