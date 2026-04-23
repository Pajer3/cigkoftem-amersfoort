"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

const PACKAGES = [
  {
    title: "Lunchbezorging",
    lead: "Kantoor-lunches",
    price: "vanaf € 8,50 / persoon",
    body: "Wekelijks wisselend menu met vegan + vlees opties. Op de fiets afgeleverd, netjes verpakt per persoon.",
  },
  {
    title: "Vergaderlunch",
    lead: "Broodjes + bowls",
    price: "vanaf € 9,50 / persoon",
    body: "Mix van warm en koud. Inclusief servet, bestek, drinken naar keuze. Minimaal 5 personen.",
  },
  {
    title: "Evenementen",
    lead: "Recepties & feesten",
    price: "op offerte",
    body: "Kleinschalige catering voor bruiloften, openingen, teamborrels. We schakelen snel — soms nog dezelfde dag.",
  },
];

export default function Zakelijk() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    company: "",
    contact: "",
    email: "",
    people: "",
    date: "",
    message: "",
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTimeout(() => setSent(true), 400);
  }

  return (
    <>
      <section className="pt-24 md:pt-28 pb-8 px-6 md:px-10 max-w-[1500px] mx-auto">
        <div className="script text-terracotta text-3xl md:text-4xl leading-none">
          zakelijk
        </div>
        <h1 className="italic-bold text-koffie text-[clamp(3rem,9vw,8rem)] leading-[0.95] mt-2 max-w-5xl">
          Voor kantoren,
          <br />
          <span className="text-terracotta">vergaderingen &amp; events.</span>
        </h1>
        <p className="mt-6 text-koffie-soft text-lg max-w-2xl leading-relaxed">
          Wij verzorgen lunches op locatie in Amersfoort en omstreken.
          Flexibel, vers, en dezelfde dag beschikbaar als we het kunnen
          plannen.
        </p>
      </section>

      <section className="max-w-[1500px] mx-auto px-6 md:px-10 pb-20 grid md:grid-cols-3 gap-6">
        {PACKAGES.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="bg-ivoor p-8 md:p-10 rounded-sm flex flex-col"
          >
            <div className="caps-sm text-koffie-soft">
              {String(i + 1).padStart(2, "0")} · {p.lead}
            </div>
            <h3 className="italic-bold text-koffie text-3xl md:text-4xl leading-[0.95] mt-4">
              {p.title}
            </h3>
            <div className="italic-bold text-terracotta text-xl mt-3">
              {p.price}
            </div>
            <p className="mt-5 text-koffie-soft leading-relaxed">{p.body}</p>
          </motion.div>
        ))}
      </section>

      <section className="bg-roze-soft py-20 md:py-28">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 md:gap-16">
          <div className="lg:col-span-5">
            <div className="script text-terracotta text-3xl md:text-4xl">
              vraag offerte
            </div>
            <h2 className="italic-bold text-koffie text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] mt-2">
              Laat ons mee
              <br />
              <span className="text-terracotta">denken.</span>
            </h2>
            <p className="mt-6 text-koffie-soft text-lg leading-relaxed max-w-md">
              Vul hieronder in wat u van plan bent. Wij reageren binnen één
              werkdag met een voorstel op maat.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
              <div>
                <div className="italic-bold text-terracotta text-3xl">30 min</div>
                <div className="caps-sm text-koffie-soft mt-2">Bezorgtijd</div>
              </div>
              <div>
                <div className="italic-bold text-terracotta text-3xl">5+</div>
                <div className="caps-sm text-koffie-soft mt-2">Min. bestelling</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-creme p-8 md:p-12 rounded-sm">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-10 text-center"
                >
                  <div className="script text-terracotta text-4xl">ontvangen!</div>
                  <h3 className="italic-bold text-koffie text-3xl md:text-4xl mt-3">
                    Bedankt, we bellen u snel.
                  </h3>
                  <p className="mt-4 text-koffie-soft max-w-md mx-auto">
                    Uw verzoek staat bij ons. We reageren binnen één werkdag met
                    een voorstel op maat.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <ZField label="Bedrijf" required value={form.company} onChange={(v) => setForm((s) => ({ ...s, company: v }))} />
                    <ZField label="Contactpersoon" required value={form.contact} onChange={(v) => setForm((s) => ({ ...s, contact: v }))} />
                    <ZField label="E-mail" type="email" required value={form.email} onChange={(v) => setForm((s) => ({ ...s, email: v }))} />
                    <ZField label="Aantal personen" type="number" required value={form.people} onChange={(v) => setForm((s) => ({ ...s, people: v }))} />
                  </div>
                  <ZField label="Gewenste datum" type="date" value={form.date} onChange={(v) => setForm((s) => ({ ...s, date: v }))} />
                  <div>
                    <label className="caps-sm text-koffie-soft mb-2 block">Wensen</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                      className="w-full bg-ivoor border border-koffie/20 rounded-sm px-4 py-3 focus:border-koffie focus:outline-none transition"
                      placeholder="Vegan opties? Allergieën? Locatie?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full caps-sm bg-terracotta hover:bg-terracotta-deep text-creme py-4 rounded-full transition"
                  >
                    Verstuur aanvraag →
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="py-16 text-center px-6 md:px-10 max-w-[1500px] mx-auto">
        <p className="italic-bold text-koffie text-xl">
          Liever even bellen?
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex caps-sm border border-koffie text-koffie hover:bg-koffie hover:text-creme px-7 py-3.5 rounded-full transition"
        >
          Naar contact →
        </Link>
      </section>
    </>
  );
}

function ZField({
  label,
  value,
  onChange,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="caps-sm text-koffie-soft mb-2 block">
        {label}
        {required && <span className="text-terracotta"> *</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-ivoor border border-koffie/20 rounded-sm px-4 py-3 focus:border-koffie focus:outline-none transition"
      />
    </div>
  );
}
