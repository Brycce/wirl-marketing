// The coding agents as plain logo stickers round the hero: the sticker
// treatment of the live headline (home/marks.tsx), bigger. Each mark is drawn
// untouched with a paper border cut round its outside, a tilt and a soft
// shadow, and a small round "+" stands for every other agent. On a wide
// screen they sit in the empty margins either side of the hero's text; where
// there is no margin they line up in one row between the line and the setup
// block. Decoration only: the agents are named in words under the setup block.

import { useId } from 'react';
import { LogoStickerArt } from '../marks';
import { night } from '../css';
import { K } from '../kit';

// Marks for the agents the headline row never drew, from the same set as
// AgentIcons.tsx (LobeHub Icons, MIT; the names are their owners' trademarks).
// Each is one colour, drawn in ink.
const MORE_MARKS: Record<string, string> = {
  copilot: 'M19.245 5.364c1.322 1.36 1.877 3.216 2.11 5.817.622 0 1.2.135 1.592.654l.73.964c.21.278.323.61.323.955v2.62c0 .339-.173.669-.453.868C20.239 19.602 16.157 21.5 12 21.5c-4.6 0-9.205-2.583-11.547-4.258-.28-.2-.452-.53-.453-.868v-2.62c0-.345.113-.679.321-.956l.73-.963c.392-.517.974-.654 1.593-.654l.029-.297c.25-2.446.81-4.213 2.082-5.52 2.461-2.54 5.71-2.851 7.146-2.864h.198c1.436.013 4.685.323 7.146 2.864zm-7.244 4.328c-.284 0-.613.016-.962.05-.123.447-.305.85-.57 1.108-1.05 1.023-2.316 1.18-2.994 1.18-.638 0-1.306-.13-1.851-.464-.516.165-1.012.403-1.044.996a65.882 65.882 0 00-.063 2.884l-.002.48c-.002.563-.005 1.126-.013 1.69.002.326.204.63.51.765 2.482 1.102 4.83 1.657 6.99 1.657 2.156 0 4.504-.555 6.985-1.657a.854.854 0 00.51-.766c.03-1.682.006-3.372-.076-5.053-.031-.596-.528-.83-1.046-.996-.546.333-1.212.464-1.85.464-.677 0-1.942-.157-2.993-1.18-.266-.258-.447-.661-.57-1.108-.32-.032-.64-.049-.96-.05zm-2.525 4.013c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zm5 0c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zM7.635 5.087c-1.05.102-1.935.438-2.385.906-.975 1.037-.765 3.668-.21 4.224.405.394 1.17.657 1.995.657h.09c.649-.013 1.785-.176 2.73-1.11.435-.41.705-1.433.675-2.47-.03-.834-.27-1.52-.63-1.813-.39-.336-1.275-.482-2.265-.394zm6.465.394c-.36.292-.6.98-.63 1.813-.03 1.037.24 2.06.675 2.47.968.957 2.136 1.104 2.776 1.11h.044c.825 0 1.59-.263 1.995-.657.555-.556.765-3.187-.21-4.224-.45-.468-1.335-.804-2.385-.906-.99-.088-1.875.058-2.265.394zM12 7.615c-.24 0-.525.015-.84.044.03.16.045.336.06.526l-.001.159a2.94 2.94 0 01-.014.25c.225-.022.425-.027.612-.028h.366c.187 0 .387.006.612.028-.015-.146-.015-.277-.015-.409.015-.19.03-.365.06-.526a9.29 9.29 0 00-.84-.044z',
  opencode: 'M16 6H8v12h8V6zm4 16H4V2h16v20z',
};

type Sticker = { agent: string; tilt: number };
const STICKERS: Sticker[] = [
  { agent: 'claude', tilt: -8 },
  { agent: 'codex', tilt: 7 },
  { agent: 'copilot', tilt: 5 },
  { agent: 'cursor', tilt: -6 },
  { agent: 'opencode', tilt: -5 },
  { agent: 'more', tilt: 6 },
];

// The sticker is cut round the outside of the mark. For a mark from
// MORE_MARKS that is its first subpath, unless it is named here.
const OUTSIDE: Record<string, string> = { opencode: 'M4 2h16v20H4z' };
const outside = (agent: string, d: string) => OUTSIDE[agent] ?? d.slice(0, d.search(/z/i) + 1);

const clean = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, '');

