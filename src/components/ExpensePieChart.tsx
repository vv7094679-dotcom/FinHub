import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { mockExpenseCategories } from '../data/mockData';
import './ExpensePieChart.css';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e', '#06b6d4'];

export function ExpensePieChart() {
  return (
    <div className="pie-chart-container">
      <h2 className="chart-title">Expense Breakdown</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={mockExpenseCategories}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="amount"
          >
            {mockExpenseCategories.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value}`} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
