'use client';

// The one-minute reel under the hero. Nothing plays or downloads until someone
// presses Play, so the page stays light and the music can be on from the start:
// browsers only allow sound after a press. From then on the browser's own
// controls take over, and at the end it goes back to the still.

import { useRef, useState } from 'react';

const CSS = `
.tbx .reel { position: relative; max-width: 1040px; margin: 20px auto 0; aspect-ratio: 16 / 9; border: 3px solid var(--line); border-radius: 24px; overflow: hidden;
  background: #2E7D4F; box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line); }
.tbx .reel video { display: block; width: 100%; height: 100%; }
.tbx .reel-play { position: absolute; inset: 0; width: 100%; padding: 0 0 5.5%; display: flex; align-items: flex-end; justify-content: center; border: 0; background: none; cursor: pointer; }
/* The frame clips anything outside it, so the focus ring goes on the pill. */
.tbx .reel-play:focus-visible { outline: none; }
.tbx .reel-play:focus-visible .tbtn { outline: 3px solid #FFFDF7; outline-offset: 3px; }
.tbx .reel-play .tbtn { --lift: #1B2420; display: inline-flex; align-items: center; gap: 10px; }
.tbx .reel-play:hover .tbtn { transform: translateY(-1px); box-shadow: 0 5px 0 var(--lift); }
.tbx .reel-play svg { width: 16px; height: 16px; }
.tbx .reel-wrap { padding-bottom: 44px; }
.tbx .reel-summary { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 640px) {
  .tbx .reel { margin-top: 10px; border-radius: 18px; }
  .tbx .reel-play { padding-bottom: 4%; }
  .tbx .reel-play .tbtn { font-size: 14px; padding: 7px 14px; gap: 8px; }
  .tbx .reel-play svg { width: 12px; height: 12px; }
  .tbx .reel-wrap { padding-bottom: 30px; }
}
`;

const SUMMARY =
  'In a Claude chat, someone types: Build me a tool to hunt down unpaid invoices. Claude builds it and it runs on their laptop. ' +
  'Getting it to the team means setting up Vercel, Supabase, sign-in, API keys, cron jobs and access, for every project. No more. ' +
  'In the same chat they type: Deploy it with Wirl. It is live, behind the company login. ' +
  'Wirl runs dashboards, apps, automations, agents and everything in between. Hosting, a database, sign-in, API keys, schedules and AI models come built in. ' +
  'It connects to 65 apps, and Gmail is connected to the invoice tool in one click. The tool is shared with a teammate and rolled back to an earlier version, and a person approves an email before it is sent. ' +
  'It ends: Build what your team needs in any coding agent. Deploy it with Wirl.';

export default function Reel() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    // The button that had focus is about to go, so keyboard users land on the video.
    v.focus();
    v.play().catch(() => setStarted(false));
  };

  const reset = () => {
    // load() is what brings the still back; seeking to 0 would show the first frame.
    video.current?.load();
    setStarted(false);
  };

  return (
    <section className="wrap reel-wrap" aria-label="Wirl in one minute">
      <style href="tbx-reel" precedence="default">{CSS}</style>
      <div className="reel">
        <video
          ref={video}
          src="/video/wirl-reel.mp4"
          poster="/video/wirl-reel-poster.jpg"
          preload="none"
          playsInline
          controls={started}
          tabIndex={started ? 0 : -1}
          aria-label="Wirl in one minute"
          aria-describedby="reel-summary"
          onEnded={reset}
        />
        {!started && (
          <button type="button" className="reel-play" onClick={play} aria-label="Play the one-minute video, with sound">
            <span className="tbtn">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 1.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2a.8.8 0 0 0-1.2.7z" fill="currentColor" /></svg>
              Watch the video
            </span>
          </button>
        )}
      </div>
      <p id="reel-summary" className="reel-summary">{SUMMARY}</p>
    </section>
  );
}
