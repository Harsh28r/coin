/** One-tap share for WhatsApp / Telegram / native share sheet. */

export function openWhatsApp(text: string) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}

export function openTelegramShare(url: string, text: string) {
  window.open(
    `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer',
  );
}

export async function nativeShareOrCopy(opts: { title: string; text: string; url: string }): Promise<'shared' | 'copied'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: opts.title, text: opts.text, url: opts.url });
      return 'shared';
    } catch {
      /* user cancelled */
    }
  }
  const pack = `${opts.text}\n${opts.url}`;
  await navigator.clipboard.writeText(pack);
  return 'copied';
}
