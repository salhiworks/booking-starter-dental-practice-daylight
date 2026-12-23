import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { when } from '../lib/when';
import { Daylight } from './Daylight';
import { Emphasis } from './Emphasis';
import { RoomScene } from './RoomScene';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** First screen: the room itself. The headline is painted on its wall; the bar along the floor is the next free time. */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const list = services.status === 'ready' ? services.data : [];
  const service = serviceFor(list, values['hero.service']);
  const next = useNextTime(business, service);
  const slot = next && business ? when(next, business.timezone, business.locale) : null;
  const wide = values['hero.photo'];
  const tall = values['hero.photoTall'] ?? wide;
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      {wide && tall && (
        <RoomScene wide={wide} tall={tall} layer="back">
          <Daylight on="wall" />
        </RoomScene>
      )}
      <div className="hero__wall">
        <h1 id="hero-title" className="hero__title">
          <Emphasis text={values['hero.title']} />
        </h1>
        {values['hero.intro'] && <p className="hero__intro">{values['hero.intro']}</p>}
      </div>
      {wide && tall && <RoomScene wide={wide} tall={tall} layer="front" />}
      <a className="next" href="#book" onClick={bookLink(onBook, service?.id)}>
        {slot ? (
          <>
            <span className="next__label">{values['hero.next']}</span>
            <span className="next__when">
              <span aria-hidden="true">
                {slot.day}, {slot.time}
              </span>
              <span className="sr-only">: {slot.spoken}. </span>
            </span>
          </>
        ) : (
          <span className="next__when">Pick a day and a time</span>
        )}
        <span className="next__go">
          Book it
          <Arrow />
        </span>
      </a>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 12" width="24" height="12" aria-hidden="true" focusable="false">
      <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
