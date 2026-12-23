import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Two unequal photographs. The large one climbs over the edge of the section above it; the wall under it is left for the light. */
export function Room({ values, time }: { values: SiteValues; time: string }) {
  const bench = values['room.bench'];
  const drawer = values['room.drawer'];
  return (
    <section id="room" className="room" aria-labelledby="room-title">
      {bench && (
        <figure className="room__bench">
          <Photo image={bench} sizes="(min-width: 900px) 66vw, 100vw" />
          {values['room.benchNote'] && <figcaption>{values['room.benchNote']}</figcaption>}
        </figure>
      )}
      <div className="room__words">
        <h2 id="room-title" className="mid">
          <Emphasis text={values['room.title']} />
        </h2>
      </div>
      {values['room.light'] && <p className="room__light">{values['room.light'].replaceAll('{time}', time)}</p>}
      {drawer && (
        <figure className="room__drawer">
          <Photo image={drawer} sizes="(min-width: 900px) 30vw, 68vw" />
          {values['room.drawerNote'] && <figcaption>{values['room.drawerNote']}</figcaption>}
        </figure>
      )}
    </section>
  );
}
