import Link from "next/link";

export const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5 text-ink">
    <span className="flex size-[42px] items-center justify-center rounded-[14px] bg-linear-135/srgb from-emerald to-emerald-light">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFC24A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6" />
      </svg>
    </span>
    <span className="flex items-baseline gap-1">
      <span className="font-serif text-[32px] leading-none italic">Dawat</span>
      <span className="text-lg font-extrabold tracking-tight">Co</span>
    </span>
  </Link>
);
