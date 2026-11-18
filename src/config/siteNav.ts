/** Primary nav — real hrefs, keyword anchors, indexable URLs only in schema. */

export type SiteNavLink = {
  to: string;
  label: string;
  /** Include in SiteNavigationElement (pages we want Google to rank). */
  rank?: boolean;
};

export type SiteNavGroup = {
  id: string;
  label: string;
  links: SiteNavLink[];
};

export const SITE_NAV: Array<SiteNavGroup | SiteNavLink> = [
  {
    id: 'prices-dropdown',
    label: 'Prices',
    links: [
      { to: '/coin/bitcoin', label: 'Bitcoin price', rank: true },
      { to: '/coin/ethereum', label: 'Ethereum price', rank: true },
      { to: '/coin/solana', label: 'Solana price', rank: true },
      { to: '/coin/ripple', label: 'XRP price', rank: true },
      { to: '/coin/binancecoin', label: 'BNB price', rank: true },
      { to: '/compare', label: 'Compare crypto prices', rank: true },
      { to: '/etf/bitcoin-flows', label: 'Bitcoin ETF flows', rank: true },
      { to: '/market-movers', label: 'Crypto market movers', rank: true },
      { to: '/predictions', label: 'Crypto price predictions', rank: true },
    ],
  },
  {
    id: 'news-dropdown',
    label: 'News',
    links: [
      { to: '/blog', label: 'Crypto blog', rank: true },
      { to: '/live', label: 'Live crypto news', rank: true },
      { to: '/daily-digest', label: 'Daily crypto digest', rank: true },
      { to: '/trending-desk', label: 'Trending crypto', rank: true },
      { to: '/listings', label: 'New crypto listings', rank: true },
      { to: '/ai-papers', label: 'AI research papers', rank: true },
      { to: '/beyond-the-headlines', label: 'Beyond the headlines', rank: true },
      { to: '/exclusive-news', label: 'Exclusive news' },
      { to: '/All-Trending-news', label: 'Trending headlines' },
      { to: '/press-news', label: 'Press releases' },
      { to: '/ai-news', label: 'AI news' },
      { to: '/partners/coinpedia', label: 'Partner: Coinpedia' },
    ],
  },
  {
    id: 'india-dropdown',
    label: 'India',
    links: [
      { to: '/in', label: 'Crypto in India', rank: true },
      { to: '/in/buy-usdt', label: 'Buy USDT in India', rank: true },
      { to: '/in/how-to-buy-bitcoin', label: 'How to buy Bitcoin in India', rank: true },
      { to: '/in/crypto-tax', label: 'Crypto tax in India', rank: true },
      { to: '/in/usdt-inr-p2p', label: 'USDT to INR P2P', rank: true },
      { to: '/tools/p2p', label: 'USDT INR P2P rate', rank: true },
      { to: '/tools/crypto-tax-calculator', label: 'India crypto tax calculator', rank: true },
    ],
  },
  {
    id: 'tools-dropdown',
    label: 'Tools',
    links: [
      { to: '/tools', label: 'Free crypto tools', rank: true },
      { to: '/tools/gas', label: 'ETH gas tracker', rank: true },
      { to: '/tools/gas/polygon', label: 'Polygon gas tracker', rank: true },
      { to: '/tools/gas/arbitrum', label: 'Arbitrum gas fees', rank: true },
      { to: '/tools/gas/base', label: 'Base gas tracker', rank: true },
      { to: '/tools/scam-check', label: 'Honeypot checker', rank: true },
      { to: '/tools/funding', label: 'Crypto funding rates', rank: true },
      { to: '/tools/unlocks', label: 'Token unlock schedule', rank: true },
      { to: '/tools/profit-calculator', label: 'Crypto profit calculator', rank: true },
      { to: '/alerts', label: 'Crypto price alerts', rank: true },
      { to: '/portfolio', label: 'Crypto portfolio tracker', rank: true },
    ],
  },
  { to: '/learn', label: 'Learn crypto', rank: true },
  { to: '/blog', label: 'Crypto blog', rank: true },
];

export function isNavGroup(item: SiteNavGroup | SiteNavLink): item is SiteNavGroup {
  return 'links' in item;
}

/** Flat list of indexable nav URLs for SiteNavigationElement. */
export function rankableNavLinks(): SiteNavLink[] {
  const out: SiteNavLink[] = [];
  const seen = new Set<string>();
  for (const item of SITE_NAV) {
    const links = isNavGroup(item) ? item.links : [item];
    for (const link of links) {
      if (!link.rank || seen.has(link.to)) continue;
      seen.add(link.to);
      out.push(link);
    }
  }
  return out;
}
