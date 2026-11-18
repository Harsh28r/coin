const { SITE, BACKEND, escape, stripTags, isCrawler, serveSpaShell } = require('../../lib/seo');

module.exports = async function handler(req, res) {
  const { id } = req.query;
  const ua = req.headers['user-agent'] || '';

  if (!isCrawler(ua)) {
    return serveSpaShell(req, res);
  }

  try {
    const cgPath = `coins/${encodeURIComponent(id)}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`;
    const r = await fetch(`${BACKEND}/crypto/cg?u=${encodeURIComponent(cgPath)}`, {
      signal: AbortSignal.timeout(12000),
    });

    let coin = null;
    if (r.ok) coin = await r.json();

    const name = coin?.name || String(id).replace(/-/g, ' ');
    const symbol = (coin?.symbol || '').toUpperCase();
    const price = coin?.market_data?.current_price?.usd;
    const marketCap = coin?.market_data?.market_cap?.usd;
    const fullDesc = stripTags(coin?.description?.en || '').slice(0, 4000);
    const desc =
      fullDesc.slice(0, 160) ||
      `Live ${name} (${symbol}) price, chart, market cap, and trading data on CoinsClarity.`;
    const image = coin?.image?.large || coin?.image?.small || `${SITE}/image.png`;
    const url = `${SITE}/coin/${id}`;
    const title = `${name} (${symbol}) Price, Chart & Market Cap`;
    const change24 = coin?.market_data?.price_change_percentage_24h;
    const volume = coin?.market_data?.total_volume?.usd;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FinancialProduct',
      name,
      alternateName: symbol,
      url,
      description: desc,
      provider: { '@type': 'Organization', name: 'CoinsClarity', url: SITE },
      ...(price != null
        ? { offers: { '@type': 'Offer', price: String(price), priceCurrency: 'USD' } }
        : {}),
    };

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escape(title)} | CoinsClarity</title>
  <meta name="description" content="${escape(desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${SITE}/favicon.ico">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="CoinsClarity">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(desc)}">
  <meta property="og:image" content="${escape(image)}">
  <meta property="og:url" content="${url}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(desc)}">
  <meta name="twitter:image" content="${escape(image)}">
  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <header>
    <p><a href="${SITE}/">CoinsClarity</a> · <a href="${SITE}/listings">Markets</a></p>
  </header>
  <article>
    <h1>${escape(name)} (${escape(symbol)}) Price</h1>
    ${image ? `<p><img src="${escape(image)}" alt="${escape(name)}" width="64" height="64"></p>` : ''}
    ${price != null ? `<p><strong>Price:</strong> $${Number(price).toLocaleString('en-US')}</p>` : ''}
    ${change24 != null ? `<p><strong>24h change:</strong> ${Number(change24).toFixed(2)}%</p>` : ''}
    ${marketCap != null ? `<p><strong>Market cap:</strong> $${Number(marketCap).toLocaleString('en-US')}</p>` : ''}
    ${volume != null ? `<p><strong>24h volume:</strong> $${Number(volume).toLocaleString('en-US')}</p>` : ''}
    <div class="coin-about"><p>${escape(fullDesc || desc)}</p></div>
    <p><a href="${SITE}/prediction/${escape(String(id))}">${escape(name)} price prediction</a> · <a href="${url}">Live chart on CoinsClarity</a></p>
  </article>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(html);
  } catch {
    return serveSpaShell(req, res);
  }
};
