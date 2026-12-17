'use client';

// The demo at the top of How it works: a looping video of the three steps
// below it. It starts muted, because browsers only autoplay muted video, and
// has a Sound button for its music. It plays only while on screen, has its own pause button
// (anything moving for more than five seconds needs one), and does not start
// by itself for anyone who asked their system for less motion. Phones get a
// taller cut, zoomed in, so the words on it stay readable.

import { useEffect, useRef, useState } from 'react';

const CSS = `
.tbx .demo { position: relative; max-width: 1100px; margin: 36px auto 0; border: 3px solid var(--line); border-radius: 24px; overflow: hidden;
  background: var(--card); box-shadow: 0 6px 0 var(--card-edge), 0 6px 0 3px var(--line); }
.tbx .demo video { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; }
.tbx .demo-btns { position: absolute; right: 14px; bottom: 14px; display: flex; gap: 8px; }
.tbx .demo-btn { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
  border-radius: 999px; border: 2.5px solid #1B2420; background: #FFFDF7; color: #1B2420; font-weight: 800; font-size: 14px; cursor: pointer;
  box-shadow: 0 3px 0 #1B2420; }
.tbx .demo-btn:focus-visible { outline: 3px solid var(--sun); outline-offset: 2px; }
@media (max-width: 640px) {
  .tbx .demo { margin-top: 26px; border-radius: 18px; }
  .tbx .demo video { aspect-ratio: 4 / 5; }
  /* The phone cut's words sit along the bottom, so the button moves to the top. */
  .tbx .demo-btns { top: 10px; right: 10px; bottom: auto; }
  .tbx .demo-btn { padding: 5px 11px; font-size: 13px; }
}
`;

const SUMMARY =
  'It opens: Build what your team needs. In Claude Code, a person asks for a job that runs every weekday at 8, finds HubSpot renewals closing in 30 days, drafts an email for each and posts them to Slack. ' +
  'Claude writes the code, sets the schedule and deploys it to Wirl, and the finished wirl is shown: a page of renewal drafts with totals. Connect it to the apps you use: on the wirl\'s connections page they sign in to HubSpot, Slack and Gmail. ' +
  'Then it runs on its own: a Slack message says three renewal emails are drafted, and one is opened on its review page and sent from Gmail. ' +
  'Built into every wirl: AI, a database, schedules and sign-in. Share it with your team: on the wirl\'s page they press Share and add a teammate by email, and she opens it and sees only her own drafts. ' +
  'IT sees every connection and every call. Other requests follow: a time-off calendar, a standup bot, an invoice approval form. ' +
  'It ends: Build what your team needs. Deploy it with Wirl.';

export default function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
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

  const sound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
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
        aria-label="How Wirl works, in a 63-second video"
        aria-describedby="demo-summary"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/wirl-demo-phone.mp4" type="video/mp4" media="(max-width: 640px)" />
        <source src="/video/wirl-demo-desktop.mp4" type="video/mp4" />
      </video>
      <div className="demo-btns">
        <button type="button" className="demo-btn" onClick={sound} aria-pressed={!muted} aria-label={muted ? 'Turn the music on' : 'Turn the music off'}>
          {muted ? 'Sound on' : 'Sound off'}
        </button>
        <button type="button" className="demo-btn" onClick={toggle} aria-label={playing ? 'Pause the video' : 'Play the video'}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <figcaption id="demo-summary" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
        {SUMMARY}
      </figcaption>
    </figure>
  );
}
