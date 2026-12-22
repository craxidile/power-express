import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import { l } from '../../../../../utils/localization-utils';
import SafeArea from '../../../../_commons/safe-area';
import SectionTitle from '../../../../_commons/section-title';
import ActivityGrid from '../../../../_commons/activity-grid';

const SectionActivities = () => {
  const { locale = 'th', localizations = [] } = useVmScreen();
  const { activities = [] } = useVmScreenFront();

  return (
    <div className="py-14 lg:py-24 bg-pale flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="gap-y-8 lg:gap-y-12 flex flex-col justify-start items-stretch">
          <SectionTitle
            title={l(locale, localizations, 'front.title-activities') || ''}
          />
          <ActivityGrid locale={locale} activities={activities} />
        </div>
      </SafeArea>
    </div>
  );
};

export default SectionActivities;
