"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const contact =
  websiteData.categories.FashionLuxury.sections.Contact.variants.OrnelContact1;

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

function InfoIcon({ icon }: { icon: string }) {
  if (icon === "map") return <MapPin className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />;
  if (icon === "phone") return <Phone className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />;
  return <Mail className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />;
}

export function ContactSection() {
  const reduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="overflow-hidden bg-[#fcfaf8] py-5 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={rise}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden bg-[#efe8e0]">
                <img
                  src={contact.image}
                  alt={contact.title}
                  className="aspect-[16/10] max-h-[240px] w-full object-cover object-top sm:aspect-[4/4.6] sm:max-h-[480px]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={rise}
              className="min-w-0 lg:col-span-7"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#cbb7a1] sm:w-8" />
                <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111216] sm:text-xs sm:tracking-[0.28em]">
                  {contact.badge}
                </span>
                <span className="h-px w-6 bg-[#cbb7a1] sm:w-8" />
              </div>

              <h2 className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.5rem,6vw,2.9rem)] font-bold leading-tight text-[#111216] sm:mt-2">
                {contact.title}
              </h2>
              <p className="mt-1 max-w-xl font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:mt-1.5 sm:text-sm">
                {contact.subtitle}
              </p>

              {submitted ? (
                <div className="mt-4 rounded-sm border border-[#e3ddd5] bg-white p-4 sm:mt-5 sm:p-6">
                  <p className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8b6b47]">
                    {contact.thankYou.badge}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-serif)] text-xl font-bold text-[#111216]">
                    {contact.thankYou.title}
                  </h3>
                  <p className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {contact.thankYou.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#1c1d21] px-4 py-2 font-[family-name:var(--font-serif)] text-xs font-semibold text-white transition-colors hover:bg-[#111216]"
                    >
                      {contact.thankYou.ctaLabel}
                    </button>
                    <Link
                      href={contact.thankYou.secondaryHref}
                      className="inline-flex items-center rounded-sm border border-[#1c1d21] px-4 py-2 font-[family-name:var(--font-sans-accent)] text-xs font-medium text-[#111216] transition-colors hover:bg-[#1c1d21] hover:text-white"
                    >
                      {contact.thankYou.secondaryLabel}
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                        {contact.form.nameLabel}{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={contact.form.namePlaceholder}
                        className="w-full rounded-sm border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                        {contact.form.emailLabel}{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder={contact.form.emailPlaceholder}
                        className="w-full rounded-sm border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                        {contact.form.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        placeholder={contact.form.phonePlaceholder}
                        className="w-full rounded-sm border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                        {contact.form.subjectLabel}
                      </label>
                      <select
                        defaultValue=""
                        className="w-full rounded-sm border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                      >
                        <option value="" disabled>
                          {contact.form.subjectPlaceholder}
                        </option>
                        {contact.form.subjects.map((subj) => (
                          <option key={subj} value={subj}>
                            {subj}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold text-[#111216]">
                      {contact.form.messageLabel}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder={contact.form.messagePlaceholder}
                      className="w-full resize-none rounded-sm border border-[#e3ddd5] bg-white px-3 py-2 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#cbb7a1] sm:px-3.5 sm:py-2.5 sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#1c1d21] px-5 py-2.5 font-[family-name:var(--font-serif)] text-xs font-semibold text-white transition-colors hover:bg-[#111216] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
                  >
                    <span>{contact.form.submitLabel}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-5 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={rise}
              className="min-w-0 lg:col-span-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#cbb7a1] sm:w-8" />
                <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111216] sm:text-xs sm:tracking-[0.28em]">
                  {contact.info.badge}
                </span>
                <span className="h-px w-6 bg-[#cbb7a1] sm:w-8" />
              </div>

              <h2 className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.5rem,6vw,2.8rem)] font-bold leading-tight text-[#111216] sm:mt-2">
                {contact.info.title}
              </h2>
              <p className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:mt-1.5 sm:text-sm">
                {contact.info.subtitle}
              </p>

              <div className="mt-4 divide-y divide-[#ece6de] sm:mt-5">
                {contact.info.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 sm:gap-3.5 sm:py-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f2f0] text-[#111216] sm:h-10 sm:w-10">
                      <InfoIcon icon={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-[family-name:var(--font-serif)] text-sm font-bold text-[#111216] sm:text-base">
                        {item.label}
                      </h3>
                      <p className="mt-0.5 break-words font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:text-sm">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={rise}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-xl border border-[#ece6de] bg-[#f3f2f0]">
                <iframe
                  title={contact.info.mapLabel}
                  src={contact.info.mapEmbedUrl}
                  className="h-[240px] w-full grayscale-[85%] sm:h-[340px] lg:h-[370px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
