import { useState } from 'react';
import { ChevronDown, Search, Trash2 } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import './TransactionList.css';

interface TransactionListProps {
  showActions?: boolean;
}

export function TransactionList({ showActions = false }: TransactionListProps) {
  const { transactions, deleteTransaction, userRole, exportTransactions } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');

  const filteredAndSortedTransactions = transactions
    .filter((transaction) => {
      const matchesSearch =
        transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || transaction.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return b.date.getTime() - a.date.getTime();
      } else {
        return b.amount - a.amount;
      }
    });

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Salary': '#10b981',
      'Other Income': '#06b6d4',
      'Food & Dining': '#f97316',
      'Transportation': '#ef4444',
      'Utilities': '#8b5cf6',
      'Entertainment': '#ec4899',
      'Health & Fitness': '#06b6d4',
      'Shopping': '#f59e0b',
      'Education': '#3b82f6',
    };
    return colors[category] || '#6b7280';
  };

  const onDeleteTransaction = (id: string) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="transaction-list-container">
      <div className="transaction-header">
        <h2 className="transaction-title">Recent Transactions</h2>
        <div className="transaction-export">
          <button
            className="export-btn"
            onClick={() => exportTransactions('csv')}
            title="Export as CSV"
          >
            <span>📊 CSV</span>
          </button>
          <button
            className="export-btn"
            onClick={() => exportTransactions('json')}
            title="Export as JSON"
          >
            <span>📋 JSON</span>
          </button>
        </div>
      </div>
      <div className="transaction-controls">
        <div className="transaction-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-controls">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="filter-select"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
          </select>
        </div>
      </div>

      {filteredAndSortedTransactions.length === 0 ? (
        <div className="transaction-empty">
          <p>No transactions found</p>
        </div>
      ) : (
        <div className="transaction-list">
          {filteredAndSortedTransactions.map((transaction) => (
            <div key={transaction.id} className="transaction-item">
              <div
                className="transaction-content"
                onClick={() => setExpandedId(expandedId === transaction.id ? null : transaction.id)}
              >
                <div className="transaction-left">
                  <div
                    className="transaction-category-badge"
                    style={{
                      backgroundColor: getCategoryColor(transaction.category) + '20',
                      color: getCategoryColor(transaction.category),
                    }}
                  >
                    {transaction.category.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="transaction-details">
                    <p className="transaction-description">{transaction.description}</p>
                    <p className="transaction-category">{transaction.category}</p>
                  </div>
                </div>
                <div className="transaction-right">
                  <span
                    className={`transaction-amount ${transaction.type === 'income' ? 'income' : 'expense'}`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </span>
                  {userRole === 'admin' && showActions ? (
                    <button
                      className="btn-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTransaction(transaction.id);
                      }}
                      title="Delete transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  ) : (
                    <ChevronDown
                      size={18}
                      className={`chevron ${expandedId === transaction.id ? 'expanded' : ''}`}
                    />
                  )}
                </div>
              </div>
              {expandedId === transaction.id && (
                <div className="transaction-details-panel">
                  <div className="detail-row">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">{transaction.date.toLocaleDateString()}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Account:</span>
                    <span className="detail-value">Account #{transaction.account}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Type:</span>
                    <span className="detail-value">{transaction.type.toUpperCase()}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
