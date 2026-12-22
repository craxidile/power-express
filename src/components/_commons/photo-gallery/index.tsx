import { PropsWithChildren, useCallback, useMemo, useState } from 'react';
import { PhotoSlider } from 'react-photo-view';

import { l } from '../../../utils/localization-utils';
import { Locale } from '../../../models/_commons/localized';
import { pickImage } from '../../../utils/image-utils';
import { useVmScreen } from '../../../stores/vm-screen';

const MAX_IMAGES_WITHOUT_HIDDEN = 4;

export interface PhotoGalleryProps {
  locale?: Locale;
  photos: string[];
}

const PhotoGallery = (props: PropsWithChildren<PhotoGalleryProps>) => {
  const { locale = 'th', photos } = props;

  const { localizations = [] } = useVmScreen();

  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewVisible, setPreviewVisible] = useState(false);

  const photoCount = useMemo(() => photos.length, [photos]);
  const lastIndex = useMemo(() => MAX_IMAGES_WITHOUT_HIDDEN - 1, []);
  const moreCount = useMemo(
    () => photoCount - MAX_IMAGES_WITHOUT_HIDDEN,
    [photoCount]
  );
  const gridPhotos = useMemo(
    () => photos.slice(0, MAX_IMAGES_WITHOUT_HIDDEN),
    [photos]
  );

  const onClick = useCallback((index: number) => {
    setPreviewIndex(index);
    setPreviewVisible(true);
  }, []);

  return (
    <>
      <div className="gap-4 grid grid-cols-1 lg:grid-cols-2">
        {gridPhotos.map((image, index) => {
          return (
            <button
              key={`${image}-${index}`}
              onClick={() => onClick(index)}
              aria-label={`${l(locale, localizations, 'general.photos')} ${index + 1}`}
              className="relative block aspect-[519/358] rounded-xl overflow-hidden bg-gray-light"
            >
              <img
                src={pickImage(image, 480)}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {photoCount <= MAX_IMAGES_WITHOUT_HIDDEN ||
              index < lastIndex ? null : (
                <div className="absolute left-0 top-0 w-full h-full bg-black-a50 gap-y-4 flex flex-col justify-center items-center">
                  <span className="text-white text-base">
                    {l(locale, localizations, 'general.see-more')}
                  </span>
                  <span className="text-6hxl text-cta-primary">
                    +{moreCount}
                  </span>
                  <span className="text-white text-base">
                    {l(locale, localizations, 'general.photos')}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
      <PhotoSlider
        visible={previewVisible}
        index={previewIndex}
        onIndexChange={setPreviewIndex}
        onClose={() => setPreviewVisible(false)}
        images={photos.map((p) => ({ src: p, key: p }))}
      />
    </>
  );
};

export default PhotoGallery;
