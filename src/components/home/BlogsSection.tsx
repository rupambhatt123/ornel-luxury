"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, BlogItem } from "@/types/website";

const websiteData = rawData as unknown as  OrnelWebsiteData;
const blog =
  websiteData.categories.FashionLuxury.sections.Blog.variants.OrnelBlog1;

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

export function BlogsSection({
  showViewAll = true,
}: {
  showViewAll?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <section className="overflow-hidden bg-white py-5 sm:py-8 lg:py-9">
      <div className="mx-auto max-w-[1692px] px-3 sm:px-6 lg:px-[3.9%]">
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
              className="h-px w-6 origin-right bg-neutral-400 sm:w-16"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-900 sm:text-xs sm:tracking-[0.35em] lg:text-sm">
              {blog.badge}
            </span>
            <motion.span
              variants={drawLine}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-neutral-400 sm:w-16"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="font-[family-name:var(--font-serif)] text-[clamp(1.45rem,3vw,3.15rem)] font-bold leading-[1.12] text-[#0d0d10]"
          >
            {blog.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mx-auto mt-1.5 max-w-2xl truncate font-[family-name:var(--font-sans-accent)] text-xs text-slate-600 sm:mt-2 sm:text-sm"
          >
            {blog.subtitle}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {blog.items.map((post: BlogItem, index: number) => (
            <motion.div
              key={post.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease }}
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#ede7df] bg-[#f9f6f2] transition-all duration-500 hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 focus-within:ring-neutral-900 motion-reduce:transform-none motion-reduce:transition-none">
                <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[500/270]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 motion-reduce:transform-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:left-[125%] group-hover:transition-all group-hover:duration-1000 motion-reduce:hidden"
                  />
                  <span className="absolute left-3 top-3 bg-[#f3e4cc] px-2.5 py-1 font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.05em] text-neutral-900 transition-colors duration-500 group-hover:bg-neutral-900 group-hover:text-white sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
                  <div>
                    <div className="flex items-center gap-2 font-[family-name:var(--font-sans-accent)] text-[11px] uppercase tracking-[0.06em] text-slate-700 sm:text-xs">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-1.5 line-clamp-2 font-[family-name:var(--font-serif)] text-lg font-semibold leading-[1.2] text-[#0d0d10] sm:mt-2 sm:text-xl xl:text-[1.4rem]">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="after:absolute after:inset-0 focus:outline-none"
                      >
                        {post.title}
                      </Link>
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-3.5 inline-flex items-center gap-2.5 font-[family-name:var(--font-sans-accent)] text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-900 sm:mt-4 sm:gap-3 sm:text-xs"
                  >
                    <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-neutral-900 after:transition-transform after:duration-500 group-hover:after:scale-x-100">
                      Read More
                    </span>
                    <svg
                      viewBox="0 0 28 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-3 w-5 transition-transform duration-500 group-hover:translate-x-1.5 sm:h-3.5 sm:w-6"
                    >
                      <path d="M0 8h27M20 1l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </article>
            </motion.div>
          ))}
        </div>

        {showViewAll && (
          <div className="mt-6 text-center sm:mt-8">
            <Link
              href="/blogs"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-[#bcbec3] px-6 py-3 font-[family-name:var(--font-sans-accent)] text-xs font-medium uppercase tracking-[0.2em] text-[#111216] transition-colors duration-500 hover:text-white sm:px-8 sm:py-3.5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[#111216] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <span className="relative">View All Blogs</span>
              <ArrowRight
                className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
