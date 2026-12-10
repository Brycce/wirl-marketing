// Snails round the hero, each carrying a coding agent on its shell: the wirl
// snail as a die-cut sticker in the page's own hand (ink outlines, flat
// colour, a paper border). The agent's mark is the middle of the shell, not
// something stuck on it: the shell takes a colour that suits the mark, the
// mark is drawn straight onto it, and the shell's coil winds out from round
// it. Claude Code, Codex and Cursor are the marks the headline row used
// (AgentIcons.tsx), drawn untouched; GitHub Copilot and OpenCode come from
// the same set, and the last snail carries a plus for every other agent. On a
// wide screen they sit in the empty margins either side of the hero's text,
// facing in; where there is no margin they line up between the line and the
// setup block, in one row or, on a phone, two rows of three. Decoration
// only: the agents are named in words under the setup block.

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

// Marks for the agents the headline row never drew, from the same set as
// AgentIcons.tsx (LobeHub Icons, MIT; the names are their owners' trademarks).
// Each is one colour, drawn in the snail's `ink`.
const MORE_MARKS: Record<string, string> = {
  copilot: 'M19.245 5.364c1.322 1.36 1.877 3.216 2.11 5.817.622 0 1.2.135 1.592.654l.73.964c.21.278.323.61.323.955v2.62c0 .339-.173.669-.453.868C20.239 19.602 16.157 21.5 12 21.5c-4.6 0-9.205-2.583-11.547-4.258-.28-.2-.452-.53-.453-.868v-2.62c0-.345.113-.679.321-.956l.73-.963c.392-.517.974-.654 1.593-.654l.029-.297c.25-2.446.81-4.213 2.082-5.52 2.461-2.54 5.71-2.851 7.146-2.864h.198c1.436.013 4.685.323 7.146 2.864zm-7.244 4.328c-.284 0-.613.016-.962.05-.123.447-.305.85-.57 1.108-1.05 1.023-2.316 1.18-2.994 1.18-.638 0-1.306-.13-1.851-.464-.516.165-1.012.403-1.044.996a65.882 65.882 0 00-.063 2.884l-.002.48c-.002.563-.005 1.126-.013 1.69.002.326.204.63.51.765 2.482 1.102 4.83 1.657 6.99 1.657 2.156 0 4.504-.555 6.985-1.657a.854.854 0 00.51-.766c.03-1.682.006-3.372-.076-5.053-.031-.596-.528-.83-1.046-.996-.546.333-1.212.464-1.85.464-.677 0-1.942-.157-2.993-1.18-.266-.258-.447-.661-.57-1.108-.32-.032-.64-.049-.96-.05zm-2.525 4.013c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zm5 0c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zM7.635 5.087c-1.05.102-1.935.438-2.385.906-.975 1.037-.765 3.668-.21 4.224.405.394 1.17.657 1.995.657h.09c.649-.013 1.785-.176 2.73-1.11.435-.41.705-1.433.675-2.47-.03-.834-.27-1.52-.63-1.813-.39-.336-1.275-.482-2.265-.394zm6.465.394c-.36.292-.6.98-.63 1.813-.03 1.037.24 2.06.675 2.47.968.957 2.136 1.104 2.776 1.11h.044c.825 0 1.59-.263 1.995-.657.555-.556.765-3.187-.21-4.224-.45-.468-1.335-.804-2.385-.906-.99-.088-1.875.058-2.265.394zM12 7.615c-.24 0-.525.015-.84.044.03.16.045.336.06.526l-.001.159a2.94 2.94 0 01-.014.25c.225-.022.425-.027.612-.028h.366c.187 0 .387.006.612.028-.015-.146-.015-.277-.015-.409.015-.19.03-.365.06-.526a9.29 9.29 0 00-.84-.044z',
  opencode: 'M16 6H8v12h8V6zm4 16H4V2h16v20z',
};

// shell: the shell's colour, picked to sit under that agent's mark (Claude's
// orange on peach, Codex's blue on a pale blue, Cursor's cube light on dark).
// ink: the colour of a one-colour mark, and of the coil on a dark shell.
type Snail = { agent: 'claude' | 'codex' | 'cursor' | 'copilot' | 'opencode' | 'more'; shell: string; ink?: string; tilt: number; right?: boolean };
// In the order they are placed: left and right by turns, top to bottom.
const SNAILS: Snail[] = [
  { agent: 'claude', shell: '#FBE2D4', tilt: -7, right: true },
  { agent: 'codex', shell: K.blueWash, tilt: 6 },
  { agent: 'copilot', shell: K.lilac, tilt: 4, right: true },
  { agent: 'cursor', shell: K.term, ink: K.paper, tilt: -5 },
  { agent: 'opencode', shell: K.edge, tilt: -4, right: true },
  { agent: 'more', shell: K.sun, tilt: 5 },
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
        {mark || MORE_MARKS[agent] ? (
          <g transform={`translate(${cx} ${SHELL.cy}) scale(${(agent === 'opencode' ? 27 : 33) / 24}) translate(-12 -12)`} color={ink}>
            {mark ? mark.icon(`${uid}-${agent}`) : <path d={MORE_MARKS[agent]} fill="currentColor" fillRule="evenodd" />}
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
.tbx .as { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 6px 10px; max-width: 250px; margin: 26px auto -8px; }
.tbx .as-snail { display: block; width: 68px; height: auto; overflow: visible; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
@media (hover: hover) { .tbx .as-snail:hover { transform: translateY(-5px) rotate(-3deg); } }
@media (prefers-reduced-motion: reduce) { .tbx .as-snail { transition: none; } }
@media (min-width: 640px) { .tbx .as { gap: 16px; max-width: none; margin-top: 30px; } .tbx .as-snail { width: 88px; } }
@media (min-width: 1240px) {
  .tbx .as { display: block; margin: 0; }
  .tbx .as-snail { position: absolute; width: 142px; }
  .tbx .as-snail:nth-child(1) { left: calc(50% - 612px); top: 62px; }
  .tbx .as-snail:nth-child(2) { right: calc(50% - 612px); top: 150px; }
  .tbx .as-snail:nth-child(3) { left: calc(50% - 596px); top: 236px; width: 126px; }
  .tbx .as-snail:nth-child(4) { right: calc(50% - 600px); top: 306px; width: 126px; }
  .tbx .as-snail:nth-child(5) { left: calc(50% - 524px); top: 396px; width: 132px; }
  .tbx .as-snail:nth-child(6) { right: calc(50% - 540px); top: 444px; width: 132px; }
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
