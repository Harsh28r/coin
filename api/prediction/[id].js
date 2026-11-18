const {
  SITE,
  BACKEND,
  escape,
  stripTags,
  sanitizeArticleHtml,
  isCrawler,
  serveSpaShell,
} = require('../../lib/seo');

module.exports = async function handler(req, res) {
  const { id } = req.query;
  const ua = req.headers['user-agent'] || '';

  if (!isCrawler(ua)) {
    return serveSpaShell(req, res);
  }

  const coinId = String(id || '').toLowerCase().trim();
  let post = null;

  try {
    const r = await fetch(`${BACKEND}/api/price-outlook/${encodeURIComponent(coinId)}`, {
      signal: AbortSignal.timeout(12000),
    });
    if (r.ok) {
      const data = await r.json();
      post = data?.data || null;
    }
  } catch {}

  if (!post) {
    try {
      const slug = `price-outlook-${coinId}`;
      const r = await fetch(`${BACKEND}/posts/${encodeURIComponent(slug)}`, {
        signal: AbortSignal.timeout(10000),
      });
      if (r.ok) {
        const data = await r.json();
        post = data?.data || data;
      }
    } catch {}
  }

  const o = post?.outlook || {};
  const title =
    post?.title ||
    `${o.coinName || coinId} Price Outlook ${o.horizon || '2026–2030'} | CoinsClarity`;
  const rawHtml = post?.content || o.stanceSummary || post?.excerpt || '';
  const description =
    stripTags(o.stanceSummary || post?.excerpt || rawHtml).slice(0, 160) || title;
  const bodyHtml = sanitizeArticleHtml(rawHtml);
  const bodyText = stripTags(rawHtml).slice(0, 12000);
  const image = post?.imageUrl || post?.image || `${SITE}/image.png`;
  const url = `${SITE}/prediction/${coinId}`;
  const date = post?.date ? new Date(post.date).toISOString() : new Date().toISOString();
  const modified = o.asOf ? new Date(o.asOf).toISOString() : date;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: [image],
    datePublished: date,
    dateModified: modified,
    articleBody: bodyText || description,
    author: {
      '@type': 'Person',
      name: post?.author || 'Elena Vasquez',
      jobTitle: 'Markets Analyst',
      worksFor: { '@type': 'Organization', name: 'CoinsClarity' },
    },
    publisher: {
      '@type': 'Organization',
      name: 'CoinsClarity',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE}/logo-square.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: {
      '@type': 'Cryptocurrency',
      name: o.coinName || coinId,
      currency: o.symbol,
    },
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="author" content="${escape(post?.author || 'Elena Vasquez')}">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${SITE}/favicon.ico">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="CoinsClarity">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${escape(image)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${escape(image)}">
  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <header>
    <p><a href="${SITE}/">CoinsClarity</a> · <a href="${SITE}/predictions">Predictions</a></p>
  </header>
  <article>
    <h1>${escape(title)}</h1>
    <p>By ${escape(post?.author || 'Elena Vasquez')} · Markets Desk</p>
    <p><time datetime="${date}">${date.slice(0, 10)}</time></p>
    <div class="article-body">
      ${bodyHtml || `<p>${escape(description)}</p>`}
    </div>
  </article>
  <nav>
    <p><a href="${SITE}/coin/${escape(coinId)}">${escape(o.coinName || coinId)} price</a> · <a href="${SITE}/blog">Blog</a></p>
  </nav>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  return res.status(200).send(html);
};
