"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./CartProvider";
import { PRODUCTS } from "@/lib/products";

export default function StickyCart() {
  const { items } = useCart();
  const total = items.reduce((n, i) => {
    const p = PRODUCTS.find((x) => x.slug === i.id);
    return n + (p ? p.price * i.qty : 0);
  }, 0);
  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.55 }}
          className="fixed bottom-4 inset-x-4 md:inset-x-auto md:right-8 md:bottom-8 z-40"
        >
          <Link
            href="/winkelmand"
            className="group flex items-center gap-4 bg-koffie hover:bg-terracotta transition-colors text-creme rounded-full shadow-2xl px-5 py-3 md:px-6 md:py-4"
          >
            <div className="bg-terracotta group-hover:bg-boter group-hover:text-koffie text-creme w-10 h-10 rounded-full flex items-center justify-center caps-sm transition-colors">
              {count}
            </div>
            <div className="flex-1 min-w-0">
              <div className="caps-sm text-boter text-[10px]">In uw mandje</div>
              <div className="italic-bold text-lg leading-tight">
                € {total.toFixed(2)}
              </div>
            </div>
            <div className="caps-sm flex items-center gap-2">
              Afrekenen
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
