import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';

import { l } from '../../../utils/localization-utils';
import { m } from '../../../utils/media-utils';
import { useVmScreen } from '../../../stores/vm-screen';
import { useVmScreenAbout } from '../../../stores/vm-screen-about';
import LayoutBanner from '../../layouts/layout-banner';
import SafeArea from '../../_commons/safe-area';
import SectionPartners, {
  SectionPartnersTheme,
} from '../../sections/section-partners';
import SectionDetails from './sections/section-details';
import SectionGrowth from './sections/section-growth';
import SectionCompanyFacts from './sections/section-company-facts';
import TextLines from '../../_commons/text-lines';
import Seo from '../../_commons/seo';
import { seoText } from '../../../config/seo-text';
import pageExtra from '../../../config/page-extra.json';
import ExtraList from '../../_commons/extra-list';
import { pickImage, bannerWidth } from '../../../utils/image-utils';

const ScreenAbout = () => {
  const { locale = 'th', localizations = [], media } = useVmScreen();

  const vmScreenAbout = useVmScreenAbout();
  const { partners = [] } = vmScreenAbout;

  useEffect(() => {
    if (!vmScreenAbout.bind) return;
    vmScreenAbout.bind();
  }, [vmScreenAbout]);

  const banner = useMemo(() => {
    return (
      <div
        className="flex-1 flex flex-col justify-start items-stretch transition-all delay-700"
        style={{
          background: `#ccc url(${pickImage(m(media, 'about.banner-main'), bannerWidth())}) no-repeat center/cover`,
        }}
      >
        <div className="py-16 lg:py-[84px] bg-black-a40 absolute left-0 top-0 w-full h-full flex flex-col justify-start items-start">
          <SafeArea>
            <div className="flex-1 flex flex-col justify-center items-stretch">
              <h1 className="hidden lg:block text-white text-9xl font-medium">
                {l(locale, localizations, 'about.title-company')}
              </h1>
              <h1 className="lg:hidden text-white text-7xl font-medium">
                <TextLines
                  text={l(locale, localizations, 'about.sm:title-company')}
                />
              </h1>
            </div>
          </SafeArea>
        </div>
      </div>
    );
  }, [locale, localizations, media]);

  return (
    <LayoutBanner isFilled banner={banner}>
      <div className="flex flex-col justify-start items-stretch">
        <Seo
          locale={locale}
          title={seoText.about[locale].title}
          description={seoText.about[locale].description}
          path="about"
        />
        <SectionDetails />
        <SectionGrowth />
        <SectionCompanyFacts />
        <section className="py-14 lg:py-20 bg-white">
          <SafeArea>
            <div className="mx-auto w-full max-w-[900px] flex flex-col gap-y-10">
              <section className="flex flex-col gap-y-3">
                <h2 className="text-2xl font-medium text-title-dark">
                  {pageExtra.glance[locale].title}
                </h2>
                <p className="text-base text-gray-content">
                  {pageExtra.glance[locale].text}
                </p>
                <Link
                  to={`/${locale}/${pageExtra.glance[locale].link[1]}`}
                  className="underline text-green-bullet"
                >
                  {pageExtra.glance[locale].link[0]}
                </Link>
              </section>
              <ExtraList
                locale={locale}
                ordered
                title={pageExtra.about[locale].howTitle}
                items={pageExtra.about[locale].howSteps}
              />
              <ExtraList
                locale={locale}
                title={pageExtra.about[locale].verifyTitle}
                items={pageExtra.about[locale].verify}
              />
              <ExtraList
                locale={locale}
                title={pageExtra.about[locale].whereTitle}
                items={pageExtra.about[locale].where}
              />
            </div>
          </SafeArea>
        </section>
        <SectionPartners
          theme={SectionPartnersTheme.light}
          partners={partners}
        />
      </div>
    </LayoutBanner>
  );
};

export default ScreenAbout;
