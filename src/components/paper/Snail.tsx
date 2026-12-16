import type { Ref } from 'react';
import { swirlPath } from '../swirl';
import { EYE_R, FORK, MARK_HEIGHT, MARK_STROKE, MARK_WIDTH, NECK, STALKS, neckReach, shellPath } from '../mark';

const SHELL = shellPath();
import { Piece, P } from './Paper';

const SHELL_PHASE = (170 * Math.PI) / 180;

// The logo. Its drawing is in mark.ts; this renders it. The head (neck,
// stalks, eyes) is one group so Wordmark.tsx can lift it out of the shell,
// and each stalk is its own group so it can swivel on the fork toward the
// pointer and squash its eye flat to blink. Drawn at rest here, so the server
// and the first client render agree.
export function SnailMark({ size = 32, className = '', fast = false, shellRef, reachRef, headRef }: {
  size?: number; className?: string; fast?: boolean;
  shellRef?: Ref<SVGPathElement>; reachRef?: Ref<SVGPathElement>; headRef?: Ref<SVGGElement>;
}) {
  // Room for the streaks behind the shell, short enough that they stop before the word.
  const w = fast ? MARK_WIDTH + 7 : MARK_WIDTH;
  return (
    <svg viewBox={`0 0 ${w} ${MARK_HEIGHT}`} width={size * (w / MARK_HEIGHT)} height={size} className={className} style={{ overflow: 'visible' }} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={MARK_STROKE} strokeLinecap="round" strokeLinejoin="round">
        <path ref={shellRef} d={SHELL} />
        <path ref={reachRef} d={neckReach(0)} />
        <g ref={headRef}>
          <path d={NECK} />
          {STALKS.map(({ d, eye }) => (
            <g key={eye.join(',')} className="stalk" data-bx={FORK[0]} data-by={FORK[1]}>
              <path d={d} />
              <g transform={`translate(${eye[0]} ${eye[1]})`}>
                <g className="eye">
                  <g className="lid">
                    <circle r={EYE_R} fill="currentColor" stroke="none" />
                  </g>
                </g>
              </g>
            </g>
          ))}
        </g>
        {fast && (
          <g className="streaks" strokeWidth="2.6" strokeOpacity="0.85">
            <path className="streak streak-1" d="M35 9.5 H46" pathLength={100} />
            <path className="streak streak-2" d="M37.5 18 H49" pathLength={100} />
            <path className="streak streak-3" d="M35 26.5 H46" pathLength={100} />
          </g>
        )}
      </g>
    </svg>
  );
}

export function SnailWordmark({ size = 28, fast = false }: { size?: number; fast?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <SnailMark size={size} fast={fast} />
      <span className="font-display font-bold leading-none tracking-[-0.04em]" style={{ fontSize: Math.round(size * 0.95) }}>wirl</span>
    </span>
  );
}

/* The cut-paper snail, about 120 wide and 72 tall, facing left.
   Three sheets: foot, shell, head. `shell` and `body` are colours. */
export function PaperSnail({ id, x = 0, y = 0, s = 1, className, flip = false, fast = false, locked = false, star = false, shell = P.sun, body = '#9CC5A5', spiral = P.ink }: {
  id: string; x?: number; y?: number; s?: number; className?: string; flip?: boolean; fast?: boolean; locked?: boolean; star?: boolean; shell?: string; body?: string; spiral?: string;
}) {
  const inner = (
    <>
      {fast && (
        <Piece id={id} flat className="strips">
          <rect x="112" y="34" width="26" height="5" rx="2.5" fill={P.paper} />
          <rect x="118" y="46" width="38" height="5" rx="2.5" fill={P.paper} />
          <rect x="112" y="58" width="26" height="5" rx="2.5" fill={P.paper} />
        </Piece>
      )}
      <Piece id={id}>
        <rect x="14" y="52" width="100" height="18" rx="9" fill={body} />
        <circle cx="22" cy="44" r="12" fill={body} />
      </Piece>
      <Piece id={id}>
        <circle cx="70" cy="40" r="26" fill={shell} />
        <path d={swirlPath(70, 40, SHELL_PHASE)} fill="none" stroke={spiral} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(70 40) scale(1.7) translate(-70 -40)" />
      </Piece>
      {locked && (
        <Piece id={id} className="badge-lock">
          <path d="M84 62 v-4 a5 5 0 0 1 10 0 v4" stroke={P.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="80" y="61" width="18" height="13" rx="3" fill={P.sun} />
          <circle cx="89" cy="66.5" r="1.8" fill={P.ink} />
        </Piece>
      )}
      {star && (
        <Piece id={id} className="badge-star" flat>
          <path transform="translate(50 24)" d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z" fill={P.coral} />
        </Piece>
      )}
      <Piece id={id}>
        <g className="stalks">
          <rect x="12" y="22" width="4.5" height="20" rx="2.25" fill={body} transform="rotate(14 14 42)" />
          <rect x="24" y="20" width="4.5" height="22" rx="2.25" fill={body} transform="rotate(-6 26 42)" />
          <circle cx="10.5" cy="21" r="4.6" fill={P.paper} />
          <circle cx="26.5" cy="19" r="4.6" fill={P.paper} />
          <circle cx="9.6" cy="21" r="2" fill={P.ink} />
          <circle cx="25.6" cy="19" r="2" fill={P.ink} />
        </g>
      </Piece>
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${flip ? ' translate(-120 0)' : ''}`} className={className}>
      {inner}
    </g>
  );
}
