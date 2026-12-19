import { Link } from 'react-router-dom';

import { Locale } from '../../../models/_commons/localized';

type Item = string | (string | null)[];

// A titled list of plain items or [label, path] links. Same words as the
// prerendered HTML (config/page-extra.json), so visitors and crawlers read alike.
const ExtraList = (props: {
  locale: Locale;
  title: string;
  items: Item[];
  ordered?: boolean;
}) => {
  const { locale, title, items, ordered } = props;
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <section className="flex flex-col gap-y-3">
      <h2 className="text-2xl font-medium text-title-dark">{title}</h2>
      <Tag
        className={`${ordered ? 'list-decimal' : 'list-disc'} pl-6 flex flex-col gap-y-2 text-base text-gray-content`}
      >
        {items.map((it) => {
          const [label, path] = Array.isArray(it) ? it : [it, null];
          return (
            <li key={String(label)}>
              {path ? (
                <Link
                  to={`/${locale}/${path}`}
                  className="underline text-green-bullet"
                >
                  {label}
                </Link>
              ) : (
                label
              )}
            </li>
          );
        })}
      </Tag>
    </section>
  );
};

export default ExtraList;
