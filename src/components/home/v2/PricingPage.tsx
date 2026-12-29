// The pricing page. Every number here is the product's own: the plan table
// the control plane enforces (packages/core/src/plans.ts in wirl-platform) and
// the sentences of docs.wirl.dev/pricing. Change a price there first, then
// here. Laid out in the site's own hand: plan cards on toy edges, the small
// print as cards, the whole table for comparison, and the home page's closing
// band.

import { CSS } from '../css';
import { GlobalDefs, K } from '../kit';
import { APPS, AppStickerArt } from '../scenes/Small';
import { SiteNav, SiteFoot, SignUpButton, SIGN_IN } from './Chrome';

const CONTACT = 'support@wirl.dev';

const H1 = 'One price for the whole team.';
const LEDE = 'Pro is $250 a month for your workspace, however many people join. It comes with 20,000 AI credits a month, then $0.01 per additional credit.';

type Plan = { id: string; name: string; band: string; price: string; per: string; blurb: string; points: string[]; cta: 'signup' | 'contact'; note: string };
const PLANS: Plan[] = [
  {
    id: 'free', name: 'Free', band: 'mint', price: '$0', per: '',
    blurb: 'For trying Wirl, and for a team with a few tools.',
    points: [
      'Unlimited builders and viewers',
      '3 tools',
      '500 AI credits a month',
      'Schedules as often as every 15 minutes',
      'Rollback for 7 days, logs for 24 hours',
    ],
    cta: 'signup', note: 'No card needed.',
  },
  {
    id: 'pro', name: 'Pro', band: 'sun', price: '$250', per: 'a month',
    blurb: 'For a team that runs on the tools it builds.',
    points: [
      'Unlimited builders, viewers and tools',
      '20,000 AI credits a month, then $0.01 per additional credit',
      'Schedules at any pace',
      'Rollback for 30 days, logs for 3 days',
      'Email support',
    ],
    cta: 'signup', note: 'Every new workspace gets its first month free. No card needed.',
  },
  {
    id: 'enterprise', name: 'Enterprise', band: 'lilac', price: 'Custom', per: '',
    blurb: 'For a company that needs a contract.',
    points: [
      'Builders, credits and rollback agreed with you',
      'Log export',
      'A named contact and an SLA',
    ],
    cta: 'contact', note: `Write to ${CONTACT}.`,
  },
];

const EVERY_PLAN = 'On every plan: viewers are free and unlimited, you can deploy as often as you like, and AI on your own key is never billed.';

const SMALL_PRINT: { q: string; a: string }[] = [
  { q: 'Do more builders cost more?', a: 'No. Pro is one price for the workspace. Everyone can build and everyone can view, and the bill only moves if you use more than the included AI credits.' },
  { q: 'How does the free month work?', a: 'Every new workspace gets its first 30 days of Pro free, with no card. During that month AI on Wirl\'s key stops at 5,000 AI credits, or at 500 if you sign up with a personal account such as Gmail. There is one free month per company domain. When it ends you are on Free unless you choose Pro, and nothing you built stops running.' },
  { q: 'What is an AI credit?', a: 'One cent. AI credits pay for AI model calls made on Wirl\'s key, at OpenRouter\'s price plus 35 percent. They are one pool for the whole workspace and do not carry over to the next month.' },
  { q: 'What happens when the AI credits run out?', a: 'On Free, AI calls on Wirl\'s key stop until the next month. On Pro they carry on, and each additional credit is $0.01 on the next invoice. The extra stops at $200 a month unless an admin changes that. Your tools keep running either way.' },
  { q: 'What happens at the fourth tool?', a: 'Free covers three tools in a workspace, shared or private. A fourth is refused until you delete one or move to Pro. The three you have keep running.' },
];

// The table of docs.wirl.dev/pricing, with one difference decided on 2026-12-10: Free counts every tool,
// shared or private, so the docs' two rows (shared tools, private tools) are one row here.
const ROWS: [string, string, string, string][] = [
  ['Price', '$0', '$250 a month', 'Custom, agreed per customer'],
  ['Builders', 'Unlimited', 'Unlimited', 'Per contract'],
  ['Viewers', 'Free, unlimited', 'Free, unlimited', 'Free, unlimited'],
  ['Tools', '3', 'Unlimited', 'Unlimited'],
  ['Deploys', 'Unlimited', 'Unlimited', 'Unlimited'],
  ['AI credits', '500 a month, then AI stops until the next month', '20,000 a month, then $0.01 per additional credit', 'Per contract'],
  ['AI on Wirl\'s key', 'From AI credits', 'From AI credits', 'Per contract'],
  ['AI on your own key', 'Never billed', 'Never billed', 'Never billed'],
  ['Schedules', 'Every 15 minutes at most', 'At any pace, down to every minute', 'At any pace, down to every minute'],
  ['Rollback', 'Versions from the last 7 days, never fewer than 3', '30 days, the last 10 versions at most', 'Per contract'],
  ['Logs', 'Last 24 hours', 'Last 3 days', 'Export, per contract'],
  ['Support', 'Docs', 'Email', 'Named contact, SLA'],
  ['First month', 'Always free', 'Free, no card; AI stops at 5,000 AI credits, or 500 with a personal account', 'Per contract'],
];

