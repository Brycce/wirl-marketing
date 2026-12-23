// Version 2 of the home page, for comparison with the live one. Two changes:
// the hero is centred (headline, one line, the connect block), and "How it
// works" comes straight after it, covering the builder and the admin in one
// place. The steps band and the feature index it replaces are left out; the
// rest of the page is the live page's own sections.

import type { ReactNode } from 'react';
import { CSS } from '../css';
import { tb } from '../copy';
import { GlobalDefs, K } from '../kit';
import Connect from '../Connect';
import MessStickers from '../scenes/Mess';
import { SigninScene, OnlyScene, KeysScene, RollbackScene, ShareScene, AgentsScene } from '../scenes/Features';
import { AdminTable, LogCard } from '../scenes/Admin';
import { APPS, AppStickerArt } from '../scenes/Small';
import { Headline, Keep, Split, Slab, faqJsonLd } from '../Page';
import HowItWorks, { type Example } from './HowItWorks';
import WhatItIs from './WhatItIs';
import ComesWith from './ComesWith';
import AgentStickers from './AgentStickers';
import Reel from './Reel';
import { SiteNav, SiteFoot, SignUpButton } from './Chrome';

// The hero's line under the headline. The headline says what Wirl is, so the
// line under it says what that gets you (no waiting on engineering) and how:
// you describe, the agent builds, Wirl runs it behind the company login.
const HERO_LINE = tb.hero_p;
const HERO_OR = 'Already in Claude Code, Codex or Cursor? Paste this instead:';

const V2_CSS = `
.tbx .hc { text-align: center; padding-top: 44px; padding-bottom: 36px; }
.tbx .hc .tb-h1 { font-size: clamp(40px, 5.6vw, 76px); max-width: 15ch; margin: 0 auto; }
/* The second sentence in a softer tone, so the headline reads as two. */
.tbx .hc .tb-h1 > span.block:nth-child(2) { color: var(--muted); }
.tbx .hc .tb-lede { margin: 24px auto 0; max-width: 50ch; font-size: 24px; font-weight: 500; text-wrap: balance; }
.tbx .hc-wide .tb-h1 { max-width: 24ch; }
.tbx .hc-art { max-width: 560px; margin: 36px auto 0; }
.tbx .hc-signup { display: flex; justify-content: center; }
.tbx .hc-signup .tb-su-go { margin-top: 30px; }
.tbx .hc-or { text-align: center; margin: 0 0 12px; font-weight: 600; }
.tbx .hc-connect { max-width: 640px; margin: 30px auto 0; }
/* The setup block, centred with the hero: the line to paste, the Copy key,
   and the note under it. The line stays left-aligned inside a centred box, so
   that when it wraps it still reads as something to copy whole. */
.tbx .hc-connect .tb-connect { margin-left: auto; margin-right: auto; max-width: 600px; }
.tbx .hc-connect .tb-below { text-align: center; text-wrap: balance; }
@media (max-width: 640px) {
  .tbx .hc { padding-top: 18px; padding-bottom: 22px; }
  .tbx .hc .tb-lede { font-size: 17.5px; }
}
`;

/* The hero's words, an optional picture and the tool How it works follows can
   be swapped, so other versions can be tried on test pages without copying the
   whole page. */
