// The site's chrome, shared by the home page, the pricing page and the legal
// pages: the nav, the footer and the sign-up button. One copy, so a link added
// here is on every page.

import Link from 'next/link';
import Wordmark from '@/components/Wordmark';
import ThemeToggle from '@/components/ThemeToggle';
import { SnailMark } from '@/components/paper/Snail';
import { tb } from '../copy';
import { GoogleG, K } from '../kit';

// The product's sign-in page: new or returning, it is the same Google button.
export const SIGN_IN = 'https://app.wirl.dev/login';

/* `home`: on the home page the setup block is on the same page, so the button
   is a plain anchor and the browser scrolls to it. */
export function SiteNav({ home = false }: { home?: boolean }) {
  const cta = <><span className="tb-phone">Connect</span><span className="tb-wide">{tb.nav_cta}</span></>;
  return (
    <nav className="wrap tb-nav" aria-label="Main">
      <Link href="/" aria-label="Wirl home"><Wordmark /></Link>
      <div className="tb-nav-links">
        <ThemeToggle />
        <a href="https://docs.wirl.dev" className="tb-plain">Docs</a>
        <Link href="/pricing" className="tb-plain">Pricing</Link>
        <a href={SIGN_IN} className="tb-plain">Sign in</a>
        {home ? <a href="#connect" className="tbtn">{cta}</a> : <Link href="/#connect" className="tbtn">{cta}</Link>}
      </div>
    </nav>
  );
}

export function SiteFoot() {
  return (
    <footer className="wrap tb-foot">
      <div className="tb-ground" aria-hidden="true">
        <span className="tb-crawl"><span className="tb-inch"><SnailMark size={14} /></span></span>
      </div>
      <div className="tb-foot-row">
        <Link href="/" aria-label="Wirl home"><Wordmark size={24} /></Link>
        <div className="tb-foot-links">
          <a href="https://docs.wirl.dev">Docs</a>
          <Link href="/pricing">Pricing</Link>
          <a href={SIGN_IN}>Sign in</a>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <span>© 2026 Wirl</span>
        </div>
      </div>
    </footer>
  );
}

/* Sign-up is open: the button goes to the product's own sign-in page, where a
   new person and a returning one press the same Google button. `ink` is the
   dark button for a sun band (tb-wl-go turns it sun yellow at night, the rule
   is in scenes/Small.tsx); without it, the page's ordinary sun button. */
export function SignUpButton({ ink = false, label = 'Sign up with Google', className = '' }: { ink?: boolean; label?: string; className?: string }) {
  return (
    <a href={SIGN_IN} className={`tbtn ${ink ? 'tbtn-ink tb-wl-go ' : ''}tb-su-go ${className}`.trim()}>
      <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true" focusable="false">
        <circle cx="13" cy="13" r="13" fill={K.paper} />
        <GoogleG x={13} y={13} r={6.6} />
      </svg>
      {label}
    </a>
  );
}
