import { PropsWithChildren } from 'react';

export interface ProjectBannerRowProps {
  title: string;
  value: string;
}

const ProjectBannerRow = (props: PropsWithChildren<ProjectBannerRowProps>) => {
  const { title, value } = props;
  return (
    <div className="gap-y-2 flex flex-col justify-center items-start">
      <span className="text-white-a70 text-xs lg:text-base leading-none">
        {title}
      </span>
      <span className="text-white text-3xl lg:text-5xl font-medium leading-none">
        {value}
      </span>
    </div>
  );
};

export default ProjectBannerRow;
