import { useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { atom, useAtom } from 'jotai';
import axios from 'axios';

import { Menu } from '../../models/menu';
import { LocalizedKeyText } from '../../models/_commons/localized';
import { findMenu } from '../../apis/menu';
import { listLocalizations } from '../../apis/localization';
import { Contact } from '../../models/contact';
import { listContacts } from '../../apis/contact';
import { Media } from '../../models/media';
import { listMedia } from '../../apis/media';

// Start in the language of the address, so an English page never renders in Thai first.
const localeState = atom<'th' | 'en'>(
  /^\/en(\/|$)/.test(window.location.pathname) ? 'en' : 'th'
);
const navMenuState = atom<Menu | null>(null);
const footerMenuState = atom<Menu | null>(null);
const contactsState = atom<Contact[]>([]);
const popupVisibleState = atom<boolean>(false);
const localizationsState = atom<LocalizedKeyText[]>([]);
const mediaState = atom<Media[]>([]);
const windowWidthState = atom<number>(1024);

export interface IVmScreen {
  // Observables
  locale?: 'th' | 'en';
  localizations?: LocalizedKeyText[];
  media?: Media[];
  navMenu?: Menu | null;
  footerMenu?: Menu | null;
  contacts?: Contact[];
  popupVisible?: boolean;
  windowWidth?: number;
  // Actions
  bind?: () => void;
  setPopupVisible?: (visible: boolean) => void;
}

const store: IVmScreen = {};

export const useVmScreen = (): IVmScreen => {
  const { locale: localeParam } = useParams();

  const [locale, setLocale] = useAtom(localeState);
  const [localizations, setLocalizations] = useAtom(localizationsState);
  const [media, setMedia] = useAtom(mediaState);
  const [navMenu, setNavMenu] = useAtom(navMenuState);
  const [footerMenu, setFooterMenu] = useAtom(footerMenuState);
  const [contacts, setContacts] = useAtom(contactsState);
  const [popupVisible, setPopupVisible] = useAtom(popupVisibleState);
  const [windowWidth, setWindowWidth] = useAtom(windowWidthState);

  useEffect(() => {
    if (!localeParam || localeParam === locale) return;
    console.log('>>locale_param<<', localeParam);
    switch (localeParam) {
      case 'en':
        setLocale('en');
        break;
      case 'th':
      default:
        setLocale('th');
        break;
    }
  }, [localeParam, locale, setLocale]);

  const bind = useCallback(() => {
    setWindowWidth(document.documentElement.offsetWidth);
    const handler = () => {
      setWindowWidth(document.documentElement.offsetWidth);
    };
    window.addEventListener('resize', handler);
    (async () => {
      await Promise.all([
        new Promise(async (resolve, reject) => {
          try {
            const localizations = await listLocalizations();
            setLocalizations(localizations);
            resolve(localizations);
          } catch (error) {
            console.log('>>error<<', 'list_localizations', error);
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const media = await listMedia();
            setMedia(media);
            resolve(media);
          } catch (error) {
            console.log('>>error<<', 'list_localizations', error);
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const navMenu = await findMenu('nav');
            setNavMenu(navMenu);
            resolve(navMenu);
          } catch (error) {
            console.log('>>error<<', 'nav_menu', error);
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const footerMenu = await findMenu('footer');
            setFooterMenu(footerMenu);
            resolve(footerMenu);
          } catch (error) {
            console.log('>>error<<', 'footer_menu', error);
            reject(error);
          }
        }),
        new Promise(async (resolve, reject) => {
          try {
            const contacts = await listContacts();
            setContacts(contacts);
            resolve(contacts);
          } catch (error) {
            console.log('>>error<<', 'footer_menu', error);
            reject(error);
          }
        }),
      ]);
    })();
    return () => {
      window.removeEventListener('resize', handler);
    };
  }, [
    setWindowWidth,
    setLocalizations,
    setMedia,
    setNavMenu,
    setFooterMenu,
    setContacts,
  ]);

  // Observables
  store.locale = locale;
  store.media = media;
  store.localizations = localizations;
  store.navMenu = navMenu;
  store.footerMenu = footerMenu;
  store.contacts = contacts;
  store.popupVisible = popupVisible;
  store.windowWidth = windowWidth;

  // Actions
  store.bind = bind;
  store.setPopupVisible = setPopupVisible;

  return store;
};