const PP_CSS = `
.tbx .pp-head { text-align: center; padding-top: 44px; padding-bottom: 8px; }
.tbx .pp-head .tb-h1 { font-size: clamp(40px, 5.6vw, 76px); max-width: 16ch; margin: 0 auto; }
.tbx .pp-head .tb-lede { margin: 24px auto 0; max-width: 50ch; font-size: 22px; font-weight: 500; text-wrap: balance; }

/* Plan cards: a paper card on a toy edge, the plan's colour across the top. */
.tbx .pp-plans { list-style: none; margin: 44px auto 0; padding-top: 0; padding-bottom: 0; display: grid; gap: 26px 20px; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: stretch; }
.tbx .pp-plan {
  display: flex; flex-direction: column; overflow: hidden;
  background: var(--card); color: var(--text); border: 3px solid var(--line); border-radius: 26px;
  box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line);
}
.tbx .pp-band { padding: 14px 22px 13px; border-bottom: 3px solid var(--line); font-size: 21px; font-weight: 800; letter-spacing: -0.02em; color: var(--heading); }
.tbx .pp-band-mint { background: var(--band-mint); }
.tbx .pp-band-sun { background: var(--band-sun); }
.tbx .pp-band-lilac { background: var(--band-lilac); }
.tbx .pp-body { display: flex; flex-direction: column; flex: 1; padding: 20px 22px 24px; }
.tbx .pp-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; color: var(--heading); }
.tbx .pp-price b { font-size: 50px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
.tbx .pp-price span { font-size: 16.5px; font-weight: 650; color: var(--muted); }
.tbx .pp-blurb { margin-top: 10px; font-size: 16.5px; line-height: 1.45; min-height: 2.9em; }
.tbx .pp-points { list-style: none; margin: 16px 0 0; padding: 16px 0 0; border-top: 2px dashed var(--card-rule); display: grid; gap: 11px; }
.tbx .pp-points li { display: grid; grid-template-columns: 22px 1fr; gap: 10px; align-items: start; font-size: 16px; line-height: 1.4; font-weight: 550; }
.tbx .pp-points svg { margin-top: 1px; }
.tbx .pp-go { margin-top: auto; padding-top: 24px; }
.tbx .pp-go .tbtn { width: 100%; min-height: 54px; margin-top: 0; font-size: 17px; }
.tbx .pp-go .tb-su-go { padding: 12px 18px 12px 12px; }
.tbx .pp-note { margin-top: 12px; font-size: 14.5px; line-height: 1.4; color: var(--muted); text-align: center; min-height: 2.8em; }
.tbx .pp-every { margin: 30px auto 0; max-width: 62ch; text-align: center; font-size: 16.5px; line-height: 1.5; font-weight: 600; text-wrap: balance; }

/* The small print, as cards. */
.tbx .pp-print { padding-top: 64px; padding-bottom: 8px; }
.tbx .pp-print .tb-h2, .tbx .pp-table .tb-h2 { text-align: center; }
.tbx .pp-print-grid { margin: 30px 0 0; display: grid; gap: 24px 18px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.tbx .pp-print-card {
  background: var(--card); color: var(--text); border: 3px solid var(--line); border-radius: 24px;
  box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line); padding: 18px 22px 22px;
}
.tbx .pp-print-card h3 { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; color: var(--heading); }
.tbx .pp-print-card p { margin-top: 8px; font-size: 16px; line-height: 1.5; text-wrap: pretty; }

/* The whole table. It scrolls sideways on a phone instead of squeezing. */
.tbx .pp-table { padding-top: 64px; padding-bottom: 60px; }
.tbx .pp-scroll { margin-top: 30px; overflow-x: auto; -webkit-overflow-scrolling: touch; padding-bottom: 8px; }
.tbx .pp-table table { width: 100%; min-width: 720px; border-collapse: separate; border-spacing: 0; font-size: 15.5px; line-height: 1.45; background: var(--card); color: var(--text); border: 3px solid var(--line); border-radius: 22px; }
.tbx .pp-table th, .tbx .pp-table td { text-align: left; vertical-align: top; padding: 12px 16px; border-top: 1.5px solid var(--card-edge); }
.tbx .pp-table thead th { border-top: 0; font-size: 17px; font-weight: 800; color: var(--heading); }
.tbx .pp-table tbody th { font-weight: 750; color: var(--heading); width: 22%; }
.tbx .pp-table td { width: 26%; }
.tbx .pp-more { margin-top: 18px; text-align: center; font-size: 15px; color: var(--muted); }
.tbx .pp-more a { color: var(--link); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 2px; }

@media (max-width: 980px) {
  .tbx .pp-plans { grid-template-columns: minmax(0, 1fr); max-width: 520px; }
  .tbx .pp-blurb, .tbx .pp-note { min-height: 0; }
}
@media (max-width: 760px) { .tbx .pp-print-grid { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 640px) {
  .tbx .pp-head { padding-top: 18px; }
  .tbx .pp-head .tb-lede { font-size: 17.5px; }
  .tbx .pp-plans { margin-top: 30px; }
  .tbx .pp-print, .tbx .pp-table { padding-top: 44px; }
  .tbx .pp-table { padding-bottom: 36px; }
}
`;

