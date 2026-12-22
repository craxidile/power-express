import { useEffect, useMemo, useState } from 'react';

import { l } from '../../../utils/localization-utils';
import { m } from '../../../utils/media-utils';
import { useVmScreen } from '../../../stores/vm-screen';
import { useVmScreenProjectList } from '../../../stores/vm-screen-project-list';
import LayoutBanner from '../../layouts/layout-banner';
import ProjectBannerRow from '../../_commons/project-banner-row';
import SafeArea from '../../_commons/safe-area';
import ProjectGrid from '../../_commons/project-grid';
import AssessmentCta from '../../_commons/assessment-cta';
import Loading from '../../_commons/loading';
import Seo from '../../_commons/seo';
import homeExtra from '../../../config/home-extra.json';
import { seoText } from '../../../config/seo-text';
import { pickImage, bannerWidth } from '../../../utils/image-utils';
import { provinceOf } from '../../../utils/seo-utils';

const ScreenProjectList = () => {
  const { locale = 'th', localizations = [], media } = useVmScreen();
  const [area, setArea] = useState('');
  const x = homeExtra[locale];

  const vmScreenProjectList = useVmScreenProjectList();
  const { loading, projects = [], projectSummary } = vmScreenProjectList;

  useEffect(() => {
    if (!vmScreenProjectList.bind) return;
    vmScreenProjectList.bind();
  }, [vmScreenProjectList]);

  // Provinces present in the list, most projects first.
  const areas = useMemo(() => {
    const count = new Map<string, { name: string; n: number }>();
    projects.forEach((p) => {
      const { name, area: id } = provinceOf(p.location, locale);
      if (!id) return;
      count.set(id, { name, n: (count.get(id)?.n ?? 0) + 1 });
    });
    return Array.from(count, ([id, v]) => ({ id, ...v })).sort(
      (a, b) => b.n - a.n
    );
  }, [projects, locale]);

  const shown = area
    ? projects.filter((p) => provinceOf(p.location, locale).area === area)
    : projects;

  const banner = (
    <div
      className="flex-1 flex flex-col justify-start items-stretch"
      style={{
        background: `#ccc url(${pickImage(m(media, 'project-list.banner-main'), bannerWidth())}) no-repeat center/cover`,
      }}
    >
      <div className="bg-black-a50 absolute left-0 top-0 w-full h-full pt-20 lg:pt-[112px] flex flex-col justify-center">
        <SafeArea>
          <div className="flex-1 flex flex-col justify-center gap-y-6 lg:gap-y-8">
            <h1 className="max-w-[900px] text-white text-3xl lg:text-6xl font-semibold !leading-tight">
              {x.projectsH1}
            </h1>
            <div className="min-h-[84px] flex items-stretch gap-x-8">
              {projectSummary && (
                <>
                  <ProjectBannerRow
                    title={l(locale, localizations, 'project-list.no-of-sites')}
                    value={`${projectSummary.totalProjects}`}
                  />
                  <div className="w-px bg-white-a30" />
                  <ProjectBannerRow
                    title={l(
                      locale,
                      localizations,
                      'project-list.total-capacities'
                    )}
                    value={`${projectSummary.totalCapacities.toFixed(2)} ${l(locale, localizations, 'general.mw')}`}
                  />
                </>
              )}
            </div>
          </div>
        </SafeArea>
      </div>
    </div>
  );

  const chip = (id: string, label: string, n: number) => (
    <li key={id || 'all'}>
      <button
        type="button"
        aria-pressed={area === id}
        onClick={() => setArea(id)}
        className={`px-4 py-2.5 rounded-full border text-sm whitespace-nowrap ${area === id ? 'bg-green-tag border-green-tag text-white' : 'bg-white border-sep-gray text-gray-content hover:border-green-tag'}`}
      >
        {label} ({n})
      </button>
    </li>
  );

  return (
    <LayoutBanner banner={banner}>
      <Seo
        locale={locale}
        title={seoText.projects[locale].title}
        description={seoText.projects[locale].description}
        path="project"
      />
      <div className="py-10 lg:py-16">
        <SafeArea>
          {loading ? (
            <Loading />
          ) : (
            <>
              <p className="text-base lg:text-lg text-gray-content">
                {x.projectsLead}
              </p>
              <ul className="mt-5 mb-8 lg:mb-12 flex flex-wrap gap-2">
                {chip('', x.all, projects.length)}
                {areas.map((a) => chip(a.id, a.name, a.n))}
              </ul>
              <ProjectGrid locale={locale} projects={shown} />
              <AssessmentCta place="project_list" />
            </>
          )}
        </SafeArea>
      </div>
    </LayoutBanner>
  );
};

export default ScreenProjectList;
