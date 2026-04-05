import { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { AlertCircle } from 'lucide-react';
import './Insights.css';

export function Insights() {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    if (transactions.length === 0) {
      return null;
    }

    // Calculate highest spending category
    const categorySpending: { [key: string]: number } = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
      });

    const highestCategory = Object.entries(categorySpending).sort(([, a], [, b]) => b - a)[0];

    // Calculate monthly totals
    const monthlyData: { [key: string]: { income: number; expense: number } } = {};
    transactions.forEach((t) => {
      const monthKey = t.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expense: 0 };
      }
      if (t.type === 'income') {
        monthlyData[monthKey].income += t.amount;
      } else {
        monthlyData[monthKey].expense += t.amount;
      }
    });

    const monthlyEntries = Object.entries(monthlyData).sort((a, b) => {
      const dateA = new Date(a[0]);
      const dateB = new Date(b[0]);
      return dateB.getTime() - dateA.getTime();
    });

    // Calculate savings rate
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const savingsRate = totalIncome > 0 ? parseFloat(((totalIncome - totalExpense) / totalIncome * 100).toFixed(1)) : 0;

    // Average transaction amount
    const avgTransaction = (
      transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
    ).toFixed(2);

    return {
      highestCategory: highestCategory ? { category: highestCategory[0], amount: highestCategory[1] } : null,
      monthlyData: monthlyEntries.slice(0, 3),
      savingsRate,
      avgTransaction,
      totalTransactions: transactions.length,
      totalIncome,
      totalExpense,
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="insights-container">
        <h2 className="insights-title">📊 Insights</h2>
        <div className="insights-empty">No data available yet</div>
      </div>
    );
  }

  return (
    <div className="insights-container">
      <h2 className="insights-title">📊 Insights & Analytics</h2>
      <div className="insights-grid">
        {/* Highest Spending Category */}
        {insights.highestCategory && (
          <div className="insight-card">
            <div className="insight-header">
              <h3 className="insight-label">Top Spending Category</h3>
              <span className="insight-icon">💸</span>
            </div>
            <div className="insight-value">{insights.highestCategory.category}</div>
            <div className="insight-detail">${insights.highestCategory.amount.toFixed(2)}</div>
          </div>
        )}

        {/* Savings Rate */}
        <div className="insight-card">
          <div className="insight-header">
            <h3 className="insight-label">Savings Rate</h3>
            <span className="insight-icon">🎯</span>
          </div>
          <div className="insight-value">{insights.savingsRate}%</div>
          <div className="insight-detail">
            {Number(insights.savingsRate) >= 20 ? '✅ Excellent' : Number(insights.savingsRate) >= 10 ? '⚠️ Good' : '❌ Low'}
          </div>
        </div>

        {/* Average Transaction */}
        <div className="insight-card">
          <div className="insight-header">
            <h3 className="insight-label">Average Transaction</h3>
            <span className="insight-icon">📈</span>
          </div>
          <div className="insight-value">${insights.avgTransaction}</div>
          <div className="insight-detail">{insights.totalTransactions} transactions</div>
        </div>

        {/* Income vs Expense Ratio */}
        <div className="insight-card">
          <div className="insight-header">
            <h3 className="insight-label">Balance</h3>
            <span className="insight-icon">⚖️</span>
          </div>
          <div className="insight-value">
            ${(insights.totalIncome - insights.totalExpense).toFixed(2)}
          </div>
          <div className="insight-detail">
            Income: ${insights.totalIncome.toFixed(2)} | Expense: ${insights.totalExpense.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Monthly Comparison */}
      {insights.monthlyData.length > 0 && (
        <div className="monthly-comparison">
          <h3 className="comparison-title">📅 Monthly Comparison</h3>
          <div className="comparison-table">
            <div className="comparison-header">
              <div className="col-month">Month</div>
              <div className="col-income">Income</div>
              <div className="col-expense">Expense</div>
              <div className="col-net">Net</div>
            </div>
            {insights.monthlyData.map(([month, data]) => (
              <div key={month} className="comparison-row">
                <div className="col-month">{month}</div>
                <div className="col-income positive">${data.income.toFixed(2)}</div>
                <div className="col-expense negative">${data.expense.toFixed(2)}</div>
                <div className={`col-net ${data.income - data.expense >= 0 ? 'positive' : 'negative'}`}>
                  ${(data.income - data.expense).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tip Card */}
      <div className="insight-tip">
        <AlertCircle size={20} />
        <div>
          <strong>Tip:</strong> Track your transactions regularly to identify spending patterns and opportunities to save more.
        </div>
      </div>
    </div>
  );
}
