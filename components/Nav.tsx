"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "./CartProvider";

const LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/zakelijk", label: "Zakelijk" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  // Home has its own inline hero-header; skip the global nav there
  // (except a compact floating-cart that appears on scroll)
  const hideOnHome = pathname === "/";

  useEffect(() => {
    const on = () => {
      const threshold = hideOnHome ? window.innerHeight * 0.7 : 30;
      setScrolled(window.scrollY > threshold);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [hideOnHome]);

  // On home: only reveal nav after user scrolls past the hero
  const visible = !hideOnHome || scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-creme/92 backdrop-blur-md border-b border-koffie/10"
            : "bg-transparent"
        } ${visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}
      >
        <div className="max-w-[1500px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-baseline gap-1">
            <span className="script text-terracotta text-4xl md:text-5xl leading-none">
              wit lof
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-koffie">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="caps-sm hover:text-terracotta transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href="/menu"
              className="hidden sm:inline-flex caps-sm bg-terracotta hover:bg-terracotta-deep text-creme px-5 py-2.5 rounded-full transition-colors"
            >
              Bestel
            </Link>
            <Link
              href="/winkelmand"
              aria-label="Mandje"
              className="relative text-koffie p-2"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 6 H17 L15 16 H5 Z" strokeLinejoin="round" />
                <path d="M7 6 V4 a3 3 0 0 1 6 0 V6" strokeLinecap="round" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta text-creme w-5 h-5 rounded-full flex items-center justify-center text-[10px] leading-none">
                  {count}
                </span>
              )}
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden flex flex-col gap-[5px] p-2"
            >
              <span className={`block h-[2px] w-5 bg-koffie transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-5 bg-koffie transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] w-5 bg-koffie transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-creme md:hidden flex flex-col items-center justify-center gap-6"
          >
            {LINKS.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.05 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="italic-bold text-koffie text-5xl"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + LINKS.length * 0.05 }}
            >
              <Link
                href="/menu"
                onClick={() => setOpen(false)}
                className="caps-sm bg-terracotta text-creme px-7 py-3.5 rounded-full"
              >
                Bestel nu
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
