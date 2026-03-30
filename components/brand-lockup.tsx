import { company } from "@/data/site";

type BrandLockupProps = {
  tone?: "light" | "dark";
  size?: "compact" | "footer";
  className?: string;
};

export function BrandLockup({
  tone = "light",
  size = "compact",
  className = "",
}: BrandLockupProps) {
  const brandClass =
    size === "footer"
      ? "text-[clamp(1.45rem,3vw,2.4rem)] tracking-[0.22em]"
      : "text-sm tracking-[0.24em] sm:text-base";

  const descriptorClass =
    size === "footer"
      ? "mt-2 text-[10px] tracking-[0.34em]"
      : "mt-1 text-[9px] tracking-[0.3em] sm:text-[10px] sm:tracking-[0.34em]";

  const brandTone = tone === "dark" ? "text-midnight" : "text-white";
  const descriptorTone = tone === "dark" ? "text-midnight/62" : "text-cloud/62";

  return (
    <div className={`min-w-0 ${className}`.trim()}>
      <p
        className={`truncate font-semibold uppercase leading-none ${brandClass} ${brandTone}`}
      >
        {company.name}
      </p>
      <p
        className={`truncate font-semibold uppercase leading-none ${descriptorClass} ${descriptorTone}`}
      >
        Engineering &amp; Construction LLC
      </p>
    </div>
  );
}
