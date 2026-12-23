/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the practice',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the dentist',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the practice',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the practice’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'visit',
  bookings: 'visits',
  aBooking: 'a visit',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Visit', title: 'Choose a visit' },
    time: { label: 'Day and time', title: 'When suits you?' },
    details: { label: 'You', title: 'Who’s coming?' },
  },

  /** The booking summary. */
  lengthLabel: 'In the chair',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'You pay at the desk after your visit',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. You hear the full one before we begin',
  freeNote: 'Nothing to pay',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'The person who will be in the chair.',
  phoneHint: 'Only if we need to reach you about this visit.',
  notesLabel: 'Anything that would make it easier',
  notesHint: 'For example: someone is coming with you. Please leave out anything medical, we’ll talk about that in the room.',

  /** Buttons. */
  confirmButton: 'Book this visit',
  requestButton: 'Send my request',
  againButton: 'Book another visit',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the practice looks at the diary',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the practice',
} as const;

/**
 * What to know or bring, shown once the booking is made, by the service's name. Practical only: never a
 * promised result, never a request for medical details. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/chat|consult/i.test(serviceName)) return 'There’s nothing to bring. Come as you are.';
  if (/emergency|urgent/i.test(serviceName)) return 'If it gets worse before then, ring the practice. Trouble breathing or swallowing: call 999.';
  if (/new patient|first/i.test(serviceName)) return 'Come five minutes early for the form. If you take any medicines, bring the list with you rather than writing it here.';
  return 'Come as you are. A minute or two early is plenty.';
}

/**
 * How services are grouped in the booking window, and the order of the price board: read from each service's
 * NAME, first match wins. An owner who renames services sees them move; anything unmatched is listed last.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'check', label: 'Check-ups and cleaning', test: /check-?\s?up|hygien|clean|polish/i },
  { id: 'soon', label: 'Something hurts', test: /emergency|urgent|pain|broken/i },
  { id: 'talk', label: 'Just talking', test: /chat|consult|conversation/i },
];
export const OTHER_GROUP = 'Also';

/** From 900 px the booking window is split: the linen blind on the left, the diary on the right. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'split',
  picker: 'rows',
};
