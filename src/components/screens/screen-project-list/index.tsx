import { useEffect, useMemo } from 'react';
import dayjs from 'dayjs';

import { l } from '../../../utils/localization-utils';
import { m } from '../../../utils/media-utils';
import { useVmScreen } from '../../../stores/vm-screen';
import { useVmScreenProjectList } from '../../../stores/vm-screen-project-list';
import LayoutBanner from '../../layouts/layout-banner';
import ProjectBannerRow from '../../_commons/project-banner-row';
import SafeArea from '../../_commons/safe-area';
import ProjectGrid from '../../_commons/project-grid';
import ScrollStrip from '../../_commons/scroll-strip';
// import ProjectYearBox from '../../_commons/project-year-box';
import TextLines from '../../_commons/text-lines';
import Loading from '../../_commons/loading';
import Seo from '../../_commons/seo';
import { seoText } from '../../../config/seo-text';
import { pickImage, bannerWidth } from '../../../utils/image-utils';

const ScreenProjectList = () => {
  const { locale = 'th', localizations = [], media } = useVmScreen();

  const vmScreenProjectList = useVmScreenProjectList();
  const {
    loading,
    projects = [],
    projectSummary,
    // completionRanges = [],
    // currentCompletionRange,
  } = vmScreenProjectList;

  useEffect(() => {
    if (!vmScreenProjectList.bind) return;
    vmScreenProjectList.bind();
  }, [vmScreenProjectList]);

  const banner = useMemo(() => {
    return (
      <div
        className="flex-1 flex flex-col justify-start items-stretch transition-all delay-700"
        style={{
          background: `#ccc url(${pickImage(m(media, 'project-list.banner-main'), bannerWidth())}) no-repeat center/cover`,
        }}
      >
        {projectSummary ? (
          <div className="bg-black-a40 absolute left-0 top-0 w-full h-full flex flex-col justify-center items-center">
            <div className="lg:translate-y-[10%] gap-y-16 lg:gap-y-12 flex flex-col justify-center items-center">
              <div className="flex flex-col justify-start items-stretch">
                <h1 className="hidden lg:block text-center text-white text-9xl font-medium">
                  {l(locale, localizations, 'project-list.title-projects')}
                </h1>
                <h1 className="lg:hidden text-center text-white text-7xl font-medium">
                  <TextLines
                    text={l(
                      locale,
                      localizations,
                      'project-list.sm:title-projects'
                    )}
                  />
                </h1>
              </div>
              <div className="gap-y-12 lg:gap-y-0 lg:gap-x-16 flex flex-col lg:flex-row justify-center items-center">
                <ProjectBannerRow
                  title={l(locale, localizations, 'project-list.no-of-sites')}
                  value={`${projectSummary.totalProjects}`}
                />
                <div className="hidden lg:block w-px h-full max-h-16 bg-white-a30" />
                <ProjectBannerRow
                  title={l(
                    locale,
                    localizations,
                    'project-list.total-capacities'
                  )}
                  value={`${projectSummary.totalCapacities.toFixed(2)} ${l(locale, localizations, 'general.mw')}`}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-black-a40 absolute left-0 top-0 w-full h-full flex flex-col justify-center items-center">
            <Loading />
          </div>
        )}
        <div className="lg:hidden flex flex-col justify-end items-center">
          <ScrollStrip text={l(locale, localizations, 'general.explore')} />
        </div>
      </div>
    );
  }, [locale, localizations, projectSummary, media]);

  return (
    <LayoutBanner banner={banner}>
      <Seo
        locale={locale}
        title={seoText.projects[locale].title}
        description={seoText.projects[locale].description}
        path="project"
      />
      <div className="py-10 lg:py-20 flex flex-col justify-start items-stretch">
        <SafeArea>
          <div className="gap-y-6 lg:gap-y-20 flex flex-col justify-start items-stretch">
            <h2 className="uppercase text-secondary text-center text-sm lg:text-2xl font-medium">
              {l(locale, localizations, 'project-list.title-projects')}
            </h2>
            {/*<div className="gap-x-6 gap-y-4 lg:gap-y-10 lg:gap-x-20 flex flex-row justify-center items-center flex-wrap">*/}
            {/*  {completionRanges.map((range, index) => {*/}
            {/*    const [min, max] = range;*/}
            {/*    return (*/}
            {/*      <ProjectYearBox*/}
            {/*        key={`${min}-${max}`}*/}
            {/*        from={min}*/}
            {/*        to={max !== dayjs().year() ? max : undefined}*/}
            {/*        onClick={() =>*/}
            {/*          vmScreenProjectList.setCompletion &&*/}
            {/*          vmScreenProjectList.setCompletion(min, max)*/}
            {/*        }*/}
            {/*        isActive={*/}
            {/*          !!currentCompletionRange &&*/}
            {/*          currentCompletionRange[0] === min &&*/}
            {/*          currentCompletionRange[1] === max*/}
            {/*        }*/}
            {/*      />*/}
            {/*    );*/}
            {/*  })}*/}
            {/*</div>*/}
            {!loading ? (
              <ProjectGrid locale={locale} projects={projects} />
            ) : (
              <Loading />
            )}
          </div>
        </SafeArea>
      </div>
    </LayoutBanner>
  );
};

export default ScreenProjectList;
