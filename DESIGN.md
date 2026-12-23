# Daylight: the design of Marlow & Finch

## The idea

People who put off the dentist are not short of information about teeth. They are afraid of a room. So this website shows the room, and the room is the promise: a pale wall, one chair, a tall window, and sunlight that moves the way it does on an ordinary Tuesday. No smiles, no teeth, no gloves, no blue gradients. The copy speaks like one calm person and says what things cost before it says anything else.

## Colours

| Name | Value | Role |
| --- | --- | --- |
| Porcelain | `#F1F3F2` | The page: the wall itself. The moving light shows through every section that has this colour |
| Sky | `#DCE6EA` | The same wall in shade: questions, the ruler, the booking summary |
| Ink navy | `#172B4D` | All lettering, the Book block in the corner, the evening section, the practice's front door |
| Peach | `#FFB38A` | Window light. Always with ink lettering on it. The owner can change it |
| Soft ink | `#2F415F` | Reading text |
| Muted ink | `#4D5D77` | Small print |

Peach is never used for text on a pale surface. White is never used on peach.

## Type

Wix Madefor Display, medium weight, very large and tight (letter-spacing −0.06em on the largest sizes), and Wix Madefor Text for reading. The headline is sized from the wall: as wide as the bare wall allows, and never so tall that it reaches the lamp. Figures on the ruler and the price board are set at the size of headings because they are what people came for.

## Composition, from top to bottom

1. **The room.** The photograph fills the screen and the headline stands on its wall. It is built in layers (`RoomScene.tsx`): the photograph, the window light cut to the shape of the bare wall, the lettering, then the chair again in front of the lettering. Phones get their own tall photograph with the wall above and the chair below, and no front layer. Along the bottom, a peach bar holds the real next free check-up and books it.
2. **The ruler.** The first visit drawn to scale, a tick for every minute. It is as long as the service is in the booking system. It lies flat on a computer and stands upright on a phone.
3. **The price board.** One full-width row per service, the price first and largest.
4. **Worried?** Four things people say and four short answers, large, on a field of light.
5. **The room again.** A waiting-room photograph that climbs over the edge of the section above, a small drawer of instruments, and an empty stretch of wall left for the light.
6. **Questions**, in the shade.
7. **Book.** The wall in the evening. Four panes of window light, each one something a patient would say.
8. **The door**, the address and the week.

## The signature: daylight on the wall

One patch of window light, drawn with CSS masks. `src/lib/useDaylight.ts` reads the practice's own time zone and sets five `--sun-*` values: where the patch lies, how steeply it slopes, how wide and how low it is, and how warm. Morning and evening light is long, shallow and peach; midday light is short, steep and nearly white. Before 7:30 and after 17:30 it rests, and the sentence in the room section says so. It appears on the first screen's wall and, fixed behind the page, on every porcelain section.

Three rules keep it honest and readable:

- It is always **behind** the text and always **lighter** than the wall. It can only raise contrast. Measured behind the headline and the introduction at seven window sizes and four times of day: never under 9.7:1, with or without the light.
- It falls only on the bare wall. `public/light/*.webp` are cut-outs of the wall in the two room photographs, so the light passes behind the chair, the lamp and the stool.
- The window is in the right-hand wall, so the light slopes down to the left. It must keep doing that.

## Motion

On arrival the light crosses the wall from first light to the present time, once, in five seconds. After that it moves a little every minute, too slowly to notice, and a thin cloud passes now and then. A price row fills with light under the pointer; a pane of the evening window brightens. Nothing fades in on scroll. With reduced motion the light stands still where the clock puts it and the page is complete.

## What not to do

- Do not put a picture, a pattern or a card behind the headline. The wall is the background.
- Do not give a porcelain section its own background colour: that covers the light.
- Do not replace a room photograph under the same file name. Its wall cut-out would no longer fit. A photograph uploaded in the Website tab, or one with another name, is handled: the light fades out above the floor and the front layer is left out.
- No rounded corners, shadows, icon rows, small labels above headings, stock smiles or teeth.
- Do not promise a result, a pain-free visit or an emergency slot. Never ask for medical details in the form.

## Review rounds

**Round 1, first screen.** The light washed over the skirting board, the stool and the floor like a sticker, and the lettering floated. The photograph was split into layers with a cut-out of the wall. At ten window sizes the front layer then hid letters on small phones and tablets; it is now limited to the chair on wide screens, and the headline is sized from the lamp's position on tall ones. The wall in the photograph was repainted paler because the first take was too dark and blotchy for lettering.

**Round 2, whole page.** The booking section was three equal boxes that all said "Today, 12:40"; it became an uneven four-pane window led by what a patient would say. The wall under the waiting-room photograph was empty; the light and one sentence about it now live there. With reduced motion the light was solid peach. The door photograph stopped short of its section. On phones the note at minute 40 ran into minute 45, and a sliver of the hover colour showed on tall price rows. Tablets got the price on the left again.

**Round 3, details.** The booking list began with the free chats and now begins with check-ups. The tick at the end became a pane of light. At 1024 px the ruler's notes collided and the email ran into the opening hours. Phones downloaded two sizes of the first photograph and now take one. Small links grew to 44 px. The sentence about the light claimed daylight at two in the morning and is now true at any hour. The page was checked in Safari's engine, with an owner's own photograph, with a very long service name, by keyboard, and at four times of day.
