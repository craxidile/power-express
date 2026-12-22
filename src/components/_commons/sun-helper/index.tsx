import { Suspense, lazy, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { track } from '../../../utils/analytics';
import SunFace from './sun-face';

// The conversation is only downloaded when somebody opens it.
const SunPanel = lazy(
  () => import(/* webpackChunkName: "sun-helper" */ './sun-panel')
);

/** Floating sun button. Scripted answers only: no AI, no outside service, nothing stored. */
const SunHelper = () => {
  const { pathname } = useLocation();
  const locale = /^\/en(\/|$)/.test(pathname) ? 'en' : 'th';
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Keep the form page free of distractions.
  if (pathname.includes('/free-assessment')) return null;

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div className="fixed right-3 lg:right-6 bottom-[calc(76px+env(safe-area-inset-bottom))] lg:bottom-6 z-[910] flex flex-col items-end gap-y-3">
      {open && (
        <Suspense fallback={null}>
          <SunPanel key={locale} locale={locale} onClose={close} />
        </Suspense>
      )}
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => {
          if (!open) track('open_sun_helper', { locale });
          setOpen(!open);
        }}
        className="h-14 w-14 lg:w-auto lg:pl-2 lg:pr-5 rounded-full bg-white border border-sep-gray shadow-lg flex items-center justify-center gap-x-2 text-sm font-medium text-gray-dark hover:border-green-tag focus:outline-none focus-visible:ring-2 focus-visible:ring-green-tag"
      >
        <SunFace className="w-11 h-11" />
        <span className="sr-only lg:not-sr-only">
          {locale === 'th' ? 'ถามน้องแดด' : 'Ask Sunny'}
        </span>
      </button>
    </div>
  );
};

export default SunHelper;
