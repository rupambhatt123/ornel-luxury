"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Award, Diamond, Hammer } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type {
  OrnelWebsiteData,
  WhyChooseUsFeatureItem,
  WhyChooseUsIconKey,
} from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const content =
  websiteData.categories.FashionLuxury.sections.WhyChooseUs.variants
    .OrnelWhyChooseUs1;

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

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.85, delay: 0.2, ease } },
};

function FeatureIcon({ icon }: { icon: WhyChooseUsIconKey }) {
  if (icon === "diamond") {
    return <Diamond className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />;
  }
  if (icon === "hammer") {
    return <Hammer className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />;
  }
  return <Award className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />;
}

export function WhyChooseUsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#faf8f5] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-6"
        >
          <motion.div variants={rise} className="flex items-center gap-3 sm:gap-4">
            <span className="font-[family-name:var(--font-sans-accent)] text-[11px] font-medium uppercase tracking-[0.28em] text-neutral-700 sm:text-xs sm:tracking-[0.35em]">
              {content.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-12 origin-left bg-[#c7b59e] sm:w-20"
            />
          </motion.div>

          <h2 className="mt-3 font-[family-name:var(--font-serif)] text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] text-[#111216] sm:mt-4">
            {content.titleLines.map((line) => (
              <motion.span key={line} variants={rise} className="block">
                {line}
              </motion.span>
            ))}
          </h2>

          <motion.p
            variants={rise}
            className="mt-3 max-w-xl font-[family-name:var(--font-sans-accent)] text-sm leading-relaxed text-neutral-700 sm:mt-4 sm:text-[15px]"
          >
            {content.description}
          </motion.p>

          <motion.div variants={stagger} className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
            {content.features.map((item: WhyChooseUsFeatureItem) => (
              <motion.div
                key={item.id}
                variants={rise}
                whileHover={reduceMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.25, ease }}
                className="flex items-center gap-4 sm:gap-5"
              >
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#f3ece4] text-[#7c6244] sm:h-14 sm:w-14">
                  <FeatureIcon icon={item.icon} />
                </span>

                <span
                  aria-hidden="true"
                  className="h-11 w-px shrink-0 bg-[#d8c9b8]"
                />

                <div>
                  <h3 className="font-[family-name:var(--font-sans-accent)] text-xs font-bold uppercase tracking-[0.14em] text-[#111216] sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-md font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto aspect-[6/5.3] w-full max-w-[360px] sm:max-w-[540px]">
            <motion.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, x: 14, y: -14 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="absolute -right-4 -top-4 h-[84%] w-[84%] border border-[#b9a48d] sm:-right-7 sm:-top-7"
            />
            <div className="group relative h-full w-full overflow-hidden bg-[#efe8e0] shadow-md">
              <img
                src={content.image}
                alt={content.titleLines.join(" ")}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
