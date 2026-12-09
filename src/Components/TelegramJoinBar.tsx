import React from 'react';

const CHANNEL = 'https://t.me/coinsclarity';

/** Convert tool-page traffic into Telegram joins. No WhatsApp, no manual posting. */
const TelegramJoinBar: React.FC<{ start?: string }> = ({ start = 'p2p' }) => (
  <p className="tg-join-bar">
    Daily USDT/INR, unlocks and gas on Telegram — you do not need to post anywhere.
    <a href={`https://t.me/Coinsclarity_bot?start=${start}`} target="_blank" rel="noreferrer">
      Open bot
    </a>
    <a href="https://t.me/Coinsclarity_bot?startgroup=p2p" target="_blank" rel="noreferrer">
      Add bot to a group
    </a>
    <a href={CHANNEL} target="_blank" rel="noreferrer">
      Join @coinsclarity
    </a>
  </p>
);

export default TelegramJoinBar;
