const { SITE, BACKEND, escape } = require('./seo');

const COIN_META = {
  bitcoin: { name: 'Bitcoin', symbol: 'BTC' },
  ethereum: { name: 'Ethereum', symbol: 'ETH' },
  tether: { name: 'Tether', symbol: 'USDT' },
  solana: { name: 'Solana', symbol: 'SOL' },
  binancecoin: { name: 'BNB', symbol: 'BNB' },
  ripple: { name: 'XRP', symbol: 'XRP' },
};

const INDIA_GUIDES = [
  {
    slug: 'buy-usdt',
    title: 'How to Buy USDT in India (2026) — UPI, P2P & Exchanges',
    description:
      'Step-by-step guide to buying USDT in India with UPI and P2P. Compare rates, avoid scams, and check live INR prices on CoinsClarity.',
    body: [
      'USDT is the most traded stablecoin for Indian crypto users.',
      'Use verified P2P sellers, match live USDT/INR rates, and never share OTPs.',
      'Run unknown token contracts through scam-check before approving.',
    ],
    links: ['/tools/p2p', '/tools/scam-check', '/coin/tether'],
  },
  {
    slug: 'usdt-inr-p2p',
    title: 'USDT to INR P2P Rates Explained — Live Spreads & Tips',
    description: 'Understand USDT/INR P2P pricing, buy vs sell spreads, and how to read the CoinsClarity P2P board.',
    body: ['Buy vs sell ads define the spread.', 'UPI is usually fastest; compare top of book before confirming.'],
    links: ['/tools/p2p', '/in/buy-usdt'],
  },
  {
    slug: 'crypto-tax',
    title: 'Crypto Tax in India — TDS, 30% Flat Tax & Calculators',
    description: 'Plain-English overview of India’s crypto tax (flat 30% + TDS). Educational only.',
    body: ['VDA gains are generally taxed at a flat 30% under the current framework.', 'Keep exchange CSVs for filing.'],
    links: ['/tools/crypto-tax-calculator', '/in/buy-usdt'],
  },
  {
    slug: 'how-to-buy-bitcoin',
    title: 'How to Buy Bitcoin in India — Step by Step',
    description: 'Buy BTC in India via INR exchanges or USDT pairs. See live Bitcoin price on CoinsClarity.',
    body: ['INR on-ramp or USDT→BTC are the two common paths.', 'Withdraw to self-custody after purchase.'],
    links: ['/coin/bitcoin', '/tools/p2p', '/tools/scam-check'],
  },
  {
    slug: 'scam-check-guide',
    title: 'Honeypot Checker Guide for India — BSC & ETH Token Scams',
    description:
      'How Indian traders get drained by honeypot tokens on BSC and ETH. Run a free honeypot checker before you approve.',
    body: [
      'Paste the 0x contract into the honeypot checker.',
      'If you can buy but cannot sell, walk away. Never share seed phrases.',
    ],
    links: ['/tools/scam-check', '/tools/p2p'],
  },
  {
    slug: 'upi-crypto',
    title: 'UPI and Crypto in India — What Actually Works',
    description: 'How UPI is used with crypto P2P in India and how to keep payment trails clean.',
    body: ['Pay only inside exchange P2P flows.', 'Match UPI name to KYC name on the platform.'],
    links: ['/tools/p2p', '/in/usdt-inr-p2p'],
  },
  {
    slug: 'best-crypto-apps',
    title: 'Best Crypto Apps for India (2026) — What to Look For',
    description: 'How to choose crypto apps in India: KYC, P2P depth, fees, withdrawals, and security.',
    body: ['Test small deposit/withdraw loops.', 'Prefer liquidity and withdrawal reliability over UI.'],
    links: ['/tools/p2p', '/tools/scam-check', '/coin/bitcoin'],
  },
  {
    slug: 'crypto-banking',
    title: 'Crypto and Indian Banks — Freezes, TDS & Practical Tips',
    description: 'Why banks sometimes flag crypto-related UPI and how to keep clean trails.',
    body: ['Avoid circular transfers.', 'Keep exchange statements ready for source-of-funds questions.'],
    links: ['/in/crypto-tax', '/tools/p2p'],
  },
  {
    slug: 'ethereum-gas-india',
    title: 'Ethereum Gas Fees for Indian Traders — When to Transact',
    description: 'ETH gas eats profits on small trades. Track live gas and prefer L2s.',
    body: ['Check gas before bridging or claiming.', 'Prefer L2s for frequent small moves.'],
    links: ['/tools/gas/ethereum', '/tools/gas/polygon', '/tools/p2p'],
  },
  {
    slug: 'funding-rates-basics',
    title: 'Crypto Funding Rates Explained — For Indian Futures Traders',
    description: 'What perpetual funding rates mean and how to read CoinsClarity funding tool.',
    body: ['Positive funding: longs pay shorts.', 'Combine funding with liquidations heat.'],
    links: ['/tools/funding', '/tools/liquidations', '/tools/liquidation-calculator'],
  },
  {
    slug: 'tokensniffer-alternative',
    title: 'Tokensniffer Alternative — Free Honeypot Checker for BSC & ETH',
    description:
      'Looking for a Tokensniffer alternative? CoinsClarity offers a free honeypot checker for BSC and ETH contracts — paste, scan, share the score.',
    body: [
      'A good honeypot checker simulates a buy AND a sell before you approve — CoinsClarity scam-check does exactly that for BSC and ETH contracts.',
      'No signup, no wallet connection. Share the score straight into Telegram so your group sees the verdict.',
      'Pair it with the USDT/INR P2P board and gas tracker for the full pre-trade check.',
    ],
    links: ['/tools/scam-check', '/in/scam-check-guide', '/tools/p2p'],
  },
];

