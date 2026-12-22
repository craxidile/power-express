import { Link } from 'react-router-dom';

import homeExtra from '../../../../../config/home-extra.json';
import siteLinks from '../../../../../config/site-links.json';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { pickImage } from '../../../../../utils/image-utils';
import SafeArea from '../../../../_commons/safe-area';
import SectionTitle from '../../../../_commons/section-title';

// CMS banner id -> the page that explains the service.
const SERVICE_PATH: { [id: string]: string } = {
  '1': 'solar-ppa',
  '2': 'cooling-as-a-service',
};

const SectionBusiness = () => {
  const { locale = 'th' } = useVmScreen();
  const { heroBanners = [] } = useVmScreenFront();
  const x = homeExtra[locale];

  if (!heroBanners.length) return null;
  return (
    <section className="py-14 lg:py-24">
      <SafeArea>
        <SectionTitle title={x.servicesTitle} />
        <ul className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {heroBanners.map(({ id, banner, title, excerpt }) => (
            <li key={id}>
              <Link
                to={`/${locale}/${SERVICE_PATH[String(id)] ?? 'solar-ppa'}`}
                className="relative h-full min-h-[340px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-gray-footer flex flex-col justify-end"
              >
                <img
                  src={pickImage(banner, 800)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black-a70 to-black-a30" />
                <div className="relative p-6 lg:p-10 flex flex-col items-start gap-y-3 text-white">
                  <h3 className="text-2xl lg:text-3hxl font-semibold whitespace-pre-line">
                    {String(id) === '1'
                      ? siteLinks.columns[0].links[0][locale === 'th' ? 1 : 2]
                      : title[locale]}
                  </h3>
                  <p className="text-base">{excerpt[locale]}</p>
                  <span className="mt-2 font-medium underline underline-offset-4">
                    {x.learnMore}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </SafeArea>
    </section>
  );
};

export default SectionBusiness;
