import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, IndianRupee, Fuel, CalendarClock } from 'lucide-react';
import './IndiaPocketStrip.css';

const TOOLS = [
  {
    to: '/tools/scam-check',
    label: 'Honeypot checker',
    sub: 'Paste a contract. Share the score.',
    icon: ShieldAlert,
  },
  {
    to: '/tools/p2p',
    label: 'USDT INR P2P',
    sub: 'Live UPI buy & sell board',
    icon: IndianRupee,
  },
  {
    to: '/tools/gas',
    label: 'Gas tracker',
    sub: 'ETH, Polygon, Base, BSC',
    icon: Fuel,
  },
  {
    to: '/tools/unlocks',
    label: 'Token unlocks',
    sub: 'This week’s cliffs',
    icon: CalendarClock,
  },
];

/** First-screen product: four India tools, not the news wire. */
const IndiaPocketStrip: React.FC = () => (
  <section className="ips" aria-label="India crypto tools">
    <div className="ips-inner">
      <p className="ips-kicker">CoinsClarity</p>
      <h1 className="ips-h1">Honeypot checker, USDT INR P2P, gas &amp; token unlocks</h1>
      <p className="ips-lead">
        India pocket tools. Paste a contract, check the rupee rate, don&apos;t overpay gas, see this
        week&apos;s unlocks. Free.
      </p>
      <p className="ips-tg">
        Get the same rates &amp; alerts 3× a day on Telegram — no WhatsApp groups.
        <a href="https://t.me/Coinsclarity_bot?start=p2p" target="_blank" rel="noreferrer">
          Open Telegram bot
        </a>
        <a href="https://t.me/coinsclarity" target="_blank" rel="noreferrer">
          Join @coinsclarity
        </a>
      </p>
      <ul className="ips-grid">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          return (
            <li key={t.to}>
              <Link className="ips-card" to={t.to}>
                <Icon size={18} aria-hidden />
                <span className="ips-label">{t.label}</span>
                <span className="ips-sub">{t.sub}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default IndiaPocketStrip;
