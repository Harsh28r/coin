const {
  SITE,
  xmlUrl,
  xmlSitemap,
  buildProgrammaticPaths,
} = require('../lib/seo');

/**
 * Programmatic + desk hubs only.
 * Blog posts live in sitemap-blog.xml — do not duplicate here (wastes crawl budget).
 * Name is historical; this is NOT a Google News NewsSitemap schema.
 */
module.exports = async function handler(req, res) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const urls = [];

    const programmatic = buildProgrammaticPaths();
    for (const p of programmatic) {
      urls.push(
        xmlUrl(`${SITE}${p.loc}`, {
          lastmod: p.lastmod || today,
          changefreq: p.changefreq,
          priority: p.priority,
        }),
      );
    }

    for (const path of [
      '/daily-digest',
      '/trending-desk',
      '/live',
      '/blog',
      '/predictions',
      '/in',
      '/market-movers',
    ]) {
      urls.push(xmlUrl(`${SITE}${path}`, { lastmod: today, changefreq: 'daily', priority: '0.9' }));
    }

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
    return res.status(200).send(xmlSitemap(urls));
  } catch (err) {
    console.error('sitemap-news failed', err);
    const today = new Date().toISOString().slice(0, 10);
    const fallback = [
      xmlUrl(`${SITE}/`, { lastmod: today, changefreq: 'daily', priority: '1.0' }),
      xmlUrl(`${SITE}/blog`, { lastmod: today, changefreq: 'daily', priority: '0.9' }),
      xmlUrl(`${SITE}/predictions`, { lastmod: today, changefreq: 'daily', priority: '0.9' }),
    ];
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(200).send(xmlSitemap(fallback));
  }
};
