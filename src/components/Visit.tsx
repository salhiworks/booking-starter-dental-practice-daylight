import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The door, the address, the week. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="visit__words">
        <h2 id="visit-title" className="big">
          <Emphasis text={values['visit.title']} />
        </h2>
        <div className="visit__find">
          <Contact business={business} />
          {values['visit.note'] && <p>{values['visit.note']}</p>}
        </div>
        <div className="visit__hours">
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
      </div>
      {photo && <Photo image={photo} className="visit__photo" sizes="(min-width: 900px) 42vw, 100vw" />}
    </section>
  );
}
