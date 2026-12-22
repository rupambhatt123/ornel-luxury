"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, TestimonialItem } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const testimonials =
  websiteData.categories.FashionLuxury.sections.Testimonials.variants
    .OrnelTestimonials1;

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
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease },
  },
};

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="rounded-lg bg-[#fbf6f0] px-4 py-4 shadow-[0_4px_18px_rgba(17,18,22,0.03)] sm:px-6 sm:py-6">
      <span
        aria-hidden="true"
        className="block font-[family-name:var(--font-serif)] text-3xl font-bold leading-none text-[#c99e52] sm:text-4xl"
      >
        “
      </span>

      <p className="mt-2 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-700 sm:mt-3 sm:text-[15px]">
        {item.quote}
      </p>

      <div className="my-3.5 h-px w-full bg-[#e8ddd0] sm:my-5" />

      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src={item.avatar}
          alt={item.name}
          className="h-11 w-11 shrink-0 rounded-full object-cover object-top sm:h-14 sm:w-14"
        />
        <div className="min-w-0">
          <h3 className="truncate font-[family-name:var(--font-serif)] text-base font-bold text-[#111216] sm:text-xl">
            {item.name}
          </h3>
          <p className="mt-0.5 truncate font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-600 sm:text-[11px] sm:tracking-[0.2em]">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = testimonials.items;
  const currentItem = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="overflow-hidden bg-[#faf7f5] py-5 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={rise}
            className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.28em] text-[#111216] sm:text-xs sm:tracking-[0.35em]"
          >
            {testimonials.badge}
          </motion.p>
          <motion.h2
            variants={rise}
            className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.55rem,6.5vw,3.4rem)] font-bold leading-tight text-[#111216] sm:mt-2.5"
          >
            {testimonials.title}
          </motion.h2>
          <motion.p
            variants={rise}
            className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-1.5 sm:text-base"
          >
            {testimonials.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-4 sm:hidden">
          {currentItem && (
            <div>
              <TestimonialCard item={currentItem} />

              {items.length > 1 && (
                <div className="mt-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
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
                        aria-label={`Go to testimonial by ${item.name}`}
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
                    aria-label="Next testimonial"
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
          viewport={{ once: true, amount: 0.12 }}
          className="mt-6 hidden grid-cols-2 gap-4 sm:grid lg:mt-8 lg:grid-cols-3 lg:gap-6"
        >
          {items.map((item: TestimonialItem) => (
            <motion.div key={item.id} variants={cardRise}>
              <TestimonialCard item={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
