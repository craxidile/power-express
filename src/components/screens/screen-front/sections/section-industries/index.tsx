import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { listProjects } from '../../../../../apis/project';
import homeExtra from '../../../../../config/home-extra.json';
import siteLinks from '../../../../../config/site-links.json';
import { Project } from '../../../../../models/project';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { pickImage } from '../../../../../utils/image-utils';
import SafeArea from '../../../../_commons/safe-area';
import SectionTitle from '../../../../_commons/section-title';

const SectionIndustries = () => {
  const { locale = 'th' } = useVmScreen();
  const [projects, setProjects] = useState<Project[]>([]);
  const x = homeExtra[locale];

  useEffect(() => {
    listProjects()
      .then(setProjects)
      .catch(() => setProjects([]));
  }, []);

  const cards = siteLinks.homeIndustries;
  const shown = new Set(cards.map((c) => c.path));
  const others = [siteLinks.columns[1], siteLinks.columns[2]]
    .flatMap((c) => c.links as string[][])
    .filter(([path]) => !shown.has(path));

  return (
    <section className="py-14 lg:py-24">
      <SafeArea>
        <SectionTitle title={x.industriesTitle} lead={x.industriesLead} />
        <ul className="mt-8 lg:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {cards.map((c) => {
            const pr = projects.find((p) => Number(p.id) === c.project);
            return (
              <li key={c.path}>
                <Link
                  to={`/${locale}/${c.path}`}
                  className="h-full min-h-28 rounded-xl overflow-hidden border border-sep-smoke bg-white flex hover:border-green-tag"
                >
                  <div className="relative w-28 lg:w-36 shrink-0 bg-gray-light">
                    {pr && (
                      <img
                        src={pickImage(pr.thumbnail || pr.banner, 160)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4 lg:p-5 flex flex-col justify-center gap-y-1.5">
                    <h3 className="text-lg font-semibold leading-snug text-title-dark">
                      {c[locale]}
                    </h3>
                    {pr && (
                      <p className="text-sm text-gray-content">
                        {x.industriesExample}: {pr.title[locale].trim()},{' '}
                        {Math.round(Number(pr.capacity)).toLocaleString('en-US')}{' '}
                        kW
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        <h3 className="mt-10 text-base font-semibold text-title-dark">
          {x.industriesMore}
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {others.map(([path, th, en]) => (
            <li key={path}>
              <Link
                to={`/${locale}/${path}`}
                className="block px-4 py-2 rounded-full border border-sep-gray text-sm text-gray-content hover:border-green-tag hover:text-green-tag"
              >
                {locale === 'th' ? th : en}
              </Link>
            </li>
          ))}
        </ul>
      </SafeArea>
    </section>
  );
};

export default SectionIndustries;
