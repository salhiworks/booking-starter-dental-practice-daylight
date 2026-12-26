import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here: they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to set them in the lighter blue.';
const SERVICE = 'The name of one of your services, or a word from it.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Marlow & Finch', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The light: buttons, the bar on the first screen and the “worried” section. A pale, warm colour works best.', default: '#ffb38a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see: your treatment room, with the headline painted on its wall.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Short words, three or four lines. ' + EMPHASIS, default: 'Nothing to dread. Just Tuesday.', maxLength: 48, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'A small dental practice in Clifton. One dentist, one chair, and you hear the price before anything starts.', maxLength: 170 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a visit', maxLength: 20, required: true },
        { type: 'text', id: 'hero.next', label: 'Words before the next free time', help: 'The bar along the bottom adds the real day and time.', default: 'Next free check-up', maxLength: 32, required: true },
        { type: 'text', id: 'hero.service', label: 'Service the bar books', help: SERVICE, default: 'New Patient Check-up', maxLength: 60, required: true },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Room photo',
          help: 'A wide photo with a big, plain, pale wall on the left: the headline sits on it.',
          default: { src: '/photos/room-1400.webp', alt: 'A treatment room in daylight: a large pale wall, a tall window, a wooden stool and one dental chair', width: 1400, height: 788 },
          aspectRatio: 1.78,
        },
        {
          type: 'image',
          id: 'hero.photoTall',
          label: 'Room photo for phones',
          help: 'A tall photo of the same room: plain wall in the upper half.',
          default: { src: '/photos/room-tall-800.webp', alt: 'The same treatment room, seen upright', width: 800, height: 1422 },
          aspectRatio: 0.5625,
        },
      ],
    },
    {
      id: 'first',
      label: 'First visit',
      description: 'The ruler. Its length is the real length of the service you name here.',
      fields: [
        { type: 'text', id: 'first.title', label: 'Heading', help: EMPHASIS, default: 'Your first visit, drawn to scale', maxLength: 60, required: true },
        { type: 'text', id: 'first.service', label: 'Service it shows', help: SERVICE, default: 'New Patient Check-up', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'first.moments',
          label: 'Moments',
          help: 'In order. The minute is where each one sits on the ruler.',
          itemLabel: 'Moment',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'minute', label: 'Minute it starts', help: 'A number, for example 15.', default: '0', maxLength: 3, required: true },
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 32, required: true },
            { type: 'text', id: 'text', label: 'Text', default: '', maxLength: 120 },
          ],
          default: [
            { minute: '0', title: 'Coat off', text: 'One short form. The chair stays upright.' },
            { minute: '5', title: 'Talk', text: 'What brought you in, and what you would rather avoid. We listen first.' },
            { minute: '15', title: 'A look round', text: 'Teeth, gums and jaw, with a small mirror. You hear what we’re doing before we do it.' },
            { minute: '30', title: 'X-rays, if they’re needed', text: 'We say why, and what they add to the bill, before we take any.' },
            { minute: '40', title: 'The plan', text: 'What we found, what can wait, and a price for each thing.' },
          ],
        },
        { type: 'text', id: 'first.end', label: 'At the end of the ruler', default: 'Coat back on.', maxLength: 40 },
        { type: 'text', id: 'first.shadeFrom', label: 'Shaded from minute', help: 'Leave empty for no shading.', default: '15', maxLength: 3 },
        { type: 'text', id: 'first.shadeTo', label: 'Shaded to minute', default: '40', maxLength: 3 },
        { type: 'text', id: 'first.shade', label: 'What the shading means', default: 'The coloured part is when you have to keep your mouth open.', maxLength: 90 },
      ],
    },
    {
      id: 'services',
      label: 'Fees',
      description: 'The heading above your price board. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'The prices, in large type', maxLength: 60, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'For one person, one visit. You pay at the desk afterwards, not here.', maxLength: 160 },
      ],
    },
    {
      id: 'worried',
      label: 'Worried?',
      description: 'What nervous visitors say, and what you say back.',
      fields: [
        { type: 'text', id: 'worried.title', label: 'Heading', default: 'If you’ve been putting it off', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'worried.lines',
          label: 'Conversation',
          help: 'Short lines. Only promise what you really do.',
          itemLabel: 'Line',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'worry', label: 'They say', default: '', maxLength: 48, required: true },
            { type: 'text', id: 'answer', label: 'You say', default: '', maxLength: 90, required: true },
          ],
          default: [
            { worry: 'It’s been years.', answer: 'Then it’s been years. We start from today.' },
            { worry: 'I can’t stand the noise.', answer: 'Bring headphones. We’ll agree a signal first.' },
            { worry: 'What if I need to stop?', answer: 'Put your hand up. We stop.' },
            { worry: 'Will I be told off?', answer: 'No. You’ll be told what we see and what can wait.' },
          ],
        },
        { type: 'text', id: 'worried.offer', label: 'Last line', default: 'Or come and talk first. Nobody picks up an instrument.', maxLength: 90 },
        { type: 'text', id: 'worried.service', label: 'Service it books', help: SERVICE, default: 'Nervous Patient First Chat', maxLength: 60 },
      ],
    },
    {
      id: 'room',
      label: 'The room',
      fields: [
        { type: 'text', id: 'room.title', label: 'Heading', help: EMPHASIS, default: 'Mostly, it’s a quiet room with good windows', maxLength: 70, required: true },
        { type: 'longText', id: 'room.light', label: 'Text', help: '{time} becomes the time at your practice right now.', default: 'The patch of light on this page moves by day and rests at night. It’s {time} in Clifton.', maxLength: 200 },
        {
          type: 'image',
          id: 'room.bench',
          label: 'Large photo',
          default: { src: '/photos/bench-1200.webp', alt: 'A long pale timber bench under a tall window, with morning light on the floor', width: 1200, height: 800 },
          aspectRatio: 1.5,
        },
        { type: 'text', id: 'room.benchNote', label: 'Words under the large photo', default: 'The waiting room. One bench, because we see one person at a time.', maxLength: 100 },
        {
          type: 'image',
          id: 'room.drawer',
          label: 'Small photo',
          default: { src: '/photos/drawer-800.webp', alt: 'Dental mirrors and probes laid in order in a shallow timber drawer', width: 800, height: 1000 },
          aspectRatio: 0.8,
        },
        { type: 'text', id: 'room.drawerNote', label: 'Words under the small photo', default: 'The drawer. Ask what anything is for.', maxLength: 100 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Before you ring', maxLength: 50, required: true },
        {
          type: 'image',
          id: 'questions.photo',
          label: 'Photo',
          default: { src: '/photos/cup-800.webp', alt: 'A hand holding a paper cup of water beside a bright window', width: 800, height: 1067 },
          aspectRatio: 0.75,
        },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 320, required: true },
          ],
          default: [
            { question: 'Is it NHS or private?', answer: 'Private. What you see on this page is what you pay, and anything not listed gets a written price before we do it.' },
            { question: 'Something hurts today. What do I do?', answer: 'Book the emergency appointment, or ring us and we’ll tell you honestly whether we can see you. If you have trouble breathing or swallowing, or bleeding that won’t stop, call 999. When we’re closed, call 111.' },
            { question: 'Do you need my medical history now?', answer: 'No, and please don’t put it in the booking form. We go through it together, in the room.' },
            { question: 'Can I bring someone?', answer: 'Yes. There’s a chair in the corner for them.' },
            { question: 'What if I can’t make it?', answer: 'Ring or email as soon as you know, and we’ll find you another day.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The last invitation and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: 'Also the title of the booking window.', default: 'Pick a day. Tuesdays are nice.', maxLength: 48, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Which of these is you? The free times come straight from our diary.', maxLength: 160 },
        {
          type: 'list',
          id: 'book.panes',
          label: 'Window panes',
          help: 'Up to three. Each pane books one service and shows its next free time.',
          itemLabel: 'Pane',
          maxItems: 3,
          fields: [
            { type: 'text', id: 'label', label: 'Words', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'service', label: 'Service', help: SERVICE, default: '', maxLength: 60, required: true },
          ],
          default: [
            { label: 'I’m new here', service: 'New Patient Check-up' },
            { label: 'Something hurts', service: 'Emergency Appointment' },
            { label: 'I’d rather talk first', service: 'Nervous Patient First Chat' },
          ],
        },
        { type: 'text', id: 'book.else', label: 'Last pane', help: 'It opens the full list of visits.', default: 'Something else', maxLength: 28 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'The dark blue door', maxLength: 50, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Three stone steps up from the pavement, then everything is on one floor. If the steps are a problem, ring first and we’ll come out to you.', maxLength: 240 },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo',
          default: { src: '/photos/door-1200.webp', alt: 'A dark blue front door in a honey-coloured stone terrace, in low morning sun', width: 1200, height: 1500 },
          aspectRatio: 0.8,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'See you Tuesday, then.', maxLength: 60 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Marlow & Finch Dental · A calm dental practice in Clifton, Bristol', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A one-chair dental practice in Clifton, Bristol. See what a first visit involves, what everything costs, and book a time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
