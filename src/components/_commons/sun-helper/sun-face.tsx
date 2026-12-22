/** The mascot. Decorative: the button or heading next to it carries the name. */
const SunFace = ({ className = '' }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
    <g stroke="#F59E0B" strokeWidth="5" strokeLinecap="round">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1="32"
          y1="5"
          x2="32"
          y2="10"
          transform={`rotate(${a} 32 32)`}
        />
      ))}
    </g>
    <circle cx="32" cy="32" r="18" fill="#FCD34D" />
    <circle cx="25.5" cy="30" r="2.4" fill="#192114" />
    <circle cx="38.5" cy="30" r="2.4" fill="#192114" />
    <circle cx="21.5" cy="36" r="2.6" fill="#FB923C" opacity=".6" />
    <circle cx="42.5" cy="36" r="2.6" fill="#FB923C" opacity=".6" />
    <path
      d="M26 37c1.6 3 10.4 3 12 0"
      fill="none"
      stroke="#192114"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export default SunFace;