export default function PageV2({ h1 = tb.hero_h1, line = HERO_LINE, art, wide = false, example }: { h1?: string; line?: string; art?: ReactNode; wide?: boolean; example?: Example }) {
  return (
    <div className="tbx">
      <style href="tbx" precedence="default">{CSS}</style>
      <style href="tbx-v2" precedence="default">{V2_CSS}</style>
      <GlobalDefs />

      <SiteNav home />

      <main>
        {/* Hero, centred */}
        <header className={`wrap hc${wide ? ' hc-wide' : ''}`}>
          <h1 className="tb-h1"><Headline text={h1} /></h1>
          <p className="tb-lede">{line}</p>
          <AgentStickers />
          {art && <div className="hc-art">{art}</div>}
          <div className="hc-signup">
            <SignUpButton />
          </div>
          <div className="hc-connect">
            <p className="hc-or">{HERO_OR}</p>
            <Connect after={tb.connect_after} compact signUpFirst />
          </div>
        </header>

        <Reel />

        <HowItWorks example={example} />

        {/* The mess */}
        <Slab tone="bg-coral">
          <Split
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.mess_h2} /></h2>
                <ul className="tb-list" style={{ ['--dot' as string]: K.tomato }}>
                  {tb.mess_bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <p className="tb-lede"><strong>{tb.mess_p}</strong></p>
              </>
            }
            art={<MessStickers labels={tb.mess_tiles} />}
          />
        </Slab>

        {/* What Wirl is, said once, before the features go deep */}
        <Slab id="what-it-is" tone="bg-mint">
          <WhatItIs title="Wirl is a secure cloud for vibecoded internal tools.">
            Your people deploy from the agent they already use. Each tool gets a <b className="whitespace-nowrap">company-only link</b>, its keys stay in a <b>vault</b>, and IT sees <b>every app in one place</b>: who built it, what it connects to, and who can open it.
          </WhatItIs>
        </Slab>

        {/* What every tool comes with: the parts to build with, before the
            slabs below go deep on sign-in and keys */}
        <ComesWith />

        <Slab id="agents" tone="bg-sun">
          <Split
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.managed_h2} /></h2>
                <p className="tb-lede">{tb.managed_p}</p>
                <ul className="tb-list" style={{ ['--dot' as string]: K.green }}>
                  {tb.managed_bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <p className="tb-lede tb-small"><a href="https://docs.wirl.dev/agents" style={{ fontWeight: 700, textDecoration: "underline" }}>{tb.managed_more} →</a></p>
              </>
            }
            art={<AgentsScene />}
          />
        </Slab>

        <Slab id="signin" tone="bg-blush">
          <Split
            flip
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.signin_h2} /></h2>
                <p className="tb-lede">{tb.signin_p}</p>
              </>
            }
            art={<SigninScene />}
          />
        </Slab>

        <Slab id="company-only" tone="bg-lilac">
          <Split
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.only_h2} /></h2>
                <p className="tb-lede">{tb.only_p}</p>
              </>
            }
            art={<OnlyScene />}
          />
        </Slab>

        <Slab id="keys" tone="bg-ink">
          <Split
            flip
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.keys_h2} /></h2>
                <p className="tb-lede">{tb.keys_p}</p>
              </>
            }
            art={<KeysScene />}
          />
        </Slab>

        <Slab id="rollback" tone="bg-coral" className="tb-rb-slab">
          <Split
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.rollback_h2} /></h2>
                <p className="tb-lede">{tb.rollback_p}</p>
              </>
            }
            art={
              <div className="tb-rb">
                <RollbackScene />
                <div className="tb-logchip"><span className="tb-log-t">09:41</span> <b>wirl</b> rolled <span className="tb-nowrap">renewals</span> back to v3</div>
              </div>
            }
          />
        </Slab>

        <Slab id="share" tone="bg-mint">
          <Split
            flip
            text={
              <>
                <h2 className="tb-h2"><Keep text={tb.share_h2} /></h2>
                <p className="tb-lede">{tb.share_p}</p>
                <div className="tb-cmd"><span>$</span> {tb.share_cmd}</div>
                <p className="tb-lede tb-small"><b>{tb.share_laptop_title}.</b> {tb.share_laptop}</p>
              </>
            }
            art={<ShareScene />}
          />
        </Slab>

        <Slab id="admins" tone="bg-sky" className="tb-admin-slab">
          <div className="tb-admin-split">
            <div className="text">
              <h2 className="tb-h2"><Keep text={tb.admin_h2} /></h2>
              <p className="tb-lede">{tb.admin_p}</p>
              <ul className="tb-list" style={{ ['--dot' as string]: K.green }}>
                {tb.admin_bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
            <div className="tb-admin-art">
              <AdminTable />
              <LogCard />
            </div>
          </div>
        </Slab>

        {/* FAQ */}
        <section className="wrap tb-faq">
          <h2 className="tb-h2">{tb.faq_h2}</h2>
          <div className="tb-faq-list">
            {tb.faq.map(({ q, a }) => (
              <details key={q} className="tb-faq-item">
                <summary>
                  <span>{q}</span>
                  <span className="tb-key" aria-hidden="true">
                    <svg viewBox="0 0 20 20"><path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></svg>
                  </span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </section>

        {/* Closing */}
        <section id="signup" className="slab bg-sun tb-closing">
          <ul className="tb-cl-stickers tb-cl-a" aria-hidden="true">
            {APPS.slice(0, 4).map((app) => <li key={app.name}><AppStickerArt app={app} /></li>)}
          </ul>
          <div className="tb-cl-card">
            <h2 className="tb-h2"><Keep text={tb.closing_h2} /></h2>
            <p className="tb-lede">{tb.closing_p}</p>
            <SignUpButton ink />
            <p className="tb-form-note">Or <a href="#connect">paste one line into your coding agent</a>.</p>
          </div>
          <ul className="tb-cl-stickers tb-cl-b" aria-hidden="true">
            {APPS.slice(4).map((app) => <li key={app.name}><AppStickerArt app={app} /></li>)}
          </ul>
        </section>
      </main>

      <SiteFoot />
    </div>
  );
}
