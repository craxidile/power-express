import { PropsWithChildren, ReactElement } from 'react';
import Nav, { NavTheme } from '../../_commons/nav';
import Footer from '../../_commons/footer';
import StickyCta from '../../_commons/sticky-cta';

export interface LayoutBannerProps {
  banner?: ReactElement;
  isFilled?: boolean;
}

const LayoutBanner = (props: PropsWithChildren<LayoutBannerProps>) => {
  const { banner, isFilled, children } = props;

  return (
    <div className="min-h-screen flex flex-col justify-start items-stretch">
      <div
        className={`relative h-[62svh] min-h-[420px] lg:h-auto lg:min-h-[480px] flex flex-col justify-stretch items-stretch ${!isFilled ? 'lg:max-h-none' : 'max-h-[520px]'}`}
      >
        <Nav theme={NavTheme.light} />
        {banner}
      </div>
      <div className="flex-1 flex flex-col justify-start items-stretch">
        {children}
      </div>
      <Footer />
      <StickyCta />
    </div>
  );
};

export default LayoutBanner;