const CALCS = [
  {
    slug: 'profit-calculator',
    title: 'Crypto Profit Calculator — ROI & Gains',
    description: 'Free crypto profit calculator. Enter buy price, sell price, and amount to see profit and ROI %.',
  },
  {
    slug: 'dca-calculator',
    title: 'Crypto DCA Calculator — Dollar Cost Average',
    description: 'Dollar-cost averaging calculator for Bitcoin and altcoins.',
  },
  {
    slug: 'staking-calculator',
    title: 'Crypto APY Calculator — Free Staking Yield Estimator',
    description:
      'Free crypto APY calculator and staking calculator. Compound vs simple yield from principal and APY. Educational only.',
  },
  {
    slug: 'liquidation-calculator',
    title: 'Crypto Liquidation Calculator — Futures Price',
    description: 'Estimate liquidation price for long/short perpetual positions.',
  },
  {
    slug: 'crypto-tax-calculator',
    title: 'Crypto Tax Calculator India — Flat 30% + TDS Estimate',
    description:
      'Free crypto tax calculator India. Flat 30% VDA estimate plus TDS reminder. Educational — confirm with a CA.',
  },
];

function publisher() {
  return {
    '@type': 'Organization',
    name: 'CoinsClarity',
    url: SITE,
    logo: { '@type': 'ImageObject', url: `${SITE}/logo-square.png`, width: 512, height: 512 },
  };
}

function faqLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

function crumbsLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
}

function pageShell({ title, description, url, bodyHtml, jsonLdBlocks = [], robots = 'index, follow, max-image-preview:large' }) {
  const ld = jsonLdBlocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`)
    .join('\n  ');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escape(title)} | CoinsClarity</title>
  <meta name="description" content="${escape(description)}">
  <meta name="robots" content="${escape(robots)}">
  <link rel="canonical" href="${escape(url)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(url)}">
  ${ld}
</head>
<body><article>${bodyHtml}</article></body>
</html>`;
}

async function fetchCg(coinId) {
  try {
    const cgPath = `coins/${encodeURIComponent(coinId)}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`;
    const r = await fetch(`${BACKEND}/crypto/cg?u=${encodeURIComponent(cgPath)}`, {
      signal: AbortSignal.timeout(12000),
    });
    if (!r.ok) return null;
    return r.json();
  } catch {
    return null;
  }
}

