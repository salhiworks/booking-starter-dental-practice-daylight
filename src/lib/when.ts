import { addDays, formatClockTime, formatDate, todayInTimeZone } from '@profitstudio/booking-engine';
import type { NextTime } from './useNextTime';

/** A free time in words: "Today, 15:20", "Tomorrow, 10:20", "Thu 14 Jan, 10:20" (and the long form for screen readers). */
export function when(next: NextTime, timezone: string, locale: string): { day: string; time: string; spoken: string } {
  const today = todayInTimeZone(timezone);
  const near = next.date === today ? 'Today' : next.date === addDays(today, 1) ? 'Tomorrow' : null;
  const short = formatDate(next.date, locale, { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
  const long = formatDate(next.date, locale, { weekday: 'long', day: 'numeric', month: 'long' });
  const time = formatClockTime(next.slot.time, locale);
  return { day: near ?? short, time, spoken: `${near ? `${near}, ` : ''}${long} at ${time}` };
}
