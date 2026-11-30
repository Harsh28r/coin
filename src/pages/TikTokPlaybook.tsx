import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CoinsNavbar from '../Components/navbar';
import Footer from '../Components/footer';
import { SITE_URL } from '../utils/jsonLd';
import { TIKTOK_BIO_UTM, TIKTOK_HANDLE, TIKTOK_PROFILE, TIKTOK_SCRIPTS, tiktokToolHref } from '../utils/tiktokSeo';
import './TikTokHub.css';

const BIO = `Crypto news & tools
Bitcoin price · USDT INR P2P
Honeypot checker · India tax
${TIKTOK_HANDLE}`;

const RULES = [
  'Say the exact search phrase in the first 2 seconds. TikTok indexes speech.',
  'Put the same phrase on-screen in the first frame.',
  'Front-load the caption. 3–5 hashtags only. Never #fyp as the only tag.',
  'Reply to comments with the keyword again. Pin the comment that restates the topic.',
  'Post 7 videos/week (1/day). 10k views is ~1.4k/video if search + FYP both work.',
  'End every video: “Link in bio — CoinsClarity.” Then tap the matching card.',
  'Film vertical 9:16, captions burned in, no stolen news clips without fair-use voiceover.',
];

const TikTokPlaybook: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  const bioUrl = `${SITE_URL}/tiktok${TIKTOK_BIO_UTM}`;

  return (
    <div className="tth">
      <CoinsNavbar />
      <main className="ttp-main">
        <p className="tth-kicker">Internal · noindex</p>
        <h1 className="tth-h1">TikTok SEO playbook — 7 posts / week</h1>
        <p className="tth-lead">
          Views come from TikTok search, not from meta tags. Use this exact keyword set so videos
          and {SITE_URL.replace('https://', '')} rank for the same queries. Profile:{' '}
          <a href={TIKTOK_PROFILE} target="_blank" rel="noreferrer">
            {TIKTOK_PROFILE}
          </a>
        </p>

        <section className="ttp-card">
          <h2>Profile</h2>
          <p className="ttp-meta">Username {TIKTOK_HANDLE} · category News & Entertainment</p>
          <pre className="ttp-pre">{BIO}</pre>
          <button type="button" className="ttp-copy" onClick={() => copy('bio', BIO)}>
            {copied === 'bio' ? 'Copied' : 'Copy bio'}
          </button>
          <p className="tth-lead" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
            Link in bio (only this URL):
          </p>
          <code className="tth-bio" style={{ display: 'block', marginTop: 8 }}>
            {bioUrl}
          </code>
          <button
            type="button"
            className="ttp-copy"
            style={{ marginTop: 10 }}
            onClick={() => copy('url', bioUrl)}
          >
            {copied === 'url' ? 'Copied' : 'Copy bio URL'}
          </button>
        </section>

        <section className="ttp-card">
          <h2>Rules that actually move search</h2>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.55 }}>
            {RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        {TIKTOK_SCRIPTS.map((s) => {
          const videoUrl = `${SITE_URL}${tiktokToolHref(s.link, s.keyword.replace(/\s+/g, '-'))}`;
          const pack = `${s.caption}\n\n${videoUrl}`;
          return (
            <article className="ttp-card" key={s.day}>
              <p className="ttp-meta">
                {s.day} · {s.keyword}
              </p>
              <h2>{s.hook}</h2>
              <p className="tth-lead" style={{ marginBottom: '0.4rem' }}>
                On-screen: {s.overlay}
                <br />
                Speak: {s.speak}
              </p>
              <pre className="ttp-pre">{s.caption}</pre>
              <p className="tth-lead" style={{ marginBottom: '0.65rem' }}>
                Comment pin: “Full tool → {videoUrl}”
              </p>
              <button type="button" className="ttp-copy" onClick={() => copy(s.day, pack)}>
                {copied === s.day ? 'Copied' : 'Copy caption + URL'}
              </button>
              <Link to={tiktokToolHref(s.link, s.keyword.replace(/\s+/g, '-'))} className="tth-sub" style={{ marginLeft: 12 }}>
                Open landing page
              </Link>
            </article>
          );
        })}
      </main>
      <Footer />
    </div>
  );
};

export default TikTokPlaybook;