async function buildPriceCrawlerHtml(coinId) {
  const meta = COIN_META[coinId] || {
    name: coinId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    symbol: coinId.slice(0, 4).toUpperCase(),
  };
  const coin = await fetchCg(coinId);
  const price = coin?.market_data?.current_price?.usd;
  const change = coin?.market_data?.price_change_percentage_24h;
  const url = `${SITE}/price/${coinId}`;
  const title = `${meta.name} Price Today (USD & INR) — ${meta.symbol} Live`;
  const description = `Live ${meta.name} (${meta.symbol}) price, 24h change, market cap, and INR estimate on CoinsClarity.`;
  const priceLine =
    price != null
      ? `${meta.symbol} trades near $${Number(price).toLocaleString('en-US', { maximumFractionDigits: 6 })}${
          change != null ? ` (${change >= 0 ? '+' : ''}${Number(change).toFixed(2)}% 24h)` : ''
        }.`
      : `${meta.name} live price updates on CoinsClarity.`;

  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/coin/bitcoin">Prices</a> › <span>${escape(meta.name)}</span></nav>
    <h1>${escape(meta.name)} price today</h1>
    <p>${escape(priceLine)} Approximate INR uses a USDT/INR reference — check <a href="${SITE}/tools/p2p">live P2P</a> for executable rates.</p>
    <h2>What traders check next</h2>
    <ul>
      <li><a href="${SITE}/coin/${escape(coinId)}">${escape(meta.name)} full chart</a></li>
      <li><a href="${SITE}/trending-desk">Trending desk</a></li>
      <li><a href="${SITE}/etf/bitcoin-flows">Bitcoin ETF flows</a></li>
      <li><a href="${SITE}/in/how-to-buy-bitcoin">Buy crypto in India</a></li>
    </ul>
    <h2>FAQ</h2>
    <h3>What is the ${escape(meta.name)} price today?</h3>
    <p>${escape(priceLine)}</p>
    <h3>Is this financial advice?</h3>
    <p>No. Educational market data only.</p>`;

  return pageShell({
    title,
    description,
    url,
    robots: 'noindex, follow',
    bodyHtml,
    jsonLdBlocks: [
      {
        '@context': 'https://schema.org',
        '@type': 'FinancialProduct',
        name: meta.name,
        alternateName: meta.symbol,
        url,
        ...(price != null
          ? { offers: { '@type': 'Offer', price: String(price), priceCurrency: 'USD' } }
          : {}),
        provider: publisher(),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `What is the ${meta.name} price today?`,
            acceptedAnswer: { '@type': 'Answer', text: priceLine },
          },
        ],
      },
    ],
  });
}

function buildIndiaCrawlerHtml(slug) {
  if (!slug) {
    const url = `${SITE}/in`;
    const title = 'Crypto in India — USDT, P2P, Tax & Scam Guides';
    const description =
      'India crypto desk: buy USDT, USDT/INR P2P, tax basics, scam checks, UPI tips, and Bitcoin how-tos.';
    const bodyHtml = `
      <h1>Crypto guides for India</h1>
      <p>${escape(description)}</p>
      <ul>
        ${INDIA_GUIDES.map(
          (g) => `<li><a href="${SITE}/in/${g.slug}">${escape(g.title)}</a> — ${escape(g.description)}</li>`,
        ).join('\n')}
      </ul>
      <p><a href="${SITE}/tools/p2p">USDT/INR P2P</a> · <a href="${SITE}/tools/scam-check">Scam-check</a> · <a href="${SITE}/coin/bitcoin">BTC price</a></p>`;
    return pageShell({
      title,
      description,
      url,
      bodyHtml,
      jsonLdBlocks: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url, publisher: publisher() },
      ],
    });
  }

  const g = INDIA_GUIDES.find((x) => x.slug === slug);
  if (!g) return null;
  const url = `${SITE}/in/${g.slug}`;
  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/in">India</a> › <span>${escape(g.slug)}</span></nav>
    <h1>${escape(g.title)}</h1>
    <p>${escape(g.description)}</p>
    ${g.body.map((p) => `<p>${escape(p)}</p>`).join('\n')}
    <h2>Tools</h2>
    <ul>${g.links.map((l) => `<li><a href="${SITE}${l}">${escape(l)}</a></li>`).join('')}</ul>`;
  return pageShell({
    title: g.title,
    description: g.description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      { '@context': 'https://schema.org', '@type': 'WebPage', name: g.title, description: g.description, url, publisher: publisher() },
    ],
  });
}

