"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/verhaal", label: "Verhaal" },
  { href: "/locatie", label: "Locatie" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/92 backdrop-blur-md border-b border-line py-2.5"
            : "bg-cream/70 backdrop-blur-sm py-4"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center justify-between gap-4">
          <Logo />

          <LayoutGroup id="cig-nav">
            <nav className="hidden lg:flex items-center gap-1">
              {LINKS.map((l) => {
                const active =
                  l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`relative caps-sm px-4 py-2 rounded-full transition-colors ${
                      active ? "text-cream" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cig-pill"
                        className="absolute inset-0 bg-rood rounded-full"
                        transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{l.label}</span>
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          <div className="flex items-center gap-3">
            <Link
              href="/menu"
              className="caps bg-rood hover:bg-rood-deep text-cream px-5 py-2.5 rounded-full transition-colors hidden sm:inline-flex items-center gap-2"
            >
              Bestel online
              <span aria-hidden>→</span>
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden flex flex-col gap-[5px] p-2.5 border border-ink/15 rounded-full"
            >
              <span className={`block h-[2px] w-5 bg-ink transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] w-5 bg-ink transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-rood-deep text-cream lg:hidden flex flex-col items-center justify-center gap-7"
          >
            {LINKS.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.04 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display text-6xl hover:text-saffraan transition"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + LINKS.length * 0.04 }}
            >
              <Link
                href="/menu"
                onClick={() => setOpen(false)}
                className="caps bg-saffraan text-rood-deep px-7 py-3.5 rounded-full"
              >
                Bestel online →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
