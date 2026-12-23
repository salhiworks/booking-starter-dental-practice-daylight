import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Short answers, all open: nobody should have to press anything to read one. */
export function Questions({ values }: { values: SiteValues }) {
  const photo = values['questions.photo'];
  const items = values['questions.items'];
  if (!items.length) return null;
  return (
    <section id="questions" className="asked" aria-labelledby="questions-title">
      {photo && <Photo image={photo} className="asked__photo" sizes="(min-width: 900px) 34vw, 100vw" />}
      <div className="asked__body">
        <h2 id="questions-title" className="mid">
          <Emphasis text={values['questions.title']} />
        </h2>
        <dl>
          {items.map((item, i) => (
            <div key={i}>
              <dt>{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