function buildCalcCrawlerHtml(slug) {
  const c = CALCS.find((x) => x.slug === slug);
  if (!c) return null;
  const url = `${SITE}/tools/${c.slug}`;
  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/tools">Tools</a> › <span>${escape(c.slug)}</span></nav>
    <h1>${escape(c.title)}</h1>
    <p>${escape(c.description)}</p>
    <p>Open the interactive calculator on CoinsClarity (free, no signup). Educational estimates only.</p>
    <ul>
      ${CALCS.map((x) => `<li><a href="${SITE}/tools/${x.slug}">${escape(x.title)}</a></li>`).join('')}
      <li><a href="${SITE}/in/crypto-tax">India crypto tax guide</a></li>
      <li><a href="${SITE}/tools/p2p">USDT/INR P2P</a></li>
    </ul>`;
  return pageShell({
    title: c.title,
    description: c.description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: c.title,
        description: c.description,
        url,
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: publisher(),
      },
    ],
  });
}

function buildEtfCrawlerHtml() {
  const url = `${SITE}/etf/bitcoin-flows`;
  const title = 'Bitcoin ETF Flows Today — Spot BTC ETF Inflows & Outflows';
  const description =
    'Track Bitcoin spot ETF flow context with live BTC price. Understand inflows vs outflows for traders.';
  const bodyHtml = `
    <h1>Bitcoin ETF flows</h1>
    <p>${escape(description)}</p>
    <p>Spot BTC ETF creations and redemptions are a major daily demand signal. Pair official issuer prints with live price, funding, and liquidations.</p>
    <ul>
      <li><a href="${SITE}/coin/bitcoin">Bitcoin chart</a></li>
      <li><a href="${SITE}/trending-desk">Trending desk</a></li>
      <li><a href="${SITE}/tools/funding">Funding rates</a></li>
      <li><a href="${SITE}/tools/liquidations">Liquidations</a></li>
    </ul>
    <h2>FAQ</h2>
    <h3>What are Bitcoin ETF flows?</h3>
    <p>Net creations vs redemptions in spot Bitcoin ETFs. Positive = net demand via ETFs that day.</p>`;
  return pageShell({
    title,
    description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url, publisher: publisher() },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What are Bitcoin ETF flows?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Net creations vs redemptions in spot Bitcoin ETFs.',
            },
          },
        ],
      },
    ],
  });
}

const GAS_PAGES = {
  '': {
    path: '/tools/gas',
    title: 'ETH Gas Tracker — Polygon, Arbitrum, Base & BSC Gwei',
    h1: 'ETH gas tracker',
    description:
      'Live ETH gas tracker plus Polygon gas tracker, Arbitrum gas fees tracker, Base gas tracker and BSC gwei calculator. USD costs for transfers and swaps.',
  },
  ethereum: {
    path: '/tools/gas/ethereum',
    title: 'ETH Gas Tracker — Live Ethereum Gwei & USD Fees',
    h1: 'ETH gas tracker',
    description: 'Live Ethereum gas tracker in gwei and USD. eth gas now for transfers, swaps and NFT mints.',
  },
  polygon: {
    path: '/tools/gas/polygon',
    title: 'Polygon Gas Tracker — Live Polygon Gas Price',
    h1: 'Polygon gas tracker',
    description:
      'Polygon gas tracker and polygon gas fees calculator. Live POL gwei, polygon gas price, and USD swap cost.',
  },
  arbitrum: {
    path: '/tools/gas/arbitrum',
    title: 'Arbitrum Gas Fees Tracker — Live Arb Gwei',
    h1: 'Arbitrum gas fees tracker',
    description: 'Arbitrum gas fees tracker and arbitrum gas tracker. Live L2 gwei and USD estimates on Arbitrum One.',
  },
  base: {
    path: '/tools/gas/base',
    title: 'Base Gas Tracker — Live Base Gas Price',
    h1: 'Base gas tracker',
    description: 'Base gas tracker with live Base L2 gwei and USD costs. Free base gas price checker.',
  },
  optimism: {
    path: '/tools/gas/optimism',
    title: 'Optimism Gas Tracker — Live OP Gas Fees',
    h1: 'Optimism gas tracker',
    description: 'Optimism gas tracker and optimism gas fees. Live OP gwei and USD estimates.',
  },
  bsc: {
    path: '/tools/gas/bsc',
    title: 'BSC Gas Tracker — BNB Chain Gwei Calculator',
    h1: 'BSC gas tracker',
    description:
      'BSC gas tracker and bsc gwei calculator. Live BNB Chain gas price, BSCScan-style gwei, USD transfer and swap cost.',
  },
};

function buildGasCrawlerHtml(slug) {
  const key = String(slug || '').toLowerCase();
  const g = GAS_PAGES[key];
  if (!g) return null;
  const url = `${SITE}${g.path}`;
  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/tools">Tools</a> › <a href="${SITE}/tools/gas">Gas tracker</a></nav>
    <h1>${escape(g.h1)}</h1>
    <p>${escape(g.description)}</p>
    <p>Slow / standard / fast gwei plus estimated USD for a transfer, a swap, and an NFT mint. Refreshes from public RPCs. No wallet required.</p>
    <h2>Gas trackers by chain</h2>
    <ul>
      ${Object.entries(GAS_PAGES)
        .filter(([k]) => k)
        .map(([k, v]) => `<li><a href="${SITE}${v.path}">${escape(v.h1)}</a></li>`)
        .join('')}
    </ul>
    <h2>FAQ</h2>
    <h3>What is an ETH gas tracker?</h3>
    <p>It shows live Ethereum gas in gwei and USD so you know whether to send now or wait.</p>
    <h3>Where is the Polygon gas tracker?</h3>
    <p>Open the dedicated Polygon gas tracker at /tools/gas/polygon for POL gwei and USD fees.</p>`;
  return pageShell({
    title: g.title,
    description: g.description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: g.h1,
        description: g.description,
        url,
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: publisher(),
      },
      faqLd([
        {
          q: 'What is an ETH gas tracker?',
          a: 'It shows live Ethereum gas in gwei and USD so you know whether to send now or wait.',
        },
        {
          q: 'Where is the Polygon gas tracker?',
          a: 'Open the dedicated Polygon gas tracker at /tools/gas/polygon for POL gwei and USD fees.',
        },
      ]),
      crumbsLd([
        { name: 'Home', path: '/' },
        { name: 'Tools', path: '/tools' },
        { name: 'Gas tracker', path: '/tools/gas' },
      ]),
    ],
  });
}

