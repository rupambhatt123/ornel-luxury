"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Calendar } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const disclaimer =
  websiteData.categories.FashionLuxury.sections.Disclaimer.variants
    .OrnelDisclaimer1;

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease },
  },
};

export function DisclaimerSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#fcfaf8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={rise}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 bg-[#cbb7a1] sm:w-14" />
            <span className="font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#111216] sm:text-xs sm:tracking-[0.35em]">
              {disclaimer.badge}
            </span>
            <span className="h-px w-8 bg-[#cbb7a1] sm:w-14" />
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-serif)] text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-tight text-[#111216]">
            {disclaimer.title}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-sans-accent)] text-sm leading-relaxed text-neutral-600 sm:text-base">
            {disclaimer.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 divide-y divide-[#ece6de] border-b border-[#ece6de]">
          {disclaimer.sections.map((item) => (
            <div key={item.id} className="py-7 first:pt-2">
              <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#111216] sm:text-2xl">
                {item.heading}
              </h2>
              <p className="mt-2 font-[family-name:var(--font-sans-accent)] text-sm leading-relaxed text-neutral-700 sm:text-base">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 inline-flex items-center gap-2.5 rounded-md bg-[#f3f2f0] px-4 py-2.5 font-[family-name:var(--font-sans-accent)] text-xs text-[#111216] sm:text-sm">
          <Calendar className="h-4 w-4 text-[#111216]" strokeWidth={1.7} />
          <span className="font-semibold">Last Updated:</span>
          <span>{disclaimer.lastUpdated}</span>
        </div>
      </div>
    </section>
  );
}
