import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" width="32" height="32" className="text-rood">
        <circle cx="20" cy="20" r="18" fill="currentColor" />
        <path
          d="M14 13c-2 1.5-3 3.5-3 6 0 4 3 7 7 7 2 0 3.5-.5 5-1.5"
          stroke="#faf6ef"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="25" cy="15" r="1.6" fill="#faf6ef" />
      </svg>
      <span className="display text-[1.1rem] tracking-[-0.02em] leading-none">
        Çiğköftem
        <span className="block caps-sm text-ink-mute mt-0.5 tracking-[0.22em] text-[0.55rem]">
          Amersfoort
        </span>
      </span>
    </Link>
  );
}
