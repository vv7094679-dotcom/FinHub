import { Bell, Settings, User, Moon, Sun, Download } from 'lucide-react';
import { RoleToggle } from './RoleToggle';
import { useDashboard } from '../context/DashboardContext';
import './Header.css';

export function Header() {
  const { darkMode, setDarkMode, exportTransactions } = useDashboard();

  const handleExport = (format: 'csv' | 'json') => {
    exportTransactions(format);
  };

  return (
    <header className="app-header header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">💰 Finance Dashboard</h1>
        </div>
        <div className="header-right">
          <div className="header-export">
            <button
              className="header-icon-btn"
              title="Export as CSV"
              onClick={() => handleExport('csv')}
            >
              <Download size={20} />
            </button>
          </div>
          <button
            className="header-icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <RoleToggle />
          <button className="header-icon-btn" aria-label="Notifications">
            <Bell size={20} />
          </button>
          <button className="header-icon-btn" aria-label="Settings">
            <Settings size={20} />
          </button>
          <button className="header-user-btn">
            <User size={20} />
            <span>Profile</span>
          </button>
        </div>
      </div>
    </header>
  );
}
