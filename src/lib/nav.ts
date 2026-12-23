/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#first', label: 'First visit' },
  { href: '#services', label: 'Fees' },
  { href: '#worried', label: 'Worried?' },
  { href: '#room', label: 'The room', header: false },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
