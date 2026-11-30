import React from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  ShieldAlert,
  IndianRupee,
  Fuel,
  Newspaper,
  Calculator,
  Bell,
  Landmark,
} from 'lucide-react';
import CoinsNavbar from '../Components/navbar';
import Footer from '../Components/footer';
import JsonLd from '../Components/JsonLd';
import { faqPage } from '../utils/jsonLd';
import { tiktokToolHref } from '../utils/tiktokSeo';
import './TikTokHub.css';

const TOOLS = [
  {
    to: '/coin/bitcoin',
    label: 'Bitcoin price today',
    sub: 'Live BTC chart in USD & INR',
    icon: TrendingUp,
  },
  {
    to: '/tools/p2p',
    label: 'USDT INR P2P rate',
    sub: 'UPI buy & sell board',
    icon: IndianRupee,
  },
  {
    to: '/tools/scam-check',
    label: 'Honeypot checker',
    sub: 'Scan a token before you ape',
    icon: ShieldAlert,
  },
  {
    to: '/tools/crypto-tax-calculator',
    label: 'India crypto tax',
    sub: 'Flat 30% estimate',
    icon: Calculator,
  },
  {
    to: '/tools/gas',
    label: 'ETH gas tracker',
    sub: 'Live gwei & USD fees',
    icon: Fuel,
  },
  {
    to: '/etf/bitcoin-flows',
    label: 'Bitcoin ETF flows',
    sub: 'Spot ETF demand today',
    icon: Landmark,
  },
  {
    to: '/live',
    label: 'Live crypto news',
    sub: 'Desk coverage, timestamps',
    icon: Newspaper,
  },
  {
    to: '/alerts',
    label: 'Free price alerts',
    sub: 'Email or Telegram',
    icon: Bell,
  },
];

const FAQS = [
  {
    question: 'How do I check Bitcoin price today on CoinsClarity?',
    answer:
      'Open the Bitcoin price today card on this page for the live BTC chart in USD and INR, plus related news and ETF flows.',
  },
  {
    question: 'How do I check USDT to INR P2P rates?',
    answer:
      'The USDT INR P2P board shows live Binance and OKX ads with a UPI filter and the premium versus exchange INR.',
  },
  {
    question: 'Can I check if a crypto token is a honeypot?',
    answer:
      'Yes. The free honeypot checker scans ETH, BSC, Polygon and Base contracts for rugs, hidden owners and mint backdoors.',
  },
  {
    question: 'Is this financial advice?',
    answer:
      'No. CoinsClarity publishes news, market data and free tools for information only. Crypto is volatile and you can lose money.',
  },
];

const TikTokHub: React.FC = () => {
  const jsonLd = [faqPage(FAQS)];

  return (
    <div className="tth">
      <JsonLd data={jsonLd} />
      <CoinsNavbar />
      <main className="tth-main">
        <p className="tth-kicker">CoinsClarity on TikTok</p>
        <h1 className="tth-h1">Bitcoin price today, USDT INR P2P &amp; free crypto tools</h1>
        <p className="tth-lead">
          Live charts, India P2P rates, honeypot checks, and tax math — the same keywords we
          rank for on TikTok search. Tap the tool from the video. Not financial advice.
        </p>
        <ul className="tth-grid">
          {TOOLS.map((t) => {
            const Icon = t.icon;
            return (
              <li key={t.to}>
                <Link className="tth-card" to={tiktokToolHref(t.to)}>
                  <Icon size={18} aria-hidden />
                  <span className="tth-label">{t.label}</span>
                  <span className="tth-sub">{t.sub}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <section className="tth-faq" aria-label="TikTok SEO FAQ">
          <h2>TikTok search FAQ</h2>
          {FAQS.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TikTokHub;
