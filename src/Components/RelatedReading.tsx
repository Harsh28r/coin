import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  IndianRupee,
  Fuel,
  CalendarClock,
  TrendingUp,
  Newspaper,
  LineChart,
  FlaskConical,
} from 'lucide-react';
import { resolveCoinId, getCoinById } from '../utils/coinRegistry';
import './RelatedReading.css';

const TOOLS = [
  { to: '/tools/scam-check', label: 'Honeypot checker', sub: 'Paste a contract, get a score', icon: ShieldAlert },
  { to: '/tools/p2p', label: 'USDT INR P2P', sub: 'Live UPI buy & sell board', icon: IndianRupee },
  { to: '/tools/gas', label: 'Gas tracker', sub: 'ETH, Polygon, Base, BSC', icon: Fuel },
  { to: '/tools/unlocks', label: 'Token unlocks', sub: "This week's cliffs", icon: CalendarClock },
];

const DESKS = [
  { to: '/market-movers', label: 'Market movers', sub: 'Weekly winners & losers', icon: TrendingUp },
  { to: '/daily-digest', label: 'Daily digest', sub: 'Top stories every morning', icon: Newspaper },
  { to: '/ai-papers', label: 'AI papers', sub: 'Research, decoded', icon: FlaskConical },
  { to: '/predictions', label: 'Predictions', sub: 'Where price is headed', icon: LineChart },
];

type Props = {
  /** Coin tickers mentioned in the article (e.g. ['BTC','ETH']) */
  coins?: string[];
  heading?: string;
};

/** End-of-article internal links: tools first (conversion), then coins, then desks. */
const RelatedReading: React.FC<Props> = ({ coins = [], heading = 'Keep reading' }) => {
  const seen = new Set<string>();
  const coinLinks = coins
    .map((c) => {
      const id = resolveCoinId(c);
      const entry = id ? getCoinById(id) : null;
      return entry ? { to: `/coin/${entry.id}`, label: entry.name, sub: entry.symbol } : null;
    })
    .filter((c): c is { to: string; label: string; sub: string } => {
      if (!c || seen.has(c.to)) return false;
      seen.add(c.to);
      return true;
    });

  return (
    <section className="rr" aria-label={heading}>
      <h3 className="rr__head">{heading}</h3>

      <p className="rr__group">Free India tools</p>
      <div className="rr__grid rr__grid--tools">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          return (
            <Link key={t.to} to={t.to} className="rr__card rr__card--tool">
              <Icon size={16} aria-hidden />
              <span className="rr__label">{t.label}</span>
              <span className="rr__sub">{t.sub}</span>
            </Link>
          );
        })}
      </div>

      {coinLinks.length > 0 && (
        <>
          <p className="rr__group">Coins in this story</p>
          <div className="rr__grid rr__grid--coins">
            {coinLinks.map((c) => (
              <Link key={c.to} to={c.to} className="rr__card rr__card--coin">
                <span className="rr__label">{c.label}</span>
                <span className="rr__sub">{c.sub} price &amp; news</span>
              </Link>
            ))}
          </div>
        </>
      )}

      <p className="rr__group">More from CoinsClarity</p>
      <div className="rr__grid rr__grid--desks">
        {DESKS.map((d) => {
          const Icon = d.icon;
          return (
            <Link key={d.to} to={d.to} className="rr__card rr__card--desk">
              <Icon size={15} aria-hidden />
              <span className="rr__label">{d.label}</span>
              <span className="rr__sub">{d.sub}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default RelatedReading;
