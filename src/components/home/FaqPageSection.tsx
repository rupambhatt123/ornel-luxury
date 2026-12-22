"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { FaqItem, OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const faq =
  websiteData.categories.FashionLuxury.sections.Faq.variants.OrnelFaq1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease },
  },
};

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.85, delay: 0.2, ease } },
};

export function FaqPageSection() {
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section className="overflow-hidden bg-[#fcfaf8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            variants={rise}
            className="flex items-center justify-center gap-3 sm:gap-4"
          >
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-8 origin-right bg-[#cbb7a1] sm:w-14"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-xs font-semibold uppercase tracking-[0.35em] text-[#111216]">
              {faq.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-8 origin-left bg-[#cbb7a1] sm:w-14"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="mt-3 font-[family-name:var(--font-serif)] text-[clamp(2rem,4vw,3.4rem)] font-bold leading-tight text-[#111216]"
          >
            {faq.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-2 font-[family-name:var(--font-sans-accent)] text-sm text-neutral-600 sm:text-base"
          >
            {faq.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl bg-[#efe8e0] shadow-sm">
              <img
                src={faq.image}
                alt={faq.title}
                className="aspect-[4/4.3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-3.5 lg:col-span-7"
          >
            {faq.items.map((item: FaqItem) => {
              const isOpen = openId === item.id;

              return (
                <motion.div
                  key={item.id}
                  variants={rise}
                  className="overflow-hidden rounded-lg border border-[#e7dfd5] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 sm:py-5 ${
                      isOpen
                        ? "bg-[#2b2c2f] text-white"
                        : "bg-white text-[#111216] hover:bg-[#faf7f5]"
                    }`}
                  >
                    <span className="font-[family-name:var(--font-serif)] text-base font-medium sm:text-lg">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0" strokeWidth={2} />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0" strokeWidth={2} />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden bg-[#f3f2f0]"
                      >
                        <p className="px-5 py-4 font-[family-name:var(--font-sans-accent)] text-sm leading-relaxed text-neutral-700 sm:px-6 sm:py-5">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
