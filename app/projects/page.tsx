import Image from "next/image";
import { ContactCallout } from "@/components/contact-callout";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import {
  featuredProjects,
  projectConditions,
  projectsPage,
} from "@/data/site";

export const metadata = {
  title: "Projects / Experience",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow={projectsPage.hero.eyebrow}
        title={projectsPage.hero.title}
        description={projectsPage.hero.description}
        mediaSrc="/media/Picture 7.png"
        mediaAlt="Installed generator enclosure at a project site"
        mediaClassName="object-cover object-center opacity-34"
        items={projectsPage.hero.items}
      />

      <section className="page-section">
        <div className="site-frame grid gap-16 lg:grid-cols-[0.76fr_1.24fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={projectsPage.references.eyebrow}
              title={projectsPage.references.title}
              description={projectsPage.references.description}
            />
          </div>

          <div className="line-list border-y border-white/10">
            {featuredProjects.map((project) => (
              <article key={project.title} className="line-row px-0 py-7 md:px-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone">
                  {project.client}
                </p>
                <h2 className="mt-3 text-3xl text-white md:text-[2rem]">{project.title}</h2>
                <p className="section-copy mt-4 max-w-2xl text-sm leading-8 md:text-base">
                  {project.description}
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
              src="/media/Picture 12.png"
              alt="Night generator deployment in an active environment"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover object-center"
            />
            <div className="relative z-[2] flex min-h-[430px] flex-col justify-end p-7 md:p-10">
              <p className="section-kicker">{projectsPage.conditions.imageEyebrow}</p>
              <p className="mt-4 max-w-sm text-3xl leading-tight text-white md:text-4xl">
                {projectsPage.conditions.imageTitle}
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={projectsPage.conditions.eyebrow}
              title={projectsPage.conditions.title}
              description={projectsPage.conditions.description}
            />

            <div className="grid gap-10 pt-10 md:grid-cols-3">
              {projectConditions.map((item) => (
                <article key={item.title} className="border-t border-white/10 pt-5">
                  <h3 className="text-2xl text-white">{item.title}</h3>
                  <p className="section-copy mt-4 text-sm leading-8">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCallout
        eyebrow={projectsPage.callout.eyebrow}
        title={projectsPage.callout.title}
        description={projectsPage.callout.description}
      />
    </>
  );
}
