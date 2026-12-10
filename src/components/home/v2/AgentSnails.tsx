// Snails round the hero, each carrying a coding agent on its shell: the wirl
// snail as a die-cut sticker in the page's own hand (ink outlines, flat
// colour, a paper border). The agent's mark is the middle of the shell, not
// something stuck on it: the shell takes a colour that suits the mark, the
// mark is drawn straight onto it, and the shell's coil winds out from round
// it. The marks are the three the headline row used (AgentIcons.tsx), drawn
// untouched, and the fourth snail carries a plus for every other agent. On a
// wide screen they sit in the empty margins either side of the hero's text,
// facing in; where there is no margin they line up in one row between the
// line and the setup block. Decoration only: the agents are named in words
// under the setup block.

import { useId } from 'react';
import { AGENT_MARKS } from '@/components/AgentIcons';
import { K, DieCut } from '../kit';

const W = 160;
const H = 118;
const BODY = K.mint;
const SHELL = { cx: 94, cy: 58, r: 37 };
// The shell's coil: one line that starts just outside the mark, winds once
// round it and runs into the rim low at the front, where a shell opens.
function coil(r0: number, r1: number, turns: number, endDeg: number): string {
  const total = turns * Math.PI * 2;
  const end = (endDeg * Math.PI) / 180;
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const r = r0 + (r1 - r0) * t;
    const a = end - total * (1 - t);
    pts.push(`${(SHELL.cx + r * Math.cos(a)).toFixed(2)} ${(SHELL.cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts[0]} L${pts.slice(1).join(' ')}`;
}
const COIL = coil(23.5, SHELL.r - 1, 1.12, 124);
// Foot and head in one line: a flat sole, a tail that tapers, and the head
// rising off the front of the foot with no chin where the two meet.
const FOOT = 'M32 106 H124 C138 106 150 104 150 99 C150 93 138 87 124 86 H52 C47 86 45 81 45 76 A15 15 0 0 0 15 76 C15 93 19 106 32 106 Z';
const STALKS = 'M25 66 L17 42 M36 64 L41 39';
const EYES: [number, number][] = [[17, 40], [41, 37]];

// shell: the shell's colour, picked to sit under that agent's mark (Claude's
// orange on peach, Codex's blue on a pale blue, Cursor's cube light on dark).
// ink: the colour of a one-colour mark, and of the coil on a dark shell.
type Snail = { agent: 'claude' | 'codex' | 'cursor' | 'more'; shell: string; ink?: string; tilt: number; right?: boolean };
const SNAILS: Snail[] = [
  { agent: 'claude', shell: '#FBE2D4', tilt: -7, right: true },
  { agent: 'codex', shell: K.blueWash, tilt: 6 },
  { agent: 'cursor', shell: K.term, ink: K.paper, tilt: 5, right: true },
  { agent: 'more', shell: K.sun, tilt: -5 },
];

const clean = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, '');

/* One snail, drawn facing left; `right` mirrors the animal and leaves what it
   carries the right way round. */
function SnailSticker({ agent, shell, ink = K.ink, tilt, right = false, uid }: Snail & { uid: string }) {
  const mark = AGENT_MARKS.find((m) => m.id === agent);
  const flip = right ? `translate(${W} 0) scale(-1 1)` : undefined;
  const cx = right ? W - SHELL.cx : SHELL.cx;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="as-snail" aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <DieCut
        tilt={tilt}
        cx={W / 2}
        cy={H / 2}
        border={7}
        cut={
          <g transform={flip}>
            {/* The silhouette the sticker is cut round: foot and head, shell,
                stalks and eyes, and a patch in the notch behind the head so
                the cut never closes round a sliver of the page. */}
            <path d={FOOT} />
            <circle cx={SHELL.cx} cy={SHELL.cy} r={SHELL.r} />
            <rect x={40} y={46} width={22} height={38} />
            <path d={STALKS} strokeWidth={24} />
            {EYES.map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} />)}
          </g>
        }
      >
        <g transform={flip}>
          {/* Ink first, a little fat, then the colour over it: one outline
              round the foot, the head and the stalks together. */}
          <g fill={K.ink} stroke={K.ink} strokeWidth={6}>
            <path d={FOOT} />
            <path d={STALKS} strokeWidth={11} fill="none" />
          </g>
          <g fill={BODY}>
            <path d={STALKS} stroke={BODY} strokeWidth={5} fill="none" />
            <path d={FOOT} />
          </g>
          <path d="M20 84 q5 5 11 1" fill="none" stroke={K.ink} strokeWidth={2.4} />
          {EYES.map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={6.6} fill={K.paper} stroke={K.ink} strokeWidth={2.6} />
              <circle cx={x - 1.6} cy={y + 0.6} r={2.7} fill={K.ink} />
            </g>
          ))}
          <circle cx={SHELL.cx} cy={SHELL.cy} r={SHELL.r} fill={shell} stroke={K.ink} strokeWidth={3} />
          <path d={COIL} fill="none" stroke={ink} strokeOpacity={ink === K.ink ? 1 : 0.6} strokeWidth={2.4} />
        </g>
        {/* The mark, in the eye of the coil. Outside the mirrored group, so a
            snail that faces right still wears it the right way round. */}
        {mark ? (
          <g transform={`translate(${cx} ${SHELL.cy}) scale(${33 / 24}) translate(-12 -12)`} color={ink}>
            {mark.icon(`${uid}-${agent}`)}
          </g>
        ) : (
          <path d={`M${cx} ${SHELL.cy - 10} V${SHELL.cy + 10} M${cx - 10} ${SHELL.cy} H${cx + 10}`} fill="none" stroke={ink} strokeWidth={5} />
        )}
      </DieCut>
    </svg>
  );
}

/* Wide: each snail is pinned a fixed distance from the centre line, so it
   keeps its distance from the text at any width (the headline is widest at
   about 420px either side of centre, the line under it 400, the setup block
   300). Narrower than 1240 leaves no margin to sit in, so they become a row. */
const CSS = `
.tbx .hc { position: relative; }
.tbx .as { display: flex; justify-content: center; align-items: flex-end; gap: 10px; margin: 26px auto -8px; }
.tbx .as-snail { display: block; width: 68px; height: auto; overflow: visible; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
@media (hover: hover) { .tbx .as-snail:hover { transform: translateY(-5px) rotate(-3deg); } }
@media (prefers-reduced-motion: reduce) { .tbx .as-snail { transition: none; } }
@media (min-width: 640px) { .tbx .as { gap: 16px; margin-top: 30px; } .tbx .as-snail { width: 88px; } }
@media (min-width: 1240px) {
  .tbx .as { display: block; margin: 0; }
  .tbx .as-snail { position: absolute; width: 150px; }
  .tbx .as-snail:nth-child(1) { left: calc(50% - 612px); top: 78px; }
  .tbx .as-snail:nth-child(2) { right: calc(50% - 612px); top: 188px; }
  .tbx .as-snail:nth-child(3) { left: calc(50% - 520px); top: 362px; width: 134px; }
  .tbx .as-snail:nth-child(4) { right: calc(50% - 546px); top: 424px; width: 134px; }
}
`;

export default function AgentSnails() {
  const uid = `as${clean(useId())}`;
  return (
    <div className="as" aria-hidden="true">
      <style href="tbx-as" precedence="default">{CSS}</style>
      {SNAILS.map((s) => <SnailSticker key={s.agent} {...s} uid={uid} />)}
    </div>
  );
}
