import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { leadText } from '../../../../../config/lead-text';
import { track } from '../../../../../utils/analytics';
import { p } from '../../../../../utils/path-utils';
import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenProject } from '../../../../../stores/vm-screen-project';
import SafeArea from '../../../../_commons/safe-area';
import SectionTwoCols from '../../../../sections/section-two-cols';
import ContentTitle from '../../../../_commons/content-title';
import ContentItem from '../../../../_commons/content-item';
import PhotoGallery from '../../../../_commons/photo-gallery';
import TextLines from '../../../../_commons/text-lines';
import ExtraList from '../../../../_commons/extra-list';
import pageExtra from '../../../../../config/page-extra.json';
import impact from '../../../../../config/impact.json';
import homeExtra from '../../../../../config/home-extra.json';
import { listProjects } from '../../../../../apis/project';
import { Project } from '../../../../../models/project';
import ProjectGrid from '../../../../_commons/project-grid';
import { provinceOf } from '../../../../../utils/seo-utils';
import { projectNotes } from '../../../../../utils/project-notes';
import {
  codLabel,
  installedEntries,
  isOperating,
  portfolioFromImpact,
} from '../../../../../utils/portfolio';

const SectionDetails = () => {
  const vmScreen = useVmScreen();
  const { locale = 'th', localizations = [] } = vmScreen;

  const vmScreenProject = useVmScreenProject();
  const { project } = vmScreenProject;

  const [all, setAll] = useState<Project[]>([]);
  useEffect(() => {
    listProjects()
      .then(setAll)
      .catch(() => setAll([]));
  }, []);

  // Three others: same province first, then the closest in size.
  const others = useMemo(() => {
    if (!project) return [];
    const area = provinceOf(project.location, 'en').area;
    const kw = Number(project.capacity) || 0;
    const rank = (p: Project) =>
      (area && provinceOf(p.location, 'en').area === area ? 0 : 1e6) +
      Math.abs((Number(p.capacity) || 0) - kw);
    return all
      .filter((p) => String(p.id) !== String(project.id))
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 3);
  }, [all, project]);

  const {
    title,
    location,
    client,
    solarArray,
    capacity,
    details,
    completion,
    energy,
    treesPlanted,
    photos = [],
  } = project || {};

  const localizedTitle = useMemo(
    () => (title ? title[locale] : ''),
    [locale, title]
  );

  const localizedClient = useMemo(
    () => (client ? client[locale] : ''),
    [locale, client]
  );

  const localizedLocation = useMemo(
    () => (location ? location[locale] : ''),
    [locale, location]
  );

  const localizedDetails = useMemo(
    () => (details ? details[locale] : ''),
    [locale, details]
  );

  const screenTitle = useMemo(() => {
    return (
      <ContentTitle
        caption={l(locale, localizations, 'project.title-project')}
        title={localizedTitle}
        subtitle={solarArray ? `${solarArray} kW Solar Array` : undefined}
      />
    );
  }, [locale, localizations, localizedTitle, solarArray]);

  const colEnd = useMemo(() => {
    return (
      <div className="flex flex-col justify-start items-stretch">
        <ul className="flex flex-col justify-start items-stretch">
          <li>
            <ContentItem
              isCta
              title={l(locale, localizations, 'project-box.capacity')}
              text={`${capacity} kW`}
            />
            <ContentItem
              title={l(locale, localizations, 'project-box.location')}
              text={`${localizedLocation}`}
            />
            <ContentItem
              title={l(locale, localizations, 'project-box.client')}
              text={localizedClient}
            />
            <ContentItem
              title={l(locale, localizations, 'project-box.completion')}
              text={
                project && !isOperating(project.id)
                  ? codLabel(
                      installedEntries.find((e) => e.id === project.id)?.cod ?? '',
                      locale
                    )
                  : `${completion ?? 0}`
              }
            />
          </li>
        </ul>
        <div className="gap-y-4 flex flex-col justify-start items-stretch">
          {energy && (
            <div className="p-10 gap-x-6 flex flex-row justify-center items-center rounded-3xl bg-pale">
              <div className="w-12 h-12 lg:w-[100px] lg:h-[100px] flex flex-col justify-center items-center bg-white rounded-full">
                <img loading="lazy" decoding="async"
                  className="w-6 lg:w-10 h-auto"
                  alt="Energy"
                  src={p('mock/project/section-details/ic-energy.svg')}
                />
              </div>
              <div className="gap-y-2 lg:gap-y-4 lg:min-w-60 flex flex-col justify-start items-start">
                <span className="text-title-pale text-sm lg:text-base">
                  <TextLines
                    text={l(
                      locale,
                      localizations,
                      'project.title-energy-production'
                    )}
                  />
                </span>
                <div className="gap-x-2 inline-flex flex-row justify-start items-end">
                  <span className="text-4xl lg:text-5xl font-medium leading-none">
                    {Number(+energy || 0).toLocaleString()}
                  </span>
                  <span className="text-sm lg:text-base text-gray-dark">
                    {l(locale, localizations, 'general.kwh')}
                  </span>
                </div>
              </div>
            </div>
          )}
          {treesPlanted && (
            <div className="p-10 gap-y-4 flex flex-col justify-start items-stretch rounded-3xl bg-pale">
              <p className="text-base lg:text-2xl text-title-pale text-center">
                <TextLines
                  text={l(locale, localizations, 'project.title-trees-planted')}
                />
              </p>
              <span className="text-center text-4xl lg:text-5xl font-medium leading-none">
                {(treesPlanted ?? 0).toLocaleString()}
              </span>
              <img loading="lazy" decoding="async"
                alt="Environment"
                src={p('mock/project/section-details/environment.png')}
              />
            </div>
          )}
        </div>
      </div>
    );
  }, [
    locale,
    localizations,
    capacity,
    localizedLocation,
    localizedClient,
    completion,
    energy,
    treesPlanted,
    project,
  ]);

  const related = useMemo(() => {
    if (!project) return null;
    const x = pageExtra.project[locale];
    const { name: prov, area } = provinceOf(project.location, locale);
    const caseStudy = (pageExtra.project.caseStudies as { [k: string]: string })[
      String(project.id)
    ];
    const kw = Math.round(Number(capacity || 0) * 100) / 100;
    const glance = kw
      ? locale === 'th'
        ? `ระบบโซลาร์ขนาด ${kw} kW ของ ${localizedTitle}${prov ? ` ที่${prov}` : ''} แล้วเสร็จในปี ${completion} เป็นหนึ่งใน ${portfolioFromImpact(impact.sites, impact.kWp, impact.updated).installedSites} โครงการที่ Power Express ออกแบบ ติดตั้ง และดูแลระบบ`
        : `This ${kw} kW system for ${localizedTitle}${prov ? ` in ${prov}` : ''} was completed in ${completion}. It is one of ${portfolioFromImpact(impact.sites, impact.kWp, impact.updated).installedSites} projects that Power Express designed, installed and maintains.`
      : '';
    const links: [string, string][] = [];
    if (caseStudy) links.push([x.caseStudy, caseStudy]);
    const notes = projectNotes(project.id, capacity, locale);
    if (notes) links.push([notes.link, notes.path]);
    if (area) links.push([`${x.areaPrefix}${prov}`, `areas/${area}`]);
    links.push(x.guide as [string, string], x.faq as [string, string]);
    return (
      <div className="flex flex-col gap-y-6">
        {glance && (
          <section className="flex flex-col gap-y-3">
            <h2 className="text-2xl font-medium text-title-dark">{x.glanceTitle}</h2>
            <p className="text-base text-gray-content">{glance}</p>
          </section>
        )}
        {notes && (
          <>
            <section className="p-6 lg:p-8 rounded-2xl bg-pale flex flex-col gap-y-3">
              <h2 className="text-2xl font-medium text-title-dark">
                {notes.numbersTitle}
              </h2>
              <ul className="list-disc pl-6 flex flex-col gap-y-2 text-lg text-title-dark">
                <li>{notes.output}</li>
                <li>{notes.co2}</li>
              </ul>
              <p className="text-sm text-gray-content">{notes.basis}</p>
            </section>
            <section className="flex flex-col gap-y-3">
              <h2 className="text-2xl font-medium text-title-dark">
                {notes.whyTitle}
              </h2>
              <p className="text-base text-gray-content">{notes.why}</p>
            </section>
            <ExtraList
              locale={locale}
              title={notes.checkTitle}
              items={notes.checks}
            />
            <section className="flex flex-col gap-y-3">
              <h2 className="text-2xl font-medium text-title-dark">
                {notes.faqTitle}
              </h2>
              <h3 className="text-lg font-medium text-title-dark">{notes.q}</h3>
              <p className="text-base text-gray-content">{notes.a}</p>
            </section>
          </>
        )}
        <ExtraList locale={locale} title={x.relatedTitle} items={links} />
      </div>
    );
  }, [project, locale, capacity, completion, localizedTitle]);

  if (!project) return null;
  return (
    <div className="pt-20 pb-16 flex flex-col justify-start items-stretch">
      <SectionTwoCols title={screenTitle} colEnd={colEnd}>
        <div className="gap-y-16 flex flex-col flex-start items-stretch">
          <p className="text-gray-content text-base lg:text-lg">
            {localizedDetails}
          </p>
          <PhotoGallery locale={locale} photos={photos} />
          {related}
          <div className="p-8 rounded-2xl bg-pale border border-sep-smoke flex flex-col items-start gap-y-3">
            <h2 className="text-2xl font-medium text-title-dark">
              {leadText[locale].projectCtaTitle}
            </h2>
            <p className="text-base text-gray-content">
              {leadText[locale].projectCtaBody}
            </p>
            <Link
              to={`/${locale}/free-assessment`}
              onClick={() => track('click_assessment_cta', { place: 'project' })}
              className="px-6 py-3 rounded-lg bg-cta-primary text-white text-base font-medium"
            >
              {leadText[locale].title}
            </Link>
          </div>
        </div>
      </SectionTwoCols>
      {others.length > 0 && (
        <SafeArea>
          <section className="mt-16 lg:mt-24">
            <h2 className="mb-6 lg:mb-8 text-2xl lg:text-3hxl font-semibold text-title-dark">
              {homeExtra[locale].relatedProjects}
            </h2>
            <ProjectGrid locale={locale} projects={others} />
          </section>
        </SafeArea>
      )}
    </div>
  );
};

export default SectionDetails;
