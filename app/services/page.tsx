import Image from "next/image";
import { ContactCallout } from "@/components/contact-callout";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { deliverySteps, serviceLines, servicesPage } from "@/data/site";

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesPage.hero.eyebrow}
        title={servicesPage.hero.title}
        description={servicesPage.hero.description}
        mediaSrc="/media/LV-equip.webp"
        mediaAlt="Low-voltage electrical equipment and panel assembly"
        items={servicesPage.hero.items}
      />

      <section className="page-section">
        <div className="site-frame grid gap-16 lg:grid-cols-[0.74fr_1.26fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={servicesPage.lines.eyebrow}
              title={servicesPage.lines.title}
              description={servicesPage.lines.description}
            />
          </div>

          <div className="line-list border-y border-white/10">
            {serviceLines.map((service) => (
              <article
                key={service.id}
                className="line-row grid gap-5 px-0 py-8 md:grid-cols-[92px_minmax(0,1fr)_240px] md:px-6"
              >
                <p className="text-3xl text-white/28">{service.id}</p>
                <div>
                  <h2 className="text-3xl text-white md:text-[2.15rem]">{service.title}</h2>
                  <p className="section-copy mt-4 max-w-2xl text-sm leading-8 md:text-base">
                    {service.description}
                  </p>
                </div>
                <ul className="space-y-3 pt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-cloud/56 md:text-xs">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="signal-dot mt-1.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-rule bg-[#091018]">
        <div className="site-frame grid gap-16 py-20 md:py-28 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <div className="image-plane min-h-[470px] rounded-[32px]">
            <Image
              src="/media/cable-trench.jpg"
              alt="Cable trench and civil enabling works for electrical infrastructure"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-center opacity-92"
            />
            <div className="relative z-[2] flex min-h-[470px] flex-col justify-end p-7 md:p-10">
              <p className="section-kicker">{servicesPage.delivery.imageEyebrow}</p>
              <p className="mt-4 max-w-md text-3xl leading-tight text-white md:text-4xl">
                {servicesPage.delivery.imageTitle}
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={servicesPage.delivery.eyebrow}
              title={servicesPage.delivery.title}
              description={servicesPage.delivery.description}
            />

            <div className="line-list mt-10 border-y border-white/10">
              {deliverySteps.map((step) => (
                <article
                  key={step.step}
                  className="grid gap-5 px-0 py-8 md:grid-cols-[88px_minmax(0,1fr)] md:px-4"
                >
                  <p className="text-3xl text-white/24">{step.step}</p>
                  <div>
                    <h3 className="text-3xl text-white md:text-4xl">{step.title}</h3>
                    <p className="section-copy mt-4 max-w-2xl text-sm leading-8 md:text-base">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCallout
        eyebrow={servicesPage.callout.eyebrow}
        title={servicesPage.callout.title}
        description={servicesPage.callout.description}
      />
    </>
  );
}
