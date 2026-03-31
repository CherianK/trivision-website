import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home-hero";
import {
  company,
  featuredProjects,
  homeCapabilityNarratives,
  homeCapabilityStory,
  homeContactPanel,
  homeEditorialIntro,
  homeEditorialProofs,
  homeExperienceIntro,
  homeOperationsIntro,
  homeOperationsMatrix,
  homeSectorIntro,
  profileCredentials,
  sectorLines,
} from "@/data/site";

const proofOffsets = ["md:mt-0", "md:mt-12", "md:mt-24"];
const narrativeOffsets = ["md:ml-0", "md:ml-12", "md:ml-24"];
const operationTones = [
  "bg-[#0c131a]",
  "bg-[#101922]",
  "bg-[#0d151c]",
  "bg-[#1a2530]",
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="editorial-light">
        <div className="site-frame grid gap-12 py-24 md:py-28 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="max-w-xl">
            <p className="section-kicker">{homeEditorialIntro.eyebrow}</p>
            <h2 className="mt-4 text-4xl leading-[0.96] text-[#101820] md:text-6xl">
              {homeEditorialIntro.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-[#233344]/78 md:text-lg">
              {homeEditorialIntro.description}
            </p>
            <p className="mt-8 max-w-md border-t border-[#101820]/14 pt-5 text-sm leading-7 text-[#233344]/68">
              {homeEditorialIntro.note}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 md:items-start">
            {homeEditorialProofs.map((item, index) => (
              <article
                key={item.title}
                className={`editorial-proof ${proofOffsets[index]}`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
                  {item.label}
                </p>
                <h3 className="mt-4 text-2xl leading-tight text-[#101820]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#233344]/74">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#05090e]">
        <div className="site-frame grid gap-14 py-24 md:py-32 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="image-plane min-h-[560px] rounded-[38px]">
              <Image
                src="/media/Picture 10.png"
                alt="Electrical room and panel installation environment"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-center"
              />
              <div className="relative z-[2] flex min-h-[560px] flex-col justify-end p-7 md:p-10">
                <p className="section-kicker">{homeCapabilityStory.eyebrow}</p>
                <p className="mt-4 max-w-sm text-3xl leading-tight text-white md:text-4xl">
                  {homeCapabilityStory.imageTitle}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:pt-8">
            <p className="section-kicker">{homeCapabilityStory.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-4xl leading-[0.98] text-white md:text-6xl">
              {homeCapabilityStory.title}
            </h2>
            <p className="section-copy mt-5 max-w-2xl text-base leading-8 md:text-lg">
              {homeCapabilityStory.description}
            </p>

            <div className="mt-14 space-y-9 md:space-y-10">
              {homeCapabilityNarratives.map((item, index) => (
                <article
                  key={item.id}
                  className={`max-w-[38rem] border-l border-white/12 pl-5 transition duration-300 hover:translate-x-2 hover:border-stone/50 ${narrativeOffsets[index]}`}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                    {item.id}
                  </p>
                  <h3 className="mt-3 text-3xl leading-tight text-white md:text-[2.2rem]">
                    {item.title}
                  </h3>
                  <p className="section-copy mt-4 text-sm leading-8 md:text-base">
                    {item.description}
                  </p>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-cloud/54 md:text-xs">
                    {item.support}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-stone/50 hover:text-stone"
              >
                View Full Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#15212b] text-white">
        <div className="site-frame grid gap-12 py-24 md:py-28 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="section-kicker">{homeOperationsIntro.eyebrow}</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-[0.98] text-white md:text-5xl">
              {homeOperationsIntro.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-cloud/72 md:text-lg">
              {homeOperationsIntro.description}
            </p>

            <div className="soft-panel relative mt-10 overflow-hidden rounded-[30px] border border-white/10 p-6 md:min-h-[360px] md:p-8">
              <div className="absolute inset-0">
                <Image
                  src="/media/Picture 15.png"
                  alt="Ground preparation and civil support work for electrical installation"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[rgba(15,24,32,0.58)]" />
              </div>
              <div className="relative z-[2] max-w-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Working Logic
                </p>
                <p className="mt-4 text-lg leading-8 text-cloud/90">
                  {homeOperationsIntro.note}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-px bg-white/10 md:grid-cols-2">
            {homeOperationsMatrix.map((item, index) => (
              <article
                key={item.step}
                className={`ops-cell min-h-[220px] p-6 md:p-8 ${operationTones[index]}`}
              >
                <p className="text-5xl leading-none text-white/22">{item.step}</p>
                <h3 className="mt-8 text-2xl leading-tight text-white md:text-[2rem]">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-8 text-cloud/74 md:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#06090e]">
        <div className="site-frame py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="section-kicker">{homeExperienceIntro.eyebrow}</p>
            <h2 className="mt-4 text-4xl leading-[0.98] text-white md:text-6xl">
              {homeExperienceIntro.title}
            </h2>
            <p className="section-copy mt-5 max-w-2xl text-base leading-8 md:text-lg">
              {homeExperienceIntro.description}
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-[38px] border border-white/10">
            <div className="relative min-h-[640px]">
              <Image
                src="/media/Vertiv-ER.webp"
                alt="Critical electrical room inspection and coordination environment"
                fill
                sizes="100vw"
                className="object-cover object-[52%_center]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,11,0.14)_0%,rgba(4,7,11,0.22)_30%,rgba(4,7,11,0.82)_100%)]" />

              <div className="relative z-[2] grid min-h-[640px] lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
                <div className="flex min-h-[320px] flex-col justify-end p-7 md:p-10 lg:p-12">
                  <p className="section-kicker">Featured Environment</p>
                  <h3 className="mt-4 max-w-2xl text-4xl leading-tight text-white md:text-5xl">
                    {homeExperienceIntro.featureTitle}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-8 text-cloud/78 md:text-lg">
                    {homeExperienceIntro.featureMeta}
                  </p>
                </div>

                <div className="bg-[rgba(11,17,24,0.82)] p-7 md:p-10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                    Selected Contexts
                  </p>
                  <div className="mt-6 space-y-6">
                    {featuredProjects.slice(0, 3).map((item) => (
                      <article key={item.title} className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                          {item.client}
                        </p>
                        <h4 className="mt-3 text-2xl leading-tight text-white">
                          {item.title}
                        </h4>
                        <p className="mt-3 text-sm leading-7 text-cloud/72">
                          {item.description}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/projects"
                      className="inline-flex items-center rounded-full border border-stone/40 bg-stone px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-[#d0af7b]"
                    >
                      Review Project References
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-rule bg-[#070b10]">
        <div className="site-frame grid gap-12 py-24 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-kicker">{homeSectorIntro.eyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-4xl leading-[0.98] text-white md:text-5xl">
              {homeSectorIntro.title}
            </h2>
            <p className="section-copy mt-5 max-w-2xl text-base leading-8 md:text-lg">
              {homeSectorIntro.description}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {sectorLines.map((sector) => (
                <article key={sector.title} className="border-t border-white/10 pt-5">
                  <h3 className="text-2xl text-white">{sector.title}</h3>
                  <p className="section-copy mt-3 text-sm leading-8">
                    {sector.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="image-plane mt-10 min-h-[300px] rounded-[30px] md:min-h-[360px] lg:max-w-[34rem]">
              <Image
                src="/media/Picture 8.png"
                alt="Ground drilling and site preparation beside a project facility"
                fill
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="object-cover object-center"
              />
              <div className="relative z-[2] flex min-h-[300px] flex-col justify-end p-6 md:min-h-[360px] md:p-8">
                <p className="section-kicker">On Site</p>
                <p className="mt-4 max-w-sm text-2xl leading-tight text-white md:text-[2rem]">
                  Installation quality comes from supervised field work, not paperwork alone.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[34px] bg-[#e4d9c7] px-6 py-8 text-[#101820] shadow-panel md:px-10 md:py-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
              {homeContactPanel.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl text-4xl leading-[0.98] text-[#101820] md:text-5xl">
              {homeContactPanel.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#233344]/76">
              {homeContactPanel.description}
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#101820]/12 pt-6 md:grid-cols-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
                  Email
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-3 block text-lg text-[#101820] transition hover:text-[#8d6c3f]"
                >
                  {company.email}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
                  Phone
                </p>
                <a
                  href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                  className="mt-3 block text-lg text-[#101820] transition hover:text-[#8d6c3f]"
                >
                  {company.phonePrimary}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
                  Website
                </p>
                <a
                  href={company.websiteUrl}
                  className="mt-3 block text-lg text-[#101820] transition hover:text-[#8d6c3f]"
                >
                  {company.website}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
                  Base
                </p>
                <p className="mt-3 text-lg text-[#101820]">{company.location}</p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#101820]/12 pt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8d6c3f]">
                Profile Credentials
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {profileCredentials.map((item) => (
                  <span
                    key={item.title}
                    className="inline-flex rounded-full border border-[#101820]/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#101820]/72"
                  >
                    {item.title}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#101820]/14 bg-[#101820] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#18222c]"
              >
                {homeContactPanel.primaryCta}
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-[#101820]/14 px-6 py-3 text-sm font-semibold text-[#101820] transition hover:border-[#8d6c3f] hover:text-[#8d6c3f]"
              >
                {homeContactPanel.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
