"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { CollectionItem, OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const collections =
  websiteData.categories.FashionLuxury.sections.Collections.variants
    .OrnelCollections1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease },
  },
};

const cardRise: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
};

export function CollectionsSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = collections.items;
  const currentItem = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="overflow-hidden bg-[#faf7f5] py-4 sm:py-9 lg:py-12">
      <div className="mx-auto max-w-[1440px] px-2.5 sm:px-5 lg:px-8">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            variants={rise}
            className="whitespace-nowrap font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-700 sm:text-xs sm:tracking-[0.32em]"
          >
            {collections.badge}
          </motion.p>
          <motion.h2
            variants={rise}
            className="mt-1 whitespace-nowrap font-[family-name:var(--font-serif)] text-[clamp(1.45rem,6.6vw,3.2rem)] font-bold leading-tight text-[#111216] sm:mt-1.5"
          >
            {collections.title}
          </motion.h2>
          <motion.p
            variants={rise}
            className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-1.5 sm:text-sm"
          >
            {collections.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-3 sm:hidden">
          {currentItem && (
            <div className="relative">
              <Link
                href={`/collections/${currentItem.slug}`}
                className="group relative block aspect-[4/4.2] w-full overflow-hidden bg-[#efe8e0]"
              >
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2.5 text-white">
                  <span className="font-[family-name:var(--font-serif)] text-base font-semibold">
                    {currentItem.title}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    strokeWidth={1.6}
                  />
                </div>
              </Link>

              {items.length > 1 && (
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous collection"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcd2c6] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {items.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to ${item.title}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-5 bg-[#111216]"
                            : "w-2 bg-[#d5c8ba]"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next collection"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcd2c6] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-5 hidden grid-cols-2 gap-3 sm:grid lg:mt-6 lg:grid-cols-4 lg:gap-4"
        >
          {items.map((item: CollectionItem) => (
            <motion.div key={item.id} variants={cardRise}>
              <Link
                href={`/collections/${item.slug}`}
                className="group relative block aspect-[4/4.2] w-full overflow-hidden bg-[#efe8e0]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3.5 py-3 text-white">
                  <span className="font-[family-name:var(--font-serif)] text-base font-medium sm:text-lg">
                    {item.title}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    strokeWidth={1.6}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-4 text-center sm:mt-6">
          <Link
            href={collections.ctaHref}
            className="inline-block bg-[#b8b5b0] px-5 py-2 font-[family-name:var(--font-sans-accent)] text-xs font-medium uppercase tracking-[0.2em] text-[#111216] transition-colors hover:bg-[#111216] hover:text-white sm:px-6 sm:py-2.5"
          >
            {collections.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
