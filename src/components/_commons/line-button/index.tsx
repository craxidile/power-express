import line from '../../../config/line.json';
import { track } from '../../../utils/analytics';
import { useVmScreen } from '../../../stores/vm-screen';

const label = {
  th: 'ส่งบิลค่าไฟทาง LINE',
  en: 'Send your bill on LINE',
};

export interface LineButtonProps {
  place: string;
  className?: string;
  text?: string;
}

/** Green LINE button. Renders nothing when config/line.json has no url. */
const LineButton = ({ place, className = '', text }: LineButtonProps) => {
  const { locale = 'th' } = useVmScreen();
  if (!line.url) return null;
  return (
    <a
      href={line.url}
      target="_blank"
      rel="noreferrer noopener"
      onClick={() => track('click_line', { place })}
      className={`inline-flex items-center justify-center gap-x-2 rounded-lg bg-[#047A3A] text-white font-medium ${className}`}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2C6.5 2 2 5.6 2 10c0 3.9 3.5 7.2 8.2 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6s5.9-3.5 8-6C21.2 13.4 22 11.8 22 10c0-4.4-4.5-8-10-8z" />
      </svg>
      <span>{text ?? label[locale]}</span>
    </a>
  );
};

export default LineButton;
