import { PropsWithChildren, useCallback, useEffect, useMemo } from 'react';
import {
  Link,
  useLocation,
  useSearchParams,
} from 'react-router-dom';

import { menuHref, scrollIfSamePage } from '../../../utils/menu-utils';
import { p } from '../../../utils/path-utils';
import { m } from '../../../utils/media-utils';
import { track } from '../../../utils/analytics';
import { useVmScreen } from '../../../stores/vm-screen';
import { MenuItem } from '../../../models/menu';
import SafeArea from '../safe-area';
import LayoutPopup from '../../layouts/layout-popup';
import { l } from '../../../utils/localization-utils';

export enum NavTheme {
  light = 'light',
  dark = 'dark',
}

export interface NavProps {
  theme?: NavTheme;
}

const Nav = (props: PropsWithChildren<NavProps>) => {
  const { theme = NavTheme.light } = props;

  const { hash } = useLocation();

  const [querystring] = useSearchParams();
  const rand = querystring.get('rand');

  const { pathname } = useLocation();

  const {
    locale = 'th',
    localizations = [],
    navMenu,
    popupVisible,
    setPopupVisible,
    media,
  } = useVmScreen();

  const menuItems = useMemo((): MenuItem[] => {
    if (!navMenu) return [];
    const { items } = navMenu;
    return items ?? [];
  }, [navMenu]);

  const textColor = useMemo(() => {
    switch (theme) {
      case NavTheme.light:
        return 'text-white';
      case NavTheme.dark:
      default:
        return 'text-black';
    }
  }, [theme]);

  const logoImage = useMemo(() => {
    switch (theme) {
      case NavTheme.light:
        return m(media, 'general.logo-light');
      case NavTheme.dark:
      default:
        return m(media, 'general.logo-dark');
    }
  }, [theme, media]);

  const logoHeight = useMemo(() => {
    switch (theme) {
      case NavTheme.light:
        return 'h-12 lg:h-16';
      case NavTheme.dark:
      default:
        return 'h-9 lg-h-12';
    }
  }, [theme]);

  const menuImage = useMemo(() => {
    switch (theme) {
      case NavTheme.light:
        return 'ic-menu-light.svg';
      case NavTheme.dark:
      default:
        return 'ic-menu-dark.svg';
    }
  }, [theme]);

  useEffect(() => {
    if (!setPopupVisible) return;
    setPopupVisible(false);
  }, [pathname, hash, rand, setPopupVisible]);

  const onClickMenu = useCallback(() => {
    if (!setPopupVisible) return;
    setPopupVisible(!popupVisible);
  }, [setPopupVisible, popupVisible]);

  const isSamePath = useCallback(
    (url: string): boolean => {
      return (
        pathname.replace(/\/$/, '') ===
          `/${locale}${url}`.replace(/\/+/, '/').replace(/\/$/, '') ||
        pathname.replace(/\/[0-9]+$/, '').replace(/\/$/, '') ===
          `/${locale}${url}`.replace(/\/+/, '/').replace(/\/$/, '')
      );
    },
    [pathname, locale]
  );

  const otherLocalePath = pathname.replace(
    /^\/[^/]+/,
    `/${locale === 'th' ? 'en' : 'th'}`
  );

  return (
    <>
      <div className="z-[10] absolute top-0 left-1/2 -translate-x-1/2 w-full h-20 lg:h-[112px] flex flex-col justify-stretch items-stretch">
        <SafeArea>
          <div className="w-full h-full flex flex-row justify-start items-center">
            <Link to={`/${locale}`}>
              <img className={`${logoHeight}`} alt="logo" src={logoImage} />
            </Link>
            <div className="flex-1" />
            <div className="lg:hidden flex flex-row justify-center items-center">
              <button className="p-3 -m-3" onClick={onClickMenu}>
                <img
                  className="w-6 h-auto"
                  alt="Menu"
                  src={p(`mock/commons/nav/${menuImage}`)}
                />
              </button>
            </div>
            <ul className={`hidden lg:flex flex-row items-center gap-x-6 ${textColor}`}>
              {menuItems.map((menuItem) => {
                const { id, title, url } = menuItem;
                return (
                  <li key={id}>
                    <Link
                      to={menuHref(locale, url)}
                      onClick={(e) => scrollIfSamePage(e, locale, url, pathname)}
                    >
                      <span className={!isSamePath(url) ? '' : 'underline'}>
                        {l(locale, localizations, title)}
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  to={otherLocalePath}
                  hrefLang={locale === 'th' ? 'en' : 'th'}
                  lang={locale === 'th' ? 'en' : 'th'}
                  aria-label={locale === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}
                  className="font-medium"
                >
                  {locale === 'th' ? 'EN' : 'ไทย'}
                </Link>
              </li>
              <li>
                <Link
                  to={`/${locale}/free-assessment`}
                  onClick={() => track('click_assessment_cta', { place: 'nav' })}
                  className="block px-5 py-3 rounded-lg bg-cta-primary text-white font-medium whitespace-nowrap"
                >
                  {locale === 'th' ? 'ประเมินฟรี' : 'Free assessment'}
                </Link>
              </li>
            </ul>
          </div>
        </SafeArea>
      </div>
      <LayoutPopup visible={popupVisible ?? false}>
        <div className="px-8 pb-8 absolute left-0 top-0 w-full h-full bg-white flex flex-col justify-stretch items-stretch">
          <div className="py-8 h-24 lg:h-[112px] flex flex-row justify-between items-center">
            <img
              className="w-6 h-auto"
              alt="Icon"
              src={p('mock/commons/nav/ic-menu-dark.svg')}
            />
            <button className="translate-x-3" onClick={onClickMenu} aria-label={locale === 'th' ? 'ปิดเมนู' : 'Close menu'}>
              <img
                className="w-8 h-auto"
                alt="Menu"
                src={p('mock/commons/nav/ic-close.svg')}
              />
            </button>
          </div>
          <ul className="flex flex-col justify-start items-stretch">
            {menuItems.map((menuItem) => {
              const { id, title, url } = menuItem;
              return (
                <li
                  key={id}
                  className="py-3"
                >
                  <Link
                    to={menuHref(locale, url)}
                    onClick={(e) => scrollIfSamePage(e, locale, url, pathname)}
                  >
                    <span
                      className={`text-2xl ${!isSamePath(url) ? '' : 'font-semibold'}`}
                    >
                      {l(locale, localizations, title)}
                    </span>
                  </Link>
                </li>
              );
            })}
            <li className="py-4">
              <Link
                to={`/${locale}/free-assessment`}
                onClick={() => track('click_assessment_cta', { place: 'menu' })}
                className="block py-4 rounded-lg bg-cta-primary text-white text-lg font-medium text-center"
              >
                {locale === 'th' ? 'ประเมินโซลาร์ฟรี' : 'Free assessment'}
              </Link>
            </li>
            <li>
              <Link
                to={otherLocalePath}
                hrefLang={locale === 'th' ? 'en' : 'th'}
                lang={locale === 'th' ? 'en' : 'th'}
                className="text-2xl font-medium"
              >
                {locale === 'th' ? 'English' : 'ภาษาไทย'}
              </Link>
            </li>
          </ul>
        </div>
      </LayoutPopup>
    </>
  );
};

export default Nav;