function buildUnlocksCrawlerHtml() {
  const url = `${SITE}/tools/unlocks`;
  const title = 'Token Unlocks — Crypto Unlock Schedule & Calendar';
  const description =
    'Token unlocks and token unlock schedule for 200+ coins. Token unlock calendar with USD cliffs, percent of float, and vesting dates. Free token unlock calendar.';
  const bodyHtml = `
    <h1>Token unlocks</h1>
    <p>${escape(description)}</p>
    <p>Filter this week, this month, or large cliffs. Search TAO, ARB, and other vesting events. Not financial advice.</p>
    <ul>
      <li><a href="${SITE}/tools/scam-check">Honeypot checker</a></li>
      <li><a href="${SITE}/tools/funding">Funding rates</a></li>
      <li><a href="${SITE}/events/unlock">Unlock events</a></li>
    </ul>
    <h2>FAQ</h2>
    <h3>What are token unlocks?</h3>
    <p>Token unlocks are vesting cliffs when locked supply becomes transferable. Large unlocks can add sell pressure.</p>
    <h3>Is this a token unlock schedule?</h3>
    <p>Yes. CoinsClarity lists upcoming token unlock schedule rows with USD value and percent of circulating float.</p>`;
  return pageShell({
    title,
    description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Token unlocks',
        description,
        url,
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: publisher(),
      },
      faqLd([
        {
          q: 'What are token unlocks?',
          a: 'Token unlocks are vesting cliffs when locked supply becomes transferable. Large unlocks can add sell pressure.',
        },
        {
          q: 'Is this a token unlock schedule?',
          a: 'Yes. CoinsClarity lists upcoming token unlock schedule rows with USD value and percent of circulating float.',
        },
      ]),
      crumbsLd([
        { name: 'Home', path: '/' },
        { name: 'Tools', path: '/tools' },
        { name: 'Token unlocks', path: '/tools/unlocks' },
      ]),
    ],
  });
}

