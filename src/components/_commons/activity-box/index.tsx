import { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';

import ActivityBoxDetails from '../activity-box-details';
import { Locale } from '../../../models/_commons/localized';
import { Activity } from '../../../models/activity';
import { pickImage } from '../../../utils/image-utils';

export interface ActivityBoxProps {
  locale?: Locale;
  activity: Activity;
}

const ActivityBox = (props: PropsWithChildren<ActivityBoxProps>) => {
  const { locale = 'th', activity } = props;
  const { id, thumbnail } = activity;

  return (
    <Link to={`/${locale}/activity/${id ?? 'test'}`}>
      <div className="flex flex-col justify-start items-stretch">
        <div
          className="aspect-[16/9] lg:aspect-[4/3] rounded-xl bg-gray-300"
          style={{ background: `url(${pickImage(thumbnail, 480)}) no-repeat center/cover` }}
        />
        <ActivityBoxDetails locale={locale} activity={activity} />
      </div>
    </Link>
  );
};

export default ActivityBox;
