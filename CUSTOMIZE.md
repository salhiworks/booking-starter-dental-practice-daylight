# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this dental practice website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Europe/London>
Spelling and currency: <e.g. en-GB, GBP>
What kind of practice it is, in a few words: <e.g. a one-dentist practice in a small market town>
What a first visit is like, minute by minute: <e.g. 0 sit down, 5 talk, 15 look round, 30 X-rays, 40 the plan>
What nervous patients say to you, and what you answer: <e.g. "What if I need to stop?" Put your hand up. We stop.>
Who to call when it can't wait, in your country: <e.g. 999 or 111>
What people should know about getting in: <e.g. three steps up, then everything is on one floor>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, words before the next free time, service the bar books
   - First visit: heading, service it shows, moments, at the end of the ruler, shaded from minute, shaded to minute, what the shading means
   - Fees: heading, text
   - Worried?: heading, conversation, last line, service it books
   - The room: heading, text, words under the large photo, words under the small photo
   - Questions: heading, questions
   - Booking: heading, text, window panes, last pane
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no qualifications, registrations, awards, reviews or years of practice, and promises no result and no painless visit. Dental practices usually have to show registration numbers, a complaints procedure and other details: add the ones your regulator asks for.
- The minutes on the ruler are an example of one practice's first visit. Change them to what really happens in yours.
- The answer about pain names 999 and 111, the United Kingdom's numbers. Change them for your country and have that text checked.
- The form asks patients to leave out anything medical. Keep it that way: medical history belongs in the room.
- Emergency visits are offered only at the free times in your diary. The page never says you will always be seen the same day.
- The sunlight is a believable drawing that follows the clock from 7:30 to 17:30 and rests at night. It is not a calculation of the real sun or the weather.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The booking window groups visits by the words in their names: check-up, hygiene, clean or polish go under "Check-ups and cleaning", emergency or urgent under "Something hurts", chat or consultation under "Just talking". Anything else is listed last under "Also". The first screen, the ruler, the worried section and the evening window each name one service in the Website tab. If you rename a service, change it there too; a pane whose service no longer exists is simply left out.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Put your own minutes on the ruler in the Website tab. The ruler takes its length from the service itself.
- Upload both room photographs together: a wide one with a plain pale wall on the left, and a tall one with plain wall in the upper half.
- Keep the headline to three or four short lines, so it stays on the wall.
- Read the answers about pain and emergencies with the person who is responsible for them before you publish.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
