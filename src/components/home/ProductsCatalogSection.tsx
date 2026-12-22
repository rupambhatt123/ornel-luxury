"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, ProductCatalogItem } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const products =
  websiteData.categories.FashionLuxury.sections.Products.variants
    .OrnelProducts1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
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

const cardRise: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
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

export function ProductsCatalogSection({
  showViewAll = false,
}: {
  showViewAll?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const productConfig = products as typeof products & {
    catalogTitle?: string;
    catalogSubtitle?: string;
    catalogItems?: ProductCatalogItem[];
  };

  const catalogItems: ProductCatalogItem[] =
    productConfig.catalogItems && productConfig.catalogItems.length > 0
      ? productConfig.catalogItems
      : products.items.map((item) => ({
          ...item,
          collectionName: productConfig.catalogTitle ?? "Rings Collection",
          description: products.subtitle,
          gallery: [item.image],
          features: [
            { id: `${item.id}-f1`, label: "Premium Craftsmanship", icon: "diamond" },
            { id: `${item.id}-f2`, label: "Timeless Design", icon: "flower" },
            { id: `${item.id}-f3`, label: "High-Quality Diamonds", icon: "shield" },
            { id: `${item.id}-f4`, label: "Perfect for Gifting", icon: "gift" },
          ],
        }));

  const currentItem = catalogItems[activeIndex] ?? catalogItems[0];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? catalogItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === catalogItems.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="overflow-hidden bg-[#fcfaf8] py-6 sm:py-12 lg:py-16">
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
              {products.badge}
            </span>
            <motion.span
              variants={drawX}
              aria-hidden="true"
              className="h-px w-6 origin-left bg-[#cbb7a1] sm:w-14"
            />
          </motion.div>

          <motion.h2
            variants={rise}
            className="mt-2 font-[family-name:var(--font-serif)] text-[clamp(1.65rem,4vw,3.4rem)] font-bold leading-tight text-[#111216] sm:mt-3"
          >
            {productConfig.catalogTitle ?? products.title}
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-1.5 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-2 sm:text-base"
          >
            {productConfig.catalogSubtitle ?? products.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-5 sm:hidden">
          {currentItem && (
            <div className="relative">
              <article className="group overflow-hidden rounded-lg bg-[#f6f1eb] shadow-[0_4px_18px_rgba(17,18,22,0.04)]">
                <Link href={`/products/${currentItem.slug}`} className="block">
                  <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-[#efe8e0]">
                    <img
                      src={currentItem.image}
                      alt={currentItem.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="px-4 py-4 text-center">
                  <Link
                    href={`/products/${currentItem.slug}`}
                    className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[#111216]"
                  >
                    {currentItem.title}
                  </Link>

                  <div className="mt-3">
                    <Link
                      href={`/products/${currentItem.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#2b2c2f] px-5 py-2 font-[family-name:var(--font-sans-accent)] text-xs font-medium text-white transition-colors hover:bg-[#111216]"
                    >
                      <span>View More</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </article>

              {catalogItems.length > 1 && (
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous product"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dcd2c6] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {catalogItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to ${item.title}`}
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
                    aria-label="Next product"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dcd2c6] bg-white text-[#111216] transition-colors hover:bg-[#111216] hover:text-white"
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
          className="mt-8 hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-4 lg:gap-6"
        >
          {catalogItems.map((item) => (
            <motion.article
              key={item.id}
              variants={cardRise}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.3, ease }}
              className="group overflow-hidden rounded-lg bg-[#f6f1eb] shadow-[0_4px_18px_rgba(17,18,22,0.04)]"
            >
              <Link href={`/products/${item.slug}`} className="block">
                <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-[#efe8e0]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="px-4 py-5 text-center sm:px-5">
                <Link
                  href={`/products/${item.slug}`}
                  className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[#111216] transition-colors hover:text-[#8b6b47] sm:text-xl"
                >
                  {item.title}
                </Link>

                <div className="mt-3.5">
                  <Link
                    href={`/products/${item.slug}`}
                    className="inline-flex items-center gap-2 rounded-md bg-[#2b2c2f] px-5 py-2 font-[family-name:var(--font-sans-accent)] text-xs font-medium text-white transition-colors hover:bg-[#111216]"
                  >
                    <span>View More</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {showViewAll && (
          <div className="mt-6 text-center sm:mt-9">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#b8b5b0] px-6 py-2.5 font-[family-name:var(--font-sans-accent)] text-xs font-medium uppercase tracking-[0.2em] text-[#111216] transition-colors hover:bg-[#111216] hover:text-white sm:px-7 sm:py-3"
            >
              <span>View All Products</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
