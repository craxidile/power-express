import { PropsWithChildren, useCallback, useEffect, useMemo } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

import { useVmScreen } from '../../../stores/vm-screen';
import { Partner } from '../../../models/partner';
import { Locale } from '../../../models/_commons/localized';

export interface PartnerStripProps {
  locale?: Locale;
  partners: Partner[];
}

const AUTOPLAY_DELAY = 5000;
const SM_ITEMS_PER_CARD = 3;
const LG_ITEMS_PER_CARD = 5;

const PartnerStrip = (props: PropsWithChildren<PartnerStripProps>) => {
  const { locale = 'th', partners } = props;

  const { windowWidth } = useVmScreen();

  const itemsPerCard = useMemo(
    () => ((windowWidth ?? 0) <= 1024 ? SM_ITEMS_PER_CARD : LG_ITEMS_PER_CARD),
    [windowWidth]
  );

  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: false }),
  ]);

  const createPartnerList = useCallback(
    (partners: Partner[]) => {
      return (
        <ul
          key={partners.map((x) => x.id).join('-')}
          className={`embla__slide w-full gap-6 grid grid-cols-3 lg:grid-cols-5 justify-center`}
        >
          {partners.map((partner) => {
            const { id, name, logo } = partner;
            const localizedName = name ? name[locale] : '';
            return (
              // every logo on the same white square tile, whatever background its image has
              <li
                key={`${id}`}
                className="relative aspect-square bg-white ring-1 ring-black/5 p-3 lg:p-5 flex flex-col justify-center items-center"
              >
                <img loading="lazy" decoding="async"
                  className="block w-full h-full object-contain"
                  alt={localizedName}
                  title={localizedName}
                  src={logo}
                />
              </li>
            );
          })}
        </ul>
      );
    },
    [locale]
  );

  return partners.length <= itemsPerCard ? (
    createPartnerList(partners)
  ) : (
    <div className="embla z-[1] relative mx-auto h-full w-full flex flex-justify-start items-stretch">
      <div
        ref={emblaRef}
        className="embla__viewport overflow-hidden flex-1 w-full h-full"
      >
        <div className="embla__container flex">
          {[...Array(Math.ceil(partners.length / itemsPerCard))].map(
            (_, index) => {
              const start = index * itemsPerCard;
              // Fill a short last page from the start of the list, so no slide shows one
              // lonely logo and a wide empty row.
              const page = Array.from(
                { length: itemsPerCard },
                (_, i) => partners[(start + i) % partners.length]
              );
              return createPartnerList(page);
            }
          )}
        </div>
      </div>
    </div>
  );
};

export default PartnerStrip;
