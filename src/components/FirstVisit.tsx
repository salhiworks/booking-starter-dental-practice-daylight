import type { CSSProperties } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';

const minute = (text: string, max: number) => {
  const n = Number.parseInt(text, 10);
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
};

/**
 * The first visit as a ruler, drawn to scale: its length is the real length of the service (from the engine), one
 * tick is one minute, and each moment hangs from the minute it starts. Lies down on wide screens, stands up on phones.
 */
export function FirstVisit({ values, services }: { values: SiteValues; services: Resource<Service[]> }) {
  const service = services.status === 'ready' ? serviceFor(services.data, values['first.service']) : null;
  const written = values['first.moments'].map((m) => ({ ...m, at: minute(m.minute, 600) })).filter((m) => m.at !== null);
  // Until the engine answers (or if the service is gone) the ruler ends just after its last moment.
  const total = service?.durationMinutes ?? Math.max(10, ...written.map((m) => (m.at ?? 0) + 5));
  const moments = written.filter((m) => (m.at ?? 0) < total);
  const from = minute(values['first.shadeFrom'], total);
  const to = minute(values['first.shadeTo'], total) ?? total;
  const shaded = from !== null && to > from;
  const at = (n: number) => ({ '--at': n / total }) as CSSProperties;
  return (
    <section id="first" className="first" aria-labelledby="first-title">
      <h2 id="first-title" className="big">
        <Emphasis text={values['first.title']} />
      </h2>
      <div className="ruler" style={{ '--total': total } as CSSProperties}>
        <div className="ruler__bar" aria-hidden="true">
          {shaded && <span className="ruler__shade" style={{ '--from': from / total, '--to': to / total } as CSSProperties} />}
          {Array.from({ length: total + 1 }, (_, i) => (
            <i key={i} style={at(i)} data-five={i % 5 === 0 || undefined} />
          ))}
        </div>
        <ol className="ruler__moments" role="list">
          {moments.map((m, i) => (
            <li className="moment" key={i} style={at(m.at ?? 0)} data-side={i % 2 ? 'up' : 'down'}>
              <span className="moment__n">
                <span className="sr-only">Minute </span>
                {m.at}
              </span>
              <h3 className="moment__title">{m.title}</h3>
              {m.text && <p className="moment__text">{m.text}</p>}
            </li>
          ))}
          {service && (
            <li className="moment moment--end" style={at(total)} data-side={moments.length % 2 ? 'up' : 'down'}>
              <span className="moment__n">
                <span aria-hidden="true">{total}</span>
                <span className="sr-only">After {durationSpoken(total)}</span>
              </span>
              {values['first.end'] && <h3 className="moment__title">{values['first.end']}</h3>}
            </li>
          )}
        </ol>
        {shaded && values['first.shade'] && (
          <p className="ruler__key">
            <span aria-hidden="true" />
            {values['first.shade']}
          </p>
        )}
      </div>
    </section>
  );
}
