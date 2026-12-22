import { Link } from 'react-router-dom';

import homeExtra from '../../../../../config/home-extra.json';
import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import SectionTitle from '../../../../_commons/section-title';

const SectionFaq = () => {
  const { locale = 'th' } = useVmScreen();
  const x = homeExtra[locale];
  return (
    <section id="faq" className="py-14 lg:py-24 bg-pale">
      <SafeArea>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          <div className="lg:w-[360px] lg:shrink-0 flex flex-col items-start gap-y-5">
            <SectionTitle title={x.faqTitle} />
            <Link
              to={`/${locale}/faq`}
              className="font-medium underline underline-offset-4 text-green-tag"
            >
              {x.faqAll}
            </Link>
          </div>
          <div className="flex-1 border-t border-sep-gray">
            {x.faq.map(([q, a, path, label], i) => (
              <details
                key={q}
                open={i === 0}
                className="group border-b border-sep-gray"
              >
                <summary className="py-5 cursor-pointer list-none flex justify-between items-start gap-x-6">
                  <h3 className="text-lg font-semibold text-title-dark">{q}</h3>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-7 text-green-tag group-open:rotate-45 transition-transform"
                  >
                    +
                  </span>
                </summary>
                <div className="pb-6 max-w-[760px] text-base text-gray-content">
                  <p>{a}</p>
                  <Link
                    to={`/${locale}/${path}`}
                    className="mt-2 inline-block underline underline-offset-4 text-green-tag"
                  >
                    {label}
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionFaq;
