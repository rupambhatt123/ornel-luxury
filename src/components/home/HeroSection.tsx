"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as OrnelWebsiteData;
const hero =
  websiteData.categories.FashionLuxury.sections.Banner.variants.OrnelBanner1;

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

const draw: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, ease } },
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-[#141517] sm:min-h-[540px] lg:min-h-[min(50vw,840px)]">
      {/* Slow zoom-out on load */}
      <motion.img
        src={hero.backgroundImage}
        alt={hero.titleLines.join(" ")}
        initial={reduceMotion ? false : { scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          scale: { duration: 2.4, ease },
          opacity: { duration: 1.2 },
        }}
        className="absolute inset-0 h-full w-full object-cover object-[75%_top] lg:object-right-top"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141517]/90 via-[#141517]/50 to-transparent" />

      <motion.div
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        className="relative z-10 w-full px-4 py-10 sm:px-10 sm:py-16 lg:px-[8.5%]"
      >
        <motion.div variants={rise} className="mb-3 flex items-center gap-4 sm:mb-4 sm:gap-6 lg:gap-9">
          <span className="font-[family-name:var(--font-script)] text-[clamp(2rem,3.8vw,4rem)] leading-tight text-neutral-200">
            {hero.eyebrow}
          </span>
          <motion.span
            variants={draw}
            aria-hidden="true"
            className="h-px w-10 origin-left bg-neutral-400 sm:w-16 lg:w-32"
          />
        </motion.div>

        <h1 className="font-[family-name:var(--font-serif)] text-[clamp(1.75rem,4vw,4.25rem)] font-semibold uppercase leading-[1.18] tracking-[0.02em]">
          {hero.titleLines.map((line: string) => (
            <motion.span key={line} variants={rise} className="block">
              {/* One-time silver shimmer across the text */}
              <motion.span
                initial={reduceMotion ? false : { backgroundPosition: "100% 0%" }}
                animate={{ backgroundPosition: "0% 0%" }}
                transition={{ duration: 2.2, delay: 1.2, ease: "easeInOut" }}
                className="inline-block bg-[linear-gradient(100deg,#f5f5f5_0%,#f5f5f5_30%,#9da0a6_42%,#ffffff_50%,#c4c6ca_62%,#f5f5f5_75%,#f5f5f5_100%)] bg-[length:250%_100%] bg-clip-text pb-1 text-transparent"
              >
                {line}
              </motion.span>
            </motion.span>
          ))}
        </h1>

        <motion.div variants={rise} className="mt-6 sm:mt-10">
          <Link
            href={hero.ctaHref}
            className="group relative inline-block overflow-hidden bg-[#c6c8cc] px-6 py-3 font-[family-name:var(--font-sans-accent)] text-xs font-medium uppercase tracking-[0.18em] text-[#1d1d1f] transition-shadow duration-500 hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.2em] lg:px-12 lg:py-5 lg:text-base"
          >
            {/* White fill slides in on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
            />
            <span className="relative">{hero.ctaLabel}</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
