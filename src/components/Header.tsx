import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/** The name and the links sit on the wall, top left; Book is a solid block in the top right corner. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(24);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  return (
    <header className={`top${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="top__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`} onClick={() => setOpen(false)}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="top__nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button" className="top__menu" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <a
        className="top__book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        {values['hero.cta']}
      </a>
      <nav id="phone-menu" className="menu" aria-label="All sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
