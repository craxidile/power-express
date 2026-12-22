import { Link } from 'react-router-dom';

import { p } from '../../../../../utils/path-utils';
import { l } from '../../../../../utils/localization-utils';
import homeExtra from '../../../../../config/home-extra.json';
import SectionTitle from '../../../../_commons/section-title';
import SafeArea from '../../../../_commons/safe-area';
import ProjectGrid from '../../../../_commons/project-grid';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';

const SectionProjects = () => {
  const { locale = 'th', localizations = [] } = useVmScreen();
  const { projects = [], projectCount, projectSummary } = useVmScreenFront();

  return (
    <section className="py-14 lg:py-24 flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="gap-y-8 lg:gap-y-12 flex flex-col justify-start items-stretch">
          <SectionTitle title={homeExtra[locale].projectsH1} />
          <ProjectGrid locale={locale} projects={projects} />
          <div className="flex flex-row justify-start items-center">
            <Link to={`/${locale}/project`}>
              <div className="gap-x-3 py-3 px-6 flex flex-row justify-center items-center rounded-lg border border-gray-medium">
                <span className="text-base font-medium">
                  {l(locale, localizations, 'front.all-projects') + ' '}(
                  {projectSummary?.totalProjects ?? 0})
                </span>
                <img loading="lazy" decoding="async"
                  className="w-7 h-auto"
                  alt=""
                  src={p('mock/front/section-projects/ic-more.svg')}
                />
              </div>
            </Link>
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionProjects;
