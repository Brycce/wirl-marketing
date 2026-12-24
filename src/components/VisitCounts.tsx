'use client';

// Counts visits to www.wirl.dev and presses of its main buttons, in PostHog.
//
// The privacy policy (src/content/legal/privacy.md, "Counting visits and use") says
// exactly what this sends and what it does not: change the two together.
// Nothing is stored in the browser, nobody is identified, and clicks,
// recordings and form contents are not captured. A button is counted because
// it carries data-count="<event>", and only then.

import { useEffect } from 'react';
import type { CaptureResult } from 'posthog-js';

// The project's public key, which every visitor's browser is given anyway.
const KEY = 'phc_Crj6K4dGMavVXMwwTUsC6NkQcYRvc53kTkDNHe6tFUh8';
const API = 'https://us.i.posthog.com';
// Only the real site counts, so previews and local copies never do.
const HOST = 'www.wirl.dev';
// Opening the site once with this hash stops counting that browser, and "#count" starts it again.
const OFF_HASH = '#no-count';
const ON_HASH = '#count';
const OFF_KEY = 'wirl-no-count';

// What a campaign link says about itself. Any other query could hold anything, so it is dropped.
const KEPT_QUERY = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'];

const KEPT_PROPERTIES = /^(utm_\w+|title|token|distinct_id)$/;

export function cleanUrl(raw: string): string {
  try {
    const url = new URL(raw);
    const kept = new URLSearchParams();
    for (const name of KEPT_QUERY) {
      const value = url.searchParams.get(name);
      if (value !== null) kept.set(name, value);
    }
    const query = kept.toString();
    return `${url.origin}${url.pathname}${query ? `?${query}` : ''}`;
  } catch {
    return '';
  }
}

/* A page elsewhere is kept as its site alone: its path can name a private document or a search. */
export function cleanReferrer(raw: string): string {
  try {
    return new URL(raw).origin;
  } catch {
    return raw === '$direct' ? raw : '';
  }
}

export function cleanEvent(event: CaptureResult | null): CaptureResult | null {
  if (event === null) return null;
  for (const [name, value] of Object.entries(event.properties)) {
    // PostHog also reads the ids ad networks put in links, which follow one person's click.
    if (!name.startsWith('$') && !KEPT_PROPERTIES.test(name)) delete event.properties[name];
    if (typeof value !== 'string') continue;
    if (/current_url$|_entry_url$|initial_url$/.test(name)) event.properties[name] = cleanUrl(value);
    else if (/referrer$/.test(name)) event.properties[name] = cleanReferrer(value);
  }
  return event;
}

function wantsNoCount(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  try {
    if (location.hash === OFF_HASH) localStorage.setItem(OFF_KEY, '1');
    if (location.hash === ON_HASH) localStorage.removeItem(OFF_KEY);
    if (localStorage.getItem(OFF_KEY) !== null) return true;
  } catch {
    // A browser that refuses storage has no choice saved in it.
    if (location.hash === OFF_HASH) return true;
  }
  return nav.globalPrivacyControl === true || nav.doNotTrack === '1';
}

export default function VisitCounts() {
  useEffect(() => {
    if (location.hostname !== HOST || wantsNoCount()) return;
    let gone = false;
    let stop = () => {};

    // Loaded after the page, so counting never delays it; without it (blocked, offline) the page is the same.
    void import('posthog-js/dist/module.no-external')
      .then(({ default: posthog }) => {
        if (gone) return;
        posthog.init(KEY, {
          api_host: API,
          defaults: '2026-08-30',
          cookieless_mode: 'always',
          person_profiles: 'never',
          capture_pageview: 'history_change',
          capture_pageleave: true,
          autocapture: false,
          rageclick: false,
          capture_dead_clicks: false,
          capture_heatmaps: false,
          capture_performance: false,
          capture_exceptions: false,
          disable_session_recording: true,
          disable_surveys: true,
          disable_external_dependency_loading: true,
          advanced_disable_flags: true,
          before_send: cleanEvent,
        });
        const onClick = (event: MouseEvent) => {
          const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-count]') : null;
          const name = target?.dataset.count;
          // Sent at once: most of these buttons leave the page.
          if (name) posthog.capture(name, {}, { send_instantly: true, transport: 'sendBeacon' });
        };
        document.addEventListener('click', onClick, true);
        stop = () => document.removeEventListener('click', onClick, true);
      })
      .catch(() => {});

    return () => {
      gone = true;
      stop();
    };
  }, []);

  return null;
}
