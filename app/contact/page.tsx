import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import {
  company,
  contactPage,
  contactTracks,
  engagementChecklist,
} from "@/data/site";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPage.hero.eyebrow}
        title={contactPage.hero.title}
        description={contactPage.hero.description}
        mediaSrc="/media/Genset.jpg"
        mediaAlt="Generator installation beside a completed building"
        mediaClassName="object-cover object-[12%_68%] opacity-28 md:object-[18%_58%] lg:object-[16%_56%]"
        overlayClassName="bg-[radial-gradient(circle_at_16%_18%,rgba(198,160,102,0.14),transparent_24%),linear-gradient(90deg,rgba(4,7,11,0.92)_0%,rgba(4,7,11,0.78)_42%,rgba(4,7,11,0.34)_100%)]"
        items={contactPage.hero.items}
      />

      <section className="page-section">
        <div className="site-frame grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow={contactPage.tracks.eyebrow}
              title={contactPage.tracks.title}
              description={contactPage.tracks.description}
            />
            <div className="line-list mt-10 border-y border-white/10">
              {contactTracks.map((item) => (
                <article key={item.title} className="px-0 py-6 md:px-4">
                  <h2 className="text-2xl text-white md:text-[2rem]">{item.title}</h2>
                  <p className="section-copy mt-3 max-w-xl text-sm leading-8 md:text-base">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel-plane rounded-[32px] p-6 md:p-8 lg:p-10">
            <p className="section-kicker">{contactPage.direct.eyebrow}</p>
            <h2 className="mt-5 max-w-xl text-4xl leading-[0.98] text-white md:text-5xl">
              {contactPage.direct.title}
            </h2>
            <p className="section-copy mt-5 max-w-2xl text-base leading-8 md:text-lg">
              {contactPage.direct.description}
            </p>

            <div className="mt-8 grid gap-px bg-white/10 md:grid-cols-2">
              <div className="bg-[#0b1218] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Email
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-3 block text-lg text-white transition hover:text-stone"
                >
                  {company.email}
                </a>
              </div>
              <div className="bg-[#0b1218] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Alternate Email
                </p>
                <a
                  href={`mailto:${company.alternateEmail}`}
                  className="mt-3 block text-lg text-white transition hover:text-stone"
                >
                  {company.alternateEmail}
                </a>
              </div>
              <div className="bg-[#0b1218] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Office Phone
                </p>
                <a
                  href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                  className="mt-3 block text-lg text-white transition hover:text-stone"
                >
                  {company.phonePrimary}
                </a>
              </div>
              <div className="bg-[#0b1218] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Mobile
                </p>
                <a
                  href={`tel:${company.phoneSecondary.replace(/\s+/g, "")}`}
                  className="mt-3 block text-lg text-white transition hover:text-stone"
                >
                  {company.phoneSecondary}
                </a>
              </div>
              <div className="bg-[#0b1218] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Website
                </p>
                <a
                  href={company.websiteUrl}
                  className="mt-3 block text-lg text-white transition hover:text-stone"
                >
                  {company.website}
                </a>
              </div>
              <div className="bg-[#0b1218] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Base
                </p>
                <p className="mt-3 text-lg text-white">{company.location}</p>
              </div>
              <div className="bg-[#0b1218] p-5 md:col-span-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  P.O. Box
                </p>
                <p className="mt-3 text-lg text-white">{company.poBox}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center justify-center rounded-full border border-stone/40 bg-stone px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-[#d0af7b]"
              >
                Email Tri Vision
              </a>
              <a
                href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-stone/50 hover:text-stone"
              >
                Call Office
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-rule bg-[#091018]">
        <div className="site-frame py-20 md:py-28">
          <SectionHeading
            eyebrow={contactPage.checklist.eyebrow}
            title={contactPage.checklist.title}
            description={contactPage.checklist.description}
          />

          <div className="line-list mt-10 border-y border-white/10">
            {engagementChecklist.map((item, index) => (
              <article
                key={item}
                className="grid gap-5 px-0 py-7 md:grid-cols-[96px_minmax(0,1fr)] md:px-4"
              >
                <p className="text-3xl text-white/24">0{index + 1}</p>
                <p className="max-w-3xl text-lg leading-8 text-cloud/84">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
