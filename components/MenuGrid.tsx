"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function MenuGrid({
  initialCategory,
}: {
  initialCategory?: string;
}) {
  const [cat, setCat] = useState<string>(initialCategory || "all");
  const { items, add, remove } = useCart();

  const list = useMemo(() => {
    if (cat === "all") return PRODUCTS;
    const catObj = CATEGORIES.find((c) => c.slug === cat);
    return PRODUCTS.filter((p) => p.category === catObj?.name);
  }, [cat]);

  const qtyOf = (slug: string) =>
    items.find((i) => i.id === slug)?.qty ?? 0;

  return (
    <>
      <div className="sticky top-16 md:top-20 z-30 bg-creme/92 backdrop-blur-md border-b border-koffie/10">
        <LayoutGroup id="menu-tabs">
          <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-4 flex gap-1 md:gap-2 overflow-x-auto">
            <TabButton
              active={cat === "all"}
              onClick={() => setCat("all")}
              label={`Alles (${PRODUCTS.length})`}
            />
            {CATEGORIES.map((c) => (
              <TabButton
                key={c.slug}
                active={cat === c.slug}
                onClick={() => setCat(c.slug)}
                label={`${c.name} (${c.count})`}
              />
            ))}
          </div>
        </LayoutGroup>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-10 md:py-14">
        <LayoutGroup>
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {list.map((p) => {
                const qty = qtyOf(p.slug);
                return (
                  <motion.article
                    key={p.slug}
                    id={p.slug}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-ivoor rounded-sm overflow-hidden flex flex-col group"
                  >
                    <div className="relative aspect-[5/4] bg-roze-soft overflow-hidden">
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-[700ms] group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <div className="script text-terracotta text-5xl">wit lof</div>
                        </div>
                      )}
                      {qty > 0 && (
                        <div className="absolute top-3 right-3 bg-terracotta text-creme w-8 h-8 rounded-full flex items-center justify-center caps-sm">
                          {qty}
                        </div>
                      )}
                    </div>
                    <div className="p-5 md:p-6 flex-1 flex flex-col">
                      <div className="caps-sm text-koffie-soft">
                        {p.category}
                      </div>
                      <h3 className="italic-bold text-koffie text-xl md:text-2xl leading-tight mt-2">
                        {p.name}
                      </h3>
                      {p.desc && (
                        <p className="mt-2 text-koffie-soft text-sm leading-relaxed line-clamp-2">
                          {p.desc}
                        </p>
                      )}
                      <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                        <div className="italic-bold text-terracotta text-xl">
                          € {p.price.toFixed(2)}
                        </div>
                        {qty === 0 ? (
                          <button
                            onClick={() => add(p.slug)}
                            className="caps-sm bg-koffie hover:bg-terracotta text-creme px-4 py-2.5 rounded-full transition-colors"
                          >
                            + In mandje
                          </button>
                        ) : (
                          <div className="flex items-center border border-koffie rounded-full overflow-hidden">
                            <button
                              onClick={() => remove(p.slug)}
                              className="w-9 h-9 caps-sm text-koffie hover:bg-koffie hover:text-creme transition"
                              aria-label="Minder"
                            >
                              −
                            </button>
                            <span className="caps-sm w-8 text-center text-koffie">
                              {qty}
                            </span>
                            <button
                              onClick={() => add(p.slug)}
                              className="w-9 h-9 caps-sm text-koffie hover:bg-koffie hover:text-creme transition"
                              aria-label="Meer"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </>
  );
}

function TabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative shrink-0 caps-sm px-4 py-2.5 rounded-full transition-colors ${
        active ? "text-creme" : "text-koffie hover:text-terracotta"
      }`}
    >
      {active && (
        <motion.span
          layoutId="menu-pill"
          className="absolute inset-0 bg-terracotta rounded-full"
          transition={{ type: "spring", bounce: 0.18, duration: 0.55 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </button>
  );
}
