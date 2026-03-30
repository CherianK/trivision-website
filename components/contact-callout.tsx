import Link from "next/link";
import { company } from "@/data/site";

type ContactCalloutProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ContactCallout({
  eyebrow,
  title,
  description,
}: ContactCalloutProps) {
  return (
    <section className="page-section section-rule">
      <div className="site-frame">
        <div className="panel-plane relative overflow-hidden rounded-[34px] px-6 py-8 md:px-10 md:py-12 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(198,160,102,0.16),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_52%)]" />
          <div className="relative">
            <p className="section-kicker">{eyebrow}</p>
            <h2 className="mt-5 max-w-xl text-4xl leading-[0.98] text-white md:text-5xl">
              {title}
            </h2>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <p className="section-copy max-w-2xl text-base leading-8 md:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-4 md:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-stone/40 bg-stone px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-[#d0af7b]"
              >
                Contact Tri Vision
              </Link>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-stone/50 hover:text-stone"
              >
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
