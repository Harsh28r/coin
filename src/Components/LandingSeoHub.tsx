import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Newspaper, BookOpen, FileText } from 'lucide-react';
import './LandingSeoHub.css';

const HUBS = [
  { to: '/tools/scam-check', label: 'Honeypot checker', sub: 'Paste a contract', icon: FileText },
  { to: '/tools/p2p', label: 'USDT/INR P2P', sub: 'Live UPI board', icon: Newspaper },
  { to: '/tools/gas', label: 'Gas tracker', sub: 'ETH to BSC gwei', icon: TrendingUp },
  { to: '/tools/unlocks', label: 'Token unlocks', sub: 'This week’s cliffs', icon: BookOpen },
  { to: '/tools/crypto-tax-calculator', label: 'India tax calculator', sub: 'Flat 30% estimate', icon: FileText },
  { to: '/coin/bitcoin', label: 'Bitcoin chart', sub: 'Live price', icon: TrendingUp },
  { to: '/in', label: 'Crypto in India', sub: 'USDT, tax, P2P', icon: BookOpen },
  { to: '/etf/bitcoin-flows', label: 'Bitcoin ETF flows', sub: 'Spot ETF demand', icon: TrendingUp },
];

/** Homepage SEO internal-link hub — ranks cluster entry points */
const LandingSeoHub: React.FC = () => (
  <section className="lsh" aria-label="Market movers and news hubs">
    <div className="lsh-inner">
      <header className="lsh-head">
        <h2 className="lsh-title">Pocket tools first</h2>
        <p className="lsh-sub">
          Honeypot, USDT-INR, gas, unlocks — then prices and India guides.
        </p>
      </header>
      <ul className="lsh-grid">
        {HUBS.map((h) => {
          const Icon = h.icon;
          return (
            <li key={h.to}>
              <Link to={h.to} className="lsh-card">
                <Icon size={16} className="lsh-icon" aria-hidden />
                <span className="lsh-label">{h.label}</span>
                <span className="lsh-meta">{h.sub}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default LandingSeoHub;
