/**
 * The signature: a patch of window light, drawn with CSS only (site.css, "Daylight"). It is always BEHIND the text
 * and always lighter than the wall it falls on, so it can only raise the contrast of what is written there.
 * Its place and angle come from `--sun-*` on <html>, set by useDaylight from the practice's own clock.
 */
export function Daylight({ on }: { on: 'wall' | 'page' }) {
  return (
    <div className={`daylight daylight--${on}`} aria-hidden="true">
      <div className="daylight__throw">
        <div className="daylight__panes" />
        <div className="daylight__warmth" />
      </div>
    </div>
  );
}
