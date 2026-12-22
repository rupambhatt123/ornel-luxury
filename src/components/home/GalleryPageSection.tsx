"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { GalleryItem, OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const gallery =
  websiteData.categories.FashionLuxury.sections.Gallery.variants
    .OrnelGallery1;

const ease = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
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

const tileRise: Variants = {
  hidden: { opacity: 0, scale: 0.985 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.8, delay: 0.15, ease } },
};

export function GalleryPageSection() {
  const reduceMotion = useReducedMotion();
  const items = gallery.items;
  const featured = items.find((item) => item.featured) ?? items[0];
  const rest = items.filter((item) => item.id !== featured?.id);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (itemId: string | undefined) => {
    if (!itemId) return;
    const idx = items.findIndex((item) => item.id === itemId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const handlePrev = () => {
    if (lightboxIndex === null || items.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null || prev === 0 ? items.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    if (lightboxIndex === null || items.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null || prev === items.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const activeItem =
    lightboxIndex !== null ? items[lightboxIndex] ?? items[0] : null;

  return (
    <>
      <section className="overflow-hidden bg-white py-4 sm:py-8 lg:py-10">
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
                className="h-px w-6 origin-right bg-[#cbb7a1] sm:w-14"
              />
              <span className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#111216] sm:text-xs sm:tracking-[0.35em]">
                {gallery.badge}
              </span>
              <motion.span
                variants={drawX}
                aria-hidden="true"
                className="h-px w-6 origin-left bg-[#cbb7a1] sm:w-14"
              />
            </motion.div>

            <motion.h2
              variants={rise}
              className="mt-1.5 font-[family-name:var(--font-serif)] text-[clamp(1.55rem,6.5vw,3.2rem)] font-bold leading-tight text-[#111216] sm:mt-2.5"
            >
              {gallery.title}
            </motion.h2>

            <motion.p
              variants={rise}
              className="mt-1 font-[family-name:var(--font-sans-accent)] text-xs text-neutral-600 sm:mt-1.5 sm:text-sm"
            >
              {gallery.subtitle}
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-4 grid grid-cols-1 gap-0 overflow-hidden sm:mt-6 lg:grid-cols-12 lg:items-stretch"
          >
            {featured && (
              <motion.button
                type="button"
                variants={tileRise}
                onClick={() => openLightbox(featured.id)}
                className="group relative block h-[260px] w-full overflow-hidden bg-[#efe8e0] text-left focus:outline-none sm:h-[340px] lg:col-span-4 lg:h-auto lg:min-h-[420px]"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.button>
            )}

            <div className="grid grid-cols-2 gap-0 lg:col-span-8 lg:grid-cols-3 lg:grid-rows-2">
              {rest.slice(0, 6).map((item: GalleryItem) => (
                <motion.button
                  key={item.id}
                  type="button"
                  variants={tileRise}
                  onClick={() => openLightbox(item.id)}
                  className="group relative block aspect-[4/3.1] h-full w-full overflow-hidden bg-[#efe8e0] text-left focus:outline-none lg:aspect-auto"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-[#111216]"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-white hover:text-[#111216]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3.4] w-full bg-black sm:aspect-[16/10]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="h-full w-full object-contain"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-white hover:text-[#111216] sm:left-4 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-white hover:text-[#111216] sm:right-4 sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 px-4 py-3 text-white">
              <p className="truncate font-[family-name:var(--font-serif)] text-sm font-medium sm:text-base">
                {activeItem.title}
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${item.title}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === lightboxIndex
                        ? "w-5 bg-white"
                        : "w-2 bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
