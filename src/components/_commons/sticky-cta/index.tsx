import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { leadText } from '../../../config/lead-text';
import { track } from '../../../utils/analytics';
import { useVmScreen } from '../../../stores/vm-screen';
import LineButton from '../line-button';

/** Mobile-only bottom bar: free assessment and LINE. Appears once the visitor starts scrolling. */
const StickyCta = () => {
  const { locale = 'th' } = useVmScreen();
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.includes('/free-assessment') || !shown) return null;
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-[900] px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] bg-white border-t border-sep-smoke flex gap-x-2">
      <Link
        to={`/${locale}/free-assessment`}
        onClick={() => track('click_assessment_cta', { place: 'sticky' })}
        className="flex-1 h-12 rounded-lg bg-cta-primary text-white text-sm font-medium flex items-center justify-center"
      >
        {locale === 'th' ? 'ประเมินฟรี' : 'Free assessment'}
      </Link>
      <LineButton
        place="sticky"
        className="flex-1 h-12 text-sm"
        text={locale === 'th' ? 'แชททาง LINE' : 'Chat on LINE'}
      />
    </div>
  );
};

export default StickyCta;
