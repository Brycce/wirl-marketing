// The mark: a snail drawn as one line. The shell is a spiral, and where the
// spiral ends at the left the line carries straight on up as the neck and
// splits into two stalks with an eye on each. Every join keeps the line's
// direction and its curve, so nothing in it has a corner. Coordinates are in
// a box 36 high and MARK_WIDTH wide, and are written out so the server,
// the client, the favicon and the dashboard's copy (wirl-platform
// packages/api/src/brand.ts) all draw the same thing.
export const MARK_WIDTH = 38;
export const MARK_HEIGHT = 36;
export const MARK_STROKE = 4.65;
export const EYE_R = 3.19;

// The shell is a coil whose outer end stays pinned where the neck leaves it.
// More turns pack in tighter; fewer open it up.
const COIL = { cx: 21.18, cy: 19.92, inner: 3.35, outer: 13.26 };
const COIL_STEPS = 128;
export const SHELL_REST_TURNS = 1.55;
// The shell only opens a sliver: with the line length fixed, that is enough
// to push the head up 3 units, about 2px in the nav.
export const SHELL_OPEN_TURNS = 1.492;
// The wind-up before the lurch: a moment tighter than rest, which pulls the
// head down 2 units so the release has somewhere to come from.
export const SHELL_RETRACT_TURNS = 1.5886;
// Hustling: while hovered the neck pumps between the lurch and here (1.2 up).
export const SHELL_BOB_BACK_TURNS = 1.5268;

function shellPoints(turns: number): [number, number][] {
  const total = turns * Math.PI * 2;
  const pts: [number, number][] = [];
  for (let i = 0; i <= COIL_STEPS; i++) {
    const t = (i / COIL_STEPS) * total;
    const r = COIL.inner + ((COIL.outer - COIL.inner) * t) / total;
    // The outer end is always at the left of the centre, heading up.
    const a = Math.PI - total + t;
    pts.push([COIL.cx + r * Math.cos(a), COIL.cy + r * Math.sin(a)]);
  }
  return pts;
}

export function shellPath(turns: number = SHELL_REST_TURNS): string {
  const pts = shellPoints(turns).map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`);
  return `M${pts[0]} L${pts.slice(1).join(' ')}`;
}

// How much line the coil uses. Fewer turns use less, and the rest has to go
// somewhere: Wordmark hands it to the neck, so the head rises out of the shell.
export function shellLength(turns: number): number {
  const pts = shellPoints(turns);
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return len;
}

// Where the shell ends and the direction the line is heading there.
export const SHELL_END: [number, number] = [7.93, 19.92];
export const NECK_UP: [number, number] = [-0.0765, -0.9971];
// The neck from the shell to the fork, then each stalk from the fork to its eye.
export const NECK = 'M7.93 19.92 L7.9 19.51 L7.89 19.11 L7.89 18.7 L7.9 18.3 L7.92 17.89 L7.95 17.49 L7.98 17.08 L8.02 16.68 L8.06 16.27 L8.11 15.87 L8.15 15.47 L8.19 15.06';
export const FORK: [number, number] = [8.19, 15.06];
export const STALKS: { d: string; eye: [number, number] }[] = [
  { d: 'M8.19 15.06 L8.24 14.66 L8.28 14.26 L8.32 13.85 L8.35 13.45 L8.38 13.04 L8.39 12.64 L8.39 12.23 L8.38 11.83 L8.35 11.42 L8.3 11.02 L8.24 10.62 L8.17 10.22 L8.07 9.82 L7.96 9.43 L7.84 9.05 L7.7 8.66 L7.55 8.29 L7.38 7.92 L7.2 7.56 L7.01 7.2 L6.8 6.85 L6.57 6.51 L6.34 6.18 L6.09 5.86 L5.83 5.55 L5.55 5.25 L5.27 4.96 L4.98 4.68 L4.67 4.42 L4.35 4.16 L4.03 3.92 L3.69 3.69', eye: [3.69, 3.69] },
  { d: 'M8.19 15.06 L8.24 14.66 L8.28 14.26 L8.33 13.85 L8.38 13.45 L8.44 13.05 L8.52 12.65 L8.6 12.25 L8.7 11.86 L8.82 11.47 L8.95 11.09 L9.1 10.71 L9.26 10.34 L9.43 9.97 L9.62 9.61 L9.82 9.26 L10.04 8.92 L10.27 8.58 L10.51 8.26 L10.77 7.94 L11.03 7.64 L11.31 7.34 L11.6 7.06 L11.9 6.78 L12.21 6.52 L12.54 6.28 L12.87 6.04 L13.21 5.82 L13.55 5.61 L13.91 5.42 L14.27 5.24 L14.64 5.07 L15.02 4.92', eye: [15.02, 4.92] },
];

/** The straight piece of line between the shell and a head that has risen by `lift` units. */
export function neckReach(lift: number): string {
  const x = SHELL_END[0] + NECK_UP[0] * lift;
  const y = SHELL_END[1] + NECK_UP[1] * lift;
  return `M${SHELL_END[0]} ${SHELL_END[1]} L${x.toFixed(2)} ${y.toFixed(2)}`;
}

/** The whole mark at rest as SVG markup in one colour, for places that cannot render the component. */
export function markSvgBody(color: string): string {
  return (
    `<g fill="none" stroke="${color}" stroke-width="${MARK_STROKE}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${shellPath()}"/><path d="${NECK}"/>${STALKS.map((s) => `<path d="${s.d}"/>`).join('')}</g>` +
    STALKS.map((s) => `<circle cx="${s.eye[0]}" cy="${s.eye[1]}" r="${EYE_R}" fill="${color}"/>`).join('')
  );
}
