import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { leadText } from '../../../../../config/lead-text';
import { track } from '../../../../../utils/analytics';
import { p } from '../../../../../utils/path-utils';
import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import ContactRow from '../../../../_commons/contact-row';
import TextLines from '../../../../_commons/text-lines';
import impact from '../../../../../config/impact.json';
import { portfolioFromImpact } from '../../../../../utils/portfolio';
import LineButton from '../../../../_commons/line-button';

const SectionContact = () => {
  const { locale = 'th', localizations = [] } = useVmScreen();

  const { contacts } = useVmScreen();

  const addressContact = useMemo(() => {
    if (!contacts) return null;
    return contacts.find((c) => c.type === 'address') ?? null;
  }, [contacts]);

  const telContact = useMemo(() => {
    if (!contacts) return null;
    return contacts.find((c) => c.type === 'tel') ?? null;
  }, [contacts]);

  const emailContact = useMemo(() => {
    if (!contacts) return null;
    return contacts.find((c) => c.type === 'email') ?? null;
  }, [contacts]);

  const mapsContact = useMemo(() => {
    if (!contacts) return null;
    return contacts.find((c) => c.type === 'maps') ?? null;
  }, [contacts]);

  const mapUrl = useMemo(() => mapsContact?.url ?? null, [mapsContact]);
  const mapText = useMemo(
    () => (mapsContact?.text ? mapsContact.text[locale] : null),
    [locale, mapsContact]
  );

  const port = portfolioFromImpact(impact.sites, impact.kWp, impact.updated);
  const facts =
    locale === 'th'
      ? [
          [`${port.installedSites}`, 'โครงการติดตั้งแล้ว'],
          [`${(port.installedKWp / 1000).toFixed(1)} MW`, 'กำลังติดตั้งรวม'],
          ['0 บาท', 'เงินลงทุนของคุณ'],
        ]
      : [
          [`${port.installedSites}`, 'projects installed'],
          [`${(port.installedKWp / 1000).toFixed(1)} MW`, 'installed in total'],
          ['฿0', 'upfront investment'],
        ];
  const hours =
    locale === 'th'
      ? 'จันทร์–ศุกร์ 9:30–18:30 น. (หยุดเสาร์–อาทิตย์และวันหยุดนักขัตฤกษ์)'
      : 'Mon–Fri 9:30–18:30 (closed weekends and public holidays)';

  return (
    <section
      className="relative py-10 lg:py-[80px] flex flex-col justify-start items-stretch bg-[#0f1a12]"
      aria-labelledby="contact-title"
    >
      <img
        src="/img/contact-960.webp"
        srcSet="/img/contact-960.webp 960w, /img/contact-1600.webp 1600w"
        sizes="100vw"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />
      <SafeArea>
        <div
          id="contact"
          className="relative px-2 lg:px-0 flex flex-col lg:flex-row justify-start items-stretch"
        >
          <div className="box-border px-6 py-8 lg:px-14 lg:py-12 w-full max-w-[720px] bg-white rounded-2xl shadow-xl">
            <h2
              id="contact-title"
              className="text-2xl lg:text-3xl font-medium text-title-dark !leading-[1.3]"
            >
              <TextLines
                text={l(locale, localizations, 'front.title-contact')}
              />
            </h2>
            <p className="mt-3 text-base lg:text-lg text-gray-content">
              {leadText[locale].intro}
            </p>

            <ul className="mt-6 grid grid-cols-3 gap-3">
              {facts.map(([value, label]) => (
                <li
                  key={label}
                  className="px-2.5 lg:px-3 py-3 rounded-xl bg-gray-50 border border-gray-100 flex flex-col"
                >
                  <span className="text-lg lg:text-2xl font-semibold text-title-dark whitespace-nowrap">
                    {value}
                  </span>
                  <span className="mt-1 text-xs lg:text-sm text-gray-content leading-snug">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <Link
                to={`/${locale}/free-assessment`}
                onClick={() => track('click_assessment_cta', { place: 'contact' })}
                className="inline-flex items-center justify-center text-center px-6 py-3 rounded-lg bg-cta-primary text-white text-base font-medium"
              >
                {leadText[locale].title}
              </Link>
              <LineButton place="contact" className="px-6 py-3 text-base" />
            </div>

            <ul className="mt-8 pt-6 border-t border-gray-100 gap-y-4 flex flex-col justify-start items-start">
              {telContact && (
                <li>
                  <ContactRow
                    icon={telContact.icon}
                    text={telContact.text[locale]}
                    isPhone
                  />
                </li>
              )}
              {emailContact && (
                <li>
                  <ContactRow
                    icon={emailContact.icon}
                    text={emailContact.text[locale]}
                    isEmail
                  />
                </li>
              )}
              {addressContact && (
                <li>
                  <ContactRow
                    icon={addressContact.icon}
                    text={addressContact.text[locale]}
                  />
                </li>
              )}
              <li className="pl-8 lg:pl-10 text-sm text-gray-content">{hours}</li>
            </ul>
            {mapUrl && (
              <a
                className="mt-6 inline-flex gap-x-2 flex-row justify-start items-center"
                target="_blank"
                href={mapUrl}
                rel="noreferrer"
              >
                <span className="text-blue-map text-base lg:text-lg font-medium underline">
                  {mapText}
                </span>
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  width="20"
                  height="20"
                  src={p('mock/front/section-contact/ic-map-link.svg')}
                />
              </a>
            )}
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionContact;
