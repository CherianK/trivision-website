import Image from "next/image";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <div
      className={`relative overflow-visible rounded-[16px] border border-white/10 bg-white/[0.02] shadow-[0_10px_26px_rgba(0,0,0,0.22)] ${className}`.trim()}
    >
      <div className="pointer-events-none absolute inset-[-18%] rounded-[24px] bg-[radial-gradient(circle,rgba(6,101,160,0.42)_0%,rgba(6,101,160,0.22)_28%,rgba(6,101,160,0.1)_48%,transparent_72%)] blur-[10px] opacity-90" />
      <Image
        src="/media/Trivision%20Logo-BG%20removed.png"
        alt="Tri Vision logo"
        fill
        sizes="56px"
        className="object-contain p-[7%] [filter:drop-shadow(0_0_16px_rgba(6,101,160,0.34))_drop-shadow(0_4px_12px_rgba(0,0,0,0.2))]"
      />
    </div>
  );
}
