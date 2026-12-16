// How it works: the whole product in one section, straight after the hero.
// Three steps anyone can follow, and nothing else: the two checklist cards
// that sat under them (one for the builder, one for IT) said again what the
// slabs further down the page say with pictures. Colours come from the page's
// theme variables, so it follows night mode; the little drawings keep their
// own colours like every other picture on the page.

import DemoVideo from './DemoVideo';
import { K, GoogleG, MiniLock } from '../kit';
import { LogoSticker } from '../marks';

const STEPS = [
  {
    title: 'Ask your agent',
    body: 'Anyone describes the tool they need to Claude Code, Codex or Cursor, and the agent builds it.',
    art: 'ask',
  },
  {
    title: 'Tell it to deploy',
    body: 'Wirl hosts it at its own link. What it needs is connected in the browser, so no key goes into the code.',
    art: 'deploy',
  },
  {
    title: 'Your company opens it',
    body: 'Coworkers sign in with the Google work account they already have. Nobody else gets in unless you invite them.',
    art: 'open',
  },
] as const;

/* The tool the three drawings follow: what the person asks for, what the
   agent answers, and the link it ends up at. One line of asking or two. */
export type Example = { ask: [string] | [string, string]; tool: string };
export const EXAMPLE: Example = { ask: ['List our HubSpot renewals,', 'and Slack me every Monday.'], tool: 'renewals' };

/* ---------- The three little drawings ---------- */

function AskArt({ ask, tool }: Example) {
  const two = ask.length === 2;
  return (
    <svg viewBox="0 0 280 150" className="hw-art" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      {two ? (
        <>
          <rect x="12" y="6" width="256" height="60" rx="16" fill={K.pinkWash} stroke={K.ink} strokeWidth="2.5" />
          <text x="28" y="31" fontSize="15" fontWeight="700" fill={K.ink}>{ask[0]}</text>
          <text x="28" y="51" fontSize="15" fontWeight="700" fill={K.ink}>{ask[1]}</text>
        </>
      ) : (
        <>
          <rect x="24" y="16" width="232" height="46" rx="16" fill={K.pinkWash} stroke={K.ink} strokeWidth="2.5" />
          <text x="42" y="45" fontSize="16" fontWeight="700" fill={K.ink}>{ask[0]}</text>
        </>
      )}
      <g transform={two ? 'translate(0 4)' : undefined}>
        <rect x="44" y="78" width="212" height="54" rx="16" fill={K.wash} stroke={K.ink} strokeWidth="2.5" />
        <text x="66" y="103" fontSize="15" fontWeight="700" fill={K.ink}>On it. Building</text>
        <text x="66" y="122" fontSize="15" fontWeight="700" fill={K.ink}>{tool}…</text>
        <LogoSticker agent="claude" x={42} y={80} size={30} uid="hw-ask" />
      </g>
    </svg>
  );
}

function DeployArt({ tool }: { tool: string }) {
  // The pill is as wide as its link, up to the drawing's width; a longer link
  // is squeezed to fit instead of running out of the pill.
  const host = `acme--${tool}.wirl.run`;
  const natural = host.length * 14 * 0.56;
  const tw = Math.min(216, Math.round(natural));
  const x0 = (280 - (tw + 48)) / 2;
  return (
    <svg viewBox="0 0 280 150" className="hw-art" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <rect x={x0} y="24" width={tw + 48} height="42" rx="21" fill={K.paper} stroke={K.ink} strokeWidth="2.5" />
      <MiniLock x={x0 + 19} y={45} />
      <text x={x0 + 33} y="50" fontSize="14" fontWeight="700" fill={K.ink} textLength={tw} lengthAdjust="spacingAndGlyphs">{host}</text>
      <rect x="62" y="86" width="156" height="42" rx="21" fill={K.green} stroke={K.ink} strokeWidth="2.5" />
      <path d="M82 107 l7 7 l13 -14" fill="none" stroke={K.paper} strokeWidth="3.4" />
      <text x="112" y="113" fontSize="17" fontWeight="800" fill={K.paper}>Deployed</text>
    </svg>
  );
}

