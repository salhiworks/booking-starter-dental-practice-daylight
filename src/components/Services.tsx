import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The price board: every visit in the owner's order, the price first and very large. A row is one Book link. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-GB';
  return (
    <section id="services" className="fees" aria-labelledby="services-title">
      <div className="fees__head">
        <h2 id="services-title" className="big">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.intro'] && <p>{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the prices just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <ul className="board" role="list">
          {services.data.map((s) => {
            const price = priceTerms(s, locale);
            return (
              <li key={s.id}>
                <a className="fee" href="#book" onClick={bookLink(onBook, s.id)}>
                  <span className="fee__price" data-kind={price.kind}>
                    {price.kind === 'from' && <small>from </small>}
                    {price.amount}
                  </span>
                  <span className="fee__what">
                    <span className="fee__name">{s.name}</span>
                    <span className="fee__text">{splitDescription(s.description).lead}</span>
                  </span>
                  <span className="fee__length">
                    <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(s.durationMinutes)}. </span>
                  </span>
                  <span className="fee__book">Book</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
