"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/components/CartProvider";
import { PRODUCTS } from "@/lib/products";

type Step = "cart" | "details" | "done";

export default function Winkelmand() {
  const { items, add, remove, clear } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [method, setMethod] = useState<"bezorgen" | "afhalen">("bezorgen");
  const [fields, setFields] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const lines = useMemo(
    () =>
      items
        .map((i) => {
          const p = PRODUCTS.find((x) => x.slug === i.id);
          return p ? { ...p, qty: i.qty } : null;
        })
        .filter((x): x is NonNullable<typeof x> => !!x),
    [items],
  );

  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const delivery = method === "bezorgen" ? 2.5 : 0;
  const total = subtotal + delivery;
  const empty = lines.length === 0;

  function confirm(e: React.FormEvent) {
    e.preventDefault();
    setStep("done");
  }

  return (
    <>
      <section className="pt-24 md:pt-28 pb-8 px-6 md:px-10 max-w-[1500px] mx-auto">
        <div className="script text-terracotta text-3xl md:text-4xl leading-none">
          uw mandje
        </div>
        <h1 className="italic-bold text-koffie text-[clamp(3rem,9vw,8rem)] leading-[0.95] mt-2">
          Laten we bestellen.
        </h1>
      </section>

      {step === "done" ? (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 md:px-10 max-w-[1500px] mx-auto py-20 text-center"
        >
          <div className="script text-terracotta text-4xl">bedankt!</div>
          <h2 className="italic-bold text-koffie text-4xl md:text-6xl leading-[0.95] mt-3">
            Uw bestelling
            <br />
            <span className="text-terracotta">is ontvangen.</span>
          </h2>
          <p className="mt-6 text-koffie-soft max-w-md mx-auto leading-relaxed">
            Dit is een demo. In de echte webshop gaat u nu naar iDEAL en krijgt
            u binnen enkele minuten een bevestiging. {method === "bezorgen"
              ? "Onze bezorger is binnen 30 min bij u."
              : "Uw bestelling ligt klaar vanaf het aangegeven tijdstip."}
          </p>
          <button
            onClick={() => {
              clear();
              setStep("cart");
              setFields({ name: "", phone: "", address: "", note: "" });
            }}
            className="mt-10 caps-sm border border-koffie text-koffie hover:bg-koffie hover:text-creme transition px-7 py-3.5 rounded-full"
          >
            Sluit
          </button>
        </motion.section>
      ) : empty ? (
        <section className="px-6 md:px-10 max-w-[1500px] mx-auto py-20 text-center">
          <p className="italic-bold text-koffie text-2xl">Uw mandje is leeg.</p>
          <Link
            href="/menu"
            className="mt-8 inline-block caps-sm bg-terracotta hover:bg-terracotta-deep text-creme px-7 py-3.5 rounded-full transition"
          >
            Naar het menu →
          </Link>
        </section>
      ) : (
        <section className="px-6 md:px-10 max-w-[1500px] mx-auto pb-24 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            {step === "cart" ? (
              <>
                <div className="bg-ivoor p-4 md:p-6 rounded-sm">
                  <div className="caps-sm text-koffie-soft mb-3">
                    Hoe wilt u dit ontvangen?
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setMethod("bezorgen")}
                      className={`caps-sm py-4 rounded-sm transition ${
                        method === "bezorgen"
                          ? "bg-terracotta text-creme"
                          : "border border-koffie/30 text-koffie hover:border-koffie"
                      }`}
                    >
                      Bezorgen (€ 2,50)
                    </button>
                    <button
                      onClick={() => setMethod("afhalen")}
                      className={`caps-sm py-4 rounded-sm transition ${
                        method === "afhalen"
                          ? "bg-terracotta text-creme"
                          : "border border-koffie/30 text-koffie hover:border-koffie"
                      }`}
                    >
                      Afhalen (gratis)
                    </button>
                  </div>
                </div>

                <ul className="mt-8 border-t border-koffie/10">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.slug}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 py-5 border-b border-koffie/10"
                      >
                        <div className="relative w-20 h-20 md:w-28 md:h-28 bg-roze-soft rounded-sm overflow-hidden shrink-0">
                          {l.image && (
                            <Image
                              src={l.image}
                              alt=""
                              fill
                              sizes="112px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="caps-sm text-koffie-soft">{l.category}</div>
                            <div className="italic-bold text-koffie text-lg leading-snug mt-1">
                              {l.name}
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-koffie/30 rounded-full overflow-hidden">
                              <button onClick={() => remove(l.slug)} className="w-8 h-8 caps-sm hover:bg-koffie hover:text-creme transition">−</button>
                              <span className="caps-sm w-7 text-center">{l.qty}</span>
                              <button onClick={() => add(l.slug)} className="w-8 h-8 caps-sm hover:bg-koffie hover:text-creme transition">+</button>
                            </div>
                            <div className="italic-bold text-terracotta text-lg">
                              € {(l.price * l.qty).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <button
                  onClick={() => setStep("details")}
                  className="mt-8 w-full bg-terracotta hover:bg-terracotta-deep text-creme py-5 caps-sm rounded-full transition"
                >
                  Volgende stap — gegevens →
                </button>
              </>
            ) : (
              <form onSubmit={confirm} className="space-y-5">
                <div className="caps-sm text-koffie-soft mb-3">
                  Uw gegevens
                </div>
                <h2 className="italic-bold text-koffie text-3xl md:text-4xl leading-tight">
                  Bijna klaar.
                </h2>

                <div className="grid md:grid-cols-2 gap-4 pt-3">
                  <Field
                    label="Naam"
                    required
                    value={fields.name}
                    onChange={(v) => setFields((s) => ({ ...s, name: v }))}
                  />
                  <Field
                    label="Telefoon"
                    required
                    type="tel"
                    value={fields.phone}
                    onChange={(v) => setFields((s) => ({ ...s, phone: v }))}
                  />
                </div>

                {method === "bezorgen" && (
                  <Field
                    label="Bezorgadres"
                    required
                    value={fields.address}
                    onChange={(v) => setFields((s) => ({ ...s, address: v }))}
                  />
                )}

                <div>
                  <label className="caps-sm text-koffie-soft mb-2 block">
                    Opmerking (optioneel)
                  </label>
                  <textarea
                    rows={3}
                    value={fields.note}
                    onChange={(e) => setFields((s) => ({ ...s, note: e.target.value }))}
                    className="w-full bg-ivoor border border-koffie/20 rounded-sm px-4 py-3 focus:border-koffie focus:outline-none transition"
                    placeholder="Bv. geen ui graag"
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="caps-sm border border-koffie text-koffie hover:bg-koffie hover:text-creme px-6 py-3.5 rounded-full transition"
                  >
                    ← Terug
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-terracotta hover:bg-terracotta-deep text-creme py-4 caps-sm rounded-full transition"
                  >
                    Bestelling plaatsen →
                  </button>
                </div>
                <p className="caps-sm text-koffie-soft text-xs">
                  Demo · in de echte shop gaat u nu naar iDEAL
                </p>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-koffie text-creme rounded-sm p-6 md:p-8 sticky top-24">
              <div className="script text-boter text-3xl">totaal</div>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between border-b border-creme/20 pb-3">
                  <span>Subtotaal</span>
                  <span className="italic-bold">
                    € {subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-b border-creme/20 pb-3">
                  <span>Bezorging</span>
                  <span className="italic-bold">
                    {method === "bezorgen" ? `€ ${delivery.toFixed(2)}` : "Gratis"}
                  </span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="caps-sm">Totaal</span>
                  <span className="italic-bold text-boter text-2xl">
                    € {total.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="mt-8 caps-sm text-boter/70 text-[10px]">
                Inclusief btw · Bezorggebied Amersfoort
              </div>
            </div>
          </aside>
        </section>
      )}
    </>
  );
}

function Field({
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
