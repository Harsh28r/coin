const {
  SITE,
  BACKEND,
  escape,
  stripTags,
  sanitizeArticleHtml,
  isCrawler,
  serveSpaShell,
} = require('../../lib/seo');

async function fetchPostByKey(id) {
  // Prefer direct lookup — list?limit=100 misses older posts
  for (const path of [
    `/posts/${encodeURIComponent(id)}`,
    `/api/posts/${encodeURIComponent(id)}`,
  ]) {
    try {
      const r = await fetch(`${BACKEND}${path}`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!r.ok) continue;
      const data = await r.json();
      const post = data?.data || data;
      if (post && (post.title || post.content || post.excerpt)) return post;
    } catch {}
  }

  for (const path of ['/posts', '/api/posts']) {
    try {
      const r = await fetch(`${BACKEND}${path}?limit=200`, {
        signal: AbortSignal.timeout(12000),
      });
      if (!r.ok) continue;
      const data = await r.json();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
          ? data.data
          : [];
      const post = list.find(
        (p) => p.slug === id || String(p._id) === id || String(p.id) === id,
      );
      if (post) return post;
    } catch {}
  }
  return null;
}

module.exports = async function handler(req, res) {
  const { id } = req.query;
  const slug = String(id || '');
  if (slug.startsWith('price-outlook-')) {
    const coinId = slug.replace(/^price-outlook-/, '');
    res.setHeader('Location', `${SITE}/prediction/${encodeURIComponent(coinId)}`);
    res.setHeader('Cache-Control', 'public, s-maxage=86400');
    return res.status(301).end();
  }
  const ua = req.headers['user-agent'] || '';

  if (!isCrawler(ua)) {
    return serveSpaShell(req, res);
  }

  try {
    const post = await fetchPostByKey(id);

    const title = post?.title || 'CoinsClarity Blog';
    const rawHtml = post?.content || post?.excerpt || '';
    const description =
      stripTags(post?.excerpt || rawHtml).slice(0, 160) || title;
    const bodyHtml = sanitizeArticleHtml(rawHtml);
    const bodyText = stripTags(rawHtml).slice(0, 12000);
    const image = post?.imageUrl || post?.image || `${SITE}/image.png`;
    const key = post?.slug || post?._id || id;
    const url = `${SITE}/blog/${key}`;
    const published = post?.date
      ? new Date(post.date).toISOString()
      : new Date().toISOString();
    const modified = post?.updatedAt
      ? new Date(post.updatedAt).toISOString()
      : published;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: title,
      description,
      image: [image],
      datePublished: published,
      dateModified: modified,
      articleBody: bodyText || description,
      author: { '@type': 'Person', name: post?.author || 'CoinsClarity' },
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
    };

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escape(title)} | CoinsClarity</title>
  <meta name="description" content="${escape(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${SITE}/favicon.ico">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="CoinsClarity">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${escape(image)}">
  <meta property="og:url" content="${url}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${escape(image)}">
  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <header>
    <p><a href="${SITE}/">CoinsClarity</a> · <a href="${SITE}/blog">Blog</a></p>
  </header>
  <article>
    <h1>${escape(title)}</h1>
    ${post?.author ? `<p>By ${escape(post.author)}</p>` : ''}
    <p><time datetime="${published}">${published.slice(0, 10)}</time></p>
    ${image ? `<p><img src="${escape(image)}" alt="${escape(title)}" width="800"></p>` : ''}
    <div class="article-body">
      ${bodyHtml || `<p>${escape(description)}</p>`}
    </div>
  </article>
  <nav>
    <p><a href="${SITE}/blog">More analysis</a> · <a href="${SITE}/predictions">Price predictions</a> · <a href="${SITE}/in">India desk</a></p>
  </nav>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(html);
  } catch {
    return serveSpaShell(req, res);
  }
};
