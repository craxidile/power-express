import { Link } from 'react-router-dom';

import homeExtra from '../../../../../config/home-extra.json';
import { useVmScreen } from '../../../../../stores/vm-screen';
import SafeArea from '../../../../_commons/safe-area';
import SectionTitle from '../../../../_commons/section-title';

// What a PPA is, the four steps, and PPA vs buying (config/home-extra.json).
const SectionHow = () => {
  const { locale = 'th' } = useVmScreen();
  const x = homeExtra[locale];
  return (
    <section id="how" className="py-14 lg:py-24 bg-pale">
      <SafeArea>
        <SectionTitle title={x.howTitle} lead={x.howLead} />
        <ol className="mt-8 lg:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-6">
          {x.steps.map(([title, body], i) => (
            <li
              key={title}
              className="pt-5 border-t-2 border-green-tag flex xl:flex-col gap-x-4 gap-y-3"
            >
              <span className="w-9 text-3hxl xl:text-4hxl font-semibold leading-none text-green-tag">
                {i + 1}
              </span>
              <div className="flex flex-col gap-y-1.5">
                <h3 className="text-lg lg:text-xl font-semibold text-title-dark">
                  {title}
                </h3>
                <p className="text-base text-gray-content">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-14 lg:mt-20 text-xl lg:text-3hxl font-semibold text-title-dark">
          {x.compareTitle}
        </h2>
        <table className="mt-5 w-full bg-white text-left text-sm lg:text-base border-collapse">
          <thead>
            <tr className="border-b-2 border-green-tag align-bottom">
              {x.compareHead.map((h, i) => (
                <th
                  key={h || 'topic'}
                  scope="col"
                  className={`p-3 lg:p-5 font-semibold ${i === 1 ? 'bg-green-tag text-white' : 'text-title-dark'} ${i === 0 ? 'w-[28%]' : 'w-[36%]'}`}
                >
                  {h || (
                    <span className="sr-only">
                      {locale === 'th' ? 'หัวข้อ' : 'Topic'}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {x.compare.map(([topic, ppa, buy]) => (
              <tr key={topic} className="border-b border-sep-smoke align-top">
                <th scope="row" className="p-3 lg:p-5 font-medium text-gray-content">
                  {topic}
                </th>
                <td className="p-3 lg:p-5 font-medium text-green-tag bg-green-a10">
                  {ppa}
                </td>
                <td className="p-3 lg:p-5 text-gray-content">{buy}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-4">
          <Link
            to={`/${locale}/${x.calcLink[0]}`}
            className="self-start px-6 py-3.5 rounded-lg border-2 border-green-tag text-base font-medium text-green-tag bg-white"
          >
            {x.calcLink[1]}
          </Link>
          <Link
            to={`/${locale}/${x.compareLink[0]}`}
            className="text-base font-medium underline underline-offset-4 text-green-tag"
          >
            {x.compareLink[1]}
          </Link>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionHow;
