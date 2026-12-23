import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, priceLabel, serviceFor } from '../lib/services';
import { Arrow } from './Hero';

interface WorriedProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** A conversation in large type on the peach light: what people say, and what the practice says back. */
export function Worried({ values, services, business, onBook }: WorriedProps) {
  const service = services.status === 'ready' ? serviceFor(services.data, values['worried.service']) : null;
  return (
    <section id="worried" className="worried" aria-labelledby="worried-title">
      <h2 id="worried-title">{values['worried.title']}</h2>
      <dl className="talk">
        {values['worried.lines'].map((line, i) => (
          <div className="talk__pair" key={i}>
            <dt>{line.worry}</dt>
            <dd>{line.answer}</dd>
          </div>
        ))}
      </dl>
      {(values['worried.offer'] || service) && (
        <div className="talk__offer">
          {values['worried.offer'] && <p>{values['worried.offer']}</p>}
          {service && (
            <a className="line-link" href="#book" onClick={bookLink(onBook, service.id)}>
              <span>
                Book the {service.name}
                <small>
                  {durationLabel(service.durationMinutes)}, {priceLabel(service, business?.locale ?? 'en-GB').toLowerCase()}
                </small>
              </span>
              <Arrow />
            </a>
          )}
        </div>
      )}
    </section>
  );
}
