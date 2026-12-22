"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Diamond,
  Leaf,
  Shirt,
} from "lucide-react";
import rawData from "@/data/websiteData.json";
import type {
  CollectionItem,
  CollectionValueIconKey,
  CollectionValueItem,
  OrnelWebsiteData,
} from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const collections =
  websiteData.categories.FashionLuxury.sections.Collections.variants
    .OrnelCollections1;

const fallbackValues: CollectionValueItem[] = [
  { id: "cv1", labelLines: ["Premium", "Craftsmanship"], icon: "diamond" },
  { id: "cv2", labelLines: ["Curated", "Styles"], icon: "hanger" },
  { id: "cv3", labelLines: ["Timeless", "Designs"], icon: "award" },
  { id: "cv4", labelLines: ["Ethically", "Sourced"], icon: "leaf" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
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

const cardRise: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease },
  },
};

function ValueIcon({ icon }: { icon: CollectionValueIconKey }) {
  if (icon === "diamond") return <Diamond className="h-5 w-5" strokeWidth={1.5} />;
  if (icon === "hanger") return <Shirt className="h-5 w-5" strokeWidth={1.5} />;
  if (icon === "award") return <Award className="h-5 w-5" strokeWidth={1.5} />;
  return <Leaf className="h-5 w-5" strokeWidth={1.5} />;
}

export function CollectionsPageSection({
  showViewAll = false,
}: {
  showViewAll?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const cards: CollectionItem[] =
    collections.detailItems && collections.detailItems.length > 0
      ? collections.detailItems
      : collections.items;
  const values = collections.values ?? fallbackValues;
  const currentCard = cards[activeIndex] ?? cards[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <section className="overflow-hidden bg-white py-6 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10">
          <motion.div
            variants={rise}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="flex items-center justify-center gap-2.5 sm:gap-4">
              <span className="h-px w-6 bg-[#cbb7a1] sm:w-14" />
              <span className="whitespace-nowrap font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111216] sm:text-xs sm:tracking-[0.35em]">
                {collections.badge}
              </span>
              <span className="h-px w-6 bg-[#cbb7a1] sm:w-14" />
            </div>

            <h2 className="mt-2 whitespace-nowrap font-[family-name:var(--font-serif)] text-[clamp(1.5rem,7vw,3.35rem)] font-bold leading-tight text-[#111216] sm:mt-3">
              {collections.title}
            </h2>

            {collections.subtitle && (
              <p className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-2 sm:text-base">
                {collections.subtitle}
              </p>
            )}
          </motion.div>

          <div className="mt-5 sm:hidden">
            {currentCard && (
              <div className="relative">
                <Link
                  href={`/collections/${currentCard.slug}`}
                  className="group block overflow-hidden bg-[#f5f1ec]"
                >
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#efe8e0]">
                    <img
                      src={currentCard.image}
                      alt={currentCard.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                    <span className="font-[family-name:var(--font-serif)] text-base font-semibold leading-tight text-[#111216]">
                      {currentCard.title}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#111216]"
                      strokeWidth={1.6}
                    />
                  </div>
                </Link>

                {cards.length > 1 && (
                  <div className="mt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous collection"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd5c9] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {cards.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Go to ${item.title}`}
                          className={`h-2 rounded-full transition-all ${
                            idx === activeIndex
                              ? "w-5 bg-[#111216]"
                              : "w-2 bg-[#d6cbc0]"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next collection"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd5c9] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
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
            className="mt-8 hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-4 lg:gap-5"
          >
            {cards.map((item) => (
              <motion.div key={item.id} variants={cardRise}>
                <Link
                  href={`/collections/${item.slug}`}
                  className="group block overflow-hidden bg-[#f5f1ec]"
                >
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#efe8e0]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-4">
                    <span className="font-[family-name:var(--font-serif)] text-lg font-medium leading-tight text-[#111216]">
                      {item.title}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#111216] transition-transform duration-300 group-hover:translate-x-1.5"
                      strokeWidth={1.6}
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {showViewAll && collections.ctaLabel && (
            <div className="mt-8 text-center">
              <Link
                href={collections.ctaHref || "/collections"}
                className="inline-flex items-center gap-2 bg-[#1c1d21] px-7 py-3.5 font-[family-name:var(--font-serif)] text-sm font-semibold text-white transition-colors hover:bg-[#111216]"
              >
                <span>{collections.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-[#e7ddd2] bg-[#faf7f5] py-5 sm:py-9">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3.5 px-3 sm:gap-6 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:px-10"
        >
          {values.map((val, idx) => (
            <motion.div
              key={val.id}
              variants={rise}
              className={`flex items-center justify-start gap-3 px-2 sm:justify-center sm:gap-4 sm:px-4 ${
                idx > 0 ? "lg:border-l lg:border-[#ddd0c2]" : ""
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#efe5da] text-[#3a2f24] sm:h-12 sm:w-12">
                <ValueIcon icon={val.icon} />
              </span>
              <div className="font-[family-name:var(--font-serif)] text-sm font-semibold leading-tight text-[#111216] sm:text-lg">
                {val.labelLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
