import { TrendingUp, TrendingDown } from 'lucide-react';
import { mockInvestments } from '../data/mockData';
import './InvestmentPortfolio.css';

export function InvestmentPortfolio() {
  const totalValue = mockInvestments.reduce((acc, inv) => acc + inv.currentPrice * inv.shares, 0);
  const totalCost = mockInvestments.reduce((acc, inv) => acc + inv.purchasePrice * inv.shares, 0);
  const totalGain = totalValue - totalCost;
  const gainPercent = ((totalGain / totalCost) * 100).toFixed(2);

  return (
    <div className="investment-portfolio-container">
      <div className="portfolio-header">
        <h2 className="portfolio-title">Investment Portfolio</h2>
        <div className="portfolio-summary">
          <div className="summary-item">
            <span className="summary-label">Portfolio Value</span>
            <span className="summary-value">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Gain</span>
            <span className={`summary-value ${totalGain >= 0 ? 'positive' : 'negative'}`}>
              ${totalGain.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({gainPercent}%)
            </span>
          </div>
        </div>
      </div>

      <div className="investment-table">
        <div className="table-header">
          <div className="col-symbol">Symbol</div>
          <div className="col-shares">Shares</div>
          <div className="col-price">Price</div>
          <div className="col-value">Value</div>
          <div className="col-change">Change</div>
        </div>

        {mockInvestments.map((investment) => {
          const investmentValue = investment.currentPrice * investment.shares;
          const gain = (investment.currentPrice - investment.purchasePrice) * investment.shares;

          return (
            <div key={investment.id} className="table-row">
              <div className="col-symbol">
                <div className="symbol-info">
                  <span className="symbol-code">{investment.symbol}</span>
                  <span className="symbol-name">{investment.name}</span>
                </div>
              </div>
              <div className="col-shares">{investment.shares}</div>
              <div className="col-price">${investment.currentPrice.toFixed(2)}</div>
              <div className="col-value">${investmentValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
              <div className={`col-change ${gain >= 0 ? 'positive' : 'negative'}`}>
                {gain >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span className="change-text">
                  ${gain.toFixed(2)} ({investment.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
