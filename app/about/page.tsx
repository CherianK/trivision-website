import Image from "next/image";
import { ContactCallout } from "@/components/contact-callout";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { aboutDifferentiators, aboutPage, aboutPrinciples } from "@/data/site";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutPage.hero.eyebrow}
        title={aboutPage.hero.title}
        description={aboutPage.hero.description}
        mediaSrc="/media/Data-center-back.jpg"
        mediaAlt="Technical infrastructure environment"
        mediaClassName="object-cover object-[60%_center] opacity-34"
        items={aboutPage.hero.items}
      />

      <section className="page-section">
        <div className="site-frame grid gap-16 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={aboutPage.position.eyebrow}
              title={aboutPage.position.title}
              description={aboutPage.position.description}
            />
          </div>

          <div className="line-list border-y border-white/10">
            {aboutPrinciples.map((item) => (
              <article key={item.title} className="line-row px-0 py-8 md:px-6">
                <h2 className="text-3xl text-white md:text-[2.2rem]">{item.title}</h2>
                <p className="section-copy mt-4 max-w-2xl text-sm leading-8 md:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-rule bg-[#091018]">
        <div className="site-frame grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="image-plane min-h-[430px] rounded-[32px]">
            <Image
              src="/media/Picture 14.png"
              alt="Completed generator enclosure installation beside a commercial facility"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover object-center opacity-92"
            />
            <div className="relative z-[2] flex min-h-[430px] flex-col justify-end p-7 md:p-10">
              <p className="section-kicker">Operating Character</p>
              <p className="mt-4 max-w-sm text-3xl leading-tight text-white md:text-4xl">
                Built for formal review and dependable site delivery.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={aboutPage.credentials.eyebrow}
              title={aboutPage.credentials.title}
              description={aboutPage.credentials.description}
            />

            <div className="line-list mt-10 border-y border-white/10">
              {aboutDifferentiators.map((item) => (
                <article key={item.label} className="px-0 py-7 md:px-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                    {item.label}
                  </p>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-cloud/86">
                    {item.value}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCallout
        eyebrow={aboutPage.callout.eyebrow}
        title={aboutPage.callout.title}
        description={aboutPage.callout.description}
      />
    </>
  );
}
