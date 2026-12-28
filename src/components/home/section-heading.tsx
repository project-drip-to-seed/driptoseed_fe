// The centred title and line under it that open each home page section.
const SectionHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="flex max-w-[976px] flex-col items-center gap-3 text-center text-black">
    <h2 className="text-4xl font-semibold capitalize leading-[1.3]">{title}</h2>
    <p className="text-base capitalize leading-[1.4] sm:text-lg">{subtitle}</p>
  </div>
);

export default SectionHeading;
