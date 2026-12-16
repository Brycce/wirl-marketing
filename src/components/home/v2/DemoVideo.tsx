'use client';

// The demo at the top of How it works: a silent, looping video of the three
// steps below it. It plays only while on screen, has its own pause button
// (anything moving for more than five seconds needs one), and does not start
// by itself for anyone who asked their system for less motion. Phones get a
// taller cut, zoomed in, so the words on it stay readable.

import { useEffect, useRef, useState } from 'react';

const CSS = `
.tbx .demo { position: relative; max-width: 1100px; margin: 36px auto 0; border: 3px solid var(--line); border-radius: 24px; overflow: hidden;
  background: var(--card); box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line); }
.tbx .demo video { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; }
.tbx .demo-btn { position: absolute; right: 14px; bottom: 14px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
  border-radius: 999px; border: 2.5px solid #1B2420; background: #FFFDF7; color: #1B2420; font-weight: 800; font-size: 14px; cursor: pointer;
  box-shadow: 0 3px 0 #1B2420; }
.tbx .demo-btn:focus-visible { outline: 3px solid var(--sun); outline-offset: 2px; }
@media (max-width: 640px) {
  .tbx .demo { margin-top: 26px; border-radius: 18px; }
  .tbx .demo video { aspect-ratio: 4 / 5; }
  /* The phone cut's words sit along the bottom, so the button moves to the top. */
  .tbx .demo-btn { top: 10px; right: 10px; bottom: auto; padding: 5px 11px; font-size: 13px; }
}
`;

const SUMMARY =
  'A Slack message says three renewal emails are drafted; one is opened on its review page and sent from Gmail. One chat with Claude built that. ' +
  'In Claude Code, the person asks for a job that runs every weekday at 8, finds renewals closing in 30 days in HubSpot, drafts an email to each account and posts the drafts to Slack. ' +
  'Claude writes it, deploys it with wirl, and asks them to sign in to HubSpot, Slack and Gmail. Built into every wirl: a database, schedules, AI models with no API key, and company sign-in. ' +
  'It connects to the apps a team already uses; on its connections page each app is signed in once, with OAuth handled. Other wirls follow: a time-off calendar, an invoice chaser, a standup bot. ' +
  'They ask Claude to share it with a teammate, who signs in with her company account and sees her own drafts. IT sees every connection and every call. ' +
  'It ends: Build what your team needs. Deploy it with Wirl.';

export default function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set once the person presses the button, so scrolling never overrides their choice.
  const chosen = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (chosen.current) return;
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    chosen.current = true;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="demo">
      <style href="tbx-demo" precedence="default">{CSS}</style>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/wirl-demo-desktop-poster.jpg"
        aria-label="How Wirl works, in a 32-second video"
        aria-describedby="demo-summary"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/wirl-demo-phone.mp4" type="video/mp4" media="(max-width: 640px)" />
        <source src="/video/wirl-demo-desktop.mp4" type="video/mp4" />
      </video>
      <button type="button" className="demo-btn" onClick={toggle} aria-label={playing ? 'Pause the video' : 'Play the video'}>
        {playing ? 'Pause' : 'Play'}
      </button>
      <figcaption id="demo-summary" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
        {SUMMARY}
      </figcaption>
    </figure>
  );
}
