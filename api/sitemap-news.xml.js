const {
  SITE,
  xmlUrl,
  xmlSitemap,
  buildProgrammaticPaths,
} = require('../lib/seo');

/**
 * Programmatic pages only (/prediction/:coin, /events/:kind).
 * Desk hubs live in sitemap-static.xml and blog posts in sitemap-blog.xml —
 * do not duplicate URLs across sitemaps (wastes crawl budget).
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

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
    return res.status(200).send(xmlSitemap(urls));
  } catch (err) {
    console.error('sitemap-news failed', err);
    const today = new Date().toISOString().slice(0, 10);
    const fallback = [
      xmlUrl(`${SITE}/predictions`, { lastmod: today, changefreq: 'daily', priority: '0.9' }),
      xmlUrl(`${SITE}/events`, { lastmod: today, changefreq: 'daily', priority: '0.7' }),
    ];
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(200).send(xmlSitemap(fallback));
  }
};
