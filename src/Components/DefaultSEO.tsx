import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import JsonLd from './JsonLd';
import { getJsonLdForRoute } from '../utils/routeJsonLd';
import { SITE_URL } from '../utils/jsonLd';

const DefaultSEO: React.FC = () => {
  const location = useLocation();
  // Always emit production www canonicals — never preview/localhost/apex/?utm variants.
  const url = `${SITE_URL}${location.pathname}`;

  const { title, description } = useMemo(() => {
    const map: Record<string, { title: string; description: string }> = {
      '/': {
        title: 'Crypto News, Prices & Market Insights | CoinsClarity',
        description:
          'Stay updated with real-time crypto news, crypto market trends, and curated cryptocurrency insights. Explore in-depth crypto analysis and learn about cryptocurrencies on CoinsClarity.',
      },
      '/listings': {
        title: 'Latest Crypto Exchange Listings & New Token Pairs | CoinsClarity',
        description:
          'Discover the newest crypto exchange listings and market pairs. Track crypto listings as they go live and never miss a new token opportunity.',
      },
      '/All-Trending-news': {
        title: 'Top Trending Crypto News Stories Today | CoinsClarity',
        description:
          'See today\'s top trending crypto news stories across major sources. Fast crypto updates with summarized insights and full content on-platform.',
      },
      '/exclusive-news': {
        title: 'Exclusive Crypto News Stories & In-Depth Features | CoinsClarity',
        description:
          'Exclusive crypto news stories and curated insights. Dive deeper into what matters with full crypto articles, analysis and highlights.',
      },
      '/press-news': {
        title: 'Crypto Press Releases Today — Official Announcements | CoinsClarity',
        description:
          'Official crypto press releases — listings, partnerships and launches. Curated announcements, not a wire dump.',
      },
      '/compare': {
        title: 'Compare Cryptocurrencies — Market Cap & Price | CoinsClarity',
        description:
          'Compare cryptocurrencies side-by-side: crypto market cap comparison, price, supply and returns. Free crypto compare tool.',
      },
      '/learn': {
        title: 'Learn Cryptocurrency: Complete Guides & How-To Tutorials | CoinsClarity',
        description:
          'Beginner to advanced crypto guides, tips and how-tos. Learn key crypto concepts, trading basics and blockchain fundamentals.',
      },
      '/events': {
        title: 'Upcoming Crypto Events, Conferences & Important Dates | CoinsClarity',
        description:
          'Track upcoming crypto events, conferences, and important dates in the digital asset space.',
      },
      '/tools': {
        title: 'Free Crypto Trading Tools & Calculators | CoinsClarity',
        description:
          'Professional crypto trading tools: profit calculator, DCA calculator, RSI scanner, funding rates, arbitrage checker, liquidation calculator, staking APY comparison. 100% free.',
      },
      '/tools/scam-check': {
        title: 'Honeypot Checker — Free ETH & BSC Token Scam Checker | CoinsClarity',
        description:
          'Free honeypot checker and token scam checker for ETH, BSC, Polygon, Base and Avalanche. Detect rugs, hidden owners and mint backdoors.',
      },
      '/tools/gas': {
        title: 'ETH Gas Tracker — Polygon, Arbitrum, Base & BSC Gwei | CoinsClarity',
        description:
          'Live ETH gas tracker plus Polygon, Arbitrum, Base and BSC gwei with USD transfer and swap costs.',
      },
      '/tools/gas/ethereum': {
        title: 'ETH Gas Tracker — Live Ethereum Gwei & USD Fees | CoinsClarity',
        description: 'Live Ethereum gas tracker in gwei and USD for transfers, swaps and NFT mints.',
      },
      '/tools/gas/polygon': {
        title: 'Polygon Gas Tracker — Live Polygon Gas Price | CoinsClarity',
        description:
          'Polygon gas tracker and polygon gas fees calculator. Live POL gwei, polygon gas price, and USD swap cost.',
      },
      '/tools/gas/arbitrum': {
        title: 'Arbitrum Gas Fees Tracker — Live Arb Gwei | CoinsClarity',
        description:
          'Arbitrum gas fees tracker and arbitrum gas tracker. Live L2 gwei and USD estimates on Arbitrum One.',
      },
      '/tools/gas/base': {
        title: 'Base Gas Tracker — Live Base Gas Price | CoinsClarity',
        description: 'Base gas tracker with live Base L2 gwei and USD. Free base gas price checker.',
      },
      '/tools/gas/optimism': {
        title: 'Optimism Gas Tracker — Live OP Gas Fees | CoinsClarity',
        description: 'Optimism gas tracker and optimism gas fees. Live OP gwei and USD estimates.',
      },
      '/tools/gas/bsc': {
        title: 'BSC Gas Tracker — BNB Chain Gwei Calculator | CoinsClarity',
        description:
          'BSC gas tracker and bsc gwei calculator. Live BNB Chain gas price and USD transfer/swap cost.',
      },
      '/tools/unlocks': {
        title: 'Token Unlocks — Crypto Unlock Schedule & Calendar | CoinsClarity',
        description:
          'Token unlocks and token unlock schedule for 200+ coins. USD cliffs, percent of float, vesting calendar.',
      },
      '/tools/funding': {
        title: 'Crypto Funding Rates — BTC ETH Perpetual Funding | CoinsClarity',
        description:
          'Live perpetual funding rates for BTC, ETH, SOL and more. 8h rate, annualized, mark price.',
      },
      '/tools/p2p': {
        title: 'USDT INR P2P Rate — UPI Buy & Sell Board | CoinsClarity',
        description:
          'Live USDT/INR P2P with UPI filter, premium vs exchange INR, Binance + OKX ads. Free India P2P board.',
      },
      '/tools/liquidations': {
        title: 'Crypto Liquidation Levels — BTC ETH Cascade Map | CoinsClarity',
        description: 'Estimated long/short liquidation clusters for BTC, ETH and SOL.',
      },
      '/alerts': {
        title: 'Crypto Price Alerts — Email & Telegram | CoinsClarity',
        description: 'Free crypto price alerts by email or Telegram when coins cross your target.',
      },
      '/portfolio': {
        title: 'Crypto Portfolio Tracker — USD & INR | CoinsClarity',
        description: 'Track crypto holdings with live USD and INR values. Free portfolio tracker.',
      },
      '/arbitrage': {
        title: 'Triangular Arbitrage Calculator | Free Crypto Tool | CoinsClarity',
        description:
          'Free triangular arbitrage calculator. Find profit opportunities across BTC, ETH, USDT and 15+ crypto pairs with real-time prices.',
      },
      '/blog': {
        title: 'Crypto Blog: Expert Analysis & Insights | CoinsClarity',
        description:
          'Original crypto analysis, market insights, and expert commentary from CoinsClarity. In-depth articles on Bitcoin, Ethereum, DeFi and more.',
      },
      '/ai-news': {
        title: 'AI & Machine Learning News in Crypto | CoinsClarity',
        description:
          'Latest AI and machine learning developments in cryptocurrency. Track AI crypto projects, research, and innovations.',
      },
      '/ai-papers': {
        title: 'Daily AI Research Papers — Full Abstracts & PDFs | CoinsClarity',
        description:
          'Fresh arXiv AI and tech papers every day with full abstracts, authors, and PDF downloads. ML, NLP, CV, crypto research.',
      },
      '/predictions': {
        title: 'Crypto Price Predictions 2026 — Bitcoin, Ethereum & Altcoins',
        description:
          'Bitcoin, Ethereum, Solana and altcoin price predictions with desk scenario ranges, catalysts and risks. Updated outlooks, not wire copy.',
      },
      '/live': {
        title: 'Live Crypto News Desk | CoinsClarity',
        description:
          'Breaking crypto stories with live updates, timestamps, and market context from the CoinsClarity news desk.',
      },
      '/daily-digest': {
        title: 'Daily Crypto Digest — Curated Headlines | CoinsClarity',
        description:
          'One daily read: top crypto stories, market moves, and what matters for traders. Original CoinsClarity editorial.',
      },
      '/trending-desk': {
        title: 'Trending Crypto Desk — Stories Moving Markets | CoinsClarity',
        description:
          'AI-curated trending crypto stories with desk analysis. Updated throughout the day.',
      },
      '/market-movers': {
        title: 'Crypto Market Movers This Week | CoinsClarity',
        description:
          'Weekly crypto market movers: top gainers, losers, ETF catalysts, and desk analysis.',
      },
      '/tiktok': {
        title: 'Bitcoin Price Today, USDT INR P2P & Crypto Tools | CoinsClarity',
        description:
          'From TikTok: live Bitcoin price, USDT INR P2P rates, honeypot checker, India crypto tax, ETH gas tracker, and live crypto news on CoinsClarity.',
      },
      '/tiktok/playbook': {
        title: 'TikTok posting playbook | CoinsClarity',
        description: 'Internal caption and keyword playbook for CoinsClarity TikTok.',
      },
    };
    return (
      map[location.pathname] || {
        title: 'CoinsClarity | Real-Time Crypto News, Prices & Market Insights',
        description:
          'Real-time crypto news, crypto market prices and insights. Track coins, NFTs, listings, and read full crypto articles on CoinsClarity.',
      }
    );
  }, [location.pathname]);

  const GA_ID = process.env.REACT_APP_GA_ID;
  const jsonLd = useMemo(() => getJsonLdForRoute(location.pathname), [location.pathname]);

  return (
    <>
    {jsonLd.length > 0 && <JsonLd data={jsonLd} />}
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {location.pathname === '/press-news' && (
        <meta name="robots" content="noindex, follow" />
      )}
      {location.pathname === '/tiktok/playbook' && (
        <meta name="robots" content="noindex, nofollow" />
      )}
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="628" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={`${SITE_URL}/image.png`} />

      {/* Optional Google Analytics via env var */}
      {GA_ID && (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}></script>
          <script>
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);} 
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </script>
        </>
      )}
    </Helmet>
    </>
  );
};

export default DefaultSEO;


