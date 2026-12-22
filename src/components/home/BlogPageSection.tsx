"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { BlogArticleItem, OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const blog =
  websiteData.categories.FashionLuxury.sections.Blog.variants.OrnelBlog1;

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

function BlogCard({ post }: { post: BlogArticleItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-[#fbf7f2] shadow-[0_4px_20px_rgba(17,18,22,0.04)]">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative block aspect-[16/9] max-h-[185px] w-full overflow-hidden bg-[#efe8e0] sm:max-h-none"
      >
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-2.5 top-2.5 rounded bg-[#efe4d4] px-2.5 py-0.5 font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111216] sm:left-3 sm:top-3 sm:py-1">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div>
          <div className="flex items-center gap-1.5 font-[family-name:var(--font-sans-accent)] text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-600 sm:text-[11px]">
            <Calendar className="h-3 w-3 text-[#8b6b47]" strokeWidth={1.7} />
            <span>{post.date}</span>
          </div>

          <Link href={`/blogs/${post.slug}`} className="mt-1.5 block">
            <h3 className="line-clamp-2 font-[family-name:var(--font-serif)] text-base font-bold leading-snug text-[#111216] transition-colors group-hover:text-[#8b6b47] sm:text-xl">
              {post.title}
            </h3>
          </Link>
        </div>

        <Link
          href={`/blogs/${post.slug}`}
          className="mt-3 inline-flex items-center gap-1.5 font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111216] sm:mt-4"
        >
          <span>READ MORE</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
            strokeWidth={1.7}
          />
        </Link>
      </div>
    </article>
  );
}

export function BlogsPageSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const posts: BlogArticleItem[] = [...blog.items, ...blog.items];
  const currentPost = posts[activeIndex] ?? posts[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? posts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === posts.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="overflow-hidden bg-white py-5 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10">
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
              className="h-px w-6 origin-right bg-[#cbb7a1] sm:w-14"
            />
            <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#111216] sm:text-xs sm:tracking-[0.35em]">
              {blog.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-[#cbb7a1] sm:w-14"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.5rem,6.5vw,3.2rem)] font-bold leading-tight text-[#111216] sm:mt-2.5"
          >
            {blog.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-1.5 sm:text-sm"
          >
            {blog.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-4 sm:hidden">
          {currentPost && (
            <div>
              <BlogCard post={currentPost} />

              {posts.length > 1 && (
                <div className="mt-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous blog post"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcd2c6] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {posts.map((post, idx) => (
                      <button
                        key={`${post.id}-${idx}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to ${post.title}`}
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
                    aria-label="Next blog post"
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
          className="mt-6 hidden grid-cols-2 gap-4 sm:grid lg:mt-7 lg:grid-cols-3 lg:gap-5"
        >
          {posts.map((post, idx) => (
            <motion.div
              key={`${post.id}-${idx}`}
              variants={cardRise}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3, ease }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
