"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Award, Diamond, Leaf, Users } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type {
  OrnelWebsiteData,
  TeamHighlightItem,
  TeamIconKey,
  TeamMemberItem,
} from "@/types/website";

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

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.8, delay: 0.15, ease } },
};

function HighlightIcon({ icon }: { icon: TeamIconKey }) {
  if (icon === "diamond") {
    return <Diamond className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  }
  if (icon === "users") {
    return <Users className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  }
  if (icon === "award") {
    return <Award className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
  }
  return <Leaf className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />;
}

export function TeamDetailSection({ slug }: { slug?: string }) {
  const reduceMotion = useReducedMotion();
  const member: TeamMemberItem =
    team.items.find((item) => item.slug === slug) ?? team.items[0];

  return (
    <section className="overflow-hidden bg-[#faf8f5] py-4 sm:py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-5 px-2.5 sm:gap-7 sm:px-6 lg:grid-cols-12 lg:gap-9 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-[280px] sm:max-w-[380px]">
            <div
              aria-hidden="true"
              className="absolute -bottom-2 -left-2 h-[92%] w-[92%] border border-[#c9b49d] sm:-bottom-3 sm:-left-3"
            />
            <div className="group relative aspect-[4/4.1] max-h-[270px] w-full overflow-hidden bg-[#efe8e0] shadow-sm sm:max-h-[390px]">
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          <motion.div
            variants={rise}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mt-4 max-w-[280px] rounded-md bg-[#fbf5ef] px-4 py-3 text-center sm:mt-5 sm:max-w-[380px] sm:px-5 sm:py-4"
          >
            <p className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#111216] sm:text-[11px]">
              {team.connectHeadingPrefix} {member.firstName.toUpperCase()}
            </p>
            <div className="mt-2 flex items-center justify-center gap-2.5 sm:mt-2.5 sm:gap-3">
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} LinkedIn`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0e3d4] font-[family-name:var(--font-sans-accent)] text-[11px] font-bold text-[#3b3024] transition-colors hover:bg-[#111216] hover:text-white sm:h-9 sm:w-9"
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
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0e3d4] font-[family-name:var(--font-sans-accent)] text-[10px] font-bold uppercase text-[#3b3024] transition-colors hover:bg-[#111216] hover:text-white sm:h-9 sm:w-9"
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
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0e3d4] font-[family-name:var(--font-sans-accent)] text-[11px] font-bold text-[#3b3024] transition-colors hover:bg-[#111216] hover:text-white sm:h-9 sm:w-9"
                >
                  f
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="min-w-0 lg:col-span-7"
        >
          <motion.div variants={rise} className="flex items-center gap-2.5">
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-7 origin-left bg-[#cbb7a1] sm:w-9"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.26em] text-[#111216] sm:text-xs sm:tracking-[0.3em]">
              {team.badge}
            </span>
          </motion.div>

          <motion.h2
            variants={rise}
            className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.6rem,6vw,2.85rem)] font-bold leading-tight text-[#111216] sm:mt-2"
          >
            {member.name}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-0.5 font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b764a] sm:text-xs sm:tracking-[0.26em]"
          >
            {member.role}
          </motion.p>

          <motion.p
            variants={rise}
            className="mt-2.5 max-w-2xl font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-700 sm:mt-3 sm:text-sm"
          >
            {member.summary}
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-4 sm:gap-0"
          >
            {member.highlights.map((item: TeamHighlightItem, idx: number) => (
              <div
                key={item.id}
                className={`flex flex-col items-center rounded-md bg-[#fbf5ef]/70 px-2 py-2.5 text-center sm:rounded-none sm:bg-transparent sm:py-0 ${
                  idx > 0 ? "sm:border-l sm:border-[#e6d7c5]" : ""
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fbf4ec] text-[#8b6b47] sm:h-11 sm:w-11">
                  <HighlightIcon icon={item.icon} />
                </span>
                <span className="mt-1.5 font-[family-name:var(--font-serif)] text-[11px] font-semibold leading-snug text-[#111216] sm:mt-2 sm:text-xs">
                  {item.labelLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={rise}
            className="mt-4 border-t border-[#d8c7b4] pt-4 sm:mt-6 sm:pt-5"
          >
            <h3 className="font-[family-name:var(--font-sans-accent)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#111216] sm:text-xs sm:tracking-[0.24em]">
              {team.aboutHeadingPrefix} {member.firstName.toUpperCase()}
            </h3>
            <p className="mt-1.5 max-w-2xl font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-700 sm:mt-2 sm:text-sm">
              {member.bio}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
