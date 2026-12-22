"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as OrnelWebsiteData;
const about =
  websiteData.categories.FashionLuxury.sections.About.variants.OrnelAbout1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease },
  },
};

const reveal = (delay: number, from: string): Variants => ({
  hidden: { clipPath: from },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, delay, ease },
  },
});

const zoomOut = (delay: number): Variants => ({
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.6, delay, ease } },
});

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, delay: 0.4, ease } },
};

const drawY: Variants = {
  hidden: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: 0.9, delay: 0.4, ease } },
};

export function AboutSection({ showCta = true }: { showCta?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const primaryY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  const initial = reduceMotion ? false : "hidden";

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto grid max-w-[1700px] grid-cols-1 items-center gap-7 px-4 sm:gap-9 sm:px-6 lg:grid-cols-[631fr_767fr] lg:gap-[5%] lg:px-[6.6%]">
        <motion.div
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto aspect-[4/3.6] w-full max-w-[350px] sm:aspect-[631/600] sm:max-w-[580px]"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[10%] left-[20%] right-[13%] top-[16%]"
          >
            <motion.span
              variants={drawX}
              className="absolute inset-x-0 top-0 h-px origin-left bg-neutral-300"
            />
            <motion.span
              variants={drawY}
              className="absolute inset-y-0 right-0 w-px origin-top bg-neutral-300"
            />
            <motion.span
              variants={drawX}
              className="absolute inset-x-0 bottom-0 h-px origin-right bg-neutral-300"
            />
            <motion.span
              variants={drawY}
              className="absolute inset-y-0 left-0 w-px origin-bottom bg-neutral-300"
            />
          </div>

          <motion.div
            style={{ y: reduceMotion ? 0 : primaryY }}
            className="absolute left-0 top-0 h-[78%] w-[75%]"
          >
            <motion.div
              variants={reveal(0, "inset(0% 0% 100% 0%)")}
              className="group h-full overflow-hidden"
            >
              <motion.div variants={zoomOut(0)} className="h-full">
                <img
                  src={about.primaryImage}
                  alt="Ornel editorial portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: reduceMotion ? 0 : secondaryY }}
            className="absolute left-[38%] top-[38%] z-10 h-[62%] w-[62%]"
          >
            <motion.div
              variants={reveal(0.3, "inset(100% 0% 0% 0%)")}
              className="group h-full border-[3px] border-white shadow-md transition-shadow duration-500 hover:shadow-xl sm:border-[5px]"
            >
              <div className="h-full overflow-hidden">
                <motion.div variants={zoomOut(0.3)} className="h-full">
                  <img
                    src={about.secondaryImage}
                    alt="Couture craftsmanship"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={stagger}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="min-w-0 text-left"
        >
          <motion.div variants={rise} className="flex items-center gap-3 sm:gap-7">
            <span className="font-[family-name:var(--font-sans-accent)] text-xs font-medium uppercase tracking-[0.26em] text-neutral-900 sm:text-sm sm:tracking-[0.42em] xl:text-lg">
              {about.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-12 origin-left bg-neutral-300 sm:w-28"
            />
          </motion.div>

          <h2 className="mt-3 font-[family-name:var(--font-serif)] text-[clamp(1.15rem,4.5vw,3.15rem)] font-bold uppercase leading-[1.12] tracking-[0.01em] text-[#111216] sm:mt-5 sm:text-[clamp(1.85rem,3.1vw,3.15rem)] sm:leading-[1.15]">
            {about.titleLines.slice(0, 3).map((line: string) => (
              <motion.span
                key={line}
                variants={rise}
                className="block whitespace-nowrap"
              >
                {line}
              </motion.span>
            ))}
          </h2>

          <motion.p
            variants={rise}
            className="mt-3 max-w-[760px] font-[family-name:var(--font-sans-accent)] text-sm leading-[1.6] text-neutral-700 sm:mt-5 sm:text-[clamp(0.95rem,1.3vw,1.35rem)] sm:leading-[1.65]"
          >
            {about.description}
          </motion.p>

          {showCta && (
            <motion.div variants={rise} className="mt-5 sm:mt-7">
              <Link
                href={about.ctaHref}
                className="group relative inline-block overflow-hidden bg-[#bcbec3] px-6 py-3 font-[family-name:var(--font-sans-accent)] text-xs font-medium uppercase tracking-[0.16em] text-neutral-900 transition-colors duration-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 sm:px-9 sm:py-4 sm:text-sm sm:tracking-[0.18em]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-neutral-900 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <span className="relative">{about.ctaLabel}</span>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
