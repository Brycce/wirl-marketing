'use client';

// Getting started is one line a person pastes into their coding agent. The
// agent runs `wirl setup` and follows what it prints: the sign-in first, then
// a first project. One line for every agent, so there are no tabs: whatever
// can run a command can take it. Styled as a toy: the line in a dark window,
// and a sun-yellow Copy key that presses down and bursts three sparks when it
// says Copied.
//
// The line is public wording, and wirl-platform's evals (packages/evals, the
// setup-one-line scenarios) run this exact text: change the two together.

import { useState } from 'react';

export const SETUP_LINE = 'Set me up on wirl: run `npx -y wirl@latest setup` and follow what it prints.';
const WINDOW_TITLE = 'Paste this into your coding agent';
const WORKS_IN = 'Works in Claude Code, Codex, Cursor, GitHub Copilot, OpenCode and anything else that can run a command.';

/* compact: the line and Copy share one row inside the box, and the note sits
   under the box with the sign-up line, so the block stays short. */
/* signUpFirst: the page already shows the Google button above this block, so
   the note under the box does not offer sign-up a second time. */
export default function Connect({ id = 'connect', after, compact = false, signUpFirst = false }: { id?: string; after: string; compact?: boolean; signUpFirst?: boolean }) {
  const [copied, setCopied] = useState(0);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SETUP_LINE);
      const stamp = Date.now();
      setCopied(stamp);
      setTimeout(() => setCopied((c) => (c === stamp ? 0 : c)), 1600);
    } catch {
      /* clipboard blocked; the text is selectable */
    }
  }

  const copyKey = (
    <button type="button" onClick={copy} data-count="setup_line_copied" className="tbtn tbtn-sm tb-copy" data-copied={copied ? 'yes' : 'no'}>
      {copied ? 'Copied' : 'Copy'}
      {copied ? (
        <span key={copied} className="tb-burst" aria-hidden="true"><i /><i /><i /></span>
      ) : null}
    </button>
  );

  return (
    <div id={id} className="tb-connect">
      {compact ? (
        <>
          <div className="tb-term">
            <div className="tb-term-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{WINDOW_TITLE}</span></div>
            <div className="tb-term-line">
              <pre>{SETUP_LINE}</pre>
              <div className="tb-term-actions">{copyKey}</div>
            </div>
          </div>
          <p className="tb-below">
            {WORKS_IN}{signUpFirst ? null : <> Or <a href="https://app.wirl.dev/login" data-count="sign_up_clicked">sign up in the browser</a>.</>}
          </p>
        </>
      ) : (
        <>
        <div className="tb-term">
          <div className="tb-term-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{WINDOW_TITLE}</span></div>
          <div className="tb-term-body">
            <pre>{SETUP_LINE}</pre>
            <div className="tb-term-row">
              {copyKey}
              <span className="tb-hint">{WORKS_IN}</span>
            </div>
          </div>
        </div>
        <p className="tb-after">
          {after.split(/(waitlist)/i).map((part, i) =>
            /^waitlist$/i.test(part)
              ? <a key={i} href="#waitlist">{part}</a>
              : <span key={i}>{part}</span>
          )}
        </p>
        </>
      )}
    </div>
  );
}
