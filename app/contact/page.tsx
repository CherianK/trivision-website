import Image from "next/image";
import { company, contactPage } from "@/data/site";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#04070b]">
        <Image
          src="/media/ER-room.jpg"
          alt="Electrical room and switchgear installation environment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-26"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(198,160,102,0.16),transparent_22%),linear-gradient(90deg,rgba(4,7,11,0.94)_0%,rgba(4,7,11,0.78)_46%,rgba(4,7,11,0.52)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,11,0.72)_0%,rgba(4,7,11,0.32)_36%,rgba(4,7,11,0.88)_100%)]" />

        <div className="site-frame relative py-28 md:py-36 lg:py-40">
          <div className="max-w-4xl">
            <p className="section-kicker hero-enter">{contactPage.hero.eyebrow}</p>
            <h1 className="hero-enter-delay mt-6 max-w-3xl text-4xl leading-[0.95] text-white [text-shadow:0_10px_30px_rgba(0,0,0,0.4)] md:text-6xl lg:text-[4.4rem]">
              {contactPage.hero.title}
            </h1>
            <p className="hero-enter-late section-copy mt-6 max-w-2xl text-base leading-8 md:text-lg">
              {contactPage.hero.description}
            </p>

            <div className="hero-enter-late mt-9 flex flex-col gap-4 sm:flex-row">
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
                Call Us
              </a>
            </div>
          </div>

          <div className="hero-enter-late mt-12 max-w-5xl rounded-[28px] border border-white/12 bg-[#0a1117]/78 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.28)] backdrop-blur md:p-8">
            <div className="grid gap-4 md:grid-cols-[180px_minmax(0,1fr)] md:items-start">
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                {contactPage.hero.scopeLabel}
              </p>
              <p className="max-w-4xl text-lg leading-8 text-cloud/84 md:text-[1.35rem] md:leading-9">
                {contactPage.hero.scope}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-frame grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-8">
            <div className="max-w-xl">
              <p className="section-kicker">Why Clients Reach Out</p>
              <h2 className="mt-5 text-4xl leading-[0.98] text-white md:text-5xl">
                Early contact helps clarify scope, timing, and delivery requirements.
              </h2>
              <p className="section-copy mt-6 text-base leading-8 md:text-lg">
                Contact Tri Vision when the requirement involves tender review, prequalification, live electrical works, or authority-linked coordination.
              </p>
            </div>

            <div className="line-list border-y border-white/10">
              <article className="px-0 py-6 md:px-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Commercial Value
                </p>
                <p className="section-copy mt-3 max-w-xl text-sm leading-8 md:text-base">
                  Useful for vendor registration, prequalification, tender clarifications, and early package review.
                </p>
              </article>
              <article className="px-0 py-6 md:px-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Technical Relevance
                </p>
                <p className="section-copy mt-3 max-w-xl text-sm leading-8 md:text-base">
                  Relevant to power upgrades, ATS and generator packages, electrical rooms, MEP works, and related installation scope.
                </p>
              </article>
              <article className="px-0 py-6 md:px-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                  Delivery Context
                </p>
                <p className="section-copy mt-3 max-w-xl text-sm leading-8 md:text-base">
                  The team works across commercial, industrial, institutional, utility, and government environments in the UAE.
                </p>
              </article>
            </div>

            <div className="image-plane min-h-[320px] rounded-[32px]">
              <Image
                src="/media/Work-site.png"
                alt="Electrical infrastructure work in progress on site"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="panel-plane relative overflow-hidden rounded-[34px] p-6 md:p-8 lg:p-10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-stone/60 to-transparent" />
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
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
