/**
 * The surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time): the darkest
 * PALE surface that carries small accent text (the sky band), the DARK surface that carries it (ink), and the two
 * text colours a filled accent surface may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#dce6ea',
  dark: '#172b4d',
  onAccent: ['#172b4d', '#ffffff'],
} as const;
