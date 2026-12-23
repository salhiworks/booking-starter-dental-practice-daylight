import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, priceLabel, serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { when } from '../lib/when';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The last invitation: the wall in the evening, and a window's light on it. Each pane is something a patient would say;
 * it books the service that answers it and shows that service's next really free time. While online booking is off,
 * #book shows how to book instead (<BookingFallback>).
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const list = services.status === 'ready' ? services.data : [];
  const panes = values['book.panes'].flatMap((p) => {
    const service = serviceFor(list, p.service);
    return service ? [{ label: p.label, service }] : [];
  });
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      <div className="book__words">
        <h2 id="book-title" className="big">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready && values['book.intro'] && <p>{values['book.intro']}</p>}
        {ready && b && <p className="book__last">{lastStep(b.policies.autoConfirm).text}</p>}
      </div>
      {ready && b ? (
        <ul className="panes" role="list">
          {panes.map((p) => (
            <Pane key={p.service.id} label={p.label} service={p.service} business={b} onBook={onBook} />
          ))}
          <li className="pane pane--all">
            <a href="#book" onClick={bookLink(onBook)}>
              <span className="pane__in">
                {values['book.else'] && <span className="pane__label">{values['book.else']}</span>}
                <span className="pane__what">
                  <b>Book any other visit</b>
                </span>
              </span>
            </a>
          </li>
        </ul>
      ) : (
        <div className="book__instead">
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        </div>
      )}
    </section>
  );
}

function Pane({ label, service, business, onBook }: { label: string; service: Service; business: Business; onBook: StartBooking }) {
  const next = useNextTime(business, service);
  const slot = next ? when(next, business.timezone, business.locale) : null;
  return (
    <li className="pane">
      <a href="#book" onClick={bookLink(onBook, service.id)}>
        <span className="pane__in">
          <span className="pane__label">{label}</span>
          <span className="pane__what">
            <b>Book {service.name}</b>
            <span>
              {durationLabel(service.durationMinutes)}, {priceLabel(service, business.locale).toLowerCase()}
            </span>
            {slot && (
              <span>
                Next free: <span aria-hidden="true">{`${slot.day}, ${slot.time}`}</span>
                <span className="sr-only">{slot.spoken}</span>
              </span>
            )}
          </span>
        </span>
      </a>
    </li>
  );
}
