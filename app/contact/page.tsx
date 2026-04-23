"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", email: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTimeout(() => setSent(true), 400);
  }

  return (
    <>
      <section className="pt-24 md:pt-28 pb-12 px-6 md:px-10 max-w-[1500px] mx-auto">
        <div className="script text-terracotta text-3xl md:text-4xl leading-none">
          contact
        </div>
        <h1 className="italic-bold text-koffie text-[clamp(3rem,9vw,8rem)] leading-[0.95] mt-2">
          Kom <span className="text-terracotta">langs.</span>
        </h1>
      </section>

      <section className="px-6 md:px-10 max-w-[1500px] mx-auto pb-24 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-10">
          <div>
            <div className="caps-sm text-koffie-soft mb-2">Adres</div>
            <div className="italic-bold text-koffie text-3xl md:text-4xl leading-[0.95]">
              Kamp 5
              <br />
              3811 AM Amersfoort
            </div>
          </div>

          <div>
            <div className="caps-sm text-koffie-soft mb-2">Openingstijden</div>
            <ul className="space-y-1.5">
              {[
                ["Ma – Vr", "11:00 – 20:00"],
                ["Bezorging", "17:00 – 20:30"],
                ["Za & Zo", "Gesloten"],
              ].map(([d, h]) => (
                <li
                  key={d}
                  className="flex justify-between border-b border-koffie/10 py-2"
                >
                  <span>{d}</span>
                  <span className="caps-sm text-koffie-soft">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Link
              href="/menu"
              className="caps-sm bg-terracotta hover:bg-terracotta-deep text-creme px-7 py-3.5 rounded-full transition inline-block"
            >
              Direct bestellen →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 bg-ivoor rounded-sm p-8 md:p-12">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-10 text-center"
              >
                <div className="script text-terracotta text-4xl">bedankt!</div>
                <h3 className="italic-bold text-koffie text-3xl mt-3">
                  We horen u.
                </h3>
                <p className="mt-5 text-koffie-soft max-w-md mx-auto">
                  Uw bericht is bij ons. Reactie volgt binnen één werkdag.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} className="space-y-5">
                <div className="script text-terracotta text-3xl">schrijf ons</div>
                <h2 className="italic-bold text-koffie text-3xl md:text-4xl leading-tight">
                  Vraag, opmerking of idee?
                </h2>
                <div className="grid md:grid-cols-2 gap-4 pt-3">
                  <div>
                    <label className="caps-sm text-koffie-soft mb-2 block">
                      Naam *
                    </label>
                    <input
                      required
                      value={f.name}
                      onChange={(e) => setF((s) => ({ ...s, name: e.target.value }))}
                      className="w-full bg-creme border border-koffie/20 rounded-sm px-4 py-3 focus:border-koffie focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="caps-sm text-koffie-soft mb-2 block">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={f.email}
                      onChange={(e) => setF((s) => ({ ...s, email: e.target.value }))}
                      className="w-full bg-creme border border-koffie/20 rounded-sm px-4 py-3 focus:border-koffie focus:outline-none transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="caps-sm text-koffie-soft mb-2 block">
                    Bericht *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={f.message}
                    onChange={(e) => setF((s) => ({ ...s, message: e.target.value }))}
                    className="w-full bg-creme border border-koffie/20 rounded-sm px-4 py-3 focus:border-koffie focus:outline-none transition"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full md:w-auto caps-sm bg-terracotta hover:bg-terracotta-deep text-creme px-8 py-4 rounded-full transition"
                >
                  Verstuur →
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
