/**
 * This website's identity — the ONE place for its name, time zone and the placeholder contact details shown in
 * preview mode (`npm run dev` without Supabase). Everything the owner manages (services, prices, hours, real
 * contact details, text and pictures) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Marlow & Finch Dental',
  /** IANA time zone of the business. */
  timezone: 'Europe/London',
  /** Fictional contact details for preview mode only. */
  previewContact: {
    email: 'hello@marlowandfinch.example',
    phone: '0117 496 0142',
    address: '18 Clifton Row, Bristol BS8',
  },
};
