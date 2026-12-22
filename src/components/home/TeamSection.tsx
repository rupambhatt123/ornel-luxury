"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, TeamMemberItem } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const team =
  websiteData.categories.FashionLuxury.sections.Team.variants.OrnelTeam1;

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

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.85, delay: 0.2, ease } },
};

function TeamCard({ member }: { member: TeamMemberItem }) {
  return (
    <article className="group overflow-hidden rounded-xl bg-[#fbf5ef] shadow-[0_6px_22px_rgba(17,18,22,0.05)] transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(17,18,22,0.1)]">
      <Link href={`/team/${member.slug}`} className="block">
        <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#efe8e0] sm:aspect-[4/3.9]">
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="px-3.5 py-3.5 text-center sm:px-4 sm:py-4">
        <Link
          href={`/team/${member.slug}`}
          className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#111216] transition-colors hover:text-[#8b6b47] sm:text-xl"
        >
          {member.name}
        </Link>

        <p className="mt-0.5 font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.18em] text-[#8b6b47]">
          {member.role}
        </p>

        <div className="mx-auto my-2 h-px w-12 bg-[#e2d3c2]" />

        <div className="flex items-center justify-center gap-2">
          {member.socials.linkedin && (
            <a
              href={member.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} LinkedIn`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f0e4d6] font-[family-name:var(--font-sans-accent)] text-[11px] font-bold text-[#3a2f24] transition-colors hover:bg-[#111216] hover:text-white"
            >
              in
            </a>
          )}
          {member.socials.instagram && (
            <a
              href={member.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} Instagram`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f0e4d6] font-[family-name:var(--font-sans-accent)] text-[10px] font-bold uppercase text-[#3a2f24] transition-colors hover:bg-[#111216] hover:text-white"
            >
              ig
            </a>
          )}
          {member.socials.facebook && (
            <a
              href={member.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} Facebook`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f0e4d6] font-[family-name:var(--font-sans-accent)] text-[11px] font-bold text-[#3a2f24] transition-colors hover:bg-[#111216] hover:text-white"
            >
              f
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function TeamSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = team.items;
  const currentMember = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="overflow-hidden bg-[#faf8f5] py-4 sm:py-9 lg:py-12">
      <div className="mx-auto max-w-[1440px] px-2.5 sm:px-5 lg:px-8">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            variants={rise}
            className="flex items-center justify-center gap-2.5 sm:gap-4"
          >
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-right bg-[#cbb7a1] sm:w-12"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-800 sm:text-xs sm:tracking-[0.35em]">
              {team.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-[#cbb7a1] sm:w-12"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.55rem,6.5vw,3.15rem)] font-bold leading-tight text-[#111216] sm:mt-2.5"
          >
            {team.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:mt-1.5 sm:text-sm"
          >
            {team.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-4 sm:hidden">
          {currentMember && (
            <div>
              <TeamCard member={currentMember} />

              {items.length > 1 && (
                <div className="mt-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous team member"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcd2c6] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {items.map((member, idx) => (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to ${member.name}`}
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
                    aria-label="Next team member"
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
          className="mt-5 hidden grid-cols-2 gap-3.5 sm:grid lg:mt-6 lg:grid-cols-4 lg:gap-4"
        >
          {items.map((member: TeamMemberItem) => (
            <motion.div
              key={member.id}
              variants={cardRise}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3, ease }}
            >
              <TeamCard member={member} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
