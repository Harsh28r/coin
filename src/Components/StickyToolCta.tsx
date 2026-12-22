import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, IndianRupee } from 'lucide-react';
import './StickyToolCta.css';

/** Mobile-only floating CTA: keeps the two highest-intent tools one tap away. */
const StickyToolCta: React.FC = () => {
  const { pathname } = useLocation();

  // Don't show a CTA for the page the user is already on.
  if (pathname.startsWith('/tools/scam-check') || pathname.startsWith('/tools/p2p')) {
    return null;
  }

  const raised = pathname.startsWith('/news/');

  return (
    <div className={`stc${raised ? ' stc--raised' : ''}`} role="navigation" aria-label="Quick tools">
      <Link to="/tools/scam-check" className="stc__btn stc__btn--honeypot">
        <ShieldAlert size={15} aria-hidden />
        <span>Honeypot check</span>
      </Link>
      <Link to="/tools/p2p" className="stc__btn stc__btn--p2p">
        <IndianRupee size={15} aria-hidden />
        <span>USDT INR P2P</span>
      </Link>
    </div>
  );
};

export default StickyToolCta;