function buildScamCrawlerHtml() {
  const url = `${SITE}/tools/scam-check`;
  const title = 'BSC & ETH Honeypot Checker — Free Token Scam Scan';
  const description =
    'Free honeypot checker for BNB Chain (BSC) and Ethereum. Paste a 0x contract to catch sell blocks, hidden owners and mint backdoors before you buy.';
  const faqs = [
    {
      q: 'What is a honeypot checker?',
      a: 'It simulates a buy then a sell. If you can buy but cannot sell, or sell tax is extreme, the token is a honeypot.',
    },
    {
      q: 'Does this honeypot checker work on BSC?',
      a: 'Yes. Pick BNB Chain, paste the contract, and run the same free token scam checker used on Ethereum, Polygon, Base and Avalanche.',
    },
    {
      q: 'Is this like Token Sniffer?',
      a: 'Same job: a quick contract risk scan. CoinsClarity is free, no signup, and gives a shareable report URL.',
    },
    {
      q: 'Should Indians run this before a Telegram call?',
      a: 'Yes. Most India retail losses are honeypot contracts forwarded in groups, not spot BTC. Scan first, then check USDT/INR P2P if you are cashing out.',
    },
  ];
  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/tools">Tools</a> › <span>Honeypot checker</span></nav>
    <h1>Honeypot checker for BSC and ETH</h1>
    <p>${escape(description)}</p>
    <p>Paste any 0x address. The scan weights honeypot sell-blocks, buy/sell tax, owner mint, blacklist and LP. Score is 0–100. Not a guarantee of safety.</p>
    <p>After you scan, cash-out rates for India are on the <a href="${SITE}/tools/p2p">USDT to INR P2P board</a>.</p>
    <ul>
      <li><a href="${SITE}/in/scam-check-guide">Honeypot checker guide for India</a></li>
      <li><a href="${SITE}/tools/p2p">USDT to INR P2P rate today</a></li>
      <li><a href="${SITE}/tools/gas">ETH gas tracker</a></li>
      <li><a href="${SITE}/tools/unlocks">Token unlock calendar</a></li>
    </ul>
    <h2>FAQ</h2>
    ${faqs.map((f) => `<h3>${escape(f.q)}</h3><p>${escape(f.a)}</p>`).join('\n    ')}`;
  return pageShell({
    title,
    description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Honeypot checker',
        description,
        url,
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: publisher(),
      },
      crumbsLd([
        { name: 'Home', path: '/' },
        { name: 'Tools', path: '/tools' },
        { name: 'Honeypot checker', path: '/tools/scam-check' },
      ]),
      faqLd(faqs),
    ],
  });
}

async function fetchP2pLive() {
  try {
    const r = await fetch(`${BACKEND}/api/tools/p2p?asset=USDT&fiat=INR&upi=1`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return null;
    return r.json();
  } catch {
    return null;
  }
}

async function buildP2pCrawlerHtml() {
  const url = `${SITE}/tools/p2p`;
  const snap = await fetchP2pLive();
  const buy = Number.isFinite(snap?.bestBuy) ? `₹${Number(snap.bestBuy).toFixed(2)}` : null;
  const sell = Number.isFinite(snap?.bestSell) ? `₹${Number(snap.bestSell).toFixed(2)}` : null;
  const rateLine =
    buy && sell
      ? `Live UPI book: buy USDT about ${buy}, sell about ${sell}.`
      : 'Live USDT/INR P2P ads from Binance and OKX with a UPI filter.';
  const title = buy
    ? `USDT to INR P2P Rate Today — ${buy} UPI`
    : 'USDT to INR P2P Rate Today — Live UPI Board';
  const description = buy
    ? `USDT to INR P2P rate today: buy near ${buy} on UPI. Compare Binance and OKX ads vs exchange INR. Free India board — not escrow.`
    : 'Live USDT to INR P2P rate with UPI filter. Compare Binance and OKX ads vs exchange INR. Free India P2P board — not escrow.';
  const faqs = [
    {
      q: 'What is the USDT to INR P2P rate today?',
      a: `${rateLine} Open the CoinsClarity board before you pay on UPI. Rates move with bank risk and payment rails.`,
    },
    {
      q: 'Is this Binance P2P?',
      a: 'We show public Binance and OKX P2P ads. You trade on those venues. CoinsClarity is a rate radar, not your counterparty.',
    },
    {
      q: 'Should I use UPI for USDT in India?',
      a: 'UPI is the usual rail on P2P. Pay only inside the exchange chat, match the KYC name, and keep the UTR. Off-platform “agent” UPI is how people get drained.',
    },
  ];
  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/tools">Tools</a> › <span>USDT INR P2P</span></nav>
    <h1>USDT to INR P2P rate today</h1>
    <p>${escape(rateLine)} Filter UPI, see premium versus exchange INR, then open the ad on Binance or OKX.</p>
    <p>Not escrow. Verify the merchant. Pair this with a <a href="${SITE}/tools/scam-check">honeypot checker</a> if you are about to buy a random token.</p>
    <ul>
      <li><a href="${SITE}/in/buy-usdt">How to buy USDT in India</a></li>
      <li><a href="${SITE}/in/usdt-inr-p2p">USDT/INR P2P spreads explained</a></li>
      <li><a href="${SITE}/in/upi-crypto">UPI and crypto in India</a></li>
      <li><a href="${SITE}/tools/scam-check">BSC &amp; ETH honeypot checker</a></li>
    </ul>
    <h2>FAQ</h2>
    ${faqs.map((f) => `<h3>${escape(f.q)}</h3><p>${escape(f.a)}</p>`).join('\n    ')}`;
  return pageShell({
    title,
    description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'USDT to INR P2P rate',
        description,
        url,
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: publisher(),
      },
      crumbsLd([
        { name: 'Home', path: '/' },
        { name: 'Tools', path: '/tools' },
        { name: 'USDT INR P2P', path: '/tools/p2p' },
      ]),
      faqLd(faqs),
    ],
  });
}

const INDEX_COMPARE = new Set([
  'bitcoin-vs-ethereum',
  'ethereum-vs-solana',
  'bitcoin-vs-solana',
  'ethereum-vs-cardano',
  'solana-vs-avalanche-2',
  'ripple-vs-stellar',
  'bitcoin-vs-cardano',
  'ethereum-vs-polkadot',
  'binancecoin-vs-ethereum',
  'dogecoin-vs-shiba-inu',
  'tether-vs-ethereum',
  'ethereum-vs-tether',
  'monero-vs-ethereum',
  'ethereum-vs-monero',
  'hedera-hashgraph-vs-ethereum',
  'ethereum-classic-vs-ethereum',
]);

