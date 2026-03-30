import Image from "next/image";
import Link from "next/link";
import { company, heroDossier, homeHero, homeHeroEvidence } from "@/data/site";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/media/Work-site.png"
        alt="Tri Vision electrical infrastructure work site"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[74%_center] md:object-[62%_center] lg:object-[58%_center]"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(198,160,102,0.18),transparent_20%),linear-gradient(90deg,rgba(4,7,11,0.97)_0%,rgba(4,7,11,0.84)_34%,rgba(4,7,11,0.48)_55%,rgba(4,7,11,0.14)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,11,0.24)_0%,rgba(4,7,11,0.28)_42%,rgba(4,7,11,0.88)_100%)]" />

      <div className="site-frame relative grid min-h-[100svh] gap-10 pb-8 pt-28 md:pb-12 md:pt-32 lg:grid-cols-[minmax(0,0.9fr)_minmax(260px,0.52fr)] lg:items-end lg:gap-12 lg:pb-14 lg:pt-36">
        <div className="max-w-4xl self-end">
          <p className="section-kicker hero-enter">{company.location}</p>
          <h1 className="hero-enter-delay mt-5 max-w-[8.2ch] text-[clamp(3.85rem,11vw,8.6rem)] leading-[0.9] tracking-[-0.045em] text-white sm:max-w-none">
            <span className="whitespace-nowrap">TRI VISION</span>
          </h1>
          <p className="hero-enter-delay mt-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-cloud/72 md:text-sm">
            Engineering & Construction LLC
          </p>
          <p className="hero-enter-late mt-8 max-w-2xl text-2xl leading-tight text-white md:text-[2.4rem]">
            {homeHero.title}
          </p>
          <p className="hero-enter-late section-copy mt-6 max-w-xl text-base leading-8 md:text-lg">
            {homeHero.description}
          </p>

          <div className="hero-enter-late mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-stone/40 bg-stone px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-[#d0af7b]"
            >
              {homeHero.primaryCta}
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-stone/50 hover:text-stone"
            >
              {homeHero.secondaryCta}
            </Link>
          </div>

          <div className="hero-enter-late mt-10 max-w-5xl border-y border-white/10 py-4">
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-cloud/66 md:gap-x-8">
              {homeHeroEvidence.map((item, index) => (
                <span key={item} className={index > 1 ? "hidden sm:inline" : ""}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-enter-late hidden self-end pb-4 lg:block">
          <div className="space-y-7 border-l border-white/12 pl-6">
            {heroDossier.map((item) => (
              <div key={item.label}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  {item.label}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-7 text-cloud/80">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
