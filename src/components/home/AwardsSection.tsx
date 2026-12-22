"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { AwardItem, OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const awards =
  websiteData.categories.FashionLuxury.sections.Awards.variants.OrnelAwards1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

const cardRise: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.75, delay: 0.15, ease } },
};

function LaurelIcon({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      aria-hidden="true"
      className={`h-5 w-3.5 text-[#b38728] sm:h-6 sm:w-4 ${side === "right" ? "-scale-x-100" : ""}`}
    >
      <path
        d="M17 29C9 24 6 16 10 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10 8L5 6M10 12L4 11M9 17L4 17M10 22L6 23M13 26L10 28"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10 9L14 7M10 14L15 12M10 19L15 17M12 24L16 22"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AwardCard({
  item,
  reduceMotion,
}: {
  item: AwardItem;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      variants={cardRise}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3, ease }}
      className="group overflow-hidden rounded-lg bg-[#faf7f5] shadow-[0_4px_18px_rgba(17,18,22,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(17,18,22,0.11)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe8e0]">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="px-4 py-4 text-center sm:px-5 sm:py-5">
        <div className="mb-1.5 flex items-center justify-center gap-1.5">
          <LaurelIcon side="left" />
          <span className="font-[family-name:var(--font-serif)] text-base font-bold tracking-[0.06em] text-[#111216] sm:text-lg">
            {item.year}
          </span>
          <LaurelIcon side="right" />
        </div>

        <h3 className="font-[family-name:var(--font-serif)] text-base font-bold leading-snug text-[#111216] sm:text-[19px]">
          {item.title}
        </h3>

        <p className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

export function AwardsSection() {
  const reduceMotion = useReducedMotion();
  const items = awards.items ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const currentItem = items[activeIndex];

  return (
    <section className="overflow-hidden bg-white py-6 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-10">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            variants={rise}
            className="flex items-center justify-center gap-2.5 sm:gap-3"
          >
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-right bg-neutral-400 sm:w-10"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-900 sm:text-xs sm:tracking-[0.32em]">
              {awards.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-neutral-400 sm:w-10"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="mt-2 font-[family-name:var(--font-serif)] text-[clamp(1.5rem,3.4vw,2.9rem)] font-bold leading-tight text-[#111216] sm:mt-3"
          >
            {awards.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:mt-2 sm:text-sm"
          >
            {awards.subtitle}
          </motion.p>
        </motion.div>

        {/* Phone view: 1 card + arrow slider */}
        {currentItem && (
          <div className="mt-5 sm:hidden">
            <div className="relative">
              <AwardCard item={currentItem} reduceMotion={reduceMotion} />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous award"
                    className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-[#111216] shadow-sm transition-colors active:bg-[#111216] active:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next award"
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-[#111216] shadow-sm transition-colors active:bg-[#111216] active:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {items.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-1.5">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to award ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-5 bg-[#111216]"
                        : "w-1.5 bg-neutral-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tablet & Desktop: grid */}
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-5"
        >
          {items.map((item: AwardItem) => (
            <AwardCard key={item.id} item={item} reduceMotion={reduceMotion} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
