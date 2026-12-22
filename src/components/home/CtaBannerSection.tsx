"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as OrnelWebsiteData;
const ctaBanner =
  websiteData.categories.FashionLuxury.sections.CtaBanner.variants
    .OrnelCtaBanner1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease },
  },
};

const drawLine: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.8, delay: 0.2, ease } },
};

const zoomOut: Variants = {
  hidden: { scale: 1.12, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { duration: 1.6, ease } },
};

const arrow = (
  <svg
    aria-hidden="true"
    viewBox="0 0 40 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    className="h-3.5 w-7 transition-transform duration-500 group-hover:translate-x-1.5 sm:h-4 sm:w-9"
  >
    <path d="M0 8h39M31 1l8 7-8 7" />
  </svg>
);

export function CtaBannerSection() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="relative flex w-full flex-col overflow-hidden bg-[#faf7f3] lg:min-h-[300px] lg:flex-row lg:items-center"
    >
      <div className="relative order-2 h-40 overflow-hidden sm:h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <motion.img
          variants={zoomOut}
          src={ctaBanner.backgroundImage}
          alt={ctaBanner.titleLines.join(" ")}
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#faf7f3] via-[#faf7f3]/30 to-transparent lg:block" />
      </div>

      <motion.div
        variants={stagger}
        className="relative z-10 px-4 py-6 sm:px-8 sm:py-8 lg:max-w-[54%] lg:px-[5%]"
      >
        <motion.div variants={rise} className="flex items-center gap-2.5 sm:gap-4">
          <motion.span
            variants={drawLine}
            aria-hidden="true"
            className="h-px w-6 origin-right bg-neutral-400 sm:w-12"
          />
          <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-900 sm:text-xs sm:tracking-[0.3em]">
            {ctaBanner.badge}
          </span>
          <motion.span
            variants={drawLine}
            aria-hidden="true"
            className="h-px w-6 origin-left bg-neutral-400 sm:w-12"
          />
        </motion.div>

        <h2 className="mt-2 font-[family-name:var(--font-serif)] text-[clamp(1.5rem,3.2vw,3.1rem)] font-bold leading-[1.08] text-[#0d0d10] sm:mt-3">
          {ctaBanner.titleLines.map((line: string) => (
            <motion.span key={line} variants={rise} className="block">
              {line}
            </motion.span>
          ))}
        </h2>

        <motion.p
          variants={rise}
          className="mt-2 max-w-[540px] truncate font-[family-name:var(--font-sans-accent)] text-xs text-neutral-800 sm:mt-3 sm:text-sm"
        >
          {ctaBanner.description}
        </motion.p>

        <motion.div variants={rise} className="mt-4 sm:mt-5">
          <Link
            href={ctaBanner.ctaHref}
            className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#10141b] px-5 py-2.5 font-[family-name:var(--font-sans-accent)] text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-shadow duration-500 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 sm:gap-4 sm:px-7 sm:py-3.5 sm:text-xs"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:left-[125%] group-hover:transition-all group-hover:duration-1000 motion-reduce:hidden"
            />
            <span>{ctaBanner.ctaLabel}</span>
            {arrow}
          </Link>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
