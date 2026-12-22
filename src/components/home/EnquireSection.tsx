"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Diamond,
  Headphones,
  PencilRuler,
  ShieldCheck,
} from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const enquire =
  websiteData.categories.FashionLuxury.sections.Enquire.variants.OrnelEnquire1;

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease },
  },
};

function HighlightIcon({ icon }: { icon: string }) {
  if (icon === "shield") {
    return <ShieldCheck className="h-5 w-5" strokeWidth={1.6} />;
  }
  if (icon === "pencil") {
    return <PencilRuler className="h-5 w-5" strokeWidth={1.6} />;
  }
  if (icon === "headset") {
    return <Headphones className="h-5 w-5" strokeWidth={1.6} />;
  }
  return <Diamond className="h-5 w-5" strokeWidth={1.6} />;
}

export function EnquireSection() {
  const reduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="overflow-hidden bg-[#fcfaf8] py-5 sm:py-9 lg:py-12">
      <div className="mx-auto max-w-[1360px] px-3 sm:px-6 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={rise}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="flex items-center justify-center gap-2.5 sm:gap-4">
            <span className="h-px w-6 bg-[#cbb7a1] sm:w-12" />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111216] sm:text-xs sm:tracking-[0.32em]">
              {enquire.badge}
            </span>
            <span className="h-px w-6 bg-[#cbb7a1] sm:w-12" />
          </div>

          <h1 className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.5rem,6vw,2.9rem)] font-bold leading-tight text-[#111216] sm:mt-2">
            {enquire.title}
          </h1>

          <p className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-1.5 sm:text-sm">
            {enquire.subtitle}
          </p>
        </motion.div>

        <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:mt-7 sm:gap-7 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={rise}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[420px]">
              <span className="pointer-events-none absolute -left-2 -top-2 hidden h-28 w-28 rounded-tl-full border-l border-t border-[#111216]/35 sm:block" />
              <div className="overflow-hidden rounded-xl bg-[#efe8e0]">
                <img
                  src={enquire.image}
                  alt={enquire.title}
                  className="aspect-[16/10] max-h-[220px] w-full object-cover object-center sm:aspect-[4/4.6] sm:max-h-[440px]"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={rise}
            className="min-w-0 lg:col-span-7"
          >
            <div className="rounded-xl bg-[#f5f4f2] p-4 sm:p-6 lg:p-7">
              {submitted ? (
                <div className="py-6 text-center sm:py-8">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#8b6b47]"
                    strokeWidth={1.6}
                  />
                  <p className="mt-3 font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8b6b47]">
                    {enquire.thankYou.badge}
                  </p>
                  <h2 className="mt-1.5 font-[family-name:var(--font-serif)] text-xl font-bold text-[#111216] sm:text-2xl">
                    {enquire.thankYou.title}
                  </h2>
                  <p className="mx-auto mt-1.5 max-w-md font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {enquire.thankYou.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#1c1d21] px-5 py-2.5 font-[family-name:var(--font-serif)] text-xs font-semibold text-white transition-colors hover:bg-[#111216] sm:text-sm"
                  >
                    {enquire.thankYou.ctaLabel}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#111216] sm:text-2xl">
                    {enquire.formTitle}
                  </h2>

                  <form
                    onSubmit={handleSubmit}
                    className="mt-3.5 space-y-3 sm:mt-4 sm:space-y-3.5"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                      <div>
                        <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                          {enquire.form.nameLabel}{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={enquire.form.namePlaceholder}
                          className="w-full rounded-md border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                          {enquire.form.emailLabel}{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder={enquire.form.emailPlaceholder}
                          className="w-full rounded-md border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                      <div>
                        <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                          {enquire.form.phoneLabel}{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder={enquire.form.phonePlaceholder}
                          className="w-full rounded-md border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                          {enquire.form.collectionLabel}{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          defaultValue=""
                          className="w-full rounded-md border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                        >
                          <option value="" disabled>
                            {enquire.form.collectionPlaceholder}
                          </option>
                          {enquire.form.collections.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                        {enquire.form.messageLabel}
                      </label>
                      <textarea
                        rows={3}
                        placeholder={enquire.form.messagePlaceholder}
                        className="w-full resize-none rounded-md border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#1c1d21] px-5 py-2.5 font-[family-name:var(--font-serif)] text-xs font-semibold text-white transition-colors hover:bg-[#111216] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
                    >
                      <span>{enquire.form.submitLabel}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>

        <div className="mt-6 grid grid-cols-2 divide-y divide-[#ece6de] border-t border-[#ece6de] pt-4 sm:mt-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:pt-6">
          {enquire.highlights.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center px-2 py-2.5 text-center sm:px-4 sm:py-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#f3f2f0] text-[#111216] sm:h-11 sm:w-11">
                <HighlightIcon icon={item.icon} />
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-serif)] text-xs font-bold text-[#111216] sm:mt-2.5 sm:text-base">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
