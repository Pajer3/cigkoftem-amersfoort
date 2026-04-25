const ITEMS = [
  "Vers gerold",
  "100% Plantaardig",
  "Authentiek Şanlıurfa",
  "Halal · Vegan · Lactosevrij",
  "Bezorgd in Amersfoort",
  "5★ — 31 reviews",
];

export default function Marquee() {
  const seq = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="bg-rood text-cream py-5 overflow-hidden border-y border-rood-deep/40">
      <div className="flex gap-12 marquee whitespace-nowrap">
        {seq.map((it, i) => (
          <span key={i} className="display text-2xl md:text-3xl flex items-center gap-12">
            {it}
            <svg width="18" height="18" viewBox="0 0 20 20" className="text-saffraan opacity-90">
              <path d="M10 1l2.5 5.5L18 8l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1.5z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
