/** Section heading used across the home page. */
const SectionTitle = (props: { title: string; lead?: string }) => (
  <div className="max-w-[760px] flex flex-col gap-y-3">
    <h2 className="text-2xl lg:text-4hxl font-semibold leading-tight text-title-dark">
      {props.title}
    </h2>
    {props.lead && (
      <p className="text-base lg:text-lg text-gray-content">{props.lead}</p>
    )}
  </div>
);

export default SectionTitle;
