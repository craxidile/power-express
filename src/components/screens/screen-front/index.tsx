import React, { ReactElement, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';

import { useVmScreenFront } from '../../../stores/vm-screen-front';
import SectionSlogan from './sections/section-slogan';
import SectionBenefits from './sections/section-benefits';
import SectionBusiness from './sections/section-business';
import SectionFilm from './sections/section-film';
import SectionHow from './sections/section-how';
import SectionIndustries from './sections/section-industries';
import SectionFaq from './sections/section-faq';
import StickyCta from '../../_commons/sticky-cta';
import SectionContact from './sections/section-contact';
import SectionProjects from './sections/section-projects';
import SectionActivities from './sections/section-activities';
import SectionPartners from '../../sections/section-partners';
import SectionImpact from './sections/section-impact/lazy';
import Footer from '../../_commons/footer';
import Seo from '../../_commons/seo';
import { useVmScreen } from '../../../stores/vm-screen';
import { seoText } from '../../../config/seo-text';

const ScreenFront = (): ReactElement => {
  const { hash } = useLocation();

  const [querystring] = useSearchParams();
  const rand = querystring.get('rand');

  const vmScreenFront = useVmScreenFront();
  const { loading, partners = [] } = vmScreenFront;

  useEffect(() => {
    if (!vmScreenFront.bind) return;
    vmScreenFront.bind();
  }, [vmScreenFront]);

  useEffect(() => {
    if (loading) return;
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const element = document.getElementById(hash.substring(1));
    if (!element) return;
    const headerOffset = 40;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition });
  }, [hash, loading, rand]);

  const { locale = 'th' } = useVmScreen();
  const { title, description } = seoText.front[locale];

  return (
    <div className="flex flex-col justify-start items-stretch">
      <Seo locale={locale} title={title} description={description} />
      <SectionSlogan />
      {loading || (
        <>
          <SectionBenefits />
          <SectionFilm />
          <SectionHow />
          <SectionProjects />
          <SectionPartners partners={partners} />
          <SectionBusiness />
          <SectionImpact />
          <SectionIndustries />
          <SectionFaq />
          <SectionActivities />
          <SectionContact />
          <Footer />
          <StickyCta />
        </>
      )}
    </div>
  );
};

export default ScreenFront;
