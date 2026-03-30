import Image from "next/image";
import { ContactCallout } from "@/components/contact-callout";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import {
  clientBrands,
  clientsPage,
  sectorLines,
  selectedClients,
} from "@/data/site";

export const metadata = {
  title: "Clients / Sectors",
};

const brandRows = [clientBrands.slice(0, 7), clientBrands.slice(7)];

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow={clientsPage.hero.eyebrow}
        title={clientsPage.hero.title}
        description={clientsPage.hero.description}
        mediaSrc="/media/Vertiv-ER.webp"
        mediaAlt="Institutional electrical room and client walkthrough"
        mediaClassName="object-cover object-[58%_center] opacity-34"
        items={clientsPage.hero.items}
      />

      <section className="section-rule bg-[#05090e]">
        <div className="site-frame py-20 md:py-24">
          <div className="max-w-3xl">
            <p className="section-kicker">{clientsPage.marquee.eyebrow}</p>
            <h2 className="mt-5 text-4xl leading-[0.98] text-white md:text-5xl">
              {clientsPage.marquee.title}
            </h2>
            <p className="section-copy mt-6 max-w-2xl text-base leading-8 md:text-lg">
              {clientsPage.marquee.description}
            </p>
          </div>

          <div className="client-marquee-mask mt-12">
            {brandRows.map((row, rowIndex) => (
              <div key={rowIndex} className="client-marquee py-3">
                <div
                  className="client-marquee-track"
                  data-direction={rowIndex === 1 ? "reverse" : "forward"}
                >
                  {[...row, ...row].map((brand, index) => (
                    <article
                      key={`${brand.name}-${index}`}
                      className="flex min-h-[108px] min-w-[220px] items-center justify-center rounded-[28px] border border-white/10 bg-[#0d141b] px-8 py-6 md:min-w-[260px]"
                      aria-label={brand.name}
                    >
                      {"markSrc" in brand ? (
                        <span
                          className={`flex items-center justify-center rounded-[20px] px-5 py-4 ${
                            brand.surface === "light"
                              ? "bg-[#ece4d8]"
                              : "bg-transparent"
                          }`}
                        >
                          <Image
                            src={brand.markSrc}
                            alt={brand.name}
                            width={280}
                            height={110}
                            unoptimized={brand.markSrc.endsWith(".svg")}
                            className={`${brand.markClassName} ${
                              brand.name === "Yas Mall"
                                ? "invert brightness-[1.95]"
                                : ""
                            }`}
                          />
                        </span>
                      ) : (
                        <span
                          className={`font-semibold uppercase text-white ${brand.wordmarkClassName}`}
                        >
                          {brand.wordmark}
                        </span>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-frame grid gap-16 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={clientsPage.sectors.eyebrow}
              title={clientsPage.sectors.title}
              description={clientsPage.sectors.description}
            />
          </div>

          <div className="line-list border-y border-white/10">
            {sectorLines.map((sector) => (
              <article key={sector.title} className="line-row px-0 py-7 md:px-6">
                <h2 className="text-3xl text-white md:text-[2rem]">{sector.title}</h2>
                <p className="section-copy mt-4 max-w-2xl text-sm leading-8 md:text-base">
                  {sector.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-rule bg-[#091018]">
        <div className="site-frame py-20 md:py-28">
          <SectionHeading
            eyebrow={clientsPage.references.eyebrow}
            title={clientsPage.references.title}
            description={clientsPage.references.description}
          />

          <div className="grid gap-10 pt-10 md:grid-cols-2">
            {selectedClients.map((item) => (
              <article key={item.name} className="border-t border-white/10 pt-5">
                <h3 className="text-2xl text-white">{item.name}</h3>
                <p className="section-copy mt-4 text-sm leading-8">{item.context}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCallout
        eyebrow={clientsPage.callout.eyebrow}
        title={clientsPage.callout.title}
        description={clientsPage.callout.description}
      />
    </>
  );
}
