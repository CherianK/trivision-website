type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="mt-5 max-w-3xl text-3xl leading-[1] text-white md:text-4xl lg:text-[3.6rem]">
        {title}
      </h2>
      <p className="section-copy mt-6 max-w-2xl text-base leading-8 md:text-lg">
        {description}
      </p>
    </div>
  );
}
