import type { Account } from '../types';
import './AccountCard.css';

interface AccountCardProps {
  account: Account;
}

export function AccountCard({ account }: AccountCardProps) {
  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'checking':
        return '💳';
      case 'savings':
        return '🏦';
      case 'investment':
        return '📈';
      default:
        return '💰';
    }
  };

  return (
    <div className="account-card">
      <div className="account-header">
        <div className="account-icon">{getAccountIcon(account.type)}</div>
        <div className="account-info">
          <h3 className="account-name">{account.name}</h3>
          <p className="account-type">{account.type.charAt(0).toUpperCase() + account.type.slice(1)}</p>
        </div>
      </div>
      <div className="account-balance">
        <span className="balance-label">Balance</span>
        <span className="balance-amount">
          {account.currency} {account.balance.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
      </div>
    </div>
  );
}
