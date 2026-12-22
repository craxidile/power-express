import { Link } from 'react-router-dom';

import { leadText } from '../../../config/lead-text';
import { track } from '../../../utils/analytics';
import { useVmScreen } from '../../../stores/vm-screen';
import LineButton from '../line-button';

/** Closing call to action for list pages. */
const AssessmentCta = ({ place }: { place: string }) => {
  const { locale = 'th' } = useVmScreen();
  const t = leadText[locale];
  return (
    <aside className="mt-14 lg:mt-20 p-6 lg:p-12 rounded-2xl bg-gray-footer text-white flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
      <div className="flex-1 flex flex-col gap-y-2">
        <h2 className="text-2xl lg:text-3hxl font-semibold">
          {t.projectCtaTitle}
        </h2>
        <p className="max-w-[680px] text-base text-white-a70">
          {t.projectCtaBody}
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to={`/${locale}/free-assessment`}
          onClick={() => track('click_assessment_cta', { place })}
          className="px-6 py-3.5 rounded-lg bg-cta-primary font-medium text-center"
        >
          {t.title}
        </Link>
        <LineButton place={place} className="px-6 py-3.5" />
      </div>
    </aside>
  );
};

export default AssessmentCta;
