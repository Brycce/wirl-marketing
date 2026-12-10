// What every tool comes with. The page sells Wirl as where tools are deployed;
// this says it also holds much of what they are built with: the login, the
// database, the job runner and the API access a builder would otherwise set
// up first. Six small cards, between "What Wirl is" and the slabs that go deep
// on some of them. Each card wears a round sticker of the kind the feature
// index used, so the marks are the page's own. Every sentence here is checked
// against the docs (docs.wirl.dev): change one only with the docs open.

import type { ReactNode } from 'react';
import { K, GoogleG, Sparkle } from '../kit';
import { Badge } from '../scenes/Small';

// The heading and the line under it are the pair Bryce said yes to on
// 2026-12-09. "What you don't have to build" was wrong: the builder still
// builds the tool, and what comes with it is the setting-up nobody wants.
const TITLE = 'The boring parts, done.';
const LEDE = 'Sign-in, a database, schedules, keys and connections, already there for every tool.';

const PARTS: { title: string; body: string; art: ReactNode }[] = [
  {
    title: 'Sign-in',
    body: 'Your company\'s Google login sits in front of every tool, and the code knows who is asking.',
    art: (
      <Badge fill={K.sky} tilt={-6}>
        <circle r={17} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <GoogleG x={0} y={0} r={9} />
      </Badge>
    ),
  },
  {
    title: 'A database',
    body: 'Each tool has its own. What people saved stays when you deploy again or go back a version.',
    art: (
      <Badge fill={K.coral} tilt={5}>
        <path d="M-14 -10 V10 A14 5.5 0 0 0 14 10 V-10" fill={K.paper} stroke={K.ink} strokeWidth={2.5} />
        <ellipse cx={0} cy={-10} rx={14} ry={5.5} fill={K.paper} stroke={K.ink} strokeWidth={2.5} />
        <path d="M-14 0 A14 5.5 0 0 0 14 0" fill="none" stroke={K.ink} strokeWidth={2} />
      </Badge>
    ),
  },
  {
    title: 'Scheduled jobs',
    body: 'Run something every Monday at 9:00, in your time zone, and have it try again if it fails.',
    art: (
      <Badge fill={K.sun} tilt={-4}>
        <circle r={17} fill={K.paper} stroke={K.ink} strokeWidth={2.5} />
        <path d="M0 -10 V0 L7 4.5" fill="none" stroke={K.ink} strokeWidth={3} />
      </Badge>
    ),
  },
  {
    title: 'Connections',
    body: 'Slack, HubSpot, Notion, GitHub and dozens more connect with a click. No key goes into the code.',
    art: (
      <Badge fill={K.lilac} tilt={5}>
        <g transform="rotate(38)">
          <path d="M-5 -7 V-16 M5 -7 V-16 M0 11 V19" fill="none" stroke={K.ink} strokeWidth={3.4} />
          <path d="M-11 -7 H11 V1 A11 11 0 0 1 -11 1 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.5} />
        </g>
      </Badge>
    ),
  },
  {
    title: 'AI models',
    body: 'Call a model from the tool\'s code. It works from the first deploy, with no key of your own.',
    art: (
      <Badge fill={K.mint} tilt={-5}>
        <Sparkle x={-3} y={3} r={15} />
        <Sparkle x={13} y={-12} r={6.5} />
      </Badge>
    ),
  },
  {
    title: 'Preview links',
    body: 'Try a change at its own address, with its own database, before it goes live.',
    art: (
      <Badge fill={K.pink} tilt={4}>
        <path d="M-19 0 Q0 -18 19 0 Q0 18 -19 0 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.5} />
        <circle r={6.5} fill={K.ink} />
        <circle cx={2.2} cy={-2.2} r={2} fill={K.paper} />
      </Badge>
    ),
  },
];

/* The same card as a How it works step (face, ink outline, toy edge), smaller
   and with no drawing under the words, so the two card rows on the page read
   as a story and then a list. Padding matches the retired index, which sat in
   this same gap between two colour bands. */
const CSS = `
.tbx .cw { padding-top: 62px; padding-bottom: 50px; }
.tbx .cw-head { text-align: center; max-width: 760px; margin: 0 auto; }
.tbx .cw-head .tb-lede { margin: 16px auto 0; max-width: 54ch; text-wrap: balance; }
/* The row gap is wider than the column gap by the toy edge under each card. */
.tbx .cw-grid { list-style: none; padding: 0; margin: 36px 0 0; display: grid; gap: 26px 18px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.tbx .cw-card {
  background: var(--card); color: var(--text); border: 3px solid var(--line); border-radius: 24px;
  box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line); padding: 14px 20px 20px;
}
.tbx .cw-title { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; color: var(--heading); }
.tbx .cw-mark { flex: none; width: 56px; margin-left: -6px; }
.tbx .cw-card p { margin-top: 6px; font-size: 16px; line-height: 1.5; text-wrap: pretty; }
.tbx .cw-more { margin-top: 28px; text-align: center; }
@media (max-width: 900px) { .tbx .cw-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .tbx .cw { padding-top: 40px; padding-bottom: 32px; } }
@media (max-width: 560px) { .tbx .cw-grid { grid-template-columns: minmax(0, 1fr); gap: 22px; margin-top: 28px; } }
`;

export default function ComesWith() {
  return (
    <section id="comes-with" className="wrap cw" aria-labelledby="cw-title">
      <style href="tbx-cw" precedence="default">{CSS}</style>
      <div className="cw-head">
        <h2 id="cw-title" className="tb-h2">{TITLE}</h2>
        <p className="tb-lede">{LEDE}</p>
      </div>

      <ul className="cw-grid">
        {PARTS.map((p) => (
          <li key={p.title} className="cw-card">
            <h3 className="cw-title"><span className="cw-mark">{p.art}</span>{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>

      <p className="tb-below cw-more">How each one works is in <a href="https://docs.wirl.dev">the docs</a>.</p>
    </section>
  );
}
