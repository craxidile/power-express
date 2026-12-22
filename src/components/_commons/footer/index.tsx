import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { l } from '../../../utils/localization-utils';
import { m } from '../../../utils/media-utils';
import { fixContactUrl } from '../../../utils/menu-utils';
import { track } from '../../../utils/analytics';
import { useVmScreen } from '../../../stores/vm-screen';
import facts from '../../../config/company-facts.json';
import siteLinks from '../../../config/site-links.json';
import homeExtra from '../../../config/home-extra.json';
import SafeArea from '../safe-area';

// Same links and company details as the footer in the prerendered HTML
// (config/site-links.json, config/company-facts.json).
const Footer = () => {
  const { locale = 'th', localizations = [], contacts, media } = useVmScreen();
  const x = homeExtra[locale];

  const socialContacts = useMemo(() => {
    const otherTypes = ['address', 'tel', 'email', 'maps'];
    return (contacts ?? []).filter((c) => !otherTypes.includes(c.type));
  }, [contacts]);

  return (
    <footer className="bg-gray-footer text-white pt-14 pb-24 lg:pb-6">
      <SafeArea>
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          <div className="lg:w-[300px] lg:shrink-0 flex flex-col items-start gap-y-4">
            <Link to={`/${locale}`}>
              <img
                loading="lazy"
                decoding="async"
                className="block h-14 w-auto"
                alt="Power Express"
                src={m(media, 'general.logo-footer')}
              />
            </Link>
            <address className="not-italic text-sm leading-6 text-white-a70 flex flex-col gap-y-1">
              <span className="font-medium text-white">
                {facts.legalName[locale]}
              </span>
              <span>{facts.address[locale]}</span>
              <span>
                {x.footerReg} {facts.registrationNo}
              </span>
              <a
                href={`tel:+66${facts.phone.replace(/\D/g, '').replace(/^0/, '')}`}
                onClick={() => track('click_phone', { place: 'footer' })}
                className="py-1 text-lg font-medium text-white"
              >
                {facts.phone}
              </a>
              <a href={`mailto:${facts.email}`} className="underline">
                {facts.email}
              </a>
              <span>{x.footerHours}</span>
            </address>
            <div className="flex gap-x-3">
              {socialContacts.map((contact) => (
                <a
                  key={contact.id}
                  target="_blank"
                  href={fixContactUrl(contact.type, contact.url)}
                  rel="noreferrer"
                  className="rounded-full bg-white-a10 w-11 h-11 flex justify-center items-center"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    className="h-5 w-auto"
                    alt={contact.text[locale]}
                    src={contact.icon}
                  />
                </a>
              ))}
            </div>
          </div>
          <nav
            aria-label={locale === 'th' ? 'ลิงก์ท้ายหน้า' : 'Footer'}
            className="flex-1 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-x-6 gap-y-10"
          >
            {siteLinks.columns.map((col) => (
              <div key={col.en} className="flex flex-col gap-y-3">
                <p className="text-sm font-semibold">{col[locale]}</p>
                <ul className="flex flex-col text-sm text-white-a70">
                  {(col.links as string[][]).map(([path, th, en]) => (
                    <li key={path}>
                      <Link
                        to={`/${locale}/${path}`}
                        className="block py-1.5 hover:text-white hover:underline"
                      >
                        {locale === 'th' ? th : en}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-12 pt-5 border-t border-t-white-a20 text-xs lg:text-sm text-white-a70 text-center">
          {l(locale, localizations, 'general.copyrights')}
        </p>
      </SafeArea>
    </footer>
  );
};

export default Footer;