function Tick() {
  return (
    <svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="9.5" fill={K.green} stroke={K.ink} strokeWidth="2" />
      <path d="M6.6 11.4 l3 3 l5.8 -6.2" fill="none" stroke={K.paper} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <div className="tbx">
      <style href="tbx" precedence="default">{CSS}</style>
      <style href="tbx-pp" precedence="default">{PP_CSS}</style>
      <GlobalDefs />

      <SiteNav />

      <main>
        <header className="wrap pp-head">
          <h1 className="tb-h1">{H1}</h1>
          <p className="tb-lede">{LEDE}</p>
        </header>

        <ul className="wrap pp-plans">
          {PLANS.map((p) => (
            <li key={p.id} className="pp-plan">
              <h2 className={`pp-band pp-band-${p.band}`}>{p.name}</h2>
              <div className="pp-body">
                <p className="pp-price"><b>{p.price}</b>{p.per && <span>{p.per}</span>}</p>
                <p className="pp-blurb">{p.blurb}</p>
                <ul className="pp-points">
                  {p.points.map((point) => <li key={point}><Tick /><span>{point}</span></li>)}
                </ul>
                <div className="pp-go">
                  {p.cta === 'signup'
                    ? <SignUpButton />
                    : <a href={`mailto:${CONTACT}`} className="tbtn tbtn-paper">Talk to us</a>}
                  <p className="pp-note">{p.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="wrap pp-every">{EVERY_PLAN}</p>

        <section className="wrap pp-print" aria-labelledby="pp-print-title">
          <h2 id="pp-print-title" className="tb-h2">How the bill works</h2>
          <div className="pp-print-grid">
            {SMALL_PRINT.map(({ q, a }) => (
              <div key={q} className="pp-print-card">
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap pp-table" aria-labelledby="pp-table-title">
          <h2 id="pp-table-title" className="tb-h2">Compare plans</h2>
          <div className="pp-scroll">
            <table>
              <thead>
                <tr><th scope="col"><span className="sr-only">What</span></th><th scope="col">Free</th><th scope="col">Pro</th><th scope="col">Enterprise</th></tr>
              </thead>
              <tbody>
                {ROWS.map(([what, free, pro, ent]) => (
                  <tr key={what}><th scope="row">{what}</th><td>{free}</td><td>{pro}</td><td>{ent}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pp-more">The same table, kept with the product, is in <a href="https://docs.wirl.dev/pricing">the docs</a>.</p>
        </section>

        <section id="signup" className="slab bg-sun tb-closing">
          <ul className="tb-cl-stickers tb-cl-a" aria-hidden="true">
            {APPS.slice(0, 4).map((app) => <li key={app.name}><AppStickerArt app={app} /></li>)}
          </ul>
          <div className="tb-cl-card">
            <h2 className="tb-h2">Start with a free month.</h2>
            <p className="tb-lede">Sign up with your work Google account and your workspace is on Pro for its first 30 days. No card needed.</p>
            <SignUpButton ink />
            <p className="tb-form-note">Already signed up? <a href={SIGN_IN} data-count="sign_in_clicked">Sign in</a> and open your Plan page.</p>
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
