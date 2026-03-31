import { BrandMark } from "@/components/brand-mark";
import { BrandLockup } from "@/components/brand-lockup";
import { company, navLinks } from "@/data/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="section-rule relative overflow-hidden bg-[#05080d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(198,160,102,0.1),transparent_24%),linear-gradient(180deg,transparent,rgba(255,255,255,0.02))]" />
      <div className="site-frame relative py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex items-center gap-4">
              <BrandMark className="h-16 w-16 md:h-[4.5rem] md:w-[4.5rem]" />
              <BrandLockup size="footer" />
            </div>
            <p className="section-copy mt-6 max-w-2xl text-base leading-8">
              {company.descriptor} across government, telecom, infrastructure,
              industrial, institutional, hospitality, and commercial
              environments in the UAE.
            </p>
            <div className="mt-8 flex flex-col gap-4 md:flex-row">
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

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                Navigation
              </p>
              <div className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <div key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm uppercase tracking-[0.18em] text-cloud/72 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                Base
              </p>
              <p className="section-copy mt-5 max-w-xs text-sm leading-7">
                {company.location}
                <br />
                {company.poBox}
              </p>
              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.32em] text-stone">
                Contact
              </p>
              <p className="section-copy mt-4 max-w-xs text-sm leading-7">
                {company.phonePrimary}
                <br />
                {company.phoneSecondary}
                <br />
                <a href={company.websiteUrl} className="transition hover:text-white">
                  {company.website}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.24em] text-cloud/42">
          Tri Vision Engineering & Construction LLC
        </div>
      </div>
    </footer>
  );
}
