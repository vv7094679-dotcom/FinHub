import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { OverviewCards } from './components/OverviewCards';
import { AccountCard } from './components/AccountCard';
import { IncomeExpenseChart } from './components/IncomeExpenseChart';
import { ExpensePieChart } from './components/ExpensePieChart';
import { TransactionList } from './components/TransactionList';
import { InvestmentPortfolio } from './components/InvestmentPortfolio';
import { Insights } from './components/Insights';
import { AddTransactionModal } from './components/AddTransactionModal';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { mockAccounts } from './data/mockData';
import { Plus } from 'lucide-react';
import './App.css';

function DashboardContent() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { userRole } = useDashboard();

  const renderDashboard = () => (
    <>
      <OverviewCards />
      <Insights />
      <div className="dashboard-grid">
        <div className="chart-section">
          <IncomeExpenseChart />
          <ExpensePieChart />
        </div>
      </div>
      <div className="transaction-section">
        <div className="transaction-header-actions">
          <h2 className="section-subtitle">Transaction Management</h2>
          {userRole === 'admin' && (
            <button className="btn-add-transaction" onClick={() => setIsAddModalOpen(true)}>
              <Plus size={20} />
              Add Transaction
            </button>
          )}
        </div>
        <TransactionList showActions={userRole === 'admin'} />
      </div>
    </>
  );

  const renderInvestments = () => (
    <>
      <div className="page-header">
        <h1>Investment Portfolio</h1>
        <p>Track and manage your investments</p>
      </div>
      <InvestmentPortfolio />
    </>
  );

  const renderAccounts = () => (
    <>
      <div className="page-header">
        <h1>My Accounts</h1>
        <p>View and manage all your accounts</p>
      </div>
      <div className="accounts-grid">
        {mockAccounts.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your dashboard preferences</p>
      </div>
      <div className="settings-container">
        <div className="settings-section">
          <h2>Role Information</h2>
          <div className="role-info">
            <p>
              <strong>Current Role:</strong> {userRole.toUpperCase()}
            </p>
            {userRole === 'viewer' && (
              <p className="role-description">
                👁️ As a Viewer, you can view all financial data and reports but cannot make any changes.
              </p>
            )}
            {userRole === 'admin' && (
              <p className="role-description">
                ⚙️ As an Admin, you can add, edit, and delete transactions. You also have access to all management features.
              </p>
            )}
          </div>
        </div>

        <div className="settings-section">
          <h2>Notification Preferences</h2>
          <label className="setting-item">
            <input type="checkbox" defaultChecked />
            <span>Email notifications for transactions</span>
          </label>
          <label className="setting-item">
            <input type="checkbox" defaultChecked />
            <span>Monthly financial reports</span>
          </label>
          <label className="setting-item">
            <input type="checkbox" />
            <span>Investment alerts</span>
          </label>
        </div>

        <div className="settings-section">
          <h2>Display Settings</h2>
          <label className="setting-item">
            <input type="checkbox" defaultChecked />
            <span>Dark mode</span>
          </label>
          <label className="setting-item">
            <input type="checkbox" defaultChecked />
            <span>Show account balances</span>
          </label>
        </div>
      </div>
    </>
  );

  return (
    <div className="app-container">
      <Header />
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="app-main">
        {activeSection === 'dashboard' && renderDashboard()}
        {activeSection === 'investments' && renderInvestments()}
        {activeSection === 'accounts' && renderAccounts()}
        {activeSection === 'settings' && renderSettings()}
      </main>
      <AddTransactionModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}

export default App;
