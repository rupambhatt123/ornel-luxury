"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, ProductItem } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const products =
  websiteData.categories.FashionLuxury.sections.Products.variants.OrnelProducts1;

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

const arrowClass =
  "absolute top-[58%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-400 bg-white text-neutral-900 transition-all duration-300 hover:scale-110 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white lg:flex";

function ProductCard({
  item,
  liked,
  reduceMotion,
  onToggleLike,
}: {
  item: ProductItem;
  liked: boolean;
  reduceMotion: boolean | null;
  onToggleLike: (id: string) => void;
}) {
  return (
    <div className="group h-full overflow-hidden rounded-md bg-[#f6f4f1] transition-all duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
      <Link
        href={`/products/${item.slug}`}
        className="relative block aspect-[4/3.8] overflow-hidden bg-neutral-100 sm:aspect-[354/330]"
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 motion-reduce:transform-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:left-[125%] group-hover:transition-all group-hover:duration-1000 motion-reduce:hidden"
        />
      </Link>

      <div className="flex items-start justify-between gap-2 px-3 py-2.5 sm:px-5 sm:py-3.5">
        <div className="min-w-0">
          <p className="truncate font-[family-name:var(--font-sans-accent)] text-[9px] font-medium uppercase tracking-[0.18em] text-neutral-700 sm:text-[10px] sm:tracking-[0.22em]">
            {item.category}
          </p>
          <Link
            href={`/products/${item.slug}`}
            className="mt-0.5 block truncate font-[family-name:var(--font-serif)] text-sm font-semibold text-neutral-900 sm:text-lg xl:text-xl"
          >
            {item.title}
          </Link>
        </div>
        <motion.button
          type="button"
          onClick={() => onToggleLike(item.id)}
          aria-label={`Save ${item.title}`}
          aria-pressed={liked}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          className="shrink-0 pt-0.5 text-neutral-900"
        >
          <motion.span
            key={String(liked)}
            initial={liked && !reduceMotion ? { scale: 0.4 } : false}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 12 }}
            className="block"
          >
            <Heart
              className={`h-4 w-4 sm:h-5 sm:w-5 ${
                liked ? "fill-rose-700 text-rose-700" : ""
              }`}
              strokeWidth={1.5}
            />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}

export function FeaturedProductsSection() {
  const [activeDot, setActiveDot] = useState(0);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";
  const total = products.items.length;

  const currentMobileItem = products.items[activeDot] ?? products.items[0];
  const visible: ProductItem[] = [
    ...products.items.slice(activeDot),
    ...products.items.slice(0, activeDot),
  ].slice(0, 4);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const rotate = (dir: -1 | 1) => {
    setActiveDot((prev) => (prev + dir + total) % total);
  };

  return (
    <section className="overflow-hidden bg-white py-5 sm:py-8 lg:py-9">
      <div className="relative mx-auto max-w-[1700px] px-3 sm:px-6 lg:px-20">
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
              {products.badge}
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
            {products.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mx-auto mt-1.5 max-w-2xl truncate font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-2 sm:text-sm"
          >
            {products.subtitle}
          </motion.p>
        </motion.div>

        <div className="sm:hidden">
          {currentMobileItem && (
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMobileItem.id}
                  initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25, ease }}
                >
                  <ProductCard
                    item={currentMobileItem}
                    liked={likedIds.includes(currentMobileItem.id)}
                    reduceMotion={reduceMotion}
                    onToggleLike={toggleLike}
                  />
                </motion.div>
              </AnimatePresence>

              {total > 1 && (
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => rotate(-1)}
                    aria-label="Previous product"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {products.items.map((item: ProductItem, idx: number) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveDot(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        aria-current={activeDot === idx}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          activeDot === idx
                            ? "w-5 bg-neutral-900"
                            : "w-2 bg-neutral-300"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => rotate(1)}
                    aria-label="Next product"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => rotate(-1)}
          aria-label="Previous products"
          className={`${arrowClass} left-4`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="relative hidden grid-cols-2 gap-2.5 sm:grid sm:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => {
              const liked = likedIds.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease,
                    layout: { duration: 0.5, ease },
                  }}
                >
                  <ProductCard
                    item={item}
                    liked={liked}
                    reduceMotion={reduceMotion}
                    onToggleLike={toggleLike}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => rotate(1)}
          aria-label="Next products"
          className={`${arrowClass} right-4`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="mt-4 hidden justify-center gap-2.5 sm:mt-6 sm:flex sm:gap-3.5">
          {products.items.map((item: ProductItem, idx: number) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveDot(idx)}
              aria-label={`Slide ${idx + 1}`}
              aria-current={activeDot === idx}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 hover:scale-125 sm:h-3 sm:w-3 ${
                activeDot === idx ? "scale-110 bg-neutral-900" : "bg-neutral-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

