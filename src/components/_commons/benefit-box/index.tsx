import { Benefit } from '../../../models/benefit';
import { Locale } from '../../../models/_commons/localized';

export interface BenefitBoxProps {
  locale?: Locale;
  benefit: Benefit;
}

const BenefitBox = (props: BenefitBoxProps) => {
  const { locale = 'th', benefit } = props;
  const { icon, title, excerpt } = benefit;

  return (
    <div className="flex lg:flex-col items-start gap-x-4 gap-y-5">
      <div className="shrink-0 w-14 h-14 lg:w-20 lg:h-20 rounded-full bg-green-a10 flex justify-center items-center">
        <img
          loading="lazy"
          decoding="async"
          alt=""
          src={icon}
          className="max-w-7 max-h-7 lg:max-w-10 lg:max-h-10"
        />
      </div>
      <div className="flex flex-col gap-y-1.5">
        <h3 className="text-lg lg:text-xl font-semibold text-title-dark">
          {title[locale]}
        </h3>
        <p className="text-base text-gray-content">{excerpt[locale]}</p>
      </div>
    </div>
  );
};

export default BenefitBox;