function buildCompareCrawlerHtml(slug) {
  const s = String(slug || '').toLowerCase();
  if (!s) {
    const url = `${SITE}/compare`;
    const title = 'Compare Cryptocurrencies — Market Cap & Price';
    const description =
      'Compare cryptocurrencies side-by-side: crypto market cap comparison, price, supply and returns. Free crypto compare tool.';
    const bodyHtml = `
      <h1>Compare cryptocurrencies</h1>
      <p>${escape(description)}</p>
      <ul>
        ${[...INDEX_COMPARE]
          .map((x) => `<li><a href="${SITE}/compare/${x}">${escape(x.replace(/-/g, ' '))}</a></li>`)
          .join('')}
      </ul>`;
    return pageShell({ title, description, url, bodyHtml });
  }
  const parts = s.split('-vs-');
  if (parts.length !== 2) return null;
  const url = `${SITE}/compare/${s}`;
  const title = `${parts[0].replace(/-/g, ' ')} vs ${parts[1].replace(/-/g, ' ')} — Price & Market Cap`;
  const description = `Compare ${parts[0]} vs ${parts[1]}: price, market cap, supply and 1y performance. Live crypto compare.`;
  const robots = INDEX_COMPARE.has(s) && parts[0] !== parts[1] ? 'index, follow, max-image-preview:large' : 'noindex, follow';
  const bodyHtml = `
    <h1>${escape(title)}</h1>
    <p>${escape(description)}</p>
    <p><a href="${SITE}/compare">All comparisons</a> · <a href="${SITE}/coin/${escape(parts[0])}">${escape(parts[0])} chart</a></p>`;
  return pageShell({ title, description, url, bodyHtml, robots });
}

function buildPredictionsCrawlerHtml() {
  const url = `${SITE}/predictions`;
  const title = 'Crypto Price Predictions — BTC, ETH & Altcoin Forecasts';
  const description =
    'Data-driven crypto price predictions for Bitcoin, Ethereum, Solana and top altcoins. Track forecast ranges, sentiment and desk outlooks on CoinsClarity.';
  const coinLinks = Object.entries(COIN_META)
    .map(
      ([id, m]) =>
        `<li><a href="${SITE}/prediction/${escape(id)}">${escape(m.name)} (${escape(m.symbol)}) prediction</a></li>`,
    )
    .join('');
  const bodyHtml = `
    <h1>Crypto price predictions</h1>
    <p>${escape(description)}</p>
    <h2>Forecasts by coin</h2>
    <ul>${coinLinks}</ul>
    <h2>How to use these predictions</h2>
    <p>Outlooks combine trend, volatility and market-structure signals — they are probabilistic estimates, not financial advice. Pair any forecast with live prices on the <a href="${SITE}/coin/bitcoin">coin pages</a>, the <a href="${SITE}/market-movers">market movers desk</a>, and India execution tools like the <a href="${SITE}/tools/p2p">USDT INR P2P board</a>.</p>
    <h2>FAQ</h2>
    <h3>Are crypto price predictions accurate?</h3>
    <p>No model predicts prices reliably. Treat forecasts as one input alongside risk management.</p>
    <h3>How often are predictions updated?</h3>
    <p>The desk refreshes outlooks as new market data arrives.</p>`;
  return pageShell({
    title,
    description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      crumbsLd([
        { name: 'Home', path: '/' },
        { name: 'Predictions', path: '/predictions' },
      ]),
      faqLd([
        {
          q: 'Are crypto price predictions accurate?',
          a: 'No model predicts prices reliably. Treat forecasts as one input alongside risk management.',
        },
        {
          q: 'How often are predictions updated?',
          a: 'The desk refreshes outlooks as new market data arrives.',
        },
      ]),
    ],
  });
}

const EVENT_KINDS = {
  listing: {
    title: 'Crypto Exchange Listings — New Token Listings Tracker',
    description:
      'Track new crypto exchange listings and delisting news. See which tokens just listed, on which exchanges, and how price reacted.',
    body: 'Exchange listings move markets — a Binance or Coinbase listing can re-rate a token overnight, while delistings often precede drawdowns. The events desk tracks listing announcements, trading-pair launches, and delisting notices across major venues.',
  },
  etf: {
    title: 'Crypto ETF Flows & Approval News — Bitcoin & Ethereum ETFs',
    description:
      'Bitcoin and Ethereum ETF flows, approvals, and filings. Track institutional demand signals and how ETF news moves crypto prices.',
    body: 'Spot Bitcoin and Ethereum ETFs turned crypto into a regulated institutional product. Daily flow data shows where large allocators are adding or trimming exposure — a leading signal for trend confirmation or exhaustion.',
  },
  unlock: {
    title: 'Token Unlocks & Vesting Cliffs — Supply Schedule Tracker',
    description:
      'Upcoming token unlocks and vesting cliffs across 200+ coins. See USD value, percent of float, and dates before supply hits the market.',
    body: 'Vesting unlocks release previously locked supply into circulation — large cliffs can add sell pressure and volatility. The unlocks calendar ranks events by USD value and share of circulating supply.',
  },
  upgrade: {
    title: 'Crypto Network Upgrades — Forks, Hard Forks & Protocol Updates',
    description:
      'Track major crypto network upgrades, hard forks, and protocol updates. What changed, when it activates, and what it means for holders.',
    body: 'Network upgrades change consensus rules, fees, throughput, or tokenomics. Hard forks can create new assets; soft forks change behavior without splitting the chain. The desk covers dates, what activates, and holder impact.',
  },
  fork: {
    title: 'Crypto Forks — Upcoming & Recent Chain Splits',
    description:
      'Upcoming crypto forks and chain splits. Dates, eligibility, and what holders need to do before a fork activates.',
    body: 'A fork splits or upgrades a blockchain. Holders may need to update wallets, claim new tokens, or move funds before a deadline. This page tracks announced forks with activation dates and action items.',
  },
  mainnet: {
    title: 'Crypto Mainnet Launches — New Networks Going Live',
    description:
      'Track crypto mainnet launches and genesis events. New L1s, L2s, and appchains going live — dates, tokens, and early access.',
    body: 'A mainnet launch is when a testnet project goes live with real value. Early mainnet events often bring airdrops, validator opportunities, and first-mover DeFi/NFT launches on the new chain.',
  },
  court: {
    title: 'Crypto Legal & Court Cases — Enforcement & Rulings Tracker',
    description:
      'Track major crypto court cases, SEC enforcement actions, and legal rulings that move markets — exchange suits, token classifications, and precedent-setting decisions.',
    body: 'Court rulings define what crypto assets are legally — security, commodity, or currency — and set enforcement precedent. Major cases involving exchanges, issuers, or protocols can re-rate entire sectors overnight.',
  },
  delisting: {
    title: 'Crypto Delistings — Exchange Removals & Trading Halts',
    description:
      'Track crypto exchange delistings and trading suspensions. Which tokens are being removed, why, and what it means for holders.',
    body: 'Delistings remove a token from exchange order books — liquidity dries up and price often gaps down. Regulatory pressure, low volume, and project health are the usual drivers. The desk tracks announced and effective delisting dates.',
  },
};

