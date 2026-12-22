import { Link } from 'react-router-dom';

import { Locale } from '../../../models/_commons/localized';
import { Project } from '../../../models/project';
import { useVmScreen } from '../../../stores/vm-screen';
import { l } from '../../../utils/localization-utils';
import { codLabel, installedEntries, isOperating } from '../../../utils/portfolio';
import { pickImage } from '../../../utils/image-utils';
import { provinceOf } from '../../../utils/seo-utils';

export interface ProjectBoxProps {
  locale?: Locale;
  project: Project;
}

/** Project card: photo beside the text on a phone, above it on larger screens. */
const ProjectBox = (props: ProjectBoxProps) => {
  const { localizations = [] } = useVmScreen();
  const { locale = 'th', project } = props;
  const { id, thumbnail, title, location, capacity, completion } = project;

  const name = (title[locale] ?? '').trim();
  const place = provinceOf(location, locale).name || location[locale];
  const kw = Number(capacity) || 0;
  const status = isOperating(id)
    ? `${l(locale, localizations, 'project-box.completion')} ${completion}`
    : codLabel(installedEntries.find((e) => e.id === id)?.cod ?? '', locale);

  return (
    <Link
      to={`/${locale}/project/${id ?? 'test'}`}
      className="group h-full flex lg:flex-col gap-x-4 gap-y-4"
    >
      <div className="w-32 lg:w-full shrink-0 aspect-square lg:aspect-[4/3] rounded-xl overflow-hidden bg-gray-light">
        <img
          src={pickImage(thumbnail, 480)}
          alt={
            locale === 'th'
              ? `โซลาร์รูฟท็อป ${kw} kW ${name} ${place}`
              : `${kw} kW rooftop solar, ${name}, ${place}`
          }
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="min-w-0 flex flex-col justify-center lg:justify-start gap-y-1">
        <h3 className="text-lg lg:text-xl font-semibold leading-snug text-title-dark group-hover:text-green-tag">
          {name}
        </h3>
        <p className="text-base font-medium text-cta-primary">
          {kw.toLocaleString('en-US')} kW
        </p>
        <p className="text-sm lg:text-base text-gray-content">
          {place}
          <span className="block">{status}</span>
        </p>
      </div>
    </Link>
  );
};

export default ProjectBox;
