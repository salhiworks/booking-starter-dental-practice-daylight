import type { Preset } from '@profitstudio/booking-engine';

/**
 * Marlow & Finch's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in pence.
 *
 * WHAT A BOOKING IS HERE: one visit for one patient, in one chair with one dentist, at the practice. Its length is
 * the time in the room; the buffer after it is for notes and for cleaning the room.
 * WHAT A PRICE IS HERE: the price of that visit, paid at the desk afterwards. Never online, no plans, no deposits.
 * Descriptions say what a visit COVERS. They never promise a result and never ask for medical details.
 */
export const sitePreset = {
  id: 'dental-practice',
  label: 'Dental Practice',
  terminology: { customer: 'patient', customers: 'patients', booking: 'visit', bookings: 'visits' },
  previewBusiness: {
    name: 'Sample Dental Practice',
    currency: 'GBP',
    locale: 'en-GB',
    contact: { email: 'hello@example.com', phone: '0117 496 0142', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 20,
    minNoticeMinutes: 120,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // One late evening for people who work, a short Friday and a Saturday morning.
  workingHours: [
    { weekday: 1, start: '08:40', end: '17:00' },
    { weekday: 2, start: '10:00', end: '19:00' },
    { weekday: 3, start: '08:40', end: '17:00' },
    { weekday: 4, start: '08:40', end: '17:00' },
    { weekday: 5, start: '08:40', end: '14:00' },
    { weekday: 6, start: '09:00', end: '13:00' },
  ],
  services: [
    {
      name: 'New Patient Check-up',
      description: 'Your first full visit: a talk, a careful look at teeth, gums and jaw, and a written plan with prices. Good for: anyone who hasn’t been here before',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 6800,
      priceFrom: false,
    },
    {
      name: 'Routine Check-up',
      description: 'A look round and a chat about anything that’s changed since last time. Good for: people we’ve already met',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 4800,
      priceFrom: false,
    },
    {
      name: 'Hygiene Appointment',
      description: 'A thorough clean above and below the gum line, and a few minutes on how you brush. Good for: between check-ups',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 7200,
      priceFrom: false,
    },
    {
      name: 'Emergency Appointment',
      description: 'We look at the one thing that hurts or has broken, and tell you what we can do that day. Good for: something that can’t wait',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Whitening Consultation',
      description: 'Whether whitening suits your teeth, what it involves and what it would cost. Good for: finding out before deciding',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Nervous Patient First Chat',
      description: 'Two ordinary chairs and a conversation. No instruments, no examination. Good for: anyone who has been putting it off',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