function OpenArt() {
  return (
    <svg viewBox="0 0 280 150" className="hw-art" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <rect x="20" y="14" width="240" height="122" rx="16" fill={K.paper} stroke={K.ink} strokeWidth="2.5" />
      <GoogleG x={42} y={38} r={9} />
      <text x="58" y="43.5" fontSize="14" fontWeight="700" fill={K.ink} opacity="0.75">Sign in with Google</text>
      <path d="M20 58 H260" stroke={K.edge} strokeWidth="2" />
      <text x="40" y="86" fontSize="15" fontWeight="700" fill={K.ink}>tom@acme.co</text>
      <circle cx="234" cy="81" r="12" fill={K.green} stroke={K.ink} strokeWidth="2.2" />
      <path d="M228 81 l4 4 l8 -8" fill="none" stroke={K.paper} strokeWidth="2.8" />
      <text x="40" y="120" fontSize="15" fontWeight="700" fill={K.ink} opacity="0.5">alex@gmail.com</text>
      <circle cx="234" cy="115" r="12" fill={K.tomato} stroke={K.ink} strokeWidth="2.2" />
      <path d="M229 110 l10 10 M239 110 l-10 10" fill="none" stroke={K.paper} strokeWidth="2.8" />
    </svg>
  );
}


const CSS = `
.tbx .hw { padding-top: 24px; padding-bottom: 40px; }
.tbx .hw-head { text-align: center; max-width: 760px; margin: 0 auto; }
.tbx .hw-kicker { display: inline-block; font-size: 14px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.tbx .hw-head .tb-lede { margin: 16px auto 0; max-width: 56ch; }
.tbx .hw-steps { list-style: none; padding: 0; margin: 40px 0 0; display: grid; gap: 18px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.tbx .hw-step {
  background: var(--card); color: var(--text); border: 3px solid var(--line); border-radius: 24px;
  box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line);
}
.tbx .hw-step { padding: 18px 20px 22px; display: flex; flex-direction: column; }
/* Number and words first, the drawing under them, pinned to the bottom so the
   three drawings line up even when a description runs longer. */
.tbx .hw-art { display: block; width: 100%; height: auto; margin-top: auto; padding-top: 16px; }
.tbx .hw-art .mono { font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace; }
.tbx .hw-step-title { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; color: var(--heading); }
.tbx .hw-num {
  flex: none; width: 30px; height: 30px; border-radius: 999px; display: grid; place-items: center; font-size: 15px; font-weight: 800;
  background: var(--sun); color: #1B2420; border: 2.5px solid var(--line); box-shadow: 0 3px 0 var(--lift);
}
.tbx .hw-step p { margin-top: 8px; font-size: 16px; line-height: 1.5; }
@media (max-width: 900px) {
  .tbx .hw-steps { grid-template-columns: minmax(0, 1fr); }
  .tbx .hw-step { display: grid; grid-template-columns: minmax(0, 1fr) 180px; gap: 4px 18px; align-items: center; }
  .tbx .hw-art { grid-column: 2; grid-row: 1 / span 2; margin: 0; padding-top: 0; }
}
@media (max-width: 560px) {
  .tbx .hw-step { display: flex; align-items: stretch; }
  .tbx .hw-art { grid-column: auto; grid-row: auto; padding-top: 14px; }
}
`;

export default function HowItWorks({ example = EXAMPLE }: { example?: Example }) {
  const ART = { ask: <AskArt {...example} />, deploy: <DeployArt tool={example.tool} />, open: <OpenArt /> };
  return (
    <section id="how-it-works" className="wrap hw" aria-labelledby="hw-title">
      <style href="tbx-hw" precedence="default">{CSS}</style>
      <div className="hw-head">
        <h2 id="hw-title" className="tb-h2">How it works</h2>
        <p className="tb-lede">Your people build the tool with the agent they already use. Wirl hosts it behind your company login, and IT can see all of it.</p>
      </div>

      <DemoVideo />

      <ol className="hw-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="hw-step">
            <h3 className="hw-step-title"><span className="hw-num" aria-hidden="true">{i + 1}</span>{s.title}</h3>
            <p>{s.body}</p>
            {ART[s.art]}
          </li>
        ))}
      </ol>
    </section>
  );
}

