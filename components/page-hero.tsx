import Image from "next/image";

type PageHeroItem = {
  label: string;
  value: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  mediaSrc: string;
  mediaAlt: string;
  items: PageHeroItem[];
  graphic?: boolean;
  mediaClassName?: string;
  overlayClassName?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  mediaSrc,
  mediaAlt,
  items,
  graphic = false,
  mediaClassName = "object-cover object-center opacity-40",
  overlayClassName = "bg-[radial-gradient(circle_at_16%_18%,rgba(198,160,102,0.16),transparent_24%),linear-gradient(90deg,rgba(4,7,11,0.9)_0%,rgba(4,7,11,0.72)_44%,rgba(4,7,11,0.24)_100%)]",
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,11,0.78)_0%,rgba(4,7,11,0.56)_40%,rgba(4,7,11,0.9)_100%)]" />
      {graphic ? (
        <div className="absolute inset-y-0 right-0 w-full opacity-55 md:w-[54%]">
          <Image
            src={mediaSrc}
            alt={mediaAlt}
            fill
            sizes="(min-width: 768px) 54vw, 100vw"
            className={mediaClassName}
          />
        </div>
      ) : (
        <Image
          src={mediaSrc}
          alt={mediaAlt}
          fill
          sizes="100vw"
          className={mediaClassName}
        />
      )}
      <div className={`absolute inset-0 ${overlayClassName}`} />

      <div className="site-frame relative grid min-h-[62svh] gap-10 pb-12 pt-28 md:min-h-[72svh] md:gap-12 md:pb-20 md:pt-36 lg:grid-cols-[minmax(0,0.92fr)_minmax(280px,0.58fr)] lg:items-end lg:pt-40">
        <div className="max-w-4xl">
          <p className="section-kicker hero-enter">{eyebrow}</p>
          <h1 className="hero-enter-delay mt-6 max-w-4xl text-4xl leading-[0.96] text-white md:text-6xl lg:text-[4.9rem]">
            {title}
          </h1>
          <p className="hero-enter-late section-copy mt-6 max-w-2xl text-base leading-8 md:text-lg">
            {description}
          </p>
        </div>

        <div className="hero-enter-late hidden self-end rounded-[30px] p-6 md:block md:p-8 panel-plane">
          <div className="space-y-5">
            {items.map((item) => (
              <div
                key={item.label}
                className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-7 text-cloud/84">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
