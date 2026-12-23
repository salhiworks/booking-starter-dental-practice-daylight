import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'dental-practice-daylight',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@marlowandfinch.example',
  referencePrefix: 'MF',
  sampleNotes: [
    'My sister is coming with me, she’ll wait on the bench.',
    'I may be five minutes late, coming straight from work.',
    'I’ll have headphones with me, if that’s all right.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Harriet Lowe', email: 'harriet@example.com', phone: '0117 555 0101' },
    { name: 'Tomasz Zielinski', email: 'tomasz@example.com', phone: '0117 555 0102' },
    { name: 'Priya Raman', email: 'priya@example.com', phone: '0117 555 0103' },
    { name: 'Owen Tuckett', email: 'owen@example.com', phone: '0117 555 0104' },
    { name: 'Grace Adeyemi', email: 'grace@example.com', phone: '0117 555 0105' },
    { name: 'Callum Pike', email: 'callum@example.com', phone: '0117 555 0106' },
    { name: 'Beatrix Shaw', email: 'beatrix@example.com', phone: '0117 555 0107' },
    { name: 'Yusuf Karim', email: 'yusuf@example.com', phone: '0117 555 0108' },
    { name: 'Meg Penhallow', email: 'meg@example.com', phone: '0117 555 0109' },
    { name: 'Daniel Osei', email: 'daniel@example.com', phone: '0117 555 0110' },
  ],
};
