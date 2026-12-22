"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Award, Diamond, Handshake, Leaf, TrendingUp, Users } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type {
  OrnelWebsiteData,
  VisionMissionBlock,
  VisionMissionIconKey,
  VisionMissionPillar,
} from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const content =
  websiteData.categories.FashionLuxury.sections.VisionMission.variants
    .OrnelVisionMission1;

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
    transition: { duration: 0.6, ease },
  },
};

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.75, delay: 0.15, ease } },
};

function PillarIcon({ icon }: { icon: VisionMissionIconKey }) {
  if (icon === "diamond") return <Diamond className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  if (icon === "badge") return <Award className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  if (icon === "users") return <Users className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  if (icon === "handshake") return <Handshake className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  if (icon === "leaf") return <Leaf className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  return <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
}

function Collage({
  primaryImage,
  secondaryImage,
  frameColorClass,
  borderColorClass,
  altPrefix,
}: {
  primaryImage: string;
  secondaryImage: string;
  frameColorClass: string;
  borderColorClass: string;
  altPrefix: string;
}) {
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[280px] sm:aspect-[631/540] sm:max-w-[460px]">
      <div
        aria-hidden="true"
        className={`absolute bottom-[8%] left-[19%] right-[8%] top-[14%] border ${frameColorClass}`}
      />
      <div className="absolute left-0 top-0 h-[76%] w-[74%] overflow-hidden bg-neutral-200">
        <img
          src={primaryImage}
          alt={`${altPrefix} primary`}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
      <div
        className={`absolute bottom-0 right-0 z-10 h-[56%] w-[56%] overflow-hidden border-[3px] shadow-md sm:border-[4px] ${borderColorClass}`}
      >
        <img
          src={secondaryImage}
          alt={`${altPrefix} secondary`}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
    </div>
  );
}

function PillarsRow({
  pillars,
  circleClass,
  dividerClass,
}: {
  pillars: VisionMissionPillar[];
  circleClass: string;
  dividerClass: string;
}) {
  return (
    <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:mt-5 sm:flex sm:flex-wrap sm:items-start sm:gap-0">
      {pillars.map((pillar, idx) => (
        <div
          key={pillar.id}
          className={`flex flex-1 flex-col items-center text-center sm:px-3 first:sm:pl-0 last:sm:pr-0 ${
            idx > 0 ? `sm:border-l ${dividerClass}` : ""
          }`}
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full text-neutral-800 sm:h-11 sm:w-11 ${circleClass}`}
          >
            <PillarIcon icon={pillar.icon} />
          </span>
          <span className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-[10px] font-medium leading-tight text-neutral-900 sm:text-xs">
            {pillar.labelLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function SplitBlock({
  block,
  reverseOnDesktop,
  surfaceClass,
  frameColorClass,
  borderColorClass,
  circleClass,
  dividerClass,
}: {
  block: VisionMissionBlock;
  reverseOnDesktop?: boolean;
  surfaceClass: string;
  frameColorClass: string;
  borderColorClass: string;
  circleClass: string;
  dividerClass: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={`overflow-hidden py-5 sm:py-8 lg:py-10 ${surfaceClass}`}>
      <div className="mx-auto grid max-w-[1620px] grid-cols-1 items-center gap-4 px-3 sm:gap-7 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={rise}
          className={`lg:col-span-6 ${reverseOnDesktop ? "lg:order-2" : "lg:order-1"}`}
        >
          <Collage
            primaryImage={block.primaryImage}
            secondaryImage={block.secondaryImage}
            frameColorClass={frameColorClass}
            borderColorClass={borderColorClass}
            altPrefix={block.badge}
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className={`text-center lg:col-span-6 lg:text-left ${reverseOnDesktop ? "lg:order-1" : "lg:order-2"}`}
        >
          <motion.div
            variants={rise}
            className="flex items-center justify-center gap-2.5 sm:gap-3 lg:justify-start"
          >
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-right bg-neutral-400 sm:w-10"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-900 sm:text-xs sm:tracking-[0.32em]">
              {block.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-neutral-400 sm:w-10"
            />
          </motion.div>

          <h2 className="mt-2 font-[family-name:var(--font-serif)] text-[clamp(1.45rem,3.2vw,2.9rem)] font-bold leading-[1.12] text-[#111216] sm:mt-3">
            {block.titleLines.map((line) => (
              <motion.span key={line} variants={rise} className="block">
                {line}
              </motion.span>
            ))}
          </h2>

          <motion.p
            variants={rise}
            className="mx-auto mt-2 max-w-xl font-[family-name:var(--font-sans-accent)] text-xs leading-[1.55] text-neutral-800 sm:mt-3 sm:text-sm lg:mx-0"
          >
            {block.description}
          </motion.p>

          <motion.div variants={rise}>
            <PillarsRow
              pillars={block.pillars}
              circleClass={circleClass}
              dividerClass={dividerClass}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function VisionMissionSection() {
  return (
    <>
      <SplitBlock
        block={content.vision}
        surfaceClass="bg-[#faf7f5]"
        frameColorClass="border-[#d4c7b8]"
        borderColorClass="border-[#faf7f5]"
        circleClass="bg-[#f3ece4]"
        dividerClass="border-neutral-300/80"
      />
      <SplitBlock
        block={content.mission}
        reverseOnDesktop
        surfaceClass="bg-white"
        frameColorClass="border-[#d4c7b8]"
        borderColorClass="border-white"
        circleClass="bg-[#faf6f3]"
        dividerClass="border-neutral-300/80"
      />
    </>
  );
}
