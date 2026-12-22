import { useMemo } from 'react';

import { l } from '../../../../../utils/localization-utils';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import BenefitBox from '../../../../_commons/benefit-box';
import SectionTitle from '../../../../_commons/section-title';

const SectionBenefits = () => {
  const { locale = 'th', localizations = [] } = useVmScreen();
  const { benefits = [] } = useVmScreenFront();

  const title = useMemo(
    () =>
      (l(locale, localizations, 'front.title-benefits') || '')
        .replace(/\{\{total-benefits}}/g, `${benefits.length}`)
        .replace(/\s*\n\s*/g, ' '),
    [locale, localizations, benefits]
  );

  return (
    <section className="py-14 lg:py-24">
      <SafeArea>
        <SectionTitle title={title} />
        <ul className="mt-8 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-7">
          {benefits.map((benefit) => (
            <li key={benefit.id}>
              <BenefitBox locale={locale} benefit={benefit} />
            </li>
          ))}
        </ul>
      </SafeArea>
    </section>
  );
};

export default SectionBenefits;
