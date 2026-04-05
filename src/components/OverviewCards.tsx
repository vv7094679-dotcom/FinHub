import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';
import './OverviewCards.css';

interface OverviewCard {
  title: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
}

export function OverviewCards() {
  const cards: OverviewCard[] = [
    {
      title: 'Total Balance',
      value: '$136,151.25',
      change: '+12.5%',
      isPositive: true,
      icon: <DollarSign size={24} />,
    },
    {
      title: 'This Month Income',
      value: '$5,500.00',
      change: '+8.2%',
      isPositive: true,
      icon: <TrendingUp size={24} />,
    },
    {
      title: 'This Month Expenses',
      value: '$1,298.98',
      change: '-3.1%',
      isPositive: true,
      icon: <TrendingDown size={24} />,
    },
    {
      title: 'Investment Value',
      value: '$78,500.75',
      change: '+18.3%',
      isPositive: true,
      icon: <PieChart size={24} />,
    },
  ];

  return (
    <div className="overview-cards">
      {cards.map((card, index) => (
        <div key={index} className="overview-card">
          <div className="overview-card-header">
            <h3 className="overview-card-title">{card.title}</h3>
            <div className="overview-card-icon">{card.icon}</div>
          </div>
          <div className="overview-card-value">{card.value}</div>
          {card.change && (
            <div className={`overview-card-change ${card.isPositive ? 'positive' : 'negative'}`}>
              {card.isPositive ? '↑' : '↓'} {card.change}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
