"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Calendar, Diamond, Shirt, Tag, User } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { BlogPointIconKey, OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const detail =
  websiteData.categories.FashionLuxury.sections.Blog.variants.OrnelBlog1.detail;

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

function PointIcon({ icon }: { icon: BlogPointIconKey }) {
  if (icon === "calendar") return <Calendar className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />;
  if (icon === "dress") return <Shirt className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />;
  return <Diamond className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />;
}

export function BlogDetailSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-x-clip bg-[#fcfaf8] py-5 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-[1360px] px-3 sm:px-5 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#cbb7a1] sm:w-8" />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111216] sm:text-xs sm:tracking-[0.28em]">
              {detail.heading}
            </span>
            <span className="h-px w-6 bg-[#cbb7a1] sm:w-8" />
          </div>

          <h1 className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.45rem,5vw,2.35rem)] font-bold leading-snug text-[#111216] sm:mt-2">
            {detail.title}
          </h1>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-[family-name:var(--font-sans-accent)] text-[11px] text-neutral-700 sm:mt-3 sm:gap-x-4 sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#8b6b47]" strokeWidth={1.6} />
              <span>{detail.date}</span>
            </span>
            <span className="hidden text-neutral-300 sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#8b6b47]" strokeWidth={1.6} />
              <span>By {detail.author}</span>
            </span>
            <span className="hidden text-neutral-300 sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-[#8b6b47]" strokeWidth={1.6} />
              <span>{detail.tag}</span>
            </span>
          </div>
        </motion.div>

        <div className="mt-5 grid grid-cols-1 items-start gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          <article className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-lg bg-[#efe8e0]">
              <img
                src={detail.image}
                alt={detail.title}
                className="aspect-[16/9] max-h-[260px] w-full object-cover object-top sm:max-h-[400px]"
              />
            </div>

            <div className="mt-4 space-y-3 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-700 sm:mt-5 sm:text-sm">
              {detail.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
              {detail.points.map((pt) => (
                <div key={pt.id} className="flex items-start gap-3 sm:gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#f3f2f0] text-[#111216] sm:h-10 sm:w-10">
                    <PointIcon icon={pt.icon} />
                  </span>
                  <span className="mt-1 h-9 w-px shrink-0 bg-[#dcd2c6]" />
                  <div className="min-w-0">
                    <h2 className="font-[family-name:var(--font-serif)] text-base font-bold leading-snug text-[#111216] sm:text-lg">
                      {pt.title}
                    </h2>
                    <p className="mt-0.5 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-700 sm:text-sm">
                      {pt.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="mt-5 flex items-center gap-3 rounded-r-md border-l-4 border-[#6c6d70] bg-[#f3f2f0] px-4 py-3.5 sm:mt-6 sm:gap-4 sm:px-5 sm:py-4">
              <span className="font-[family-name:var(--font-serif)] text-3xl font-bold leading-none text-neutral-500">
                “
              </span>
              <span className="h-8 w-px shrink-0 bg-neutral-300" />
              <p className="font-[family-name:var(--font-serif)] text-sm italic leading-relaxed text-[#111216] sm:text-base">
                {detail.quote}
              </p>
            </blockquote>

            <div className="mt-5 sm:mt-6">
              <h2 className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#111216] sm:text-xl">
                Conclusion
              </h2>
              <p className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-700 sm:text-sm">
                {detail.conclusion}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#ece3d8] pt-4 sm:mt-6 sm:pt-5">
              <span className="font-[family-name:var(--font-serif)] text-sm font-bold text-[#111216] sm:text-base">
                {detail.shareHeading}
              </span>
              {["f", "X", "in", "P"].map((label) => (
                <Link
                  key={label}
                  href="/blogs"
                  aria-label={`Share on ${label}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9ea0a4] font-[family-name:var(--font-sans-accent)] text-[11px] font-bold text-white transition-colors hover:bg-[#111216]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </article>

          <aside className="rounded-lg bg-[#f7f6f4] p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-4 lg:self-start">
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#111216] sm:text-xl">
              {detail.recentHeading}
            </h2>
            <div className="mt-1.5 flex items-center">
              <span className="h-[2px] w-8 bg-[#111216]" />
              <span className="h-px flex-1 bg-neutral-300" />
            </div>

            <div className="mt-4 space-y-3.5 sm:space-y-4">
              {detail.recentItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/blogs/${item.slug}`}
                  className="group flex items-center gap-3"
                >
                  <div className="h-14 w-[72px] shrink-0 overflow-hidden rounded bg-[#efe8e0]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 font-[family-name:var(--font-serif)] text-xs font-bold leading-snug text-[#111216] transition-colors group-hover:text-[#8b6b47] sm:text-sm">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 font-[family-name:var(--font-sans-accent)] text-[10px] text-neutral-600 sm:text-[11px]">
                      <Calendar className="h-3 w-3 shrink-0" strokeWidth={1.6} />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