function buildEventsCrawlerHtml(slug) {
  const s = String(slug || '').toLowerCase();
  if (!s) {
    const url = `${SITE}/events`;
    const title = 'Crypto Events Radar — Listings, ETFs, Unlocks & Upgrades';
    const description =
      'Live crypto events calendar: exchange listings, ETF flows, token unlocks, network upgrades, forks, mainnets, and court cases — the catalysts that move prices.';
    const bodyHtml = `
      <h1>Crypto events radar</h1>
      <p>${escape(description)}</p>
      <h2>Event types</h2>
      <ul>
        ${Object.entries(EVENT_KINDS)
          .map(([k, v]) => `<li><a href="${SITE}/events/${k}">${escape(v.title)}</a></li>`)
          .join('')}
      </ul>
      <h2>Why events matter</h2>
      <p>Catalysts — listings, unlocks, upgrades, rulings — are the scheduled shocks of crypto. The radar surfaces them before they hit price.</p>
      <p><a href="${SITE}/tools/unlocks">Token unlock calendar</a> · <a href="${SITE}/etf/bitcoin-flows">ETF flows</a> · <a href="${SITE}/market-movers">Market movers</a></p>`;
    return pageShell({
      title,
      description,
      url,
      bodyHtml,
      jsonLdBlocks: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url, publisher: publisher() },
        crumbsLd([
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events' },
        ]),
      ],
    });
  }
  const k = EVENT_KINDS[s];
  if (!k) return null;
  const url = `${SITE}/events/${s}`;
  const bodyHtml = `
    <nav><a href="${SITE}/">Home</a> › <a href="${SITE}/events">Events</a> › <span>${escape(s)}</span></nav>
    <h1>${escape(k.title)}</h1>
    <p>${escape(k.description)}</p>
    <p>${escape(k.body)}</p>
    <h2>Related</h2>
    <ul>
      <li><a href="${SITE}/events">All crypto events</a></li>
      <li><a href="${SITE}/tools/unlocks">Token unlocks calendar</a></li>
      <li><a href="${SITE}/market-movers">Market movers</a></li>
      <li><a href="${SITE}/daily-digest">Daily digest</a></li>
    </ul>`;
  return pageShell({
    title: k.title,
    description: k.description,
    url,
    bodyHtml,
    jsonLdBlocks: [
      { '@context': 'https://schema.org', '@type': 'WebPage', name: k.title, description: k.description, url, publisher: publisher() },
      crumbsLd([
        { name: 'Home', path: '/' },
        { name: 'Events', path: '/events' },
        { name: k.title, path: `/events/${s}` },
      ]),
    ],
  });
}

module.exports = {
  buildPriceCrawlerHtml,
  buildIndiaCrawlerHtml,
  buildCalcCrawlerHtml,
  buildEtfCrawlerHtml,
  buildGasCrawlerHtml,
  buildUnlocksCrawlerHtml,
  buildScamCrawlerHtml,
  buildP2pCrawlerHtml,
  buildCompareCrawlerHtml,
  buildPredictionsCrawlerHtml,
  buildEventsCrawlerHtml,
  INDIA_GUIDES,
  CALCS,
};
