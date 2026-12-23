import type { ReactNode } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import { PHOTO_VARIANTS } from '../content/photoVariants';

/** Below this the first screen uses the tall photo. The same query is in site.css and in index.html's preload. */
export const TALL = '(max-width: 799px), (max-aspect-ratio: 1/1)';

/** The starter's own pictures come with a cut-out of their wall (public/light/): see `.scene` in site.css. */
const isOurs = (image: SiteImage, name: string) => image.src.startsWith(`/photos/${name}-`);

/** One room, two crops: the wide photo, and a tall one for phones. Either can be the owner's own upload. */
function RoomPhoto({ wide, tall, decorative }: { wide: SiteImage; tall: SiteImage; decorative?: boolean }) {
  const w = PHOTO_VARIANTS[wide.src];
  const t = PHOTO_VARIANTS[tall.src];
  return (
    <picture>
      {t ? (
        <>
          <source media={TALL} type="image/avif" srcSet={t.avif} sizes="124vw" />
          <source media={TALL} type="image/webp" srcSet={t.webp} sizes="124vw" />
        </>
      ) : (
        <source media={TALL} srcSet={tall.src} />
      )}
      {w && (
        <>
          <source type="image/avif" srcSet={w.avif} sizes="112vw" />
          <source type="image/webp" srcSet={w.webp} sizes="112vw" />
        </>
      )}
      <img
        src={wide.src}
        alt={decorative ? '' : wide.alt}
        width={w?.width ?? wide.width ?? 1600}
        height={w?.height ?? wide.height ?? 900}
        loading="eager"
        decoding={decorative ? 'async' : 'sync'}
        fetchPriority={decorative ? undefined : 'high'}
      />
    </picture>
  );
}

/**
 * The room in layers, so that what is on the wall is ON the wall:
 *   back   the photograph, then the window light, cut to the shape of the bare wall;
 *   (the headline, in Hero.tsx)
 *   front  the same photograph with the wall cut away: the chair, the lamp and the stool stand in front of the lettering.
 * An owner's own photo has no cut-out: the light then fades out above the floor and there is no front layer.
 */
export function RoomScene({ wide, tall, layer, children }: { wide: SiteImage; tall: SiteImage; layer: 'back' | 'front'; children?: ReactNode }) {
  const own = `${isOurs(wide, 'room') ? '' : ' is-own-wide'}${isOurs(tall, 'room-tall') ? '' : ' is-own-tall'}`;
  return (
    <div className={`scene scene--${layer}${own}`} aria-hidden={layer === 'front' || undefined}>
      <div className="scene__room">
        <RoomPhoto wide={wide} tall={tall} decorative={layer === 'front'} />
        {children}
      </div>
    </div>
  );
}
