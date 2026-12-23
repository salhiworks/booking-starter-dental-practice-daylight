import { useEffect, useState } from 'react';
import { localTimeLabel } from '@profitstudio/booking-engine';
import { SITE } from '../site.config';

/** The part of the day the light travels through, in minutes after midnight: first light 07:30, last light 17:30. */
const FIRST = 7.5 * 60;
const LAST = 17.5 * 60;

/** 0 at first light, 1 at last light. Outside those hours it rests at the nearer end. */
const progress = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return Math.min(1, Math.max(0, (h * 60 + m - FIRST) / (LAST - FIRST)));
};

/**
 * Where a side window throws its light at that moment. A low sun (morning, evening) gives a long, shallow, warm
 * patch; a high one (midday) a short, steep, whiter one that sits lower. Not astronomy: a believable wall.
 */
function place(p: number) {
  const high = Math.sin(Math.PI * p);
  return {
    '--sun-x': p.toFixed(4),
    '--sun-skew': `${(-9 - 17 * high).toFixed(2)}deg`,
    '--sun-width': (1.12 - 0.3 * high).toFixed(3),
    '--sun-drop': high.toFixed(3),
    '--sun-warm': (0.95 - 0.6 * high).toFixed(3),
  };
}

const put = (p: number) => {
  for (const [name, value] of Object.entries(place(p))) document.documentElement.style.setProperty(name, value);
};

/**
 * Sets the light for the whole page (`--sun-*` on <html>) from the practice's real local time, and returns that time
 * as "HH:MM". On arrival the light crosses the wall from first light to now, once; after that it moves a little
 * every minute, as it would in the room. Visitors who prefer less motion get the light where it is, standing still.
 */
export function useDaylight(timezone: string | null): string {
  const zone = timezone ?? SITE.timezone;
  const [time, setTime] = useState(() => localTimeLabel(Date.now(), zone));

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let settle = 0;
    const now = () => {
      const t = localTimeLabel(Date.now(), zone);
      setTime(t);
      put(progress(t));
    };
    // Paint first light, then let the day so far go by.
    const frame = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        root.dataset.sun = reduce ? 'still' : 'rising';
        now();
        settle = window.setTimeout(() => (root.dataset.sun = reduce ? 'still' : 'drifting'), 5200);
      }),
    );
    const timer = window.setInterval(now, 60_000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.clearInterval(timer);
    };
  }, [zone]);

  return time;
}
