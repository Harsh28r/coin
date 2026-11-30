/** TikTok bio + per-video UTM helpers. Keep captions in TikTokPlaybook. */

export const TIKTOK_HANDLE = '@coinsclarity';
export const TIKTOK_PROFILE = 'https://www.tiktok.com/@coinsclarity';
export const TIKTOK_BIO_UTM = '?utm_source=tiktok&utm_medium=social&utm_campaign=bio';

export function tiktokToolHref(path: string, campaign = 'bio'): string {
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}utm_source=tiktok&utm_medium=social&utm_campaign=${encodeURIComponent(campaign)}`;
}

export const TIKTOK_SCRIPTS = [
  {
    day: 'Mon',
    keyword: 'bitcoin price today',
    hook: 'Bitcoin price today — say the number in the first 2 seconds.',
    overlay: 'Bitcoin price today',
    caption:
      'Bitcoin price today in USD and INR. Live chart + what moved BTC. Full numbers on CoinsClarity — link in bio.\n\n#bitcoinprice #bitcoin #cryptonews #btcusd #coinsclarity',
    speak: 'Bitcoin price today is [PRICE] dollars. Here is why it moved in the last 24 hours.',
    link: '/coin/bitcoin',
  },
  {
    day: 'Tue',
    keyword: 'USDT INR P2P',
    hook: 'USDT to INR P2P rate right now.',
    overlay: 'USDT INR P2P rate',
    caption:
      'USDT INR P2P rate with UPI filter vs exchange INR. Check the live board before you buy or sell.\n\n#usdtinr #p2p #upi #cryptoinindia #coinsclarity',
    speak: 'USDT to INR P2P rate today is [RATE]. Here is the premium versus the exchange.',
    link: '/tools/p2p',
  },
  {
    day: 'Wed',
    keyword: 'honeypot checker',
    hook: 'This token looks pumped. Run a honeypot checker first.',
    overlay: 'Honeypot checker',
    caption:
      'Free honeypot checker for ETH, BSC, Polygon and Base. Paste the contract before you ape.\n\n#honeypot #cryptoscam #bsc #eth #coinsclarity',
    speak: 'Use a honeypot checker before you buy. Paste the contract address and look for sell tax and hidden owner.',
    link: '/tools/scam-check',
  },
  {
    day: 'Thu',
    keyword: 'why is bitcoin down',
    hook: 'Why is Bitcoin down today? Three reasons.',
    overlay: 'Why is Bitcoin down today',
    caption:
      'Why is Bitcoin down today — ETF flows, funding, and the headline that actually moved price.\n\n#bitcoin #cryptonews #whyisbitcoindown #btcusd #coinsclarity',
    speak: 'Why is Bitcoin down today? First, ETF flows. Second, funding. Third, this headline.',
    link: '/today/why-is-bitcoin-down',
  },
  {
    day: 'Fri',
    keyword: 'crypto tax India',
    hook: 'Crypto tax in India is still 30 percent. Here is the math.',
    overlay: 'Crypto tax India 30%',
    caption:
      'Crypto tax India: flat 30% on gains plus 1% TDS. Run the free calculator before you sell.\n\n#cryptotax #cryptotaxindia #incometax #coinsclarity',
    speak: 'Crypto tax in India is a flat 30 percent on gains. Here is what 1 lakh profit actually leaves you.',
    link: '/tools/crypto-tax-calculator',
  },
  {
    day: 'Sat',
    keyword: 'ETH gas fees',
    hook: 'ETH gas fees right now — should you wait?',
    overlay: 'ETH gas tracker',
    caption:
      'ETH gas tracker plus Polygon, Arbitrum, Base and BSC. Live gwei and USD swap cost.\n\n#ethgas #ethereum #gasfees #l2 #coinsclarity',
    speak: 'Ethereum gas right now is [GWEI] gwei. A swap costs about [USD]. Wait if it is over 30.',
    link: '/tools/gas',
  },
  {
    day: 'Sun',
    keyword: 'Bitcoin ETF flows',
    hook: 'Bitcoin ETF flows today — in or out?',
    overlay: 'Bitcoin ETF flows today',
    caption:
      'Bitcoin ETF flows today: spot demand in millions. This is the number traders actually watch.\n\n#bitcoinetf #etf #bitcoin #institutional #coinsclarity',
    speak: 'Bitcoin ETF flows today were [IN/OUT] [AMOUNT] million. That is why price did this.',
    link: '/etf/bitcoin-flows',
  },
];
