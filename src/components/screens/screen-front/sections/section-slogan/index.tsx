import { Link } from 'react-router-dom';

import { leadText } from '../../../../../config/lead-text';
import { track } from '../../../../../utils/analytics';
import { l } from '../../../../../utils/localization-utils';
import { m } from '../../../../../utils/media-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import Nav from '../../../../_commons/nav';
import ScrollStrip from '../../../../_commons/scroll-strip';
import Loading from '../../../../_commons/loading';
import ImpactChip from './impact-chip';
import homeExtra from '../../../../../config/home-extra.json';
import pageExtra from '../../../../../config/page-extra.json';

// The CMS hero is a 970 KB JPEG; we serve resized WebP copies of it and fall
// back to whatever the CMS points at if the image is ever replaced.
const ORIGINAL_HERO = 'media/front/bg-slogan.jpg';
const heroSrcSet = [640, 1024, 1600, 1707]
  .map((w) => `/img/hero-${w}.webp ${w}w`)
  .join(', ');

const SectionSlogan = () => {
  const { locale = 'th', localizations = [], media } = useVmScreen();
  const { loading } = useVmScreenFront();
  const heroUrl = m(media, 'front.banner-slogan');

  return (
    <section
      className="relative h-screen min-h-svh lg:min-h-[720px] bg-gray-100 flex flex-col justify-start items-stretch transition-all delay-700"
      style={{ background: '#ccc' }}
    >
      {heroUrl.endsWith(ORIGINAL_HERO) ? (
        <img
          src="/img/hero-1024.webp"
          srcSet={heroSrcSet}
          sizes="100vw"
          alt={pageExtra.hero[locale].alt}
          width={1707}
          height={960}
          fetchPriority="high"
          decoding="async"
          className="absolute left-0 top-0 w-full h-full object-cover"
        />
      ) : (
        <img
          src={heroUrl}
          alt={pageExtra.hero[locale].alt}
          className="absolute left-0 top-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute left-0 top-0 w-full h-full bg-black-a50" />
      <Nav />
      <div className="px-6 relative z-[1] lg:px-0 flex-1 flex flex-col justify-center items-center">
        {!loading ? (
          <>
            {/* min height = the headline's final height (3 lines on a phone, 2 on desktop), so
                the button and chip below do not jump down when the CMS text arrives */}
            <div className="min-h-[190px] lg:min-h-[190px] flex flex-col justify-start items-stretch">
              <h1 className="max-w-[1100px] text-3hxl lg:text-6xl text-white text-center !leading-[1.25] font-semibold">
                {pageExtra.hero[locale].h1}
              </h1>
              <p className="mt-4 text-lg lg:text-2xl text-white text-center !leading-[1.3] font-normal">
                {l(locale, localizations, 'front.cta')}
              </p>
            </div>
            <div className="mt-8 w-full sm:w-auto max-w-[360px] sm:max-w-none flex flex-col sm:flex-row gap-3">
              <Link
                to={`/${locale}/free-assessment`}
                onClick={() => track('click_assessment_cta', { place: 'hero' })}
                className="px-8 py-4 rounded-lg bg-cta-primary text-white text-lg font-medium text-center"
              >
                {leadText[locale].title}
              </Link>
              <Link
                to={`/${locale}/project`}
                className="px-8 py-4 rounded-lg border border-white bg-black-a30 text-white text-lg font-medium text-center"
              >
                {homeExtra[locale].heroSecondary}
              </Link>
            </div>
            <ImpactChip locale={locale} />
            <div className="hidden lg:block">
              <ScrollStrip
                text={l(locale, localizations, 'general.slide-more')}
              />
            </div>
          </>
        ) : (
          <Loading />
        )}
      </div>
    </section>
  );
};

export default SectionSlogan;