function Art({ agent, uid }: { agent: string; uid: string }) {
  if (agent === 'more') {
    return (
      <>
        <circle cx="12" cy="12" r="11.3" fill={K.paper} />
        <path d="M12 6.5v11M6.5 12h11" fill="none" stroke={K.ink} strokeOpacity={0.45} strokeWidth={2.8} strokeLinecap="round" />
      </>
    );
  }
  const d = MORE_MARKS[agent];
  if (!d) return <LogoStickerArt agent={agent} uid={uid} />;
  return (
    <g color={K.ink}>
      <path d={outside(agent, d)} fill={K.paper} stroke={K.paper} strokeWidth={6} strokeLinejoin="round" />
      <path d={d} fill="currentColor" fillRule="evenodd" />
    </g>
  );
}

/* Wide: each sticker is pinned a fixed distance from the centre line, so it
   keeps its distance from the text at any width (the headline is widest at
   about 420px either side of centre, the line under it 400, the setup block
   300). Shadows are CSS on the untilted wrapper, as in marks.tsx, so the light
   comes from straight above and can grow on hover. */
const CSS = `
.tbx .hc { position: relative; }
.tbx .ak { display: flex; justify-content: center; align-items: center; gap: 9px; margin: 26px auto -4px; --stk-shade: 27,36,32; }
.tbx .ak-s {
  display: block; flex: none; width: 46px; height: 46px;
  filter: drop-shadow(0 1px 1.5px rgba(var(--stk-shade),.16)) drop-shadow(0 3px 6px rgba(var(--stk-shade),.26));
  transition: transform .22s cubic-bezier(.2,.8,.2,1), filter .22s cubic-bezier(.2,.8,.2,1);
}
.tbx .ak-s > svg { display: block; width: 100%; height: 100%; overflow: visible; transform: rotate(var(--tilt, 0deg)); transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.tbx .ak-more { width: 32px; height: 32px; }
@media (hover: hover) {
  .tbx .ak-s:hover { transform: translateY(-5px); filter: drop-shadow(0 1px 2px rgba(var(--stk-shade),.14)) drop-shadow(0 9px 12px rgba(var(--stk-shade),.26)); }
  .tbx .ak-s:hover > svg { transform: rotate(calc(var(--tilt, 0deg) * .4)); }
}
@media (prefers-reduced-motion: reduce) { .tbx .ak-s, .tbx .ak-s > svg { transition: none; } }
@media (min-width: 640px) {
  .tbx .ak { gap: 16px; margin-top: 30px; }
  .tbx .ak-s { width: 64px; height: 64px; }
  .tbx .ak-more { width: 42px; height: 42px; }
}
@media (min-width: 1240px) {
  .tbx .ak { display: block; margin: 0; }
  .tbx .ak .ak-s { position: absolute; width: 112px; height: 112px; }
  .tbx .ak .ak-s:nth-of-type(1) { left: calc(50% - 598px); top: 66px; }
  .tbx .ak .ak-s:nth-of-type(2) { right: calc(50% - 600px); top: 148px; width: 108px; height: 108px; }
  .tbx .ak .ak-s:nth-of-type(3) { left: calc(50% - 586px); top: 252px; width: 100px; height: 100px; }
  .tbx .ak .ak-s:nth-of-type(4) { right: calc(50% - 584px); top: 318px; width: 100px; height: 100px; }
  .tbx .ak .ak-s:nth-of-type(5) { left: calc(50% - 508px); top: 414px; width: 88px; height: 88px; }
  .tbx .ak .ak-s:nth-of-type(6) { right: calc(50% - 506px); top: 462px; width: 66px; height: 66px; }
}
${night(`.tbx .ak { --stk-shade: 0,0,0; }`)}
`;

export default function AgentStickers() {
  const uid = `ak${clean(useId())}`;
  return (
    <div className="ak" aria-hidden="true">
      <style href="tbx-ak" precedence="default">{CSS}</style>
      {STICKERS.map(({ agent, tilt }) => (
        <span key={agent} className={`ak-s${agent === 'more' ? ' ak-more' : ''}`} style={{ ['--tilt' as string]: `${tilt}deg` }}>
          <svg viewBox={agent === 'more' ? '0 0 24 24' : '-4 -4 32 32'} focusable="false">
            <Art agent={agent} uid={uid} />
          </svg>
        </span>
      ))}
    </div>
  );
}
