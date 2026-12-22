"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, BrandItem } from "@/types/website";

const websiteData = rawData as OrnelWebsiteData;
const brands =
  websiteData.categories.FashionLuxury.sections.Brands.variants.OrnelBrands1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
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

const marks: Record<string, React.ReactNode> = {
  MONTEX: <path fill="currentColor" stroke="none" d="M8 34 16 6h6l8 15 8-15h4l8 28h-9l-5-18-8 15L18 14l1 20Z" />,
  ELVIRA: (
    <path d="M30 5c-7 7-9 17 0 27 9-10 7-20 0-27ZM22 13c-7-1-10 2-10 2 1 12 9 18 18 17M38 13c7-1 10 2 10 2-1 12-9 18-18 17M13 22l-8 2c5 9 15 12 25 8M47 22l8 2c-5 9-15 12-25 8" />
  ),
  LUXARA: <path strokeWidth="3" d="M33 26c-4 6-10 8-15 6-8-3-10-14-3-21 6-5 13-3 18 4l4 7c5 8 12 11 18 6 6-6 5-16-2-20-5-2-11-1-15 5" />,
  NOVEA: <path fill="currentColor" stroke="none" d="M8 33c12 3 22-2 27-9 4-7 11-12 20-15-14-2-22 3-28 11-4 6-10 10-19 13Zm20-3c10 0 18-5 21-14-6 7-13 11-21 14Z" />,
  CAVERO: <path strokeWidth="3" d="M34 11a13 13 0 1 0 0 18M47 11a13 13 0 1 0 0 18" />,
  ORLEEN: <path d="M18 7h24l9 10-21 19L9 17Zm-9 10h42M18 7l5 10 7 19 7-19 5-10M23 17l7-10 7 10" />,
};

const markFor = (name: string) =>
  marks[
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase()
      .split(" ")[0]
  ];

export function BrandsSection() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <section className="bg-white py-5 sm:py-8 lg:py-9">
      <div className="mx-auto max-w-[1435px] px-3 sm:px-6">
        <motion.div
          variants={stagger}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="mb-4 text-center sm:mb-6"
        >
          <motion.div
            variants={rise}
            className="mb-1.5 flex items-center justify-center gap-2.5 sm:mb-2.5 sm:gap-4"
          >
            <motion.span
              variants={drawLine}
              aria-hidden="true"
              className="h-px w-6 origin-right bg-neutral-300 sm:w-16"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-900 sm:text-xs sm:tracking-[0.35em] lg:text-sm">
              {brands.badge}
            </span>
            <motion.span
              variants={drawLine}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-neutral-300 sm:w-16"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="font-[family-name:var(--font-serif)] text-[clamp(1.45rem,3vw,3.15rem)] font-bold leading-[1.12] text-[#111216]"
          >
            {brands.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mx-auto mt-1.5 max-w-2xl truncate font-[family-name:var(--font-sans-accent)] text-xs text-neutral-700 sm:mt-2 sm:text-sm"
          >
            {brands.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4"
        >
          {brands.items.map((brand: BrandItem) => {
            const mark = markFor(brand.name);
            return (
              <motion.div key={brand.id} variants={rise}>
                <Link
                  href="/brands"
                  className="group relative flex h-full min-h-[116px] flex-col items-center justify-center overflow-hidden border border-neutral-200 bg-white px-2.5 py-3.5 text-center text-neutral-900 transition-all duration-500 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[148px] sm:px-4 sm:py-4"
                >
                  {mark && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 60 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      className="mb-1.5 h-8 w-12 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105 sm:mb-2 sm:h-10 sm:w-14"
                    >
                      {mark}
                    </svg>
                  )}
                  <span className="font-[family-name:var(--font-serif)] text-[clamp(1.15rem,2.2vw,2.1rem)] font-semibold uppercase leading-tight tracking-[0.04em]">
                    {brand.name}
                  </span>
                  <span className="mt-1 truncate max-w-full font-[family-name:var(--font-sans-accent)] text-[9px] font-medium uppercase tracking-[0.22em] transition-all duration-500 group-hover:tracking-[0.3em] sm:mt-1.5 sm:text-[10px] sm:tracking-[0.28em]">
                    {brand.subtitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 bg-neutral-900 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
