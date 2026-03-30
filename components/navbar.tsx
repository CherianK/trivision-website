"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { BrandLockup } from "@/components/brand-lockup";
import { company, navLinks } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="site-frame pt-4">
        <div className="panel-plane relative rounded-[26px]">
          <div className="flex min-h-20 items-center justify-between px-5 md:px-7">
            <Link href="/" className="flex items-center gap-3 text-white">
              <BrandMark className="h-12 w-12 md:h-14 md:w-14" />
              <BrandLockup className="pr-2" />
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => {
                const active = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xs font-semibold uppercase tracking-[0.24em] transition ${
                      active ? "text-white" : "text-cloud/58 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center rounded-full border border-stone/40 bg-stone px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-midnight transition hover:bg-[#d0af7b]"
              >
                Contact Tri Vision
              </a>
            </div>

            <button
              type="button"
              aria-expanded={open}
              aria-label="Toggle navigation"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-stone/50 hover:text-stone lg:hidden"
            >
              <span className="relative h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-px w-5 bg-current transition ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] h-px w-5 bg-current transition ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 h-px w-5 bg-current transition ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>

          {open ? (
            <div className="border-t border-white/10 px-5 pb-5 pt-4 lg:hidden">
              <nav className="flex flex-col">
                {navLinks.map((link) => {
                  const active = pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`border-b border-white/10 py-4 text-sm uppercase tracking-[0.22em] ${
                        active ? "text-white" : "text-cloud/70"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <a
                href={`mailto:${company.email}`}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-stone/40 bg-stone px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-midnight"
              >
                {company.email}
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
